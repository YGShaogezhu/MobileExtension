// 热门 → 新上线：在下面填写武将 ID，显示顺序与填写顺序一致。
// 每个 ID 用英文引号包住，以英文逗号分隔；保存后重新加载扩展生效。
// 示例：'mb_simazhao', 'sp_zhaoyun',
// 留空时“新上线”仍会显示，但列表为空；重复或未加载的武将会自动跳过。
export const HOT_NEW_CHARACTERS = [
	// 在这里填写武将 ID
];

export const HOT_CATEGORIES = [
	{
		id: 'hot_player',
		name: '玩家推荐',
		characters: [
			'sp_zhaoyun', // SP赵云
			'zhoutai', // 界周泰（本体 ID 为 zhoutai）
			'zhangchunhua', // 张春华
			'zhonghui', // 钟会
			'caopi', // 曹丕
			'dengai', // 邓艾
			're_lusu', // 鲁肃（非旧鲁肃、界鲁肃）
		],
	},
	{ id: 'hot_new', name: '新上线', characters: HOT_NEW_CHARACTERS },
	{
		id: 'hot_rank',
		name: '官阶推荐',
		characters: [
			'zhongyao', // 钟繇
			'zhugeguo', // 诸葛果
			'chengyu', // 程昱
			'caochun', // 曹纯
			'wutugu', // 兀突骨
		],
	},
	{ id: 'hot_five_star', name: '五星' }, // 使用当前星级配置动态筛选
];
