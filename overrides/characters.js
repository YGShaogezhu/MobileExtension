import { lib, get } from "noname";

/**
 * Character 实例上这些字段默认是数组，删掉会导致 arenaReady 读 .length 报错。
 * 覆盖时用空数组清空，不要 delete。
 */
const ARRAY_FIELDS = new Set(["skills", "doubleGroup", "clans", "initFilters", "trashBin", "dieAudios"]);

/**
 * 新建武将（本体没有的 id）
 * 必须在 rebuild 分包前注册；并在 packs.js 对应 list 里写上 id
 * 技能写在 skills.js 的 SKILL_CREATES；翻译写在 translates.js
 *
 * @type {Record<string, {
 *   sex?: string,
 *   group: string,
 *   hp: number,
 *   maxHp?: number,
 *   skills?: string[],
 *   names?: string,
 *   [key: string]: any,
 * }>}
 */
export const CHARACTER_CREATES = {
	pot_zhaoyun: {
		sex: "male",
		group: "shu",
		hp: 4,
		skills: ["potwuyi", "potcuifeng"],
	},
};

/**
 * 覆盖已有武将势力 / 技能列表 / 删除字段等
 * @type {Record<string, { skills?: string[], group?: string, delete?: string[], assign?: Record<string, any> }>}
 */
export const CHARACTER_OVERRIDES = {
	// 神话再临
	xiaoqiao: {
		skills: ["tianxiang", "hongyan"],
	},	
	menghuo: {
		group: "shu",
		skills: ["huoshou", "zaiqi"],
		assign: { doubleGroup: [] },
	},
	zhurong: {
		group: "shu",
		assign: { doubleGroup: [] },
	},
	// 界限突破
	re_caocao:{
		skills: ["new_rejianxiong", "hujia"],
	},
	re_liubei:{
		skills: ["rerende", "jijiang"],
	},
	// 界马超铁骑修改
	re_zhaoyun:{
		skills: ["longdan", "reyajiao"],
	},
	re_lvmeng:{
		skills: ["keji", "qinxue"],
	},
	re_huaxiong:{
		skills: ["reyaowu"],
	},
	re_zhurong: {
		group: "shu",
		assign: { doubleGroup: [] },
	},
	re_menghuo: {
		group: "shu",
		skills: ["huoshou", "rezaiqi"],
		assign: { doubleGroup: [] },
	},
	// 谋攻篇
	sb_menghuo: {
		group: "shu",
		assign: { doubleGroup: [] },
	},
	sb_zhurong: {
		group: "shu",
		assign: { doubleGroup: [] },
	},
	// 一将成名
	yujin: {
		skills: ["jieyue"],
	},
	xin_masu: {
		skills: ["sanyao", "zhiman"],
	},
	gaoshun: {
		skills: ["xianzhen", "jinjiu"],
	},
	caozhang: {
		skills: ["jiangchi", ""],
	},
	re_gongsunzan: {
		skills: ["reqiaomeng", "yicong"],
	},
	liubiao: {
		skills: ["zishou", "zongshi"],
	},
	guohuai: {
		skills: ["jingce"],
	},
	caozhen: {
		skills: ["sidi"]
	},
	chenqun: {
		skills: ["dingpin", "faen"],
	},
	wuyi: {//奔袭技能重写
		skills: ["benxi"],
	},
	zhoucang: {
		skills: ["zhongyong"],
	},
	guyong: {
		skills: ["shenxing", "bingyi"],
	},
	sunxiu: {
		skills: ["yanzhu", "xingxue", "zhaofu"],
	},
	// 界一将成名
	re_guanzhang: {
		skills: ["fuhun"],
	},
	// SP
	re_xugong: {
		group: "wu",
		assign: { doubleGroup: [] },
	},	
	// 国战
	gz_guanyu: {
		assign: {
			hasSkinInGuozhan: false,
		},
	},
	gz_xiahoudun: {
		assign: {
			img: "image/character/re_xiahoudun.jpg",
		},
	},
	gz_sunshangxiang: {
		assign: {
			hasSkinInGuozhan: false,
		},
	},
	gz_zhangliao: {
		assign: {
			img: "image/character/re_zhangliao.jpg",
		},
	},
	gz_machao: {
		assign: {
			img: "image/character/re_machao.jpg",
		},
	},
	gz_huatuo: {
		assign: {
			img: "image/character/re_huatuo.jpg",
		},
	},
	gz_weiyan: {
		assign: {
			img: "image/character/re_weiyan.jpg",
		},
	},
	gz_huangzhong: {
		assign: {
			hasSkinInGuozhan: false,
		},
	},
	gz_xiahouyuan: {
		assign: {
			hasSkinInGuozhan: false,
		},
	},
	gz_dianwei: {
		assign: {
			hasSkinInGuozhan: false,
		},
	},
	gz_re_taishici: {
		assign: {
			img: "image/character/taishici.jpg",
		},
	},
	gz_sunjian: {
		assign: {
			hasSkinInGuozhan: false,
		},
	},
	gz_zhurong: {
		assign: {
			doubleGroup: [],
		},
	},
	gz_menghuo: {
		assign: {
			doubleGroup: [],
		},
	},
	gz_mb_luxun: {
		assign: {
			img: "image/character/luxun.jpg",
		},
	},
	gz_huanggai: {
		assign: {
			img: "image/character/re_huanggai.jpg",
		},
	},
	gz_liaohua: {
		assign: {
			img: "image/character/re_liaohua.jpg",
		},
	},
};

function normalizeCreatedInfo(info) {
	const raw = { ...info };
	if (!Array.isArray(raw.skills)) raw.skills = [];
	else raw.skills = raw.skills.slice();
	if (!Array.isArray(raw.doubleGroup)) raw.doubleGroup = [];
	if (!Array.isArray(raw.clans)) raw.clans = [];
	if (!Array.isArray(raw.initFilters)) raw.initFilters = [];
	if (!Array.isArray(raw.trashBin)) raw.trashBin = [];
	if (!Array.isArray(raw.dieAudios)) raw.dieAudios = [];
	if (raw.maxHp == null && typeof raw.hp === "number") raw.maxHp = raw.hp;
	// 转成 Character 实例，与本体 characterPack 一致
	try {
		if (typeof get.convertedCharacter === "function") {
			return get.convertedCharacter(raw);
		}
	} catch (e) {
		console.warn("[手杀武将] convertedCharacter 失败，回退为普通对象", e);
	}
	return raw;
}

/**
 * 把新建武将写入 lib.character，供 snapshot / packs 收录
 * @returns {number}
 */
export function applyCharacterCreates() {
	let count = 0;
	if (!lib.character) lib.character = {};
	for (const [id, raw] of Object.entries(CHARACTER_CREATES)) {
		lib.character[id] = normalizeCreatedInfo(raw);
		count++;
	}
	return count;
}

function patchCharacter(id, patch) {
	const targets = [];
	if (lib.character[id]) targets.push(lib.character[id]);
	for (const pack of Object.values(lib.characterPack || {})) {
		if (pack?.[id]) targets.push(pack[id]);
	}
	if (!targets.length) {
		console.warn(`[手杀武将] 覆盖武将失败，未找到: ${id}`);
		return;
	}

	for (const info of targets) {
		if (patch.group != null) info.group = patch.group;
		if (Array.isArray(patch.skills)) info.skills = patch.skills.slice();
		if (patch.assign) Object.assign(info, patch.assign);
		if (Array.isArray(patch.delete)) {
			for (const key of patch.delete) {
				if (ARRAY_FIELDS.has(key)) {
					info[key] = [];
				} else {
					delete info[key];
				}
			}
		}
	}
}

/** @returns {number} 成功覆盖的武将数 */
export function applyCharacterOverrides() {
	let count = 0;
	for (const [id, patch] of Object.entries(CHARACTER_OVERRIDES)) {
		patchCharacter(id, patch);
		count++;
	}
	return count;
}
