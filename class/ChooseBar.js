/**
 * @fileoverview 选皮肤、选势力页面底部的倒计时进度条
 * 复用斗转抢地主那套 Timebar（进度条美术与选将页一致，见 css/chooseChar.css 的 .dz_timebar_area），
 * 文字里带上剩余秒数（label 传空则不要文字、只留进度条），时间到后触发回调，让页面自动按默认值确认。
 */
import { Timebar } from "./Other.js";

/** 进度条文字：末尾自动带上剩余秒数 */
function barText(label, second) {
	return `${label}（${second}）`;
}

/**
 * @param {HTMLElement} parentNode 进度条挂在哪个页面节点上
 * @param {string} label 进度条文字，秒数会接在后面；传空字符串则只显示进度条、不显示文字
 * @param {number} runtime 总时长，单位毫秒
 * @param {Function} onTimeout 时间到后的回调
 * @returns {{ remove: Function }} 提前结束时记得调 remove() 清掉进度条
 */
export function createCountdownBar(parentNode, label, runtime, onTimeout) {
	let bar = null;
	let tick = null;
	let timeout = null;
	let left = Math.max(1, Math.ceil(runtime / 1000));
	const remove = () => {
		clearInterval(tick);
		clearTimeout(timeout);
		tick = timeout = null;
		if (bar) {
			bar.ele.remove();
			bar = null;
		}
	};
	try {
		bar = new Timebar(label ? barText(label, left) : "", runtime);
		bar.setParentNode(parentNode);
		if (!label) bar.text.hide();
		//Timebar 默认贴在页面底部，这里改成横条正下方
		bar.ele.style.bottom = "auto";
		bar.ele.style.top = "calc(50% + 128px)";
		tick = setInterval(() => {
			left--;
			if (left > 0 && bar && label) bar.text.innerHTML = barText(label, left);
		}, 1000);
		timeout = setTimeout(() => {
			remove();
			if (typeof onTimeout == "function") onTimeout();
		}, runtime);
	} catch (e) { }
	return { remove };
}
