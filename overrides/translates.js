import { lib, get } from "noname";

const NORMALIZE_STAR_PREFIX = true;

function normalizeStarInTranslates() {
	let count = 0;
	for (const key of Object.keys(lib.translate)) {
		const val = lib.translate[key];
		if (typeof val !== "string") continue;
		if (!val.includes("☆") && !val.includes("★")) continue;
		lib.translate[key] = val.replace(/☆|★/g, "星");
		count++;
	}
	return count;
}

export function applyTranslateOverrides() {
	let count = 0;
	for (const [key, value] of Object.entries(TRANSLATE_OVERRIDES)) {
		lib.translate[key] = typeof value === "function" ? value() : value;
		count++;
	}
	// 不想用：把上面 NORMALIZE_STAR_PREFIX 改成 false，或注释掉下面两行
	if (NORMALIZE_STAR_PREFIX) {
		count += normalizeStarInTranslates();
	}
	return count;
}

export const TRANSLATE_OVERRIDES = {
	// 武将显示名
	old_yuanshu: "界袁术",
	re_xiahouyuan: "界夏侯渊",
	re_huangzhong: "界黄忠",
	re_weiyan: "界魏延",
	re_yuji: "界于吉",
	sp_zhangjiao: "界张角",
	re_pangde: "界庞德",
	re_xuhuang: "界徐晃",
	caiwenji: "蔡文姬",
	re_caiwenji: "界蔡文姬",
	sp_caiwenji: "SP蔡文姬",
	re_lidian: "李典",
	re_xushu: "SP徐庶",
	xin_fazheng: "界法正",
	old_madai: "界马岱",
	xiahouyuan: "夏侯渊",
	huangzhong: "黄忠",
	weiyan: "魏延",
	yuji: "于吉",
	zhangjiao: "张角",
	sp_zhugeliang: "卧龙诸葛",
	xf_yiji: "界伊籍",
	xuhuang: "徐晃",
	re_sp_zhugeliang: "界卧龙诸葛",
	mb_wenqin: "文钦",
	zhangzhongjing: "张仲景",
	tw_wangchang: "势王昶",
	re_sunben: "界孙策",
	jsrg_yangqiu: "阳球",
	zhenji: "甄姬",
	re_zhenji: "界甄姬",
	sb_zhenji: "谋甄姬",
	mb_sp_zhengji: "SP甄姬",
	re_gongsunzan: "公孙瓒",
	mb_simazhao: "司马昭",



	friendfangqiu_info: `限定技，当你执行${get.poptip("friendyance_minigame")}后，你可以展示你的${get.poptip("friendyance_minigame")}预测。若如此做，本次${get.poptip("friendyance_minigame")}的预测全部验证后，执行效果的值均+1，然后若${get.poptip("friendyance_minigame")}预测的牌数大于3且预测全部正确，该技能可以再次发动。`,
	friendqihui_info: "锁定技，当你使用牌时，若你没有此牌对应类别的标记，你获得1个对应类别的“启诲”标记；然后若你拥有3个“启诲”标记，你移除2个“启诲”标记并选择一项：回复1点体；你摸两张牌；你使用的下一张牌不计入使用次数且无次数限制。",
	fengpo_info: "每阶段每项限一次，当你使用【杀】或【决斗】指定一名其他角色为唯一目标后，你可以选择一项：1.摸X张牌；2.令此牌的基础伤害值+X（X为你与其的手牌和装备牌区的♦牌数）。",
	ruoyu_info: `主公技，觉醒技，准备阶段，若你的体力是全场最少的(或之一)，你须增加1点体力上限并回复1点体力，然后获得技能${get.poptip("jijiang")}。`,
	zhiji_info: `觉醒技，准备阶段，若你没有手牌，你须回复1点体力或摸两张牌，然后减1点体力上限，并获得技能${get.poptip("guanxing")}。`,
	fuhun_info: `你可以将两张手牌当做【杀】使用或打出；当你于出牌阶段以此法使用的【杀】造成伤害后，你获得${get.poptip("new_rewusheng")}和${get.poptip("new_repaoxiao")}直到回合结束。`,
	pothongyi_info: "锁定技，游戏开始时，你获得2个“毅”标记（至多拥有4个）；你造成或受到伤害后，获得1个“毅”。+<br>准备阶段（X为你此时拥有的“毅”标记数），你选择执行一项，并于结束阶段执行另一项：+<br>1.摸X张牌；+<br>2.清空“毅”标记。",
	pothongyi_info: "锁定技，游戏开始时，你获得2个“毅”标记（至多拥有4个）；你造成或受到伤害后，获得1个“毅”。<br>准备阶段（X为你此时拥有的“毅”标记数），你选择执行一项，并于结束阶段执行另一项：<br>1.摸X张牌；<br>2.移去所有“毅”标记。",




	/**
	 * 新武将
	 */
	//势赵云
	pot_zhaoyun: '势赵云',
	pot_zhaoyun_prefix: '势',
	potwuyi: '武翊',
	potwuyi_use: '武翊',
	potwuyi_info: '锁定技，你记录你从手牌中使用或打出过的基本牌牌名。根据已记录的牌名数，你获得以下效果：不小于1：每轮限一次，你可以视为使用一张【杀】或【闪】；不小于2：你使用基本牌无次数限制；不小于3：你使用基本牌无距离限制；不小于4：你的手牌数始终为4。',
	potcuifeng: '摧锋',
	potcuifeng_info: '每轮限两次，每回合结束时，你可以视为对当前回合角色使用一张伤害值+X的【决斗】（X为本回合所有角色打出【杀】的次数）。',
};

