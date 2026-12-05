// image/wujiang/ 下每张图的原始像素尺寸。元素占位按它 × 缩放算，
// 文件名就是键名（改图后尺寸变了要同步这里）
const SPRITE_SIZE = {
	warr_info_bg: [840, 207],
	officalui_icon_10: [240, 240],
	offical_dayuanshuai: [106, 35],
	warr_arr_official: [75, 48],
	jl_bar_fg: [377, 23],
	jianghun: [88, 88],
	warr_info_dec: [85, 228],
	biaojibeijing: [197, 64],
	search_btn: [177, 64],
	wujiangback: [214, 132],
	pub_corner_bg: [214, 134],
	btn_lvl1_1: [248, 141],
	btn_lvl1_2: [248, 141],
	btn_lvl2_1: [240, 116],
	btn_lvl2_2: [240, 116],
	tag_hot: [100, 78],
	clt_lvl3_btn_off: [159, 129],
	clt_lvl3_btn_fg: [159, 129],
	clt_lvl3_btn2_bg: [233, 128],
	clt_lvl3_btn2_fg: [233, 128],
	dj_star_light: [28, 28],
	dj_star_gray: [28, 28],
	clt_menu_bg: [604, 107],
	clt_menu_warr: [93, 80],
	clt_menu_read: [93, 80],
	clt_menu_skin: [93, 80],
	clt_menu_ban: [93, 80],
	clt_menu_decompose: [93, 80],
	pubbtn_menu: [53, 53],
	clt_check: [74, 74],
};

// 设计画布，所有坐标都写在这个空间里（和原版 如真似幻 的 ppw/pph 基准一致）
export const DESIGN_W = 1103;
export const DESIGN_H = 514;

// ---- 设计尺寸常量 ----
const CARD_DS = 0.7; // 卡片整体缩放
const CARD_W_D = 176 * CARD_DS;
const CARD_H_D = 234 * CARD_DS;
const GRID_X = 247;
const GRID_Y = 81;
const CARD_GAP_X_D = 179;
const CARD_GAP_Y_D = 196;
const CARD_COLS = 4;
const STAR_ALL_GRAY = false; // false = 按星级点亮（4 星卡 4 颗亮、5 星卡 5 颗亮）；true 则全部显示为灰星
const CARD_TOP_ROOM = 0.11; // 卡片顶部预留（占卡高），给露头溢出的部分留地方（手杀露头会高出卡顶 10.5%）
const HEADER_H_D = 34; // 分组标题行高（“包名·分组名武将组 (n/m)”那一行）

// 左侧：热门/全部 用 btn_lvl1_*（248x141），武将包用 btn_lvl2_*（240x116），纵向紧挨着
const TAB_DS = 0.6;
// 普通态按钮左侧有 19px 透明边，抵消后可见边框贴住窗口左边缘。
const TAB_LEFT_INSET_D = 19 * TAB_DS;
const TAB_ART_TOP = 100; // 热门可见美术的顶部（设计坐标）
const TAB_GAP_D = 0; // 相邻按钮可见美术之间的缝
const TAB_W_D = 248 * TAB_DS;
const TAB_H_D = 141 * TAB_DS;
const PACK_W_D = 240 * TAB_DS;
const PACK_H_D = 116 * TAB_DS;
// 排间距要用「不透明像素」的范围，不能用图片整尺寸：图里还有透明边。
// 一级按钮保留外缘；武将包普通态主体 y=18..96，选中态 y=18..102。
const ART1_W_D = 214 * TAB_DS;
const ART1_H_D = 109 * TAB_DS;
const ART1_OY_D = 16 * TAB_DS; // 不透明区相对图片左上角的偏移
const ART2_H_D = 86 * TAB_DS; // 行距容纳选中态外光，普通态之间只留窄缝
const ART2_OY_D = 18 * TAB_DS;
// 热门/全部字号稍大，武将包名称更紧凑；均随按钮缩放。
const TAB_FONT_D = 18 * (TAB_DS / 0.6);
const PACK_FONT_D = 16 * (TAB_DS / 0.6);
const TAB_FONT_SMALL_D = 11 * (TAB_DS / 0.6);

// 右侧分类按钮：贴图都是 image/wujiang 下的单张图，按元素尺寸从整图里取一块拉伸绘制。
const FACTION_CX = 950; // 右栏水平锚点（越大越靠右）
const FACTION_TOP = 95;
const FACTION_W_D = 150; // 右栏宽度（按钮在其中居中）
// 右栏左边界（设计坐标）= 950 - 150/2 = 875。武将网格必须在这条线之前收住，
// 否则第 4 列会被右栏的半透明按钮压住（网格右边界原来写死 939，已经越过这条线）
const FACTION_LEFT_D = FACTION_CX - FACTION_W_D / 2;
const GRID_RIGHT_GAP_D = 8; // 第 4 列右边缘与右栏之间留的设计间距
const FACTION_GAP_D = 14; // 相邻按钮之间的空隙
// 新版独立素材：统一保留普通态的下缘阴影和选中态的金色外光。
// 两态共用窗口，切换时按钮、圆槽及文字不会跳动。
const FACTION_ICON_CROP = { x: 7, y: 15, w: 216, h: 101 };
const FACTION_ICON_W_D = 150; // 高度按素材裁剪比例计算
// 无灯按钮保持原素材的窄版比例，两态共用窗口，保留金色外光。
const FACTION_TEXT_CROP = { x: 0, y: 10, w: 159, h: 108 };
const FACTION_TEXT_W_D = 110;
const FACTION_TEXT_H_D = FACTION_TEXT_W_D * FACTION_TEXT_CROP.h / FACTION_TEXT_CROP.w;
// 两态圆槽中心均以新 PNG 的原始像素坐标定位。
const FACTION_SOCKET_PX = { cx: 169, cy: 64, d: 61 };
const FACTION_ICON_D = 1.1; // 补偿灯图自带的透明边，让发光圆环贴近槽内沿，露出金属外框
const FACTION_COUNT_PX = { cx: 84, cy: 64, w: 100, h: 32, font: 22 };


function px(n) {
	return Math.round(n * 100) / 100;
}

function div(cls, parent) {
	const el = document.createElement('div');
	if (cls) el.className = cls;
	if (parent) parent.appendChild(el);
	return el;
}

// 精灵元素上不能直接写 textContent（旋转帧内部的子节点会被冲掉），统一用 span 追加
function setLabel(el, text, cls) {
	const span = document.createElement('span');
	if (cls) span.className = cls;
	span.textContent = text;
	el.appendChild(span);
	return span;
}

/**
 * 渲染武将页面。
 * cfg: {
 *   root, spriteBase, bgURL,
 *   header: {force, hun},
 *   banLabel,
 *   allCount,
 *   packs: [{id, name}],
 *   factions: [{id, name, n, total}],
 *   chars: [{id, name, faction, secgroup, avatar, stars, maxStars, banned}],
 *   menuItems: [{id, name, frame}],
 *   on: {back, search, ban, menuAction, pack, faction, char, scrollBottom}
 * }
 *
 * 尺寸/位置策略：元素尺寸取 min(SX, SY)，横向位置按 SX、纵向位置按 SY，
 * 这样宽度铺满的同时，多出来的高度会分给行距和滚动区域，不会出现上下留空，也不会拉伸美术。
 */
export function mountWujiang(cfg) {
	const root = cfg.root;
	root.innerHTML = '';
	root.className = 'wj-screen';

	const bg = div('wj-bg', root);
	if (cfg.bgURL) bg.style.backgroundImage = `url("${cfg.bgURL}")`;

	const stage = div('wj-stage', root);

	let M = { W: DESIGN_W, H: DESIGN_H, SX: 1, SY: 1, S: 1 };

	// 视口 API 使用屏幕 CSS 像素，root.clientWidth 使用 body 缩放前的布局像素，不能混着取最小值。
	function viewportSize() {
		const docEl = document.documentElement;
		let w = window.innerWidth || (docEl && docEl.clientWidth) || DESIGN_W;
		let h = window.innerHeight || (docEl && docEl.clientHeight) || DESIGN_H;
		if (docEl) {
			if (docEl.clientWidth) w = Math.min(w, docEl.clientWidth);
			if (docEl.clientHeight) h = Math.min(h, docEl.clientHeight);
		}
		const vv = window.visualViewport;
		if (vv) {
			if (vv.width) w = Math.min(w, vv.width);
			if (vv.height) h = Math.min(h, vv.height);
		}
		// 实测容器的渲染/布局比例，兼容游戏的 body transform 和 CSS zoom。
		// 首次挂载尚无尺寸时，由调用方提供游戏缩放值，避免依赖 window.game。
		const configured = Number(cfg.getDocumentZoom && cfg.getDocumentZoom());
		const fallback = Number.isFinite(configured) && configured > 0 ? configured : 1;
		// 皮肤切换等扩展会重写 HTMLElement.getBoundingClientRect，把结果除以 DPR。
		// 必须从 Element 层测量实际渲染尺寸，否则 PC 的 150% 显示缩放会被补偿放大一次。
		const rect = Element.prototype.getBoundingClientRect.call(root);
		// clientWidth 会取整；用计算样式的小数尺寸，避免多次旋转/缩放后误差累积。
		const rootStyle = window.getComputedStyle(root);
		const layoutW = parseFloat(rootStyle.width) || root.clientWidth;
		const layoutH = parseFloat(rootStyle.height) || root.clientHeight;
		const measuredX = layoutW > 0 ? rect.width / layoutW : 0;
		const measuredY = layoutH > 0 ? rect.height / layoutH : 0;
		const sx = Number.isFinite(measuredX) && measuredX > 0 ? measuredX : fallback;
		const sy = Number.isFinite(measuredY) && measuredY > 0 ? measuredY : fallback;
		return { w: w / sx, h: h / sy, viewportW: w, viewportH: h };
	}

	// 左侧长框删掉后，左边空出一条，整组左移它的宽度补上
	const LEFT_TRIM = 56;
	const LX = v => (v - LEFT_TRIM) * M.SX; // 横向位置（左侧锚定）
	const TY = v => v * M.SY; // 纵向位置
	const Z = v => v * M.S; // 尺寸
	// 大窗口使用官方参考图的三栏比例；小窗口保留原来的紧凑布局。
	const panelScale = () => M.large ? 4 / 3 : 1;
	const P = v => Z(v) * panelScale();
	const factionScale = () => M.large ? 1.2 : 1;
	const factionTop = () => TY(M.large ? 122 : FACTION_TOP);
	const factionGap = () => M.large ? 0 : TY(FACTION_GAP_D);
	const RX = v => M.W - (DESIGN_W - v) * M.SX; // 右对齐：设计坐标 v 的右边界落在视口右侧

	// 把 image/wujiang/<name>.png 画到 el 上。ds 是相对图片原始像素的缩放，
	// crop 可以只取整图里的一块（默认整张）；元素占位 = crop 尺寸 × ds × M.S
	function applySprite(el, name, ds, crop) {
		const size = SPRITE_SIZE[name];
		if (!size) return el;
		const box = crop || { x: 0, y: 0, w: size[0], h: size[1] };
		const s = ds * M.S;
		el.classList.add('wj-sprite');
		el.style.width = `${px(box.w * s)}px`;
		el.style.height = `${px(box.h * s)}px`;
		el.style.backgroundImage = 'none';
		el.style.overflow = 'hidden';
		let inner = el.querySelector(':scope > .wj-img');
		if (!inner) {
			inner = document.createElement('div');
			inner.className = 'wj-img';
			el.insertBefore(inner, el.firstChild);
		}
		inner.style.position = 'absolute';
		inner.style.left = '0px';
		inner.style.top = '0px';
		inner.style.width = `${px(box.w * s)}px`;
		inner.style.height = `${px(box.h * s)}px`;
		inner.style.backgroundImage = `url("${cfg.spriteBase}${name}.png")`;
		inner.style.backgroundRepeat = 'no-repeat';
		inner.style.backgroundSize = `${px(size[0] * s)}px ${px(size[1] * s)}px`;
		inner.style.backgroundPosition = `${px(-box.x * s)}px ${px(-box.y * s)}px`;
		return el;
	}

	// 需要随窗口尺寸重算的元素
	const items = [];
	function reg(el, layout) {
		items.push({ el, layout });
		return el;
	}

	function place(el, left, top, width, height) {
		el.style.position = 'absolute';
		el.style.left = `${px(left)}px`;
		el.style.top = `${px(top)}px`;
		if (width !== undefined) el.style.width = `${px(width)}px`;
		if (height !== undefined) el.style.height = `${px(height)}px`;
	}

	// ---------------- 顶部信息栏 ----------------
	const header = div('wj-header', stage);
	const headerInner = [];
	reg(header, () => {
		place(header, 0, TY(-1), Z(840 * 0.68), Z(207 * 0.68));
		applySprite(header, 'warr_info_bg', 0.68);
		header.style.transformOrigin = '0 0';
		header.style.transform = M.large ? 'scale(1.18)' : 'none';
		// 挂珠延伸到信息栏下方；底图仍由内部 .wj-img 绘制，容器不能裁掉挂件。
		header.style.overflow = 'visible';
	});

	function headerEl(name, dx, dy, ds) {
		const el = div('wj-el', header);
		reg(el, () => {
			place(el, Z(dx), Z(dy));
			applySprite(el, name, ds);
		});
		return el;
	}
	headerEl('officalui_icon_10', 9, 8, 0.34);
	headerEl('offical_dayuanshuai', 99, 6, 0.82);
	headerEl('warr_arr_official', 224, 4, 0.68);
	const forceBar = headerEl('jl_bar_fg', 276, 8, 0.67);
	const forceText = div('wj-text wj-force-text', forceBar);
	forceText.textContent = (cfg.header && cfg.header.force) || '';
	reg(forceText, () => { forceText.style.fontSize = M.large ? `${px(Z(16))}px` : ''; });
	headerEl('jianghun', 100, 27, 0.68);
	const hunNum = div('wj-text wj-hun-num', header);
	hunNum.textContent = cfg.header && cfg.header.hun !== undefined ? cfg.header.hun : '';
	reg(hunNum, () => {
		place(hunNum, Z(86), Z(87), Z(88));
		hunNum.style.fontSize = M.large ? `${px(Z(12))}px` : '';
	});
	headerEl('warr_info_dec', 127, 95, 0.68);

	// ---------------- 右上角：禁将设置 / 搜索 / 返回 ----------------
	{
		const ban = div('wj-btn', stage);
		reg(ban, () => {
			const ds = M.large ? 0.85 : 0.6;
			const w = Z(197 * ds);
			place(ban, RX(788) - w / 2, TY(6), w, Z(64 * ds));
			applySprite(ban, 'biaojibeijing', ds);
			label.style.fontSize = M.large ? `${px(Z(18))}px` : '';
		});
		const label = div('wj-btn-ban-label', ban);
		label.textContent = cfg.banLabel || '禁将设置';
		ban.addEventListener('click', () => cfg.on && cfg.on.ban && cfg.on.ban());
	}
	{
		const btn = div('wj-btn', stage);
		reg(btn, () => {
			const ds = M.large ? 0.85 : 0.6;
			const w = Z(177 * ds);
			place(btn, RX(M.large ? 945 : 912) - w / 2, TY(6), w, Z(64 * ds));
			applySprite(btn, 'search_btn', ds);
			searchLabel.style.fontSize = M.large ? `${px(Z(18))}px` : '';
			searchLabel.style.paddingLeft = M.large ? `${px(Z(14))}px` : '';
		});
		// search_btn 这张图本身就烘了一个“搜索”字样，会和布局画的标题叠成两个，盖一块同色底板只留标题
		const mask = div('wj-search-mask', btn);
		reg(mask, () => {
			const ds = M.large ? 0.85 : 0.6;
			place(mask, Z(25 * ds), Z(19 * ds), Z(58 * ds), Z(26 * ds));
		});
		const searchLabel = div('wj-search-label', btn);
		searchLabel.textContent = '搜索';
		btn.addEventListener('click', () => cfg.on && cfg.on.search && cfg.on.search());
	}
	{
		const btn = div('wj-btn', stage);
		reg(btn, () => {
			// wujiangback 是 214x132，右边 44px 是一块装饰尾巴，会顶出屏幕边缘像多出来的一块，
			// 所以只取左边 170px 的按钮本体（左边界保持原位，画面其它元素不动）
			const w = Z(170 * 0.75);
			place(btn, RX(1095) - Z(214 * 0.375), TY(-13), w, Z(132 * 0.75));
			applySprite(btn, 'wujiangback', 0.75, { x: 0, y: 0, w: 170, h: 132 });
		});
		btn.addEventListener('click', () => cfg.on && cfg.on.back && cfg.on.back());
	}

	// ---------------- 左侧：热门 / 全部 / 武将包 ----------------
	// 热门和全部用 btn_lvl1_*（金色选中 / 暗色未选中），武将包用 btn_lvl2_*
	let activeTab = 'hot';

	const STEP1_D = ART1_H_D + TAB_GAP_D;
	const STEP2_D = ART2_H_D + TAB_GAP_D;
	// 元素顶部 = 美术顶部 - 裁剪偏移
	const tabArtTop = () => TY(M.large ? 122 : TAB_ART_TOP);
	const tabTop = () => tabArtTop() - P(ART1_OY_D);
	const allTop = () => tabArtTop() + P(STEP1_D) - P(ART1_OY_D);
	const packsTop = () => tabArtTop() + P(STEP1_D * 2);

	// 双层：off=暗色、on=金色，靠 CSS class 切透明度，避免切换贴图时闪一下
	function tabLayers(parent) {
		return {
			off: div('wj-layer wj-layer-off', parent),
			on: div('wj-layer wj-layer-on', parent),
		};
	}

	const hot = div('wj-tab active', stage);
	const hotLayers = tabLayers(hot);
	reg(hot, () => {
		place(hot, -P(TAB_LEFT_INSET_D), tabTop(), P(TAB_W_D), P(TAB_H_D));
		hot.style.fontSize = `${px(Z(TAB_FONT_D))}px`;
		applySprite(hotLayers.off, 'btn_lvl1_1', TAB_DS * panelScale());
		applySprite(hotLayers.on, 'btn_lvl1_2', TAB_DS * panelScale());
	});
	setLabel(hot, '热门', 'wj-tab-label');

	const hotTag = div('wj-hot-tag', hot);
	reg(hotTag, () => {
		// 以按钮素材的可见左上角为锚点，随按钮一起移动、缩放。
		place(hotTag, P((TAB_W_D - ART1_W_D) / 2), P(ART1_OY_D));
		applySprite(hotTag, 'tag_hot', TAB_DS * panelScale());
	});

	const all = div('wj-tab', stage);
	const allLayers = tabLayers(all);
	reg(all, () => {
		place(all, -P(TAB_LEFT_INSET_D), allTop(), P(TAB_W_D), P(TAB_H_D));
		all.style.fontSize = `${px(Z(TAB_FONT_D))}px`;
		allCount.style.fontSize = `${px(Z(TAB_FONT_SMALL_D))}px`;
		applySprite(allLayers.off, 'btn_lvl1_1', TAB_DS * panelScale());
		applySprite(allLayers.on, 'btn_lvl1_2', TAB_DS * panelScale());
	});
	setLabel(all, '全部', 'wj-tab-label');
	const allCount = div('wj-tab-count', all);
	allCount.textContent = cfg.allCount || '';

	const packsBox = div('wj-packs', stage);
	reg(packsBox, () => {
		const top = packsTop();
		place(packsBox, -P(TAB_LEFT_INSET_D), top, P(PACK_W_D), Math.max(P(PACK_H_D), M.H - top - TY(6)));
	});

	const packEls = [];
	(cfg.packs || []).forEach((pack, i) => {
		const el = div('wj-tab', packsBox);
		reg(el, () => {
			place(el, 0, P(STEP2_D * i) - P(ART2_OY_D), P(PACK_W_D), P(PACK_H_D));
			el.style.fontSize = `${px(Z(PACK_FONT_D) * (M.large ? 1.12 : 1))}px`;
			applySprite(el, activeTab === 'pack' && activePack === pack.id ? 'btn_lvl2_2' : 'btn_lvl2_1', TAB_DS * panelScale());
		});
		setLabel(el, pack.name, 'wj-tab-label');
		el.addEventListener('click', () => cfg.on && cfg.on.pack && cfg.on.pack(pack.id, el));
		packEls.push({ id: pack.id, el });
	});

	let activePack = null;
	function setActiveTab(kind, id) {
		const packChanged = activePack !== (kind === 'pack' ? id : null);
		activeTab = kind;
		activePack = kind === 'pack' ? id : null;
		hot.classList.toggle('active', kind === 'hot');
		all.classList.toggle('active', kind === 'all');
		for (const p of packEls) p.el.classList.toggle('active', kind === 'pack' && p.id === id);
		// 武将包是高亮贴图切换，需要在包变化时重画一次
		if (packChanged) relayout();
	}
	hot.addEventListener('click', () => {
		setActiveTab('hot');
		cfg.on && cfg.on.pack && cfg.on.pack('hot', hot);
	});
	all.addEventListener('click', () => {
		setActiveTab('all');
		cfg.on && cfg.on.pack && cfg.on.pack('all', all);
	});

	// ---------------- 右侧势力 / 分类 ----------------
	// 显示 4 个完整按钮，再露出第 5 个的顶部，提示还可以滚动。
	const FACT_VISIBLE = 4.3;
	const factionsBox = div('wj-factions', stage);
	const factionsInner = div('wj-factions-inner', factionsBox);
	factionsInner.style.position = 'relative';
	factionsInner.style.width = '100%';

	let factionEls = [];
	let factionList = [];
	reg(factionsBox, () => {
		const w = Z(FACTION_W_D) * factionScale();
		const top = factionTop();
		// 可视高度由 layoutFactions 按按钮实际高度计算。
		place(factionsBox, RX(M.large ? 985 : FACTION_CX) - w / 2, top, w);
		layoutFactions();
	});

	function renderFactions(list) {
		factionList = list || [];
		for (const f of factionEls) {
			if (f.el.parentNode) f.el.parentNode.removeChild(f.el);
			const idx = items.findIndex(i => i.el === f.el);
			if (idx >= 0) items.splice(idx, 1);
		}
		factionEls = factionList.map(f => {
			const el = div('wj-faction', factionsInner);
			const item = { id: f.id, el, data: f };
			// 每个按钮底下垫一层贴图（拉伸在这一层做，文字不受影响）
			const layer = div('wj-faction-bg', el);
			item.layer = layer;
			if (f.icon) {
				el.classList.add('icon-btn');
				el.title = f.name || '';
				const icon = div('wj-faction-icon', el);
				icon.style.backgroundImage = `url("${f.icon}")`;
				item.iconEl = icon;
			} else {
				el.classList.add('plain');
				item.nameEl = setLabel(el, f.name, 'wj-faction-name');
				el.title = f.name || '';
			}
			const count = document.createElement('span');
			count.className = 'wj-faction-count';
			count.textContent = `${f.n}/${f.total}`;
			el.appendChild(count);
			item.countEl = count;
			el.addEventListener('click', () => cfg.on && cfg.on.faction && cfg.on.faction(f.id, el));
			return item;
		});
		layoutFactions();
	}

	// 从整图里取一块 crop，拉伸铺满 layer（按钮形状和原图比例不一致，必须按盒子拉伸）
	function paintLayer(layer, name, crop, boxW, boxH) {
		const size = SPRITE_SIZE[name];
		const sx = boxW / crop.w;
		const sy = boxH / crop.h;
		place(layer, 0, 0, boxW, boxH);
		layer.style.backgroundImage = `url("${cfg.spriteBase}${name}.png")`;
		layer.style.backgroundRepeat = 'no-repeat';
		layer.style.backgroundSize = `${px(size[0] * sx)}px ${px(size[1] * sy)}px`;
		layer.style.backgroundPosition = `${px(-crop.x * sx)}px ${px(-crop.y * sy)}px`;
	}

	// 两种按钮形状不同，高度不固定，所以按顺序累加摆放
	function layoutFactions() {
		let y = 0;
		let visibleHeight = 0;
		for (const [index, it] of factionEls.entries()) {
			const withIcon = Boolean(it.data.icon);
			const w = Z(withIcon ? FACTION_ICON_W_D : FACTION_TEXT_W_D) * factionScale();
			// 高度按裁剪窗口的比例走，保证跟贴图等比（不再写死 81/201）
			const h = withIcon ? (w * FACTION_ICON_CROP.h) / FACTION_ICON_CROP.w : Z(FACTION_TEXT_H_D) * factionScale();
			if (index < FACT_VISIBLE) {
				visibleHeight = y + h * Math.min(1, FACT_VISIBLE - index);
			}
			place(it.el, (Z(FACTION_W_D) * factionScale() - w) / 2, y, w, h);
			const active = it.id === activeFaction;
			if (withIcon) {
				// 卡槽在按钮右端，图标叠在卡槽圆心上；选中时换成金色底图 clt_lvl3_btn2_fg
				paintLayer(it.layer, active ? 'clt_lvl3_btn2_fg' : 'clt_lvl3_btn2_bg', FACTION_ICON_CROP, w, h);
				// 灯与卡槽保持同心，尺寸补偿灯图透明边，使两层圆环更贴合
				// 贴图 (px,py) → 元素 ((px-crop.x)*kx, (py-crop.y)*ky)，所以卡槽圆心不再依赖任何比例常数
				const kx = w / FACTION_ICON_CROP.w;
				const ky = h / FACTION_ICON_CROP.h;
				const socket = FACTION_SOCKET_PX.d * kx;
				const size = socket * FACTION_ICON_D;
				place(
					it.iconEl,
					(FACTION_SOCKET_PX.cx - FACTION_ICON_CROP.x) * kx - size / 2,
					(FACTION_SOCKET_PX.cy - FACTION_ICON_CROP.y) * ky - size / 2,
					size,
					size
				);
				// 数量居中于圆槽左侧的空白区域，与背景、图标使用同一缩放。
				const label = FACTION_COUNT_PX;
				place(it.countEl,
					(label.cx - label.w / 2 - FACTION_ICON_CROP.x) * kx,
					(label.cy - label.h / 2 - FACTION_ICON_CROP.y) * ky,
					label.w * kx, label.h * ky);
				it.countEl.style.fontSize = `${px(label.font * kx)}px`;
			} else {
				paintLayer(
					it.layer,
					active ? 'clt_lvl3_btn_fg' : 'clt_lvl3_btn_off',
					FACTION_TEXT_CROP,
					w,
					h
				);
				// 名称允许略宽于底图，使用右栏宽度容纳完整分类名。
				const labelW = Z(FACTION_W_D - 8) * factionScale();
				place(it.nameEl, (w - labelW) / 2, h * 0.21, labelW, h * 0.34);
				it.nameEl.style.fontSize = `${px(Z(18) * factionScale())}px`;
				place(it.countEl, 0, h * 0.56, w, h * 0.22);
				it.countEl.style.fontSize = `${px(Z(12) * factionScale())}px`;
			}
			y += h + factionGap();
		}
		factionsInner.style.height = `${px(Math.max(0, y - factionGap()))}px`;
		const availableHeight = Math.max(0, M.H - factionTop() - TY(10));
		factionsBox.style.height = `${px(Math.min(visibleHeight, availableHeight))}px`;
	}
	let activeFaction = null;
	function setActiveFaction(id) {
		activeFaction = id;
		for (const f of factionEls) f.el.classList.toggle('active', f.id === id);
		relayout();
	}
	renderFactions(cfg.factions || []);

	// ---------------- 武将网格 ----------------
	const grid = div('wj-grid', stage);
	const gridInner = div('wj-grid-inner', grid);
	gridInner.style.position = 'relative';
	gridInner.style.width = '100%';

	let cardScale = CARD_DS * M.S;
	let pitchX = CARD_GAP_X_D * M.SX;
	let pitchY = CARD_GAP_Y_D * M.SY;

	reg(grid, () => {
		const left = M.large ? 212 * M.SX : LX(GRID_X);
		const right = M.large ? RX(871) : RX(FACTION_LEFT_D - GRID_RIGHT_GAP_D);
		const avail = Math.max(Z(CARD_W_D), right - left - (M.large ? 0 : 10));
		const gapX = (CARD_GAP_X_D - CARD_W_D) * M.SX;
		// 四列塞不下时，按可用宽度缩一点卡片
		let s = (M.large ? 0.78 : CARD_DS) * M.S;
		const need = 4 * 176 * s + 3 * gapX;
		if (M.large) {
			// 两端卡片对齐网格边缘，中间三道间距均分，避免放大后第四列被右栏遮住。
			s = Math.min(s, (avail - Z(24) * (CARD_COLS - 1)) / (CARD_COLS * 176));
		} else if (need > avail) {
			s = Math.max(CARD_DS * M.S * 0.6, (avail - 3 * gapX) / (4 * 176));
		}
		cardScale = s;
		pitchX = M.large ? (avail - 176 * s) / (CARD_COLS - 1) : avail / CARD_COLS;
		pitchY = 234 * s + (M.large ? 40 : Math.max(0, CARD_GAP_Y_D - CARD_H_D)) * M.SY;
		gridW = avail;
		rebuildRowTops();
		const top = TY(M.large ? 66 : GRID_Y);
		place(grid, left, top, avail, Math.max(234 * s, M.H - top - TY(8)));
		layoutAllCards();
	});

	const cardEls = new Map();
	let cardCount = 0;
	// 分组标题会打断卡片行，所以每行高度不固定：rowKinds 记录每行是标题行还是卡片行
	let rowKinds = [];
	let rowCol = 0;
	let headerEls = [];
	let gridW = 0;
	let rowTops = [0];
	function headerH() {
		return (M.large ? 56 : HEADER_H_D) * cardScale;
	}
	function rebuildRowTops() {
		rowTops = [0];
		for (const kind of rowKinds) rowTops.push(rowTops[rowTops.length - 1] + (kind === 'header' ? headerH() : pitchY));
	}
	function rowTop(row) {
		return row < rowTops.length ? rowTops[row] : rowTops[rowTops.length - 1];
	}

	function layoutCard(el, ch) {
		const s = cardScale;
		const cw = 176 * s;
		const chh = 234 * s;
		el.style.width = `${px(cw)}px`;
		el.style.height = `${px(chh)}px`;
		el.style.left = `${px((ch.col || 0) * pitchX + (M.large ? 0 : Math.max(0, (pitchX - cw) / 2)))}px`;
		el.style.top = `${px(CARD_TOP_ROOM * chh + rowTop(ch.row || 0))}px`;
		// 卡框就是 image/char_small_border 里那张 176x234 的整图（见 Wujiang_page.cardFrameUrl），铺满整张卡
		if (ch.frameImage) {
			el.style.backgroundImage = `url("${ch.frameImage}")`;
			el.style.backgroundSize = '100% 100%';
			el.style.backgroundRepeat = 'no-repeat';
		}
		el.style.borderRadius = '4px';
		// 露头图要比卡片高出一截，不能裁掉，否则帽子/头顶会被切
		el.style.overflow = 'visible';

		const avatar = el._avatar;
		if (avatar) {
			// 和选将界面同一套：宽 78.5%、左 18.5%（即右留 3%）、下留 2.5%；
			// 露头图加高（手杀 108%、十周年 101%），宽高比正好贴合露头图，头顶自然伸出框外
			const AV_W = 0.785;
			const AV_BOTTOM = 0.025;
			const AV_H = ch.loutou === 'shousha' ? 1.08 : ch.loutou === 'shizhounian' ? 1.01 : 0.955;
			const avW = cw * AV_W;
			const avH = chh * AV_H;
			place(avatar, cw * 0.185, chh - avH - chh * AV_BOTTOM, avW, avH);
			avatar.style.borderRadius = `${px(3 * s)}px`;
		}
		const name = el._name;
		if (name) {
			// 原版：卡宽 120 配 16px 字号，按比例换算；名字起点在对齐势力字下方。
			// 双势力卡的势力图里竖排两个字，名字要再往下让过第二个字，否则会压在一起
			const nameFont = cw * 16 / 120;
			const dual = Array.isArray(ch.secgroup) && ch.secgroup.length > 1;
			const nameTop = chh * (dual ? 0.3 : 0.15);
			place(name, 3 * s, nameTop, 30 * s, chh - nameTop - 4 * s);
			name.style.fontSize = `${px(nameFont)}px`;
			name.style.lineHeight = `${px(nameFont)}px`;
		}
		const rarity = el._rarity;
		if (rarity) {
			// 右上角品质角标，按贴图 100x106 的比例等比缩放
			const rw = 70 * s;
			place(rarity, cw - rw - -8 * s, 1 * s, rw, (rw * 106) / 100);
		}
		const jiaobiao = el._jiaobiao;
		if (jiaobiao) {
			// 右下角手杀系列角标，和十周年UI 战场一致：右边距 -1、下边距 -6（微微挂出卡外）
			const jb = 30 * s;
			place(jiaobiao, cw - jb + -3 * s, chh - jb + -5 * s, jb, jb);
		}
		const starBox = el._stars;
		if (starBox) {
			const starSize = 28 * s;
			const starStep = starSize * 0.7; // 单颗星的纵向步进（重叠 30%）
			const count = ch.maxStars;
			const starCol = (count - 1) * starStep + starSize; // 星列的实际内容高度
			// 底边以「4 星卡」为基准对齐：5 星卡只是往上多长一颗，底部不会比 4 星卡更低
			const starBottom = chh - -10 * s - 3 * (starSize - starStep);
			place(starBox, 5.5 * s, starBottom - starCol, starSize, starCol);
			for (let i = 0; i < starBox.children.length; i++) {
				const star = starBox.children[i];
				star.style.left = '0px';
				star.style.top = `${px(i * starStep)}px`;
				const lit = !STAR_ALL_GRAY && i < (ch.stars === undefined ? ch.maxStars : ch.stars);
				applySprite(star, lit ? 'dj_star_light' : 'dj_star_gray', starSize / 28 / M.S);
			}
		}
		const check = el._check;
		if (check) {
			const size = 74 * 0.4 * s;
			place(check, cw / 2 - size / 2, chh / 2 - size / 2);
			applySprite(check, 'clt_check', 0.4 * s / M.S);
		}
	}

	// 开启「武将露头」时，用十周年UI目录里的露头图替换本体立绘。
	// 开启期间卡片不会先挂原版立绘（见 ch.deferAvatar），所以没有露头图的武将要在结果返回后回退到原版
	function applyLoutou(avatar, ch, cardEl) {
		const fallback = () => {
			if (!avatar.isConnected || avatar.dataset.loutou || avatar.style.backgroundImage) return;
			if (ch.avatar) avatar.style.backgroundImage = `url("${ch.avatar}")`;
		};
		if (!cfg.loutouFor) return fallback();
		let pending;
		try {
			pending = cfg.loutouFor(ch.id);
		} catch (e) {
			return fallback();
		}
		if (!pending || !pending.then) return fallback();
		pending
			.then(loutou => {
				if (!avatar.isConnected) return;
				if (!loutou) return fallback();
				avatar.style.backgroundImage = `url("${loutou.url}")`;
				avatar.dataset.loutou = loutou.type || '';
				ch.loutou = loutou.type;
				// 高度要跟着变，重排一次这张卡
				if (cardEl._ch === ch) layoutCard(cardEl, ch);
			})
			.catch(fallback);
	}

	function buildCard(ch) {
		const el = div('wj-card', gridInner);
		const avatar = div('wj-card-avatar', el);
		avatar.style.borderRadius = '3px';
		if (ch.avatar && !ch.deferAvatar) avatar.style.backgroundImage = `url("${ch.avatar}")`;
		// 露头结果已在渲染前批量解析好（见 Wujiang_page.refreshCards），直接挂图，
		// 建卡时几何就是最终值，不会再出现露头从下到上的二次重排
		if (ch.loutouURL) {
			avatar.style.backgroundImage = `url("${ch.loutouURL}")`;
			avatar.dataset.loutou = ch.loutou || '';
		} else {
			applyLoutou(avatar, ch, el);
		}
		const name = div('wj-card-name', el);
		// 名称沿用斗转星移原版的处理（含 <br> 竖排）
		name.innerHTML = ch.name || '';
		const starBox = div('wj-card-stars', el);
		for (let i = 0; i < (ch.maxStars || 4); i++) div('wj-card-star', starBox);
		const shade = div('wj-card-shade', el);
		if (ch.banned) el.classList.add('banned');
		const check = div('wj-card-check', el);
		// 品质角标（只有史诗/精品会挂图），贴图来自斗转星移自带的 rarity_*.png
		const rarity = ch.rarityImage ? div('wj-card-rarity', el) : null;
		if (rarity) {
			// 尺寸样式写在行内，避免样式表被缓存时角标按原图大小铺开只露一角
			rarity.style.backgroundImage = `url("${ch.rarityImage}")`;
			rarity.style.backgroundSize = "100% 100%";
			rarity.style.backgroundRepeat = "no-repeat";
		}
		// 右下角手杀系列角标（界/神/谋/SP…），图在十周年UI 里
		const jiaobiao = ch.jiaobiao ? div('wj-card-jiaobiao', el) : null;
		if (jiaobiao) {
			jiaobiao.style.backgroundImage = `url("${ch.jiaobiao}")`;
			jiaobiao.style.backgroundSize = "100% 100%";
			jiaobiao.style.backgroundRepeat = "no-repeat";
		}

		el._avatar = avatar;
		el._name = name;
		el._stars = starBox;
		el._shade = shade;
		el._check = check;
		el._rarity = rarity;
		el._jiaobiao = jiaobiao;
		el._ch = ch;

		el.addEventListener('click', () => cfg.on && cfg.on.char && cfg.on.char(ch.id, el));
		cardEls.set(ch.id, el);
		layoutCard(el, ch);
		return el;
	}

	function layoutAllCards() {
		for (const el of cardEls.values()) layoutCard(el, el._ch);
		for (const el of headerEls) layoutHeader(el, el._ch);
		syncGridHeight();
	}

	function syncGridHeight() {
		const room = CARD_TOP_ROOM * 234 * cardScale;
		// 末尾那行可能还没排满（rowCol > 0），高度要把这行也算上
		const used = rowTop(rowKinds.length) + (rowCol > 0 ? pitchY : 0);
		gridInner.style.height = `${px(room + Math.max(pitchY, used))}px`;
	}

	// 分组标题占一整行（高度比卡片行小），会把没排满的卡片行收尾
	function layoutRows(list) {
		list.forEach(ch => {
			if (ch.header) {
				if (rowCol !== 0) {
					rowKinds.push('card');
					rowCol = 0;
				}
				ch.row = rowKinds.length;
				ch.col = 0;
				rowKinds.push('header');
			} else {
				ch.row = rowKinds.length;
				ch.col = rowCol;
				rowCol++;
				if (rowCol >= CARD_COLS) {
					rowCol = 0;
					rowKinds.push('card');
				}
			}
		});
		rebuildRowTops();
	}

	function layoutHeader(el, ch) {
		// 标题从分组行顶部开始，卡片的露头留白只用于卡片，不能再加到标题上。
		// 分组行预留更多高度，但标题和装饰只占上方一条，始终保持垂直居中。
		place(el, 0, rowTop(ch.row), gridW, M.large ? Z(30) : headerH());
		el.style.fontSize = `${px(Z(M.large ? 22 : 18))}px`;
	}

	function buildHeader(ch) {
		const el = div('wj-card-header', gridInner);
		div('wj-card-header-line left', el);
		const text = div('wj-card-header-text', el);
		text.textContent = ch.text || '';
		// 描边层用 attr(data-text) 复制一份，所以文字要同时写进 dataset
		text.dataset.text = ch.text || '';
		div('wj-card-header-line right', el);
		el._ch = ch;
		headerEls.push(el);
		layoutHeader(el, ch);
		return el;
	}

	let emptyEl = null;
	function setCards(list) {
		cardEls.clear();
		headerEls = [];
		rowKinds = [];
		rowCol = 0;
		gridInner.innerHTML = '';
		emptyEl = null;
		layoutRows(list);
		const frag = document.createDocumentFragment();
		cardCount = list.length;
		for (const ch of list) frag.appendChild(ch.header ? buildHeader(ch) : buildCard(ch));
		gridInner.appendChild(frag);
		syncGridHeight();
		if (!cardCount) {
			emptyEl = div('wj-empty', gridInner);
			emptyEl.textContent = '这里还没有武将';
			emptyEl.style.position = 'absolute';
			emptyEl.style.left = '10px';
			emptyEl.style.top = '10px';
		}
	}

	function appendCards(list, offset) {
		// 行游标是延续的，所以分批追加时不会打断正在排的那一行
		layoutRows(list);
		for (const ch of list) gridInner.appendChild(ch.header ? buildHeader(ch) : buildCard(ch));
		cardCount = Math.max(cardCount, offset + list.length);
		syncGridHeight();
	}

	function setChecked(id, checked) {
		const el = cardEls.get(id);
		if (el) el.classList.toggle('checked', !!checked);
	}

	function setBanned(id, banned) {
		const el = cardEls.get(id);
		if (el) el.classList.toggle('banned', !!banned);
	}

	grid.addEventListener('scroll', () => {
		if (!cfg.on || !cfg.on.scrollBottom) return;
		if (grid.scrollTop + grid.clientHeight + 200 >= grid.scrollHeight) cfg.on.scrollBottom();
	});

	// ---------------- 右下角菜单 ----------------
	if (cfg.menuItems && cfg.menuItems.length) {
		// 底板 = pub_corner_bg 左边那块木框（右边那块紫色面板是别的界面用的），只取 113px。
		// 当前素材已是右下角朝向；内孔主体 x=41..99、y=54..109。
		const MENU_BG_CROP = { x: 0, y: 0, w: 113, h: 134 };
		const MENU_HOLE_X = 70;
		const MENU_HOLE_Y = 81;
		const MENU_BG_DS = 0.7;
		const MENU_PANEL_W = 280;
		const MENU_PANEL_H = 60;
		const MENU_ITEM_DS = 0.56;
		const MENU_BUTTON_DS = 0.65;
		// 底图右下贴边，按原图内孔坐标定位加号，保留左下斜边装饰。
		function menuBox() {
			const fs = Z(MENU_BG_DS);
			const size = Z(53 * MENU_BUTTON_DS);
			const w = MENU_BG_CROP.w * fs;
			const h = MENU_BG_CROP.h * fs;
			const offX = MENU_HOLE_X * fs;
			const offY = MENU_HOLE_Y * fs;
			const holeCx = M.W - w + offX;
			const holeCy = M.H - h + offY;
			return { fs, size, w, h, offX, offY, holeCx, holeCy };
		}
		const menuBg = div('wj-menu-bg', stage);
		reg(menuBg, () => {
			const { w, h, offX, offY, holeCx, holeCy } = menuBox();
			place(menuBg, holeCx - offX, holeCy - offY, w, h);
			applySprite(menuBg, 'pub_corner_bg', MENU_BG_DS, MENU_BG_CROP);
		});
		const menuBtn = div('wj-menu-btn', stage);
		reg(menuBtn, () => {
			const { size, holeCx, holeCy } = menuBox();
			place(menuBtn, holeCx - size / 2, holeCy - size / 2, size, size);
			applySprite(menuBtn, 'pubbtn_menu', MENU_BUTTON_DS);
		});
		const panel = div('wj-menu-panel', stage);
		function panelBox() {
			const right = menuBox().holeCx - Z(18);
			return { right, w: Math.min(Z(MENU_PANEL_W), right), h: Z(MENU_PANEL_H) };
		}
		reg(panel, () => {
			const { right, w, h } = panelBox();
			place(panel, right - w, M.H - h, w, h);
			panel.style.backgroundImage = `url("${cfg.spriteBase}clt_menu_bg.png")`;
		});
		for (const [index, item] of cfg.menuItems.entries()) {
			const el = div('wj-menu-item', panel);
			el.title = item.name;
			el.setAttribute('aria-label', item.name);
			reg(el, () => {
				const { w, h } = panelBox();
				const slot = w / cfg.menuItems.length;
				const ds = Math.min(MENU_ITEM_DS, slot / Z(93));
				const iw = Z(93 * ds);
				const ih = Z(80 * ds);
				place(el, index * slot + (slot - iw) / 2, (h - ih) / 2, iw, ih);
				// 新素材包含文字，整张绘制，避免重复文字或下缘被裁。
				applySprite(el, item.frame, ds);
			});
			el.addEventListener('click', () => cfg.on && cfg.on.menuAction && cfg.on.menuAction(item.id));
		}
		let menuOpen = false;
		menuBtn.setAttribute('aria-expanded', 'false');
		menuBtn.title = '展开菜单';
		menuBtn.addEventListener('click', () => {
			menuOpen = !menuOpen;
			panel.classList.toggle('show', menuOpen);
			menuBtn.style.transform = menuOpen ? 'rotate(45deg)' : 'none';
			menuBtn.setAttribute('aria-expanded', String(menuOpen));
			menuBtn.title = menuOpen ? '收起菜单' : '展开菜单';
		});
	}

	// ---------------- 布局主流程 ----------------
	let destroyed = false;
	function relayout() {
		if (destroyed) return;
		const { w, h, viewportW, viewportH } = viewportSize();
		M = {
			W: w,
			H: h,
			SX: w / DESIGN_W,
			SY: h / DESIGN_H,
			S: Math.min(w / DESIGN_W, h / DESIGN_H),
			large: viewportW >= 1600 && viewportH >= 900,
		};
		// 外层裁剪区、背景和 stage 一起换算，避免只放大内容却被旧容器裁掉。
		root.style.width = `${px(w)}px`;
		root.style.height = `${px(h)}px`;
		stage.style.width = `${px(w)}px`;
		stage.style.height = `${px(h)}px`;
		for (const item of items) item.layout();
	}

	relayout();
	const onResize = () => relayout();
	window.addEventListener('resize', onResize);
	window.addEventListener('orientationchange', onResize);
	if (window.visualViewport) window.visualViewport.addEventListener('resize', onResize);
	const layoutTimers = [setTimeout(relayout, 60), setTimeout(relayout, 320)];
	// 游戏在 resize 后延迟更新 body 的缩放；观察实际样式变化再补一次布局。
	const bodyObserver = typeof MutationObserver === 'function' && document.body
		? new MutationObserver(onResize) : null;
	if (bodyObserver) bodyObserver.observe(document.body, { attributes: true, attributeFilter: ['style'] });

	setCards(cfg.chars || []);

	return {
		el: root,
		setCards,
		appendCards,
		setActiveTab,
		setActiveFaction,
		renderFactions,
		setChecked,
		setBanned,
		setAllCount(text) {
			allCount.textContent = text;
		},
		setForce(text) {
			forceText.textContent = text;
		},
		setHun(text) {
			hunNum.textContent = text;
		},
		scrollTop() {
			grid.scrollTop = 0;
		},
		packScrollTop() {
			packsBox.scrollTop = 0;
		},
		gridEl: grid,
		relayout,
		destroy() {
			destroyed = true;
			for (const timer of layoutTimers) clearTimeout(timer);
			if (bodyObserver) bodyObserver.disconnect();
			window.removeEventListener('resize', onResize);
			window.removeEventListener('orientationchange', onResize);
			if (window.visualViewport) window.visualViewport.removeEventListener('resize', onResize);
			root.innerHTML = '';
		},
	};
}
