/**
 * 武将品质 / 星级
 *
 * 一份数据管两处显示：
 *   1. 星级 —— 斗转星移武将界面的星星数量。只有两档：FIVE_STAR 里的是 5 星，其余一律 4 星
 *   2. 品质 —— 千幻聆音资料页等地方的标签。走 game.getRarity(id)，读的是 lib.rank.rarity
 *
 * 填写方式：把武将 id 写进下面的数组即可。id 是 lib.character 的键（不是显示名），
 * 控制台可以这样反查：
 *   Object.keys(lib.character).filter(i => (lib.translate[i] || "").includes("司马懿"))
 *
 * 不填的武将保持游戏本体的原有品质，星级按 4 星算。
 */
import { lib } from "noname";

/** 史诗 —— 标签“史诗” */
export const EPIC = [
	"zuoci", "wangping", "xuyou", "haozhao", "zhugezhan", "yj_jushou", "zhangrang", "re_jikang", "re_huangzhong", "re_zuoci", "re_xusheng", "ol_yujin", "re_zhonghui", "re_bulianshi", "xin_zhuran", "re_liru", "xin_jushou", "mb_simazhao", "mb_caomao", "mb_shen_caocao", "mb_shen_lvbu", "shen_zhaoyun", "xin_simayi", "shen_liubei", "shen_luxun", "shen_ganning", "shen_zhangliao", "mb_shen_jiangwei", "mb_shen_machao", "shen_huatuo", "shen_lusu", "shen_taishici", "shen_sunce", "shen_guojia", "shen_xunyu", "liuzan", "pangdegong", "miheng", "mb_caochun", "majun", "zhengxuan", "simashi", "nanhualaoxian", "shichangshi", "sunhanhua", "mb_zhangfen", "mb_cuilingyi", "mb_suyue", "yj_huangzhong", "yj_weiyan", "yj_ganning", "yj_zhoubuyi", "new_yj_dongzhuo", "yj_fazheng", "yj_madai", "hefei_zhangliao", "friend_zhugeliang", "pot_yuji", "pot_dengai", "pot_heqi", "guoyuan", "pot_taishici", "pot_weiyan", "pot_dongzhao", "pot_sunchen", "pot_zhouyu", "sp_zhonghui", "pot_xiaoqiao", "pot_xinxianying", "mb_luyusheng", "pot_huanjie", "pot_zhaoyun", "sb_sunquan", "sb_zhangjiao", "sb_caocao", "sb_liubei", "sb_sp_zhugeliang", "sb_machao", "sb_diaochan", "sb_caopi", "sb_sunce", "sb_xiahoudun", "sb_xiahoushi", "sb_zhaoyun", "sb_zhurong", "sb_huangzhong", "sb_huanggai", "sb_caoren", "sb_guohuai", "sb_luxun", "sb_sunshangxiang", "sb_guanyu", "sb_gongsunzan", "sb_lvbu", "sp_wangcan", "luotong", "sp_duyu", "wujing", "zhouchu", "wangling", "zhangzhongjing", "db_wenyang", "sp_huaman", "sp_zhangchangpu", "sp_huangfusong", "re_heqi", "mb_chengyu", "zhangxingcai", "mb_mayunlu", "xizhicai", "yangxiu", "dongyun", "zhaoxiang", "quyi", "chenlin", "taoqian", "guansuo", "sunhao", "shixie","shenpei", "re_wangyun", "liuyan", "beimihu", "simahui",  "sp_sufei", "re_baosanniang", "caoying", "shamoke", "xurong", "zhouqun", "ol_wanglang",  "zhangqiying", "gongsunkang", "chendeng", "mb_wutugu", "fuqian", "qiaozhou", "mb_lingju", "wangyuanji", "yanghuiyu", "liuye", "simazhao", "yangbiao", "peixiu", "xin_guozhao", "sp_jianggan", "mb_sp_zhenji", "mb_qinghegongzhu", "mb_zerong", "jiangji", "sp_sunce", "jsrg_yangqiu", 
];

/** 精品 —— 标签“精品” */
export const RARE = [
	"re_yuanshu", "huaxiong", "caiwenji", "wangji", "kuailiangkuaiyue", "yanyan", "xin_sunliang", "luji", "yl_luzhi", "re_guanqiujian", "chendao", "lukang", "zhoufei", "zhangxiu", "yl_yuanshu", "old_guanzhang", "liaohua", "chengpu", "handang", "zhonghui", "re_gongsunzan", "manchong", "guohuai", "caochong", "guanping", "liufeng", "jianyong", "yufan", "panzhangmazhong", "zhuran", "xin_liru", "fuhuanghou", "hanhaoshihuan", "chenqun", "caozhen", "zhangsong", "wuyi", "zhoucang", "zhuhuan", "guyong", "sunluban", "caifuren", "guohuanghou", "sunziliufang", "huanghao", "liyan", "sundeng", "cenhun", "liuyu", "xinxianying", "wuxian", "qinmi", "xushi", "caiyong", "caojie", "mb_xuezong", "re_caocao", "re_simayi", "re_guojia", "re_zhangliao", "re_xuzhu", "re_zhaoyun", "re_guanyu", "re_machao", "re_zhouyu", "re_lvmeng", "re_ganning", "re_luxun", "re_daqiao", "re_huanggai", "re_lvbu", "re_huatuo", "re_liubei", "re_diaochan", "re_huangyueying", "re_sunquan", "re_sunshangxiang", "re_zhenji", "re_zhugeliang", "re_huaxiong", "xin_xiahoudun", "xin_zhangfei", "old_yuanshu", "xf_yiji", "re_xiaoqiao", "xin_zhoutai", "re_xiahouyuan", "sp_zhangjiao", "re_yuji", "re_weiyan", "re_pangtong", "re_sp_zhugeliang", "re_xunyu", "re_dianwei", "re_yanwen", "xin_yuanshao", "re_pangde", "re_dongzhuo", "re_sunjian", "re_zhurong", "re_caopi", "re_xuhuang", "re_menghuo", "re_liushan", "re_dengai", "re_jiangwei", "re_caiwenji", "re_zhangzhang", "re_sunben", "re_yanyan", "re_wangji", "re_zhoufei", "re_lingtong", "re_wuguotai", "re_gaoshun", "re_caozhi", "xin_fazheng", "xin_liaohua", "xin_caozhang", "re_liubiao", "re_handang", "xin_chengpu", "xin_gongsunzan", "re_wangyi", "re_guanzhang", "old_madai", "xin_jianyong", "xin_guohuai", "xin_panzhangmazhong", "xin_fuhuanghou", "re_yufan", "re_manchong", "xin_zhoucang", "xin_caifuren", "xin_guyong", "xin_sunluban", "xin_caozhen", "xin_wuyi", "xin_zhuhuan", "re_chenqun", "xin_zhangyi", "xin_sunxiu", "xin_quancong", "xin_zhuzhi", "xin_caoxiu", "mb_simafu", "mb_wenqin", "mb_simazhou", "mb_sp_guanqiujian", "chengji", "lizhaojiaobo", "mb_jiachong", "shen_guanyu", "shen_lvmeng", "shen_zhugeliang", "shen_zhouyu", "lingcao", "sunru", "zhuji", "mb_cheliji", "yj_zhanghe", "yj_zhangliao", "yj_xuhuang", "yj_wanglang", "hefei_lidian", "hefei_yuejin", "friend_xushu", "friend_pangtong", 
	//
	"pot_lougui", "mb_xiahoushang", "sunsháo", "mb_yanghong", "pot_chendao", "mb_tianfeng", "pot_chenqun", "pot_chengpu", "tw_wangchang", "mb_huangzu", "pangxi", "mb_zhangyan", "mb_chenzhi", "mb_sunjun", "pot_caozhen", "pot_lusu", 
	//
	"sb_zhouyu", "sb_zhenji", "sb_daqiao", "sb_liubiao", "sb_xunyu", "sb_jiaxu", "sb_chentai", "sb_xuhuang", "sb_fazheng", "sb_chengong", "sb_pangtong", "sb_zhanghe", "sb_ganning", "sb_handang", "sb_guojia", "sb_zhuran", "liucheng", "sp_yangwan", "sb_zhangfei", "sb_xiaoqiao", "sb_xiahouyuan", "sb_yujin", "sb_lvmeng","sb_yl_luzhi", "sb_huangyueying", "sb_gaoshun", "sb_zhugejin", "sb_huaxiong", "sb_jiangwei", "sb_yuanshao", "sb_menghuo", "sb_zhangliao",
	// 
	"sp_chenzhen", "sp_sunshao", "sp_xunchen", "sp_bianfuren", "feiyi", "sp_mifuren", "sp_xinpi", "wangfuzhaolei", "sp_kongrong", "sp_yanghu", "caizhenji", "xiangchong", "sp_huaxin", "sp_xujing", "sp_zhangwen", "liuzhang", "qiaogong", "sp_chendong", "yuanhuan", "sp_zongyu", "sp_wangshuang", "sunyi", "sp_gaolan", "sp_cuiyan", "sp_jiangwan", "sp_jiangqing", "sp_lvfan", "sp_zhujun", "liuba", 
	//
	"zhugedan", "caoang", "jsp_guanyu", "maliang", "xiahouba", "sp_sunshangxiang", "zhugejin", "fuwan", "sp_jiangwei", "wenpin", "yuejin", "zhugeke", "zhangbao", "mb_guanyinping", "sp_caoren", "sp_caiwenji", "simalang", "daxiaoqiao", "sp_diaochan", "sp_zhaoyun", "liuxie", "re_lidian", "litong", "re_xushu", "mizhu", "zhanglu", "yanbaihu", "tadun", "jsp_huangyueying", "mb_dongbai", "lvqian", "sunqian", "mazhong", "buzhi", "panjun", "re_jsp_pangtong", "sp_liuqi", "dongcheng", "re_weiwenzhugezhi", "zhoufang", "fanchou", "sp_taishici", "yangyi", "duji", "lvdai", "lijue", "liuyao", "luzhi", "lvkai", "kanze", "zhangji", "re_zhangliang", "jiakui", "re_zhanggong", "re_xugong", "yanjun", "guosi", "furong", "zhangyì", "dengzhi", "hucheer", "dingyuan", "ruanhui", "sp_maojie", "wangjun", "yanpu", "mayuanyi", "xin_mamidi", "hujinding", "zhaotongzhaoguang", "zhuling", "mb_zhugeguo", "sp_caosong", "sp_pengyang", "liwei", "qianzhao", "yanxiang", "xin_hansui", "yangfu", "tw_puyangxing", "mb_ganfuren", "xin_huojun", "laimin", "xin_wuban", "mb_huban", "baoxin", "mb_chengui", "muludawang", "yangfeng", "mb_mengda", "mb_wangjing", "zhangbu", "wuke", "mb_caocao", "dc_yuejiu", "mb_cuimao", "mb_tw_zhangji", "tw_yujin", "tw_mateng", "tw_bingyuan", 

];

/** 普通 —— 标签“普通” */
export const COMMON = [
	"caocao", "simayi", "xiahoudun", "zhangliao", "xuzhu", "guojia", "zhenji", "liubei", "guanyu", "zhangfei", "zhugeliang", "zhaoyun", "machao", "huangyueying", "sunquan", "ganning", "lvmeng", "huanggai", "zhouyu", "daqiao", "luxun", "sunshangxiang", "huatuo", "lvbu", "diaochan", "zhangjiao", "yuji", "old_zhoutai", "old_caoren", "xiahouyuan", "xiaoqiao", "huangzhong", "weiyan", "dianwei", "xunyu", "pangtong", "sp_zhugeliang", "taishici", "yanwen", "re_yuanshao", "pangde", "caopi", "xuhuang", "menghuo", "zhurong", "re_lusu", "sunjian", "dongzhuo", "jiaxu", "dengai", "zhanghe", "liushan", "jiangwei", "zhangzhang", "sunce", "caozhi", "yujin", "fazheng", "xin_masu", "xin_xushu", "xusheng", "lingtong", "wuguotai", "chengong", "gaoshun", "old_wangyi", "xunyou", "madai", "bulianshi", "liubiao", "caozhang", "caoxiu", "caorui", "mb_zhongyao", "xiahoushi", "liuchen", "zhangyi", "old_zhuzhi", "quancong", "sunxiu", "gongsunyuan", "guotufengji", "panfeng", "dingfeng", "hetaihou", "mb_sunluyu", "sp_jiaxu", "zumao", "sp_machao", "mb_caohong", "sp_pangde", "lifeng", 
];

/**
 * 5 星武将（其余默认 4 星）。
 * 如果“史诗”就等于 5 星，把下面 …EPIC 那行的注释放开，就不用重复填了。
 */
export const FIVE_STAR = [
	"huangyueying", "sunhanhua", "sb_huangzhong", "db_wenyang", "shen_xunyu", "shen_sunce", "yangbiao", "sp_duyu", "nanhualaoxian", "shen_guojia", "shen_ganning", "xuyou", "re_xusheng", "re_jikang", "wangyuanji", "re_baosanniang", "re_zuoci", "caoying", "zhangrang", "mb_caochun", "mb_lingju", "majun", "xurong", "miheng", "zuoci", "liuzan", "zhugeke", "xin_xushu", "shen_zhaoyun", "shen_caocao", "xizhicai", "pangdegong", "re_huangzhong", "liuyan", "re_sunquan", "shen_simayi", "mb_caomao", "pot_weiyan", "pot_taishici", "friend_zhugeliang", "pot_yuji", "shen_lusu", "luotong", "shen_taishici", "shichangshi", "mb_zerong", "pot_guoyuan", "sb_sunshangxiang", 
];

/** 星数只有两档 */
export const STARS = { five: 5, normal: 4 };

/** id → 品质，由上面三个数组自动生成，不用手填 */
export const QUALITY = Object.fromEntries([
	...EPIC.map(id => [id, "epic"]),
	...RARE.map(id => [id, "rare"]),
	...COMMON.map(id => [id, "common"]),
]);

/** 取某个武将应有的星数；斗转星移的 charRank() 直接改成调用它 */
export function starsOf(id) {
	return FIVE_STAR.includes(id) ? STARS.five : STARS.normal;
}

/**
 * 把取星函数挂到全局，供别的扩展（斗转星移）调用。
 * 跨扩展 import 在打包/压缩时会失效，走全局最稳。
 */
export function publishStars() {
	window.dzxy_starsOf = starsOf;
}

/**
 * 一次性把品质写进 lib.rank.rarity，并挂上星数函数。
 *
 * 注意调用时机：必须在 lib.rank 已经存在之后。
 * lib.rank 是在 loadMode() → mixinLibrary() 里赋值的（核心 init 流程 518 行），
 * 而扩展的 precontent 更早（导入扩展时），那时 lib.rank 还是 undefined，会白跑。
 * 放在扩展的 content() 里就对了。
 *
 * @returns {number} 实际写入的武将数（供日志用）
 */
export function applyQualityRank() {
	const rarity = lib?.rank?.rarity;
	if (!rarity) return 0;
	const buckets = ["legend", "epic", "rare", "junk"];
	let count = 0;
	for (const [id, quality] of Object.entries(QUALITY)) {
		for (const bucket of buckets) {
			const list = rarity[bucket];
			if (!Array.isArray(list)) continue;
			const index = list.indexOf(id);
			if (index >= 0) list.splice(index, 1);
		}
		if (quality !== "common" && Array.isArray(rarity[quality])) {
			rarity[quality].push(id);
			count++;
		}
	}
	return count;
}
