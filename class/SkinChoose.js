/**
 * @fileoverview 选将后选择皮肤
 * 选完武将、进入对局之前，按千幻聆音的皮肤目录给玩家一次换皮肤的机会。
 * 界面：背景沿用选将页；中间一条与「可选武将」同款的横条（上下居中）。
 * 卡片复用斗转皮肤页面的 Skin 卡，点一张即确认（没有确定按钮）；
 * 没有皮肤时只显示「经典形象」。
 * 横条下面带 3 秒进度条，时间到还没选就用原皮。
 * 注：品质外框、动皮标记（卡片上的「动」字）暂不显示，等千幻的皮肤标签数据补齐后再接。
 */
import { lib, game, ui, get } from "../../../noname.js";
import { createCountdownBar } from "./ChooseBar.js";

/** 等玩家选皮肤的时长 */
const WAIT_TIME = 15000;

/** 配置开关 */
function enabled() {
	return !!lib.config["extension_斗转星移_chooseSkinAfterSelect"];
}

/** 千幻皮肤目录（跟斗转「千幻皮肤目录」设置一致） */
function skinDir() {
	return lib.config["extension_斗转星移_qianhuanSkinDir"] || "sanguoskin";
}

const IMAGE_EXT = [".jpg", ".jpeg", ".png", ".gif", ".webp"];

/** 判断皮肤图片是否存在（千幻的同步探测，失败当不存在） */
function imageExists(file) {
	try {
		if (!game.thunderFileExist) return true;
		return !!game.thunderFileExist((lib.assetURL || "") + `extension/千幻聆音/${skinDir()}/${file}`);
	} catch (e) {
		return false;
	}
}

/**
 * 读取武将皮肤，规则与斗转皮肤页面一致：
 * 千幻皮肤列表 + 只有语音目录的皮肤 + 十周年动皮
 * 千幻的皮肤列表会过滤掉「同名双形态/变身形态」的从属形态（如狂志吞天2/3）。
 * 这些形态靠对局条件触发，选皮肤时不能直接选，所以列表里只保留基础皮这一张卡。
 * @param {string} id 武将ID
 * @returns {Promise<string[]>} 皮肤文件名数组
 */
function getSkinList(id) {
	return new Promise(resolve => {
		let done = false;
		let result = [];
		let finish = list => {
			if (done) return;
			done = true;
			//同名不同后缀（.jpg / .png …）只保留一张，避免同一个皮肤显示两遍
			let seen = {};
			let unique = [];
			for (let file of list || []) {
				let base = String(file).replace(/\.[^.]+$/, "");
				if (seen[base]) continue;
				seen[base] = true;
				unique.push(file);
			}
			//同名双形态的从属形态（狂志吞天2/3、倚星折月2）只保留基础皮
			resolve(dzxy.filterTwinFormSkins ? dzxy.filterTwinFormSkins(id, unique) : unique);
		};
		let pending = 2;
		let check = () => {
			if (--pending <= 0) finish(result);
		};
		//皮肤列表
		try {
			if (game.qhly_getSkinList) {
				game.qhly_getSkinList(id, (ok, list) => {
					for (let file of list || []) result.push(file);
					check();
				}, true, true);
			} else {
				game.getFileList(`extension/千幻聆音/${skinDir()}/${id}`, (folders, files) => {
					for (let file of files || []) {
						let index = file.lastIndexOf(".");
						if (index > 0 && IMAGE_EXT.includes(file.slice(index).toLowerCase())) result.push(file);
					}
					check();
				}, () => check());
			}
		} catch (e) {
			check();
		}
		//只有语音、没有立绘文件的皮肤
		try {
			game.getFileList(`extension/千幻聆音/sanguoaudio/${id}`, folders => {
				for (let name of folders || []) {
					if (result.some(file => file.slice(0, name.length + 1) === name + ".")) continue;
					if (imageExists(`${id}/${name}.jpg`)) result.push(name + ".jpg");
				}
				check();
			}, () => check());
		} catch (e) {
			check();
		}
		//十周年动皮（只有图存在时才补，避免空卡）
		//注意：同名 2/3 等从属形态只能靠对局条件触发，这里要再次排除，避免被补回列表
		try {
			if (window.decadeUI && decadeUI.dynamicSkin && decadeUI.dynamicSkin[id]) {
				for (let key of Object.keys(decadeUI.dynamicSkin[id])) {
					if (result.some(file => file.slice(0, key.length + 1) === key + ".")) continue;
					if (game.qhly_isFormSkin && game.qhly_isFormSkin(id, key)) continue;
					if (game.qhly_isTwinFormSkin && game.qhly_isTwinFormSkin(id, key)) continue;
					if (imageExists(`${id}/${key}.jpg`)) result.push(key + ".jpg");
				}
			}
		} catch (e) { }
		//兜底：千幻没回调时别把对局卡住
		setTimeout(() => finish(result), 3000);
	});
}

/** 皮肤是否未获得 */
function isSkinLocked(id, file) {
	try {
		if (!file || !game.qhly_skinLock) return false;
		return !!game.qhly_skinLock(id, file);
	} catch (e) {
		return false;
	}
}

/**
 * 应用皮肤
 * @param {string} id 武将ID
 * @param {string|null} file 皮肤文件名；空表示经典形象
 */
function applySkin(id, file) {
	//先同步写配置，保证紧接着的 init 能读到；千幻自己的异步流程随后会再刷新语音
	try {
		if (!lib.config.qhly_skinset) lib.config.qhly_skinset = {};
		if (!lib.config.qhly_skinset.skin) lib.config.qhly_skinset.skin = {};
		if (file) lib.config.qhly_skinset.skin[id] = file;
		else delete lib.config.qhly_skinset.skin[id];
	} catch (e) { }
	try {
		if (game.qhly_setCurrentSkin) game.qhly_setCurrentSkin(id, file || null, null, true);
		else if (game.qhlySyncConfig) game.qhlySyncConfig();
	} catch (e) { }
}

/**
 * 给单个武将弹皮肤选择页
 * @param {string} id 武将ID
 * @returns {Promise<void>}
 */
function chooseSkinForChar(id) {
	return getSkinList(id).then(skins => new Promise(resolve => {
		let bigBg = null;
		let done = false;
		let current = null;
		let countdown = null;
		//选完即确认：apply 为 true 时应用 file 并进对局
		let finish = (apply, file) => {
			if (done) return;
			done = true;
			if (countdown) countdown.remove();
			if (apply && file !== current) applySkin(id, file);
			if (bigBg) bigBg.remove();
			resolve();
		};
		try {
			current = game.qhly_getSkin ? game.qhly_getSkin(id) : null;

			bigBg = dzxy.create.bigBg(document.body, "image/chooseCharacter/ol_bg.jpg");
			bigBg.style.zIndex = "20";

			//可选武将样式的横条，整体上下居中
			let strip = ui.create.div(".dz_game_sel_chr_listx", bigBg);
			strip.style.top = "50%";
			strip.style.transform = "translate(-50%, -50%)";
			ui.create.div(".list_header.dz-text-shadow-ss", "选择皮肤", strip);
			let listEle = ui.create.div(".dz_game_sel_chr_list", strip);
			listEle.style.overflowX = "auto";
			listEle.style.overflowY = "hidden";
			let content = ui.create.div(".sle_content", listEle);
			content.style.display = "flex";
			content.style.flexDirection = "row";
			content.style.flexWrap = "nowrap";
			content.style.alignItems = "center";
			//居中交给 centerSelListFit：本体的 div 默认 position:absolute，margin:0 auto 不管用
			content.style.justifyContent = "flex-start";
			try { dzxy.scroll_lr(listEle, 70); } catch (e) { }

			//卡片：点一下就是确认
			let buildCard = (Skin, file) => {
				let skin = new Skin(id, file || "经典形象", false);
				skin.setParentNode(content);
				skin.ele.style.margin = "0 12px";
				let locked = isSkinLocked(id, file);
				if (locked) {
					ui.create.div(".dz-skin-lock", "暂未获得", skin.ele);
				} else {
					skin.setClick(() => finish(true, file));
				}
				if (file && file === current) skin.ele.classList.add("dz-selected");
			};

			import("./Char_skin.js").then(({ Skin }) => {
				for (let file of skins) buildCard(Skin, file);
				//默认皮肤放最后
				buildCard(Skin, null);
				//卡片建好后居中（放不下时从头排、可横向滚动）
				if (dzxy.centerSelListFit) dzxy.centerSelListFit(strip);
			}).then(() => {
				if (done) return;
				//返回 = 不换皮肤直接进对局
				dzxy.create.back(bigBg, () => finish(false));
				//到时间还没选就用原皮（只显示进度条，不带文字提示）
				countdown = createCountdownBar(bigBg, "", WAIT_TIME, () => finish(true, null));
			}).catch(() => {
				finish(false);
			});
		} catch (e) {
			finish(false);
		}
	})).catch(() => { });
}

/**
 * 选将后按顺序给每个选中的武将选皮肤
 * @param {string[]} ids 武将ID列表
 * @returns {Promise<void>}
 */
export async function chooseSkinAfterSelect(ids) {
	if (!enabled()) return;
	// if (!game.hasExtension || !game.hasExtension("千幻聆音")) return;
	let list = (ids || []).filter(Boolean);
	for (let id of list) {
		await chooseSkinForChar(id);
	}
}
