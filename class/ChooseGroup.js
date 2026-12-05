/**
 * @fileoverview 选皮肤之后选势力
 * 身份场原本要等进对局、武将近场之后才弹「请选择你的势力」，
 * 这里把它挪到斗转的选将页里：选完皮肤后判断本地玩家的武将需不需要选势力，
 * 不需要就整段跳过；需要时优先调十周年UI的「选择国籍」窗口，
 * 十周年UI没装再退回斗转自己的横条页（3 秒不选默认第一个）。
 * 选好的结果挂到 dzxy._presetGroup 上，由 ChooseChar_mod 的局内步骤取走并跳过原有弹窗。
 */
import { lib, game, ui, get } from "../../../noname.js";
import { createCountdownBar } from "./ChooseBar.js";

/** 等玩家选势力的时长 */
const WAIT_TIME = 3000;

/** 配置开关（和「选将后选择皮肤」共用一个开关） */
function enabled() {
	return !!lib.config["extension_斗转星移_chooseSkinAfterSelect"];
}

/** 只有斗转接管了选将流程的身份场才有「局内选势力」这一步可以搬 */
function supported() {
	return lib.config.mode == "identity";
}

/**
 * 本地玩家的武将需要选哪些势力，判定与 ChooseChar_mod 里身份场的选将步骤一致
 * @param {string} id 武将ID
 * @returns {{ type: string, groups: string[] }|null} type 为 double（双势力）/ kami（神将选势力）
 */
export function getGroupOptions(id) {
	if (!id) return null;
	try {
		const double = get.is.double(id, true);
		if (double && double.length > 1) {
			return { type: "double", groups: double.slice() };
		}
		const char = lib.character[id];
		if (char && char.group == "shen" && !char.hasHiddenSkill && get.config("choose_group")) {
			const groups = lib.group.slice();
			groups.remove("shen");
			if (groups.length > 1) return { type: "kami", groups };
		}
	} catch (e) { }
	return null;
}

/**
 * 弹选势力页面：十周年UI在就交给它，否则用斗转自己的横条页
 * @param {string} id 武将ID
 * @param {{ type: string, groups: string[] }} options
 * @returns {Promise<string>} 选中的势力
 */
async function chooseGroupForChar(id, options) {
	const group = await chooseGroupWithDecadeUI(options);
	if (group) return group;
	return chooseGroupWithOwnPage(options);
}

/**
 * 调十周年UI的「选择国籍」窗口
 * @param {{ type: string, groups: string[] }} options
 * @returns {Promise<string|null>} 十周年UI没装或没选成时返回 null
 */
async function chooseGroupWithDecadeUI(options) {
	const decade = typeof window == "undefined" ? null : window.decadeUI;
	if (typeof decade?.chooseGroup != "function") return null;
	const isShen = options.type == "kami";
	try {
		return await decade.chooseGroup(options.groups, {
			title: "选择国籍",
			prompt: isShen ? "神武将，请选择你要变成的势力" : "请选择你要变成的势力",
			isShen,
			// 压在选将页（zIndex 8）上面
			zIndex: 30,
		});
	} catch (e) {
		return null;
	}
}

/**
 * 斗转自己的横条选势力页，十周年UI不可用时兜底
 * @param {{ type: string, groups: string[] }} options
 * @returns {Promise<string>} 选中的势力
 */
function chooseGroupWithOwnPage(options) {
	return new Promise(resolve => {
		let bigBg = null;
		let countdown = null;
		let done = false;
		const finish = group => {
			if (done) return;
			done = true;
			if (countdown) countdown.remove();
			if (bigBg) bigBg.remove();
			resolve(group || options.groups[0]);
		};
		try {
			bigBg = dzxy.create.bigBg(document.body, "image/chooseCharacter/ol_bg.jpg");
			bigBg.style.zIndex = "21";

			//可选武将样式的横条，整体上下居中
			const strip = ui.create.div(".dz_game_sel_chr_listx", bigBg);
			strip.style.top = "50%";
			strip.style.transform = "translate(-50%, -50%)";
			ui.create.div(".list_header.dz-text-shadow-ss", "选择势力", strip);
			const listEle = ui.create.div(".dz_game_sel_chr_list", strip);
			listEle.style.overflowX = "auto";
			listEle.style.overflowY = "hidden";
			const content = ui.create.div(".sle_content", listEle);
			content.style.display = "flex";
			content.style.flexDirection = "row";
			content.style.flexWrap = "nowrap";
			content.style.alignItems = "center";
			//居中交给 centerSelListFit
			content.style.justifyContent = "flex-start";
			try { dzxy.scroll_lr(listEle, 70); } catch (e) { }

			for (const group of options.groups) {
				const card = ui.create.div(".dz-group-card", content);
				const img = ui.create.div(".dz-group-card-img", card);
				img.style.backgroundImage = `url("${lib.assetURL}image/card/group_${group}.png")`;
				ui.create.div(".dz-group-card-name", get.translation(group), card);
				card.addEventListener("click", () => finish(group));
			}
			if (dzxy.centerSelListFit) dzxy.centerSelListFit(strip);

			//3 秒不选就当第一个势力
			countdown = createCountdownBar(bigBg, "未选择将默认第一个势力", WAIT_TIME, () => finish(options.groups[0]));
		} catch (e) {
			finish();
		}
	});
}

/**
 * 选皮肤之后按需给本地玩家的武将选势力
 * 只有第一个武将会问（和局内一致：event.choosed[0]）
 * @param {string[]} ids 武将ID列表
 * @returns {Promise<void>}
 */
export async function chooseGroupAfterSelect(ids) {
	dzxy._presetGroup = null;
	if (!enabled() || !supported()) return;
	const id = (ids || [])[0];
	const options = getGroupOptions(id);
	if (!options) return;
	const group = await chooseGroupForChar(id, options);
	if (!group) return;
	dzxy._presetGroup = { name: id, group, type: options.type };
}

/** 局内步骤用：这个武将在选将页面是不是已经选好势力了 */
dzxy.hasPresetGroup = function (name) {
	const preset = dzxy._presetGroup;
	return !!preset && preset.name == name;
};

/** 局内步骤用：取走选将页面选好的势力，名字对不上就返回 null */
dzxy.takePresetGroup = function (name) {
	const preset = dzxy._presetGroup;
	if (!preset || preset.name != name) return null;
	dzxy._presetGroup = null;
	return preset;
};
