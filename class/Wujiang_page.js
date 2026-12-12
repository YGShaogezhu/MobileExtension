import { lib, game, get } from '../../../noname.js';
import { mountWujiang } from './wujiang_render.js';
import { skinPage } from './Char_skin.js';
import { HOT_CATEGORIES } from './wujiang_hot.js';

// 背景图
const BG_LIST = [
	'extension/斗转星移/image/wujiang/background.jpg',
];

const MAX_STARS = 4;
const BATCH = 60;

// 势力框：直接用 image/char_small_border 里已拆好的整张卡框（chara_face_frame_<势力>.png，176x234）。
// 下面是该目录现有的框，双势力按 <主>_<副> 取；没列进来的走 char_small_border_back / unknow 回退
const SMALL_BORDER = new Set([
	"qun", "qun_shu", "qun_wei", "qun_wu", "shen", "shu", "shu_qun", "shu_wei", "shu_wu",
	"unknow", "wei", "wei_jin", "wei_qun", "wei_shu", "wei_wu", "wu", "wu_qun", "wu_shu",
	"wu_wei", "ye",
]);
const SMALL_BORDER_DIR = "image/char_small_border/";
const SMALL_BORDER_BACK_DIR = "image/char_small_border_back/";
// 目录里没有的势力框，用一个视觉上最接近的顶上
const BORDER_ALIAS = { qunjin: "qun" };

// 右侧分类图标：image/wujiang/deng/<名字>.png
// 名字一般就是 sort id（packId_groupId）；下面列出现有文件，新增图标时把名字加进来
const FACTION_ICONS = new Set([
	"biao", "bingshi_qi", "bingshi_shi", "bingshi_zheng", "binshi_jie", "feng", "guozhan", "huo",
	"jiang1", "jiang2", "jiang3", "jiang4", "jiang5", "jiang6", "jiang7", "jiangxing",
	"jiebiao", "jiefeng", "jiehuo", "jiejiang1", "jiejiang2", "jiejiang3", "jiejiang4", "jiejiang5",
	"jiejiang6", "jiejiang7", "jielin", "jieshan", "kun", "lei", "lin",
	"sb_neng", "sb_shi", "sb_tong", "sb_yu", "sb_zhi", "shan", "shen",
	"shiji_ren", "shiji_xin", "shiji_yan", "shiji_yong", "shiji_zhi", "sp", "xuanhuang", "yin",
]);
// 文件名和 sort id 对不上的，在这里补别名
const FACTION_ICON_ALIAS = {
	bingshi_jie: "binshi_jie", // 图标文件名少了个 g
	shiji_sjzhi: "shiji_zhi",
	standard_longxue: "xuanhuang", // 龙血玄黄
	extra_shenwujiang: "shen", // 神将
	refresh_jiebiao: "jiebiao", // 界限突破·标准
	// 稀有专属里的「袖里乾坤 1~6」共用一个 kun 图标
	mobile_mobile1: "kun",
	mobile_mobile2: "kun",
	mobile_mobile3: "kun",
	mobile_mobile4: "kun",
	mobile_mobile5: "kun",
	mobile_mobile6: "kun",
	// 将星独具 1~4 共用 jiangxing
	mobile_jiangxing1: "jiangxing",
	mobile_jiangxing2: "jiangxing",
	mobile_jiangxing3: "jiangxing",
	mobile_jiangxing4: "jiangxing",
};

// 依次尝试：别名 → sort id → 去掉包名前缀的分组名；都没有就返回 null（渲染层退回文字）
function factionIconUrl(...candidates) {
	for (const raw of candidates) {
		if (!raw) continue;
		const name = FACTION_ICON_ALIAS[raw] || raw;
		if (FACTION_ICONS.has(name)) return asset(dzxy.path + "image/wujiang/deng/" + name + ".png");
	}
	return null;
}

// 挂到全局，方便在控制台核对某个分类会取哪张图：dzxyFactionIcon("yijiang_jiang1")
if (typeof window !== "undefined") window.dzxyFactionIcon = factionIconUrl;

// 卡片势力框：和 ChooseChar 同一套规则（jin 用 char_small_border_back 的 gz_ye），
// 目录里没有对应框的势力回退到 unknow，保证每张卡都有框
function cardFrameUrl(faction, secgroup, characterId) {
	const groups = Array.isArray(secgroup) && secgroup.length > 1 ? secgroup.slice(0, 2) : [faction];
	const dual = groups.length > 1 ? groups.join("_") : null;
	const small = name => asset(dzxy.path + SMALL_BORDER_DIR + "chara_face_frame_" + name + ".png");
	// 仅替换司马昭的展示卡框，势力数据仍使用武将原始配置。
	if (characterId === 'mb_simazhao') return small('wei_jin');
	if (dual && SMALL_BORDER.has(dual)) return small(dual);
	if (groups[0] === "jin") return asset(dzxy.path + SMALL_BORDER_BACK_DIR + "chara_face_frame_gz_ye.png");
	const single = BORDER_ALIAS[groups[0]] || groups[0];
	if (SMALL_BORDER.has(single)) return small(single);
	return small("unknow");
}

// 只在卡右上角显示角标的品质档（史诗 / 精品）；传说、平凡、普通都不显示
const RARITY_BADGE = new Set(["epic", "rare"]);

// 需要把多个分组并成一个右侧按钮的分包：子分组仍在网格里用标题区分
//   packID: [{ id: 合并后的 id, name: 按钮名, match: 判断哪些分组并入 }]
//   id 取成能和 image/wujiang 里图标对上的名字（会依次试：别名 → id → 去掉包名前缀）
const MERGE_GROUPS = {
	mobile: [
		{ id: "mobile_kun", name: "袖里乾坤", match: id => /^mobile_mobile\d+$/.test(id) },
		{ id: "mobile_jiangxing", name: "将星独具", match: id => /^mobile_jiangxing\d+$/.test(id) },
	],
	sp: [{ id: "sp", name: "SP", match: id => /^sp_/.test(id) }],
};

// 武将右下角的手杀系列角标（界/神/谋/SP…），图在十周年UI 里
const JIAOBIAO_DIR = "extension/十周年UI/image/ui/jiaobiao/";
// 下面几张名单与判定顺序照抄十周年UI 的 src/features/ssJiaobiao.js，改那边时记得同步
const JIANG_LIST = ["xin_sunliang", "re_guanqiujian", "re_jikang"];
const SP_LIST = ["yangfeng"];
const KUN_LIST = [
	"lingcao", "sunru", "liuzan", "pangdegong", "th_pangdegong", "miheng", "majun", "th_majun",
	"zhengxuan", "th_zhengxuan", "simashi", "nanhualaoxian", "th_nanhualaoxian", "shichangshi",
	"k_shichangshi", "sunhanhua", "th_sunhanhua", "mb_zhangfen", "mb_cuilingyi", "zhuji", "cheliji",
	"hefei_zhangliao", "hefei_lidian", "hefei_yuejin",
];
const XUAN_LIST = [
	"mb_simafu", "mb_wenqin", "mb_simazhou", "mb_sp_guanqiujian", "mb_caomao", "chengji",
	"lizhaojiaobo", "mb_wangjing", "mb_jiachong",
];
const XUAN_JIANG_LIST = ["mbjsrg_simazhao", "mbjsrg_simazhao2", "mb_simazhao"];

// 武将包归属：始计/一将/SP/界一将/标/国战
function resolvePackFlags(name) {
	const flags = { shiji: false, yijiang: false, sp: false, jsrg: false, standard: false, guozhan: false };
	for (const packName in lib.characterPack) {
		const pack = lib.characterPack[packName];
		if (!pack || !(name in pack)) continue;
		if (packName === "shiji") flags.shiji = true;
		else if (packName === "yijiang" || packName === "newjiang") flags.yijiang = true;
		else if (packName === "sp" || packName === "sp2" || packName === "mobile") flags.sp = true;
		else if (packName === "jsrg") flags.jsrg = true;
		else if (packName === "standard") flags.standard = true;
		else if (packName === "mode_guozhan") flags.guozhan = true;
	}
	return flags;
}

// 返回角标图地址，没有对应系列就返回 null
function resolveJiaobiaoImage(name) {
	const { shiji, yijiang, sp, jsrg, standard, guozhan } = resolvePackFlags(name);
	const namex = get.translation(name) || "";
	const group = lib.character?.[name]?.[1];
	let imageName = null;
	if (jsrg) imageName = "手杀角标江";
	else if (XUAN_JIANG_LIST.includes(name)) imageName = "手杀角标玄江";
	else if (namex.includes("势")) imageName = "手杀角标势";
	else if (namex.includes("友")) imageName = "手杀角标友";
	else if (namex.includes("界")) imageName = "手杀角标界";
	else if (namex.includes("谋")) imageName = "手杀角标谋";
	else if (namex.includes("神") || group === "shen") imageName = "手杀角标神";
	else if (namex.includes("星")) imageName = "手杀角标星";
	else if (shiji) imageName = "手杀角标计";
	else if (yijiang || JIANG_LIST.includes(name)) imageName = "手杀角标将";
	else if (KUN_LIST.includes(name)) imageName = "手杀角标坤";
	else if (XUAN_LIST.includes(name)) imageName = "手杀角标玄";
	else if (namex.includes("sp") || namex.includes("SP") || SP_LIST.includes(name) || sp) imageName = "手杀角标SP";
	else if (namex.includes("标") || standard) imageName = "手杀角标标";
	else if (namex.includes("国") || namex.includes("战役篇") || guozhan || name.startsWith("gz_")) imageName = "手杀角标国";
	return imageName ? asset(JIAOBIAO_DIR + imageName + ".png") : null;
}

function asset(url) {
	return lib.assetURL + url;
}

// 依次尝试候选地址，返回第一个能加载成功的
function pickURL(list, done) {
	let i = 0;
	const next = () => {
		if (i >= list.length) return done(asset(list[list.length - 1]));
		const url = asset(list[i++]);
		const img = new Image();
		img.onload = () => done(url);
		img.onerror = next;
		img.src = url;
	};
	next();
}

function packName(id) {
	return (dzxy.translate && dzxy.translate[id + '_character_config']) || (lib.translate && lib.translate[id + '_character_config']) || id;
}

// 网格标题单独格式化，不改变武将包、分类按钮或武将的归属。
function groupTitle(pname, group) {
	const prefix = pname === '界一将成名' ? '界限突破' : pname;
	const name = group.name || '';
	const fullName = group.fullName || name;
	const id = group.id || '';
	const sp = name.match(/^sp\s*(\d+)$/i)
		|| (/^sp$/i.test(prefix) && name.match(/^(?:组)?\s*(\d+)$/));
	if (sp) return `SP武将组${sp[1]}`;
	if (name === '龙血玄黄') return '龙血玄黄武将组';
	if (prefix === '神将' && /^(神武将|神将)$/.test(name)) return '神将武将组';
	if (name === '老友季' || name === '千里之骥') return `${name}武将组`;
	if (/^袖里乾坤/.test(fullName) || /^mobile_(?:mobile\d+|xlqk\d+|kun)$/.test(id)) {
		// 优先保留分类名称中的编号，未写编号时再从分类 ID 取。
		const number = fullName.match(/(\d+)\s*$/) || id.match(/^mobile_(?:mobile|xlqk)(\d+)$/);
		return `袖里乾坤武将组${number ? number[1] : ''}`;
	}
	if (/^将星独具/.test(fullName) || /^mobile_jiangxing\d*$/.test(id)) return '将星独具武将组';
	return `${prefix}·${name}武将组`;
}

// 显示用名字：沿用斗转星移原版处理（剥版本前缀、逐字换行）
function charName(id) {
	const raw = get.translation(id);
	return dzxy.charNameRep(raw) || raw;
}

// 搜索用名字：纯文本，不带 <br>
function charNamePlain(id) {
	const raw = get.translation(id);
	return dzxy.stripNamePrefix ? dzxy.stripNamePrefix(raw) : raw;
}

function charGroup(id) {
	const info = dzxy.character && dzxy.character[id];
	if (!info) return 'unknown';
	let group = info[1];
	if (!group) return 'unknown';
	return group;
}

// 双势力：用本体的 get.is.double，别把标签数组当字符串切
function charGroups(id) {
	try {
		const dbl = get.is.double(id, true);
		if (Array.isArray(dbl) && dbl.length > 1) return dbl.slice(0, 2);
	} catch (e) { }
	const g = charGroup(id);
	return g && g != 'unknown' ? [g] : [];
}


function isBanned(id) {
	if (lib.config && Array.isArray(lib.config.banned) && lib.config.banned.includes(id)) return true;
	if (window.banList && window.banList.includes && window.banList.includes(id)) return true;
	return false;
}

// 星级：由手杀武将 star.js 的 FIVE_STAR 提供（挂在 window.dzxy_starsOf 上），没有就默认 4 星
function charRank(id) {
	const starsOf = window.dzxy_starsOf;
	return { stars: typeof starsOf === "function" ? starsOf(id) : MAX_STARS };
}

class WujiangPage {
	constructor() {
		this.root = null;
		this.api = null;
	}

	get packs() {
		const list = [{ id: 'hot', name: '热门' }, { id: 'all', name: '全部' }];
		if (!dzxy.allPackList) return list;
		for (const id of dzxy.allPackList) {
			if (lib.config.hidepack && Array.isArray(lib.config.hidepack) && lib.config.hidepack.includes(id)) continue;
			if (!dzxy.charPack || !dzxy.charPack[id]) continue;
			list.push({ id, name: packName(id) });
		}
		return list;
	}

	allCharacters() {
		const out = [];
		const seen = new Set();
		const packs = this.packs.filter(p => p.id !== 'hot' && p.id !== 'all');
		for (const pack of packs) {
			const chars = dzxy.charPack[pack.id] || {};
			for (const id in chars) {
				if (seen.has(id)) continue;
				seen.add(id);
				out.push({ id, pack: pack.id });
			}
		}
		return out;
	}

	buildList(packID, groupID) {
		let list = this.allCharacters();
		if (packID === 'hot') {
			const category = HOT_CATEGORIES.find(c => c.id === groupID) || HOT_CATEGORIES[0];
			if (category.id === 'hot_five_star') return list.filter(c => charRank(c.id).stars === 5);
			// 从已加载的武将中按配置名单取出，保持截图顺序，并跳过重复或无效 ID。
			const available = new Map(list.map(c => [c.id, c]));
			return [...new Set(category.characters || [])].map(id => available.get(id)).filter(Boolean);
		}
		if (packID && packID !== 'all') list = list.filter(c => c.pack === packID);
		if (groupID && groupID !== 'all') {
			const set = this.sortMap && this.sortMap.get(groupID);
			if (set) list = list.filter(c => set.has(c.id));
			else {
				list = list.filter(c => {
					const groups = charGroups(c.id);
					if (groups.length > 1) return groups.includes(groupID);
					return charGroup(c.id) === groupID;
				});
			}
		}
		return list;
	}

	// 取某个武将包自己的分类（各包 sort.js 里的 characterSort）
	sortGroups(packID) {
		if (!packID || packID === 'hot' || packID === 'all') return null;
		const sort = lib.characterSort && lib.characterSort[packID];
		if (!sort) return null;
		const keys = Object.keys(sort).filter(k => Array.isArray(sort[k]) && sort[k].length);
		if (!keys.length) return null;
		const tr = dzxy.translate || {};
		const groups = keys.map(k => {
			let name = tr[k] || (lib.translate && lib.translate[k]) || k;
			const fullName = name;
			const cut = name.lastIndexOf('·'); // “兵势篇·奇” → “奇”
			if (cut >= 0) name = name.slice(cut + 1);
			return { id: k, name, fullName, chars: sort[k].slice() };
		});
		// 有些分包要把多个分组并成一个按钮（子分组在网格里用标题区分），见 MERGE_GROUPS
		const rules = MERGE_GROUPS[packID];
		if (!rules || !rules.length) return groups;
		const merged = [];
		const rest = [];
		for (const g of groups) {
			const rule = rules.find(r => r.match(g.id));
			if (!rule) {
				rest.push(g);
				continue;
			}
			let m = merged.find(x => x.id === rule.id);
			if (!m) {
				m = { id: rule.id, name: rule.name, chars: [], subs: [] };
				merged.push(m);
			}
			m.chars.push(...g.chars);
			m.subs.push(g);
		}
		return merged.concat(rest);
	}

	// 武将界面露头是否开启（和 loutouFor 的判定保持一致）
	loutouOn() {
		return !!(dzxy.getCF && dzxy.getCF('charLoutou') && dzxy.getCharLoutouImage);
	}

	toCard(c) {
		const groups = charGroups(c.id);
		const rank = charRank(c.id);
		const quality = game.getRarity(c.id);
		return {
			id: c.id,
			name: charName(c.id),
			faction: charGroup(c.id),
			secgroup: groups.length > 1 ? groups : null,
			avatar: asset('image/character/' + (dzxy.getCharArtName ? dzxy.getCharArtName(c.id) : c.id) + '.jpg'),
			// 卡框：image/char_small_border 里拆好的整张 176x234 图（见 cardFrameUrl），铺满整张卡
			frameImage: cardFrameUrl(charGroup(c.id), groups, c.id),
			// 品质角标：只给史诗/精品挂图，其余档不显示（见 RARITY_BADGE）。
			// 用斗转星移自带的 image/char_skin/rarity_*.png —— 这两张的字面就是“史诗”“精品”
			rarityImage: RARITY_BADGE.has(quality) ? asset(dzxy.path + "image/char_skin/rarity_" + quality + ".png") : null,
			// 右下角手杀系列角标（界/神/谋/SP…），图在十周年UI 里，没有对应系列就 null
			jiaobiao: resolveJiaobiaoImage(c.id),
			// 开启露头时先不挂原版立绘，等露头图结果，避免先显示原图再换成露头图的闪动
			deferAvatar: this.loutouOn(),
			stars: rank.stars,
			// 5 星武将要多排一个星位，否则第 5 颗没有元素
			maxStars: Math.max(MAX_STARS, rank.stars),
			banned: isBanned(c.id),
		};
	}

	// 武将数据由 dzxy.ensureData() 现组（启动页阶段 arenaReady 还没触发）
	dataReady() {
		return !!(dzxy.ensureData && dzxy.ensureData());
	}

	open() {
		if (this.root) return;
		if (!this.dataReady()) {
			this.waitReady();
			return;
		}
		dzxy.playAudio('audio/base/PopUp.mp3');
		pickURL(BG_LIST, bgURL => this.render(bgURL));
	}

	// 数据没来时提示一下，好了自动打开
	waitReady() {
		if (this._waiting) return;
		this._waiting = true;
		if (dzxy.create && dzxy.create.bottomBarTip) dzxy.create.bottomBarTip('武将数据还在加载，稍等一下…', document.body);
		const timer = setInterval(() => {
			if (!this.dataReady()) return;
			clearInterval(timer);
			this._waiting = false;
			this.open();
		}, 300);
		setTimeout(() => {
			clearInterval(timer);
			this._waiting = false;
		}, 20000);
	}

	render(bgURL) {
		if (this.root || !document.body) return;
		const total = this.allCharacters().length;
		const jianghun = (lib.config && lib.config.qhly_jianghun) || total;
		const force = total;
		const packs = this.packs.filter(p => p.id !== 'hot' && p.id !== 'all');
		lib.init.css(`${lib.assetURL}${dzxy.path}css`, 'wujiang_page');
		const root = document.createElement('div');
		// 要压过十周年UI 那些 position:fixed 的菜单按钮（z-index 99），否则它们会从右上角露出来
		root.style.zIndex = 105;
		document.body.appendChild(root);

		this.root = root;
		const api = mountWujiang({
			root,
			getDocumentZoom: () => game.documentZoom,
			// 界面贴图都在 image/wujiang 下，一张图一个文件
			spriteBase: asset(dzxy.path + "image/wujiang/"),
			bgURL,
			header: { force: `将力：${force}/${force}`, hun: jianghun },
			banLabel: '禁将设置',
			allCount: `${total}/${total}`,
			packs: packs.map(p => ({ id: p.id, name: p.name })),
			factions: [],
			chars: [],
			// 开启「武将露头」时，卡片改用十周年UI目录里的露头图
			loutouFor: id => this.loutouFor(id),
			menuItems: [
				{ id: 'book', name: '全部已读', frame: 'clt_menu_read' },
				{ id: 'decompose', name: '分解', frame: 'clt_menu_decompose' },
				{ id: 'warr', name: '招武将', frame: 'clt_menu_warr' },
				{ id: 'ban', name: '禁用', frame: 'clt_menu_ban' },
			],
			on: {
				back: () => this.close(),
				search: () => this.search(),
				ban: () => this.openBan(),
				menuAction: id => this.menuAction(id),
				pack: id => this.pickPack(id),
				faction: id => this.pickFaction(id),
				char: id => this.openChar(id),
				scrollBottom: () => this.loadMore(),
			},
		});
		this.api = api;
		this.pickPack('hot');
	}

	pickPack(packID) {
		this.currentPack = packID;
		this.currentFaction = 'all';
		this.api.setActiveTab(packID === 'hot' ? 'hot' : packID === 'all' ? 'all' : 'pack', packID);
		this.refreshFactions();
		this.refreshCards();
		this.api.scrollTop();
	}

	pickFaction(groupID) {
		this.currentFaction = groupID;
		this.api.setActiveFaction(groupID);
		this.refreshCards();
		this.api.scrollTop();
	}

	refreshFactions() {
		if (this.currentPack === 'hot') {
			this.sortMap = null;
			const categories = HOT_CATEGORIES.map(category => {
				const total = this.buildList('hot', category.id).length;
				return { id: category.id, name: category.name, n: total, total };
			});
			if (!categories.some(c => c.id === this.currentFaction)) this.currentFaction = categories[0].id;
			this.api.renderFactions(categories);
			this.api.setActiveFaction(this.currentFaction);
			return;
		}
		const sortGroups = this.sortGroups(this.currentPack);
		if (sortGroups) {
			this.sortMap = new Map();
			const list = [];
			const covered = new Set();
			for (const g of sortGroups) {
				this.sortMap.set(g.id, new Set(g.chars));
				for (const id of g.chars) covered.add(id);
				// 无灯按钮显示完整分类名；带灯分类仍由图标标识。
				const icon = factionIconUrl(g.id, g.id.replace(/^[^_]+_/, ""));
				let name = g.name;
				if (!icon) {
					name = (lib.translate && lib.translate[g.id]) || (dzxy.translate && dzxy.translate[g.id]) || name;
					if (/^界[阴雷]$/.test(name)) name = '界限突破·' + name.slice(1);
				}
				list.push({
					id: g.id,
					name,
					n: g.chars.length,
					total: g.chars.length,
					// sort id 形如 packId_groupId，两个都试一下
					icon,
				});
			}
			// 没被任何分类收录的武将，归到“其他”
			const rest = this.buildList(this.currentPack, 'all')
				.map(c => c.id)
				.filter(id => !covered.has(id));
			if (rest.length) {
				this.sortMap.set('__other', new Set(rest));
				list.push({ id: '__other', name: '其他', n: rest.length, total: rest.length });
			}
			// SP 包在合并组后面再按势力分一份（点进去走纯势力筛选，不写进 sortMap）
			if (this.currentPack === 'sp') {
				const counts = new Map();
				for (const c of this.buildList('sp', 'all')) {
					for (const g of charGroups(c.id)) counts.set(g, (counts.get(g) || 0) + 1);
				}
				for (const g of ['wei', 'shu', 'wu', 'qun', 'jin', 'shen']) {
					const n = counts.get(g);
					if (!n) continue;
					list.push({ id: g, name: get.translation(g) || g, n, total: n, icon: factionIconUrl(g) });
				}
			}
			this.api.renderFactions(list);
			// 分包默认选中第一个分组（之前选中的不在列表里时，也回到第一个）
			if (!list.some(f => f.id === this.currentFaction)) {
				this.currentFaction = sortGroups[0] ? sortGroups[0].id : 'all';
			}
			this.api.setActiveFaction(this.currentFaction);
			return;
		}
		this.sortMap = null;
		// 「全部」的右侧只放一个「全部」（没有图标，按原版底图 + 名字/数字居中显示）
		if (this.currentPack === 'all') {
			const total = this.allCharacters().length;
			this.api.renderFactions([{ id: 'all', name: '全部', n: total, total }]);
			this.api.setActiveFaction('all');
			return;
		}
		const base = this.buildList(this.currentPack, 'all');
		const counts = new Map();
		for (const c of base) {
			const groups = charGroups(c.id);
			if (groups.length > 1) for (const g of groups) counts.set(g, (counts.get(g) || 0) + 1);
			else counts.set(charGroup(c.id), (counts.get(charGroup(c.id)) || 0) + 1);
		}
		const order = ['shen', 'wei', 'shu', 'wu', 'qun', 'jin', 'key', 'ye'];
		const factions = [];
		for (const g of order) {
			if (!counts.get(g)) continue;
			const n = counts.get(g);
			factions.push({ id: g, name: get.translation(g) || g, n, total: n, icon: factionIconUrl(g) });
		}
		counts.forEach((n, g) => {
			if (order.includes(g) || !n) return;
			factions.push({ id: g, name: get.translation(g) || g, n, total: n, icon: factionIconUrl(g) });
		});
		this.api.renderFactions(factions);
		this.api.setActiveFaction('all');
	}

	// 分包视图里按分组插入标题行；热门/全部不插。选中单个分组时也插（只插这一个）
	withHeaders(cards) {
		if (this.currentPack === 'hot' || this.currentPack === 'all') return cards;
		const groups = this.sortGroups(this.currentPack);
		if (!groups || !groups.length) return cards;
		const pname = packName(this.currentPack);
		const byId = new Map(cards.map(c => [c.id, c]));
		const used = new Set();
		const out = [];
		// 「其他」单独成组
		if (this.currentFaction === '__other') {
			if (cards.length) {
				out.push({ header: true, text: `${groupTitle(pname, { name: '其他' })} (${cards.length}/${cards.length})` });
				out.push(...cards);
			}
			return out.length ? out : cards;
		}
		// SP 的势力按钮只筛选组内武将，仍沿用 SP 子组的顺序和标题。
		// cards 已由 buildList 按势力过滤，这里不再把势力 ID 当成分组 ID。
		const spFaction = this.currentPack === 'sp'
			&& ['wei', 'shu', 'wu', 'qun', 'jin', 'shen'].includes(this.currentFaction);
		const shown = this.currentFaction === 'all' || spFaction ? groups : groups.filter(g => g.id === this.currentFaction);
		for (const g of shown) {
			// 合并出来的分组：按子分组各出一个标题
			if (g.subs) {
				for (const sub of g.subs) {
					const picked = sub.chars.map(id => byId.get(id)).filter(Boolean);
					if (!picked.length) continue;
					out.push({ header: true, text: `${groupTitle(pname, sub)} (${picked.length}/${spFaction ? picked.length : sub.chars.length})` });
					for (const c of picked) {
						used.add(c.id);
						out.push(c);
					}
				}
				continue;
			}
			const picked = g.chars.map(id => byId.get(id)).filter(Boolean);
			if (!picked.length) continue;
			// 格式：包名·分组名武将组 (本次数量/该组总数)
			out.push({ header: true, text: `${groupTitle(pname, g)} (${picked.length}/${spFaction ? picked.length : g.chars.length})` });
			for (const c of picked) {
				used.add(c.id);
				out.push(c);
			}
		}
		// 势力筛选也保留未归类武将，避免插入标题时遗漏。
		if (this.currentFaction === 'all' || spFaction) {
			const rest = cards.filter(c => !used.has(c.id));
			if (rest.length) {
				out.push({ header: true, text: `${groupTitle(pname, { name: '其他' })} (${rest.length}/${rest.length})` });
				out.push(...rest);
			}
		}
		// 一组都没匹配上（分类已失效等），退回不带标题的原列表
		return out.length ? out : cards;
	}

	refreshCards() {
		const list = this.buildList(this.currentPack, this.currentFaction);
		const cards = list.map(c => this.toCard(c));
		// 标题行也算一项，所以分页/无限滚动的计数以 items 为准
		const items = this.withHeaders(cards);
		const first = items.slice(0, BATCH);
		const firstCards = first.filter(c => !c.header);
		const show = () => {
			this.pending = items.slice(BATCH);
			this.loaded = Math.min(items.length, BATCH);
			this.api.setCards(first);
			const total = this.allCharacters().length;
			this.api.setAllCount(`${total}/${total}`);
		};
		// 开启露头时，先把首批卡的露头结果全部解析完再渲染：
		// 否则卡片会先按非露头几何画出来，结果返回后再向上重排（看起来像从下到上的动画）
		if (!this.loutouOn() || !firstCards.length) {
			show();
			return;
		}
		const token = (this._loutouToken = (this._loutouToken || 0) + 1);
		Promise.all(
			firstCards.map(c =>
				Promise.resolve(this.loutouFor(c.id))
					.then(l => {
						if (l && l.url) {
							c.loutou = l.type;
							c.loutouURL = l.url;
							// 顺手预加载图片，首帧就能画出
							try {
								const img = new Image();
								img.src = l.url;
							} catch (e) { }
						} else {
							// 没有露头图：恢复为直接挂原版立绘
							c.deferAvatar = false;
						}
					})
					.catch(() => {
						c.deferAvatar = false;
					})
			)
		).then(() => {
			// 等待期间又切了别的包/分类，丢弃这次结果
			if (this._loutouToken === token && this.api) show();
		});
	}

	// 武将多的时候分批塞进网格，避免一次建几千个节点
	loadMore() {
		if (!this.pending || !this.pending.length) return;
		const batch = this.pending.splice(0, BATCH);
		this.api.appendCards(batch, this.loaded);
		this.loaded += batch.length;
	}

	search() {
		const self = this;
		dzxy.create.input(this.root, function () {
			const text = (this.input && this.input.value) || '';
			if (!text) {
				this.remove();
				return;
			}
			let list = self.buildList(self.currentPack, self.currentFaction);
			list = list.filter(c => String(charNamePlain(c.id)).indexOf(text) != -1 || String(c.id).indexOf(text) != -1);
			self.api.setCards(list.map(c => self.toCard(c)));
			self.api.scrollTop();
			this.remove();
		}, '输入武将名进行搜索', '');
	}

	// 取某张卡的露头图（没有就返回 null，由渲染层回退到本体立绘）
	loutouFor(id) {
		if (!this.loutouOn()) return null;
		return Promise.resolve(dzxy.getCharLoutouImage(id)).then(loutou => {
			if (!loutou || !loutou.path) return null;
			return { url: lib.assetURL + loutou.path, type: loutou.loutou };
		});
	}

	openChar(id) {
		// 武将库是 z-index 92 的全屏层，武将信息页(12)和千幻聆音资料页(22/23)都会被压住，先关掉再打开
		let page = lib.config[`${dzxy.dz}charInfoPage`];
		this.close();
		if (page == "qianhuan" && game.qhly_open) game.qhly_open(id, "skill");
		else dzxy.openCharInfoPage(id);
	}

	openBan() {
		this.close();
		if (window.bancharss) {
			window.bancharss();
			return;
		}
		if (dzxy.banChar && dzxy.banChar.openPage) dzxy.banChar.openPage();
	}

	menuAction(id) {
		if (id === 'skin') {
			this.close();
			skinPage.open();
			return;
		}
		if (id === 'ban') {
			this.openBan();
			return;
		}
		if (dzxy.create && dzxy.create.bottomBarTip) dzxy.create.bottomBarTip('该功能暂未接入', this.root);
	}

	close() {
		if (!this.root) return;
		if (this.api) this.api.destroy();
		if (this.root.parentNode) this.root.parentNode.removeChild(this.root);
		this.root = null;
		this.api = null;
	}
}

export let wujiangPage = new WujiangPage();
dzxy.wujiangPage = wujiangPage;
