import { lib, game } from "noname";
import { NEW_PACKS, CLEAR_OTHER_STOCK_PACKS } from "./packs.js";
import { applyOverrides, applyCharacterCreates, applySkillCreates } from "./overrides/index.js";
import { applyQualityRank, publishStars } from "./star.js";

export const type = "extension";

/** @type {Map<string, any>} */
let lastSnapshot = new Map();
/** @type {Map<string, string>} */
let lastAssignedPack = new Map();
/** @type {Set<string>} */
let lastStockCharacterIds = new Set();

/**
 * 重建前先快照全部武将数据。
 * 否则先重建的包会把原 characterPack 清空，后面跨包引用就找不到武将。
 */
function snapshotAllCharacters() {
	const map = new Map();
	for (const pack of Object.values(lib.characterPack || {})) {
		if (!pack) continue;
		for (const [id, info] of Object.entries(pack)) {
			if (!map.has(id)) map.set(id, info);
		}
	}
	for (const [id, info] of Object.entries(lib.character || {})) {
		if (!map.has(id)) map.set(id, info);
	}
	return map;
}

function resolveCharacter(id, snapshot) {
	if (snapshot?.has(id)) return snapshot.get(id);
	if (lib.character[id]) return lib.character[id];
	for (const pack of Object.values(lib.characterPack || {})) {
		if (pack && pack[id]) return pack[id];
	}
	return null;
}

function getStockPackIds() {
	const fromConfig = lib.config?.all?.characters;
	if (Array.isArray(fromConfig) && fromConfig.length) return fromConfig.slice();
	return Object.keys(NEW_PACKS);
}

function replaceInPlace(target, source) {
	if (!target || typeof target !== "object") return { ...source };
	for (const key of Object.keys(target)) {
		delete target[key];
	}
	Object.assign(target, source);
	return target;
}

function pruneCharacterReplace(allowed) {
	if (!lib.characterReplace) return;
	for (const key of Object.keys(lib.characterReplace)) {
		const list = lib.characterReplace[key];
		if (!Array.isArray(list)) continue;
		const next = list.filter(id => allowed.has(id));
		if (next.length) {
			lib.characterReplace[key] = next;
		} else {
			delete lib.characterReplace[key];
		}
	}
}

/**
 * 保持 lib.config.banned 与当前模式禁将表同一引用，
 * 避免菜单显示已禁、选将池却仍能选到。
 */
function syncBannedRef() {
	const mode = lib.config.mode;
	if (!mode) return;
	const key = `${mode}_banned`;
	if (!Array.isArray(lib.config[key])) {
		lib.config[key] = [];
	}
	lib.config.banned = lib.config[key];
}

/**
 * 选将列表遍历的是 lib.character。
 * 只按「当前已开启的分包」写入，绝不改动 *_banned / characters 持久化开关。
 */
function syncSelectableCharacters(assignedPack, stockCharacterIds, snapshot) {
	const enabledPackIds = new Set(lib.config.characters || []);
	const allowed = new Set();

	for (const [id, packId] of assignedPack) {
		if (!enabledPackIds.has(packId)) continue;
		const info = lib.characterPack[packId]?.[id] || resolveCharacter(id, snapshot);
		if (!info) continue;
		lib.character[id] = info;
		allowed.add(id);
	}

	// 模式自带的武将包（如国战的 mode_guozhan / 应变篇）不属于手杀分包。
	// 手杀分包里已有的武将仍按分包开关处理；只保留模式独有、不在任何手杀分包里的武将，
	// 否则关闭手杀国战分包后，这些武将仍会出现在选将池里。
	const modePack = lib.characterPack?.[`mode_${lib.config.mode}`];
	if (modePack) {
		for (const id of Object.keys(modePack)) {
			if (!assignedPack.has(id)) {
				allowed.add(id);
			}
		}
	}

	let removed = 0;
	for (const id of stockCharacterIds) {
		if (allowed.has(id)) continue;
		if (lib.character[id]) {
			delete lib.character[id];
			removed++;
		}
	}

	pruneCharacterReplace(allowed);
	syncBannedRef();
	return { allowed, removed };
}

function hideOtherStockPacks(stockPackIds, keepPackIds) {
	let hiddenPacks = 0;
	if (!CLEAR_OTHER_STOCK_PACKS) return hiddenPacks;

	for (const packId of stockPackIds) {
		if (keepPackIds.has(packId)) continue;

		if (lib.characterPack[packId]) {
			delete lib.characterPack[packId];
		}
		if (lib.characterSort[packId]) {
			delete lib.characterSort[packId];
		}
		delete lib.translate[`${packId}_character_config`];

		// 仅运行时从菜单列表移除，不写回 characters 配置
		// （写回会在每次进局时覆盖玩家手动开关，看起来像“禁将/分包又全开了”）
		if (Array.isArray(lib.config.all?.characters)) {
			lib.config.all.characters.remove(packId);
		}
		if (Array.isArray(lib.connectCharacterPack)) {
			lib.connectCharacterPack.remove(packId);
		}

		hiddenPacks++;
	}

	return hiddenPacks;
}

/**
 * 武将菜单的分包按钮按 lib.config.all.characters 的顺序创建，
 * 重建时只是把缺失的包补在末尾，已有包仍停在原生位置。
 * 这里原地重排，让分包顺序与 packs.js 中 NEW_PACKS 的书写顺序一致。
 */
function reorderCharacterPackMenu() {
	const packList = lib.config?.all?.characters;
	if (!Array.isArray(packList)) return;

	const ordered = Object.keys(NEW_PACKS).filter(packId => packList.includes(packId));
	for (const packId of packList) {
		if (!ordered.includes(packId)) ordered.push(packId);
	}
	packList.splice(0, packList.length, ...ordered);
}

function rebuildCharacterPacks() {
	const assignedPack = new Map();
	const keepPackIds = new Set(Object.keys(NEW_PACKS));
	const stockPackIds = getStockPackIds();
	const snapshot = snapshotAllCharacters();

	const stockCharacterIds = new Set();
	for (const packId of stockPackIds) {
		const pack = lib.characterPack[packId];
		if (!pack) continue;
		for (const id of Object.keys(pack)) {
			stockCharacterIds.add(id);
		}
	}
	for (const id of snapshot.keys()) {
		stockCharacterIds.add(id);
	}

	let missing = 0;
	for (const [packId, packCfg] of Object.entries(NEW_PACKS)) {
		const nextPack = {};
		const nextSort = {};

		lib.translate[`${packId}_character_config`] = packCfg.name;

		for (const [groupId, groupCfg] of Object.entries(packCfg.groups || {})) {
			let list = [];
			if (Array.isArray(groupCfg)) {
				list = groupCfg.slice();
			} else if (groupCfg && Array.isArray(groupCfg.list)) {
				list = groupCfg.list.slice();
			} else {
				console.warn(`[手杀武将] 分组格式错误: ${packId}.${groupId}，应为 { name, list: [...] }`);
				continue;
			}

			// 分组 key 统一成 packId_groupId，避免跨包覆盖同名翻译（如 bingshi/shi 与 sb/shi）
			const sortKey = groupId.startsWith(`${packId}_`) ? groupId : `${packId}_${groupId}`;

			const validList = [];
			for (const id of list) {
				if (!id) continue;
				const info = resolveCharacter(id, snapshot);
				if (!info) {
					missing++;
					console.warn(`[手杀武将] 未找到武将: ${id}（包 ${packId} / 组 ${groupId}）`);
					continue;
				}
				nextPack[id] = info;
				validList.push(id);
				assignedPack.set(id, packId);
			}

			nextSort[sortKey] = validList;
			if (groupCfg && groupCfg.name) {
				lib.translate[sortKey] = groupCfg.name;
			}
		}

		if (lib.characterPack[packId]) {
			replaceInPlace(lib.characterPack[packId], nextPack);
		} else {
			lib.characterPack[packId] = nextPack;
		}

		if (!lib.characterSort) lib.characterSort = {};
		if (lib.characterSort[packId]) {
			replaceInPlace(lib.characterSort[packId], nextSort);
		} else {
			lib.characterSort[packId] = nextSort;
		}

		// 保证分包出现在可选列表（仅运行时，不持久化）
		if (Array.isArray(lib.config.all?.characters) && !lib.config.all.characters.includes(packId)) {
			lib.config.all.characters.push(packId);
		}
	}

	const hiddenPacks = hideOtherStockPacks(stockPackIds, keepPackIds);
	reorderCharacterPackMenu();
	const { allowed, removed } = syncSelectableCharacters(assignedPack, stockCharacterIds, snapshot);

	lastSnapshot = snapshot;
	lastAssignedPack = assignedPack;
	lastStockCharacterIds = stockCharacterIds;

	console.log(
		`[手杀武将] 已重建 ${keepPackIds.size} 个分包，收录 ${assignedPack.size} 名，选将池 ${allowed.size} 名，移除武将 ${removed} 名，隐藏原包 ${hiddenPacks} 个，缺失 id ${missing} 个`
	);
}

function resyncBeforeGame() {
	if (!lastAssignedPack.size) return;
	try {
		applyCharacterCreates();
		syncSelectableCharacters(lastAssignedPack, lastStockCharacterIds, lastSnapshot);
		applyOverrides();
	} catch (e) {
		console.error("[手杀武将] 开局前重新同步失败", e);
	}
}

export default async function () {
	const infoUrl = `${lib.assetURL}extension/手杀武将/info.json`;
	const info = await lib.init.promises.json(infoUrl).catch(() => ({
		name: "手杀武将",
		intro: "重构手杀武将和分包",
		author: "缘阁少阁主",
		diskURL: "",
		forumURL: "",
		version: "1.1.3",
	}));

	return {
		name: info.name || "手杀武将",
		editable: false,
		precontent() {},
		content() {
			// 品质/星级注入要放在 content：precontent 比 lib.rank 赋值更早，那时表还没建
			try {
				const written = applyQualityRank();
				publishStars();
				if (written) console.log(`[手杀武将] 已写入武将品质 ${written} 名`);
				else console.warn("[手杀武将] 品质写入为 0：lib.rank 还没就绪，检查注入时机");
			} catch (e) {
				console.error("[手杀武将] 写入武将品质失败", e);
			}

			// 分包重建与覆盖分离：覆盖抛错不能拖垮分包
			try {
				const created = applyCharacterCreates();
				const skills = applySkillCreates();
				if (created || skills) {
					console.log(`[手杀武将] 已注册新建武将 ${created} 名、技能 ${skills} 个`);
				}
			} catch (e) {
				console.error("[手杀武将] 新建武将/技能注册失败", e);
			}

			try {
				rebuildCharacterPacks();
			} catch (e) {
				console.error("[手杀武将] 重建分包失败", e);
				return;
			}

			try {
				applyOverrides();
			} catch (e) {
				console.error("[手杀武将] 应用覆盖失败（分包已重建）", e);
			}

			lib.onfree.push(resyncBeforeGame);
		},
		config: {},
		package: {
			intro: info.intro || "",
			author: info.author || "",
			diskURL: info.diskURL || "",
			forumURL: info.forumURL || "",
			version: info.version || "1.1.3",
		},
	};
}
