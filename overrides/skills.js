import { lib, get, game, ui, _status } from "noname";

/** @returns {number} 挂载的技能补丁/新建数 */
export function applySkillPatches() {
	let count = 0;
	// 新建技能已在 rebuild 前注册；这里再跑一遍保证开局 resync 时仍在
	try {
		count += applySkillCreates();
	} catch (e) {
		console.error("[手杀武将] 新建技能注册失败", e);
	}
	const patches = [patchFriendfangqiuThreshold, patchMbtanfengChoiceText];
	for (const patch of patches) {
		try {
			if (patch() !== false) count++;
		} catch (e) {
			console.error(`[手杀武将] 技能补丁失败: ${patch.name}`, e);
		}
	}
	return count;
}

/** @returns {number} */
export function applySkillCreates() {
	let count = 0;
	if (!lib.skill) lib.skill = {};
	for (const [id, info] of Object.entries(SKILL_CREATES)) {
		try {
			lib.skill[id] = info;
			if (typeof game.finishSkill === "function") {
				game.finishSkill(id);
			}
			count++;
		} catch (e) {
			console.error(`[手杀武将] 注册技能失败: ${id}`, e);
		}
	}
	return count;
}

// 创建新技能
export const SKILL_CREATES = {
}

// 方遒：演策全部猜对且预测牌数 ≥4 才恢复限定技
function patchFriendfangqiuThreshold() {
	const check = lib.skill.friendyance?.subSkill?.check;
	if (check._ss_fangqiu_patched) return true;
	const original = check.content;
	check.content = async function (event, trigger, player) {
		const storage = player.getStorage("friendyance_record");
		const origLogSkill = player.logSkill;
		const origRestoreSkill = player.restoreSkill;

		player.logSkill = function (name, ...args) {
			if (name === "friendfangqiu" && !(storage?.[3] >= 4)) return;
			return origLogSkill.apply(this, [name, ...args]);
		};
		player.restoreSkill = function (name, ...args) {
			if (name === "friendfangqiu" && !(storage?.[3] >= 4)) return;
			return origRestoreSkill.apply(this, [name, ...args]);
		};

		try {
			return await original.apply(this, arguments);
		} finally {
			player.logSkill = origLogSkill;
			player.restoreSkill = origRestoreSkill;
		}
	};
	check._ss_fangqiu_patched = true;
	return true;
}
function patchMbtanfengChoiceText() {
	const skill = lib.skill.mbtanfeng;
	if (!skill?.cost) return false;
	if (skill._ss_tanfeng_patched) return true;
	const original = skill.cost;
	skill.cost = async function (event, trigger, player) {
		const origChooseButton = player.chooseButton;
		player.chooseButton = function (content, ...args) {
			if (Array.isArray(content)) {
				for (const item of content) {
					if (!Array.isArray(item) || item[1] !== "textbutton" || !Array.isArray(item[0])) continue;
					for (const btn of item[0]) {
						if (btn[0] === "discard") {
							btn[1] = "弃置一名角色牌";
						} else if (btn[0] === "damage") {
							btn[1] = "造成火属性伤害";
						}
					}
				}
			}
			return origChooseButton.call(this, content, ...args);
		};
		try {
			return await original.apply(this, arguments);
		} finally {
			player.chooseButton = origChooseButton;
		}
	};
	skill._ss_tanfeng_patched = true;
	return true;
}


lib.skill.friendqihui = {
		audio: 3,
		trigger: {
			player: "useCard"
		},
		filter(event, player) {
			const storage = player.getStorage("friendqihui");
			return !storage.includes(get.type2(event.card)) || storage.length >= 3;
		},
		forced: true,
		async content(event, trigger, player) {
			const {
				name: skillName
			} = event;
			player.markAuto(skillName, [get.type2(trigger.card)]);
			if (player.getStorage(skillName).length >= 3) {
				const {
					result: {
						links
					},
				} = await player.chooseButton(["选择你要移去的“启诲”标记", [player.getStorage(skillName), "vcard"]], [2, 2], true).set("ai", button => {
					const player = get.player();
					return (
						1 +
						Math.random() +
						player.countCards("he", card => {
							return get.type2(card) === button.link[2] && player.hasValueTarget(card);
						})
					);
				});
				if (!links?.length) {
					return;
				}
				player.unmarkAuto(
					skillName,
					links.map(link => link[2])
				);
				const {
					result
				} = await player
					.chooseButton(
						[
							"启诲：请执行一项",
							[
								[
									["recover", "回复1点体力"],
									["draw", "摸两张牌"],
									["use", "使用的下一张牌无任何次数限制"],
								],
								"textbutton",
							],
						],
						true
					)
					.set("ai", button => {
						const player = get.player();
						if (button.link === "recover") {
							return get.recoverEffect(player, player, player);
						}
						if (button.link === "draw") {
							return get.effect(player, {
								name: "draw"
							}, player, player) * 2;
						}
						return Math.max(
							...[0].concat(
								player
									.getCards("he", card => {
										return player.hasValueTarget(card, false);
									})
									.map(card => player.getUseValue(card, false))
							)
						);
					})
					.set("filterButton", button => {
						const player = get.player();
						return button.link !== "recover" || player.isDamaged();
					});
				if (result.bool) {
					switch (result.links[0]) {
						case "recover":
							await player.recover();
							break;
						case "draw":
							await player.draw(2);
							break;
						default:
							player.addSkill(skillName + "_unlimit");
					}
				}
			}
		},
		intro: {
			content: "已记录：$"
		},
		subSkill: {
			unlimit: {
				charlotte: true,
				mod: {
					cardUsable: () => Infinity
				},
				trigger: {
					player: "useCard1"
				},
				forced: true,
				popup: false,
				firstDo: true,
				async content(event, trigger, player) {
					player.removeSkill(event.name);
					const {
						card
					} = trigger;
					if (trigger.addCount !== false) {
						trigger.addCount = false;
						player.getStat("card")[card.name]--;
					}
				},
				mark: true,
				intro: {
					content: "使用的下一张牌无任何次数限制"
				},
			},
		},
};
lib.skill.fengpo = {
	audio: 2,
	trigger: {
		player: "useCardToPlayered",
	},
	filter(event2, player2) {
		if (event2.targets.length != 1 || !["sha", "juedou"].includes(event2.card.name)) {
			return false;
		}
		if (event2.target == player2) {
			return false;
		}
		var phase = event2.getParent("phase");
		var used0 = player2.hasHistory("useSkill", function (evt) {
			return evt.skill == "fengpo" && evt.result && evt.result.cost_data == 0 && evt.getParent("phase") == phase;
		});
		var used1 = player2.hasHistory("useSkill", function (evt) {
			return evt.skill == "fengpo" && evt.result && evt.result.cost_data == 1 && evt.getParent("phase") == phase;
		});
		return !(used0 && used1);
	},
	async cost(event2, trigger2, player2) {
		const target = trigger2.target;
		const nd = player2.countCards("he", { suit: "diamond" }) + target.countCards("he", { suit: "diamond" });
		const phase = trigger2.getParent("phase");
		const used = function (i) {
			return player2.hasHistory("useSkill", function (evt) {
				return evt.skill == "fengpo" && evt.result && evt.result.cost_data == i && evt.getParent("phase") == phase;
			});
		};
		const list = [];
		if (!used(0)) list.push("摸牌");
		if (!used(1)) list.push("增加伤害");
		if (!list.length) {
			event2.result = { bool: false };
			return;
		}
		const result = await player2
			.chooseControl(list.concat("cancel2"))
			.set("prompt", get.prompt(event2.skill, target))
			.set("prompt2", "你可以选择一项：1.摸" + nd + "张牌；2.令" + get.translation(trigger2.card) + "的基础伤害值+" + nd + "。（X为你与其手牌及装备区的♦牌数之和）")
			.forResult();
		if (result.control != "cancel2") {
			event2.result = {
				bool: true,
				cost_data: list.indexOf(result.control),
			};
		}
	},
	async content(event2, trigger2, player2) {
		const target = trigger2.target;
		const nd = player2.countCards("he", { suit: "diamond" }) + target.countCards("he", { suit: "diamond" });
		if (event2.cost_data == 0) {
			await player2.draw(nd);
		} else {
			const evt = trigger2.getParent();
			if (typeof evt.baseDamage != "number") {
				evt.baseDamage = 1;
			}
			evt.baseDamage += nd;
		}
	},
};
lib.skill.ruoyu = {
	skillAnimation: true,
	animationColor: "fire",
	audio: 2,
	audioname: ["re_liushan"],
	juexingji: true,
	zhuSkill: true,
	keepSkill: true,
	derivation: "jijiang",
	trigger: { player: "phaseZhunbeiBegin" },
	forced: true,
	filter(event, player) {
		return player.isMinHp();
	},
	async content(event, trigger, player) {
		player.awakenSkill(event.name);
		await player.gainMaxHp();
		await player.recover();
		await player.addSkills("jijiang");
	},
};
lib.skill.zhiji = {
	skillAnimation: true,
	animationColor: "fire",
	audio: 2,
	audioname: ["re_jiangwei"],
	juexingji: true,
	derivation: "guanxing",
	trigger: { player: "phaseZhunbeiBegin" },
	forced: true,
	filter(event, player) {
		if (player.storage.zhiji) {
			return false;
		}
		return player.countCards("h") == 0;
	},
	async content(event, trigger, player) {
		player.awakenSkill(event.name);
		await player.chooseDrawRecover(2, true);
		await player.loseMaxHp();
		await player.addSkills("guanxing");
	},
};
lib.skill.fuhun = {
	enable: ["chooseToUse", "chooseToRespond"],
	filterCard: true,
	selectCard: 2,
	position: "hs",
	audio: 2,
	audioname: ["re_guanzhang"],
	derivation: ["new_rewusheng", "new_repaoxiao"],
	viewAs: { name: "sha" },
	prompt: "将两张手牌当杀使用或打出",
	viewAsFilter(player) {
		return player.countCards("hs") > 1;
	},
	check(card) {
		if (_status.event.player.hasSkill("new_rewusheng") && get.color(card) == "red") {
			return 0;
		}
		if (_status.event.name == "chooseToRespond") {
			if (card.name == "sha") {
				return 0;
			}
			return 6 - get.useful(card);
		}
		if (_status.event.player.countCards("hs") < 4) {
			return 6 - get.useful(card);
		}
		return 7 - get.useful(card);
	},
	ai: {
		respondSha: true,
		skillTagFilter(player) {
			if (player.countCards("hs") < 2) {
				return false;
			}
		},
		order(item, player) {
			if (player.hasSkill("new_rewusheng") && player.hasSkill("new_repaoxiao")) {
				return 1;
			}
			if (player.countCards("hs") < 4) {
				return 1;
			}
			return 4;
		},
	},
	group: "fuhun_effect",
	subSkill: {
		effect: {
			audio: "fuhun",
			audioname: ["re_guanzhang"],
			trigger: { source: "damageSource" },
			forced: true,
			sourceSkill: "fuhun",
			filter(event, player) {
				if (["new_rewusheng", "new_repaoxiao"].every(skill => player.hasSkill(skill, null, false, false))) {
					return false;
				}
				return event.getParent().skill == "fuhun";
			},
			async content(event, trigger, player) {
				await player.addTempSkills(["new_rewusheng", "new_repaoxiao"]);
			},
		},
	},
};
