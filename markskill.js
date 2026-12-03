decadeModule.import(function (lib, game, ui, get, ai, _status) {
	//不需要标记数量的
	lib.nonumberMark = ["dcfudao_effect", "dcfudao_deadmark", "xinzhoufu2", "zhaxiang2", "jiaoying2", "juguan_draw", "new_zhixi_mark2", "dshj_lingren_Debuff", "zhente2", "drlt_zhenggu_mark", "yufeng2", "xinzhaofu_effect", "dulie", "zlshoufu2", "spshanxi", "taomie", "drlt_jieying_mark", "bifa2", "zongkui_mark", "xingbu_effect1", "xingbu_effect2", "xingbu_effect3", "xinfu_xionghuo_disable", "xinfu_xionghuo_low", "fyjianyux", "biaozhao", "rebiaozhao", "residi2", "shencai_loseHp", "shencai_weapon", "shencai_respond", "shencai_distance", , "jianjie_huoji", "jianjie_lianhuan", "jsrgbiaozhao_A", "jsrgbiaozhao_B", "dawu2", "kuangfeng2"];
	//不需要额外按钮的
	lib.noskillControl = ["twjichou_give", "lianhuan2", "ollianhuan5", "lianhuan5"];
	Array.prototype.transSuit = function (a, b, c) {
		if (this.includes(a)) {
			this.remove(a);
			this.push(c);
		}
		if (this.includes(b)) {
			this.remove(b);
			this.push(c);
		}
		return this;
	};
	//按花色排
	Array.prototype.sortBySuit = function () {
		var arr = this.slice();
		var arr1 = [];
		if (arr.includes("heart") || arr.includes("♥︎") || arr.includes("♥️")) arr1.push("♥️");
		if (arr.includes("diamond") || arr.includes("♦︎") || arr.includes("♦️")) arr1.push("♦️");
		if (arr.includes("spade") || arr.includes("♠︎") || arr.includes("♠️")) arr1.push("♠️");
		if (arr.includes("club") || arr.includes("♣︎") || arr.includes("♣️")) arr1.push("♣️");
		/*
		arr.transSuit('heart', '♥︎', '♥️');
		arr.transSuit('diamond', "♦︎", '♦️');
		arr.transSuit('spade', "♠︎", '♠️');
		arr.transSuit('club', "♣︎", '♣️');*/
		/*   if (arr.includes('basic')) arr.remove('basic');
		if (arr.includes('equip')) arr.remove('equip');
		if (arr.includes('trick')) arr.remove('trick');*/
		return arr1;
	};
	//按type排
	Array.prototype.sortByType = function (a) {
		var arr = this.slice();
		var arr1 = [];
		if (!a) {
			if (arr.includes("basic")) arr1.push("基");
			if (arr.includes("trick")) arr1.push("锦");
			if (arr.includes("equip")) arr1.push("装");
		} else {
			if (arr.includes("basic")) arr1.push("basic");
			if (arr.includes("trick")) arr1.push("trick");
			if (arr.includes("equip")) arr1.push("equip");
		}
		return arr1;
	};
	//正则替换组
	lib.suitsymbols = {
		"♦️": "<span style='font-size: 11.5px;color:red;-webkit-text-stroke: 0.1px white;text-shadow:0 0 2px white;vertical-align: 1.7px;'>♦️</span>",
		"♥️": "<span style='font-size: 11px;color:red;-webkit-text-stroke: 0.1px white;text-shadow:0 0 2px white;;vertical-align: 2px;'>♥</span>️️",
		"♠️": "<span style='font-size: 11px;color:black;-webkit-text-stroke: 0.1px white;text-shadow:0 0 2px white;;vertical-align: 2px;'>♠️</span>️️",
		"♣️": "<span style='font-size: 11px;color:black;-webkit-text-stroke: 0.1px white;text-shadow:0 0 2px white;;vertical-align: 2px;'>♣️</span>️️",
		"♥︎": "<span style='font-size: 11px;color:red;-webkit-text-stroke: 0.1px white;text-shadow:0 0 2px white;;vertical-align: 2px;'>♥️</span>",
		"♦︎": "<span style='font-size: 11.5px;color:red;-webkit-text-stroke: 0.1px white;text-shadow:0 0 2px white;;vertical-align: 1.7px;'>♦️</span>",
		"♠︎": "<span style='font-size: 11px;color:black;-webkit-text-stroke: 0.1px white;text-shadow:0 0 2px white;;vertical-align: 2px;'>♠️</span>",
		"♣︎": "<span style='font-size: 11px;color:black;-webkit-text-stroke: 0.1px white;text-shadow:0 0 2px white;;vertical-align: 2px;'>♣️</span>",
	};
	//移动按钮的函数
	//lib.dragmydiv
	lib.dragmydiv = function (node, click) {
		var myDiv = node;
		var isDragging = false;
		var startX,
			startY,
			offsetX = 0,
			offsetY = 0;
		var isMobile = navigator.userAgent.match(/(Android|iPhone|SymbianOS|Windows Phone|iPad|iPod)/i);
		var dragevent;

		if (isMobile) {
			dragevent = ["touchstart", "touchmove", "touchend"];
		} else {
			dragevent = ["mousedown", "mousemove", "mouseup"];
		}

		myDiv.addEventListener(dragevent[0], function (event) {
			isDragging = true;
			if (isMobile) {
				startX = event.touches[0].clientX;
				startY = event.touches[0].clientY;
			} else {
				startX = event.clientX;
				startY = event.clientY;
			}

			var transformStyle = window.getComputedStyle(myDiv).getPropertyValue("transform");
			if (transformStyle !== "none") {
				var transformMatrix = transformStyle.match(/matrix.*\((.+)\)/)[1].split(", ");
				offsetX = parseInt(transformMatrix[4], 10);
				offsetY = parseInt(transformMatrix[5], 10);
			}
		});

		document.addEventListener(dragevent[1], function (event) {
			if (isDragging) {
				var x, y;
				if (isMobile) {
					x = (offsetX + event.touches[0].clientX - startX) / game.documentZoom;
					y = (offsetY + event.touches[0].clientY - startY) / game.documentZoom;
				} else {
					x = (offsetX + event.clientX - startX) / game.documentZoom;
					y = (offsetY + event.clientY - startY) / game.documentZoom;
				}

				myDiv.style.transform = "translate(" + x + "px," + y + "px)";
			}
		});

		document.addEventListener(dragevent[2], function () {
			if (isDragging) {
				event.stopPropagation();
			}
			isDragging = false;
		});

		myDiv.onclick = click;
	};
	lib.element.player.cooperationWith = function (target, type, reason) {
		var player = this;
		if (!player.storage.cooperation) player.storage.cooperation = [];
		var info = {
			player: this,
			target: target,
			type: type,
			reason: reason,
		};
		player.storage.cooperation.add(info);
		player.addTempSkill("cooperation", {
			player: "dieAfter",
		});
		player.addSkill("cooperation_" + type, {
			player: "dieAfter",
		});
		game.log(player, "向", target, "发起了“协力”，合作类型是", "#g" + get.translation("cooperation_" + type));
		if (!ui.cooperationSquare) {
			ui.cooperationSquare = ui.create.div(".renkubeijinggua", ui.arena);
			ui.cooperationSquare.innerHTML = "协力";
			//EpicFX.utils.movableButton(ui.cooperationSquare, game.cooperationclick);
			lib.dragmydiv(ui.cooperationSquare, game.cooperationclick);
		}
	};
	lib.element.player.removeCooperation = function (info) {
		var player = this;
		var storage = player.getStorage("cooperation");
		if (!storage.includes(info)) return;
		storage.remove(info);
		var unmark = true,
			reason = info.type;
		if (!storage.length) {
			player.removeSkill("cooperation");
		} else {
			for (var i of storage) {
				if (i.type == reason) {
					unmark = false;
					break;
				}
			}
		}
		if (unmark) player.removeSkill("cooperation_" + reason);
		else player.markSkill("cooperation_" + reason);
		if (ui.cooperationSquare) {
			var num = 0;
			for (var i = 0; i < game.players.length; i++) {
				if (game.players[i].getStorage("cooperation").length > 0) break;
				else num++;
			}
			game.log(num);
			if (num == game.players.length) {
				ui.cooperationSquare.remove();
				ui.cooperationSquare = false;
			}
		}
	};
	lib.skill.cooperation.filter = function (event, player) {
		game.log(event.player);
		if (event.name == "die" && event.player.isAlive()) return false;
		var storage = player.getStorage("cooperation");
		for (var info of storage) {
			if (info.target == event.player) return true;
		}
		return false;
	};
	lib.skill._removeXieli = {
		charlotte: true,
		trigger: {
			global: ["dieAfter"],
		},
		forced: true,
		lastDo: true,
		filter: function (event, player) {
			return !game.hasPlayer(function (current) {
				return current.getStorage("cooperation").length > 0;
			});
		},
		content: function () {
			if (ui.cooperationSquare) {
				ui.cooperationSquare.remove();
				ui.cooperationSquare = false;
			}
		},
	};
	lib.element.player.checkCooperationStatus = function (target, reason) {
		var storage = this.getStorage("cooperation");
		for (var info of storage) {
			if (info.target == target && info.reason == reason) {
				var skill = lib.skill["cooperation_" + info.type];
				if (skill && skill.checkx && skill.checkx(info)) return true;
			}
		}
		if (ui.cooperationDialog) {
		}
		return false;
	};
	// Object.assign(game, {
	// 	removeDialog: function () {
	// 		if (window.cooperationDialog) {
	// 			window.cooperationDialog.remove();
	// 			window.cooperationDialog = false;
	// 		}
	// 	},
	// 	cooperationclick: function () {
	// 		if (!window.cooperationDialog) {
	// 			if (ui.dialog) ui.dialog.static = true;
	// 			window.cooperationDialog = ui.create.dialognew("#cooperationDialog");
	// 			//    if(ui.dialog)ui.dialog.static=true;
	// 			window.cooperationDialog.static = true;
	// 			window.cooperationDialog.show();
	// 			let topic = ui.create.div(".shangtiao", window.cooperationDialog);
	// 			let Separator = ui.create.div(".fengefu", window.cooperationDialog);
	// 			let cooperationTitle, performer;
	// 			const topContent = ["发起者", "一同执行者", "协力进度"];
	// 			for (var i = 0; i < 3; i++) {
	// 				cooperationTitle = ui.create.div(".topContent", topic);
	// 				cooperationTitle.innerHTML = topContent[i];
	// 			}
	// 			let concreteXTX,
	// 				xtxBox,
	// 				storagesTogether = [];
	// 			game.players.forEach(function (player) {
	// 				let storages = player.getStorage("cooperation");
	// 				storagesTogether = [...storagesTogether, ...storages];
	// 			});
	// 			for (var storage = 0; storage < storagesTogether.length; storage++) {
	// 				concreteXTX = ui.create.div(".xiatiao", window.cooperationDialog);
	// 				for (var x = 0; x < 3; x++) {
	// 					xtxBox = ui.create.div(".xtxBox" + x, concreteXTX);
	// 					performer = ui.create.div(".downContent", xtxBox);
	// 					if (x == 0) {
	// 						performer.style.backgroundImage = storagesTogether[storage].player.node.avatar.style.backgroundImage;
	// 						let performerName = ui.create.div(".performerNamePlayer", performer);
	// 						performerName.innerHTML = get.rawName(storagesTogether[storage].player.name);
	// 					} else if (x == 1) {
	// 						performer.style.backgroundImage = storagesTogether[storage].target.isUnseen(0) ? "linear-gradient(0deg, #000000, #000000)" : storagesTogether[storage].target.node.avatar.style.backgroundImage;
	// 						let performerName = ui.create.div(".performerNameTarget", performer);
	// 						performerName.innerHTML = get.rawName(storagesTogether[storage].target.name);
	// 					} else if (x == 2) {
	// 						if (storagesTogether[storage].type == "draw") {
	// 							var num = storagesTogether[storage].draw || 0;
	// 							performer.innerHTML = num > 7 ? "协力完成" : "还需摸" + (8 - num) + "张牌";
	// 						} else if (storagesTogether[storage].type == "damage") {
	// 							var num = storagesTogether[storage].damage || 0;
	// 							performer.innerHTML = num > 3 ? "协力完成" : "还需造成" + (4 - num) + "点伤害";
	// 						} else if (storagesTogether[storage].type == "discard") {
	// 							var suits = storagesTogether[storage].discard || [];
	// 							var suits2 = ["spade", "heart", "club", "diamond"];
	// 							suits2 = suits2.filter(i => !suits.includes(i));
	// 							performer.innerHTML = suits2.length > 0 ? "还需弃置" + get.translation(suits2) + "花色的牌" : "协力完成";
	// 						} else if (storagesTogether[storage].type == "use") {
	// 							var suits = storagesTogether[storage].used || [];
	// 							var suits2 = ["spade", "heart", "club", "diamond"];
	// 							suits2 = suits2.filter(i => !suits.includes(i));
	// 							performer.innerHTML = suits2.length > 0 ? "还需使用" + get.translation(suits2) + "花色的牌" : "协力完成";
	// 						}
	// 					}
	// 				}
	// 			}
	// 		} else {
	// 			game.removeDialog();
	// 		}
	// 	},
	// });
	// game.updateRenku = function() {
	//     game.broadcast(function(renku) {
	//         _status.renku = renku;
	//     }, _status.renku);
	//     if (!window.rkbg) {
	//         window.rkbg = ui.create.div('.renkubeijinggua', ui.arena);
	//     }
	//     if (_status.renku.length < 6) {
	//         window.rkbg.innerHTML = '仁' + _status.renku.length;
	//     } else {
	//         window.rkbg.innerHTML = '仁' + '<b><font color=\"#FF5500\">' + _status.renku.length;
	//     }
	//     if (_status.renku.length == 0) {
	//         window.rkbg.remove(window.rkbg);
	//         window.rkbg = null;
	//         return;
	//     }
	//     window.rkbg.$give = lib.element.player.$give;
	//     let renkuonclick = function() {
	//         if (!window.dialogguagua) {
	//             //      if(ui.dialog)ui.dialog.static=true;
	//             window.dialogguagua = ui.create.dialog('仁库', _status.renku);
	//             window.dialogguagua.static = true;
	//             window.rkbg.innerHTML = '❌';
	//         } else {
	//             window.dialogguagua.close();
	//             window.dialogguagua.remove();
	//             window.dialogguagua = null;
	//             if (_status.renku.length < 6) {
	//                 window.rkbg.innerHTML = '仁' + _status.renku.length;
	//             } else {
	//                 window.rkbg.innerHTML = '仁' + '<b><font color=\"#FF5500\">' + _status.renku.length;
	//             }
	//         }
	//     };
	//     //    EpicFX.utils.movableButton(window.rkbg,renkuonclick)
	//     lib.dragmydiv(window.rkbg, renkuonclick);
	// };
	lib.element.player.addMark = function (i, num, log) {
		if (!num) num = 1;
		if (this.storage[i] == undefined) this.storage[i] = 0;
		this.storage[i] += num;
		if (log !== false) {
			var str = false;
			var info = get.info(i);
			if (info && info.intro && (info.intro.name || info.intro.name2)) str = info.intro.name2 || info.intro.name;
			else str = lib.translate[i];
			if (str) {
				if (!lib.nonumberMark.includes(i)) game.log(this, "获得了", get.cnNumber(num), "个", "#g【" + str + "】");
				else game.log(this, "获得了", "#g【" + str + "】标记");
			}
		}
		this.syncStorage(i);
		this.markSkill(i);
		var next = game.createEvent("addMark");
		next.setContent("emptyEvent");
		next.player = this;
		next.num = num;
		next.markname = i;
	};
	lib.element.player.removeMark = function (i, num, log) {
		if (!num) num = 1;
		if (!this.storage[i]) return;
		if (num > this.storage[i]) num = this.storage[i];
		this.storage[i] -= num;
		if (log !== false) {
			var str = false;
			var info = get.info(i);
			if (info && info.intro && (info.intro.name || info.intro.name2)) str = info.intro.name2 || info.intro.name;
			else str = lib.translate[i];
			if (str) {
				if (!lib.nonumberMark.includes(i)) game.log(this, "移去了", get.cnNumber(num), "个", "#g【" + str + "】");
				else game.log(this, "移去了", "#g【" + str + "】标记");
			}
		}
		this.syncStorage(i);
		this[this.storage[i] || (lib.skill[i] && lib.skill[i].mark) ? "markSkill" : "unmarkSkill"](i);
		var next = game.createEvent("removeMark");
		next.setContent("emptyEvent");
		next.player = this;
		next.num = num;
		next.markname = i;
	};
	lib.element.player.countMark = function (i) {
		if (this.storage[i] == undefined) return 0;
		if (this.storage[i] !== undefined) return this.storage[i];
		if (Array.isArray(this.storage[i])) return this.storage[i].length;
		return 0;
	};
	lib.element.player.hasMark = function (i) {
		return this.countMark(i) > 0;
	};
	lib.element.player.mark = function (item, info, skill) {
		if (get.itemtype(item) == "cards") {
			var marks = new Array(item.length);
			for (var i = 0; i < item.length; i++) marks.push(this.mark(item[i], info));
			return marks;
		}

		var mark;
		if (get.itemtype(item) == "card") {
			mark = item.copy("mark");
			mark.suit = item.suit;
			mark.number = item.number;
			if (item.classList.includes("fullborder")) {
				mark.classList.add("fakejudge");
				mark.classList.add("fakemark");
				if (!mark.node.mark) mark.node.mark = mark.querySelector(".mark-text") || decadeUI.element.create("mark-text", mark);
				mark.node.mark.innerHTML = lib.translate[name.name + "_bg"] || get.translation(name.name)[0];
			}
			item = item.name;
		} else {
			mark = ui.create.div(".card.mark");
			var markText = lib.translate[item + "_bg"];
			if (!markText || markText[0] == "+" || markText[0] == "-") {
				markText = get.translation(item);
				//   .substr(0, 2);
				if (decadeUI.config.playerMarkStyle != "decade") {
					markText = markText[0];
				}
			}
			mark.text = decadeUI.element.create("mark-text", mark);
			if (lib.skill[item] && lib.skill[item].markimage) {
				markText = "　";
				mark.text.style.animation = "none";
				mark.text.setBackgroundImage(lib.skill[item].markimage);
				mark.text.style["box-shadow"] = "none";
				mark.text.style.backgroundPosition = "center";
				mark.text.style.backgroundSize = "contain";
				mark.text.style.backgroundRepeat = "no-repeat";
				mark.text.classList.add("before-hidden");
			} else if (markText.length == 2) mark.text.classList.add("small-text");
			if (lib.skill[item] && lib.skill[item].zhuanhuanji) {
				mark.text.style.animation = "none";
				mark.text.classList.add("before-hidden");
			}
			Object.keys(lib.suitsymbols).forEach(symbol => {
				if (markText.toString().indexOf(symbol) !== -1) {
					markText = markText.replace(new RegExp(symbol, "g"), lib.suitsymbols[symbol]);
				}
			});
			mark.text.innerHTML = markText;
		}

		mark.name = item;
		mark.skill = skill || item;
		if (typeof info == "object") {
			mark.info = info;
		} else if (typeof info == "string") {
			mark.markidentifer = info;
		}

		mark.addEventListener(lib.config.touchscreen ? "touchend" : "click", ui.click.card);
		if (!lib.config.touchscreen) {
			if (lib.config.hover_all) {
				lib.setHover(mark, ui.click.hoverplayer);
			}
			if (lib.config.right_info) {
				mark.oncontextmenu = ui.click.rightplayer;
			}
		}

		this.node.marks.appendChild(mark);
		this.updateMarks();
		ui.updatem(this);
		return mark;
	};
	lib.element.player.updateMark = function (i, storage) {
		if (!this.marks[i]) {
			if (lib.skill[i] && lib.skill[i].intro && (lib.skill[i].zhuanhuanji || this.storage[i] || lib.skill[i].intro.markcount)) {
				//释放对storage的限制保证转换技的storage为false时能显示阴阳
				this.markSkill(i);
				if (!this.marks[i]) return this;
			} else {
				return this;
			}
		}
		var mark = this.marks[i];
		if (storage && this.storage[i]) this.syncStorage(i);
		if (lib.skill[i] && lib.skill[i].intro && !lib.skill[i].intro.nocount && (this.storage[i] || lib.skill[i].intro.markcount || lib.skill[i].zhuanhuanji)) {
			var num = 0;
			if (typeof lib.skill[i].intro.markcount == "function") {
				num = lib.skill[i].intro.markcount(this.storage[i], this);
			} else if (lib.skill[i].intro.markcount == "expansion") {
				num = this.countCards("x", card => card.hasGaintag(i));
			} else if (typeof this.storage[i + "_markcount"] == "number") {
				num = this.storage[i + "_markcount"];
			} else if (i == "ghujia") {
				num = this.hujia;
			} else if (typeof this.storage[i] == "number") {
				if (lib.skill[i].zhuanhuanji) {
					if (this.storage[i] % 2 == 0) num = "阴";
					else num = "阳";
				} else num = this.storage[i];
			} else if (Array.isArray(this.storage[i])) {
				num = this.storage[i].length;
			} else if (typeof this.storage[i] == "string") {
				//修改这里
				if (this.storage[i] == "red" || this.storage[i] == "black") {
					num = this.storage[i] == "red" ? "红" : "黑";
				} else num = get.translation(this.storage[i]);
			} else if (lib.skill[i].zhuanhuanji) {
				num = this.storage[i] ? "阴" : "阳";
			}
			if (num && !lib.nonumberMark.includes(i)) {
				if (!mark.markcount) mark.markcount = decadeUI.element.create("mark-count", mark);
				//正则上色
				Object.keys(lib.suitsymbols).forEach(symbol => {
					if (num.toString().indexOf(symbol) !== -1) {
						num = num.replace(new RegExp(symbol, "g"), lib.suitsymbols[symbol]);
					}
				});
				mark.markcount.innerHTML = num; //textconten不能显示颜色
			} else if (mark.markcount) {
				mark.markcount.delete();
				delete mark.markcount;
			}
		} else {
			if (mark.markcount) {
				mark.markcount.delete();
				delete mark.markcount;
			}

			if (lib.skill[i].mark == "auto") {
				this.unmarkSkill(i);
			}
		}
		return this;
	};
	//==========许攸 成略==========//
	lib.skill.nzry_chenglve = {
		locked: false,
		zhuanhuanji: true,
		enable: "phaseUse",
		usable: 1,
		audio: 2,
		content() {
			"step 0";
			if (player.storage.nzry_chenglve == true) {
				player.draw(2);
				player.chooseToDiscard("h", true);
			} else {
				player.draw();
				player.chooseToDiscard("h", 2, true);
			}
			player.changeZhuanhuanji("nzry_chenglve");
			("step 1");
			if (result.bool) {
				player.storage.nzry_chenglve1 = [];
				for (var i = 0; i < result.cards.length; i++) {
					player.storage.nzry_chenglve1.add(get.suit(result.cards[i], player));
				}
				var str = player.storage.nzry_chenglve1.sortBySuit().join("");
				player.storage.nzry_chenglve2 = "";
				player.addTempSkill("nzry_chenglve1");
				player.addMark("nzry_chenglve2", str);
			}
		},
		ai: {
			order: 2.7,
			result: {
				player(player) {
					if (!player.storage.nzry_chenglve && player.countCards("h") < 3) return 0;
					return 1;
				},
			},
		},
	};
	lib.skill.nzry_chenglve1 = {
		mod: {
			cardUsable(card, player) {
				const suit = get.suit(card);
				if (suit == "unsure" || player.getStorage("nzry_chenglve1").includes(suit)) return Infinity;
			},
			targetInRange(card, player) {
				const suit = get.suit(card);
				if (suit == "unsure" || player.getStorage("nzry_chenglve1").includes(suit)) return true;
			},
		},
		onremove: function (player) {
			player.removeMark("nzry_chenglve2");
		},
	};
	lib.translate.nzry_chenglve2 = "成略";
	lib.skill.nzry_chenglve2 = {
		intro: {
			content(storage, player, skill) {
				var str = player.storage.nzry_chenglve ? "出牌阶段限一次，你可以摸两张牌，然后弃置一张手牌。若如此做，直到本回合结束，你使用与弃置牌花色相同的牌无距离和次数限制" : "出牌阶段限一次，你可以摸一张牌，然后弃置两张手牌。若如此做，直到本回合结束，你使用与弃置牌花色相同的牌无距离和次数限制";
				if (player.storage.nzry_chenglve1) {
					str += "<br><li>当前花色：";
					str += get.translation(player.storage.nzry_chenglve1);
				}
				return str;
			},
		},
	};
	//==========许攸 成略==========//
	//==========许攸 恃才==========//
	lib.skill.nzry_shicai = {
		audio: "nzry_shicai_2",
		locked: false,
		mod: {
			aiOrder(player, card, num) {
				if (num <= 0 || player.nzry_shicai_aiOrder || get.itemtype(card) !== "card" || player.hasSkillTag("abnormalDraw")) return num;
				let type = get.type2(card, false);
				if (
					player.hasHistory("useCard", evt => {
						return get.type2(evt.card, false) == type;
					})
				)
					return num;
				player.nzry_shicai_aiOrder = true;
				let val = player.getUseValue(card, true, true);
				delete player.nzry_shicai_aiOrder;
				return 20 * val;
			},
		},
		trigger: { player: ["useCardAfter", "useCardToTargeted"] },
		prompt2(event, player) {
			const cards = event.cards.filterInD("oe");
			return "你可以将" + get.translation(cards) + (cards.length > 1 ? "以任意顺序" : "") + "置于牌堆顶，然后摸一张牌";
		},
		filter(event, player) {
			let type = get.type2(event.card);
			if (player.getHistory("useCard", evtx => get.type2(evtx.card) == type).indexOf(event.name == "useCardToTargeted" ? event.getParent() : event) !== 0) return false;
			if (!event.cards.someInD("oe")) return false;
			if (event.name == "useCardToTargeted") {
				return type == "equip" && player == event.target;
			} else return type !== "equip";
		},
		check(event, player) {
			if (get.type(event.card) == "equip") {
				if (get.subtype(event.card) == "equip6") return true;
				if (get.equipResult(player, player, event.card) <= 0) return true;
				const eff1 = player.getUseValue(event.card);
				const subtype = get.subtype(event.card);
				return (
					player.countCards("h", function (card) {
						return get.subtype(card) == subtype && player.getUseValue(card) >= eff1;
					}) > 0
				);
			}
			return true;
		},
		async content(event, trigger, player) {
			let cards = trigger.cards.filterInD();
			if (cards.length > 1) {
				const { result } = await player
					.chooseToMove("恃才：将牌按顺序置于牌堆顶", true)
					.set("list", [["牌堆顶", cards]])
					.set("reverse", _status.currentPhase && _status.currentPhase.next && get.attitude(player, _status.currentPhase.next) > 0)
					.set("processAI", function (list) {
						const cards = list[0][1].slice(0);
						cards.sort(function (a, b) {
							return (_status.event.reverse ? 1 : -1) * (get.value(b) - get.value(a));
						});
						return [cards];
					});
				if (!result.bool) return;
				cards = result.moved[0];
			}
			cards.reverse();
			await game.cardsGotoPile(cards, "insert");
			game.log(player, "将", cards, "置于了牌堆顶");
			await player.draw();
			player.addTempSkill("nzry_shicai_mark");
			var type = get.type(trigger.card);
			if (!player.storage.nzry_shicai_mark1) player.storage.nzry_shicai_mark1 = [];
			player.storage.nzry_shicai_mark1.push(type);
			var num = player.storage.nzry_shicai_mark1.sortByType().join("");
			player.storage.nzry_shicai_mark = "";
			player.addMark("nzry_shicai_mark", num);
		},
		subSkill: {
			mark: {
				intro: {
					content: function (storage, player, skill) {
						return player.storage.nzry_shicai_mark1;
					},
				},
				onremove: function (player) {
					player.removeMark("nzry_shicai_mark");
					delete player.storage.nzry_shicai_mark1;
				},
			},
			2: {
				audio: 2,
				charlotte: true,
				onremove(player, skill) {
					player.removeTip(skill);
				},
			},
		},
		ai: {
			reverseOrder: true,
			skillTagFilter(player) {
				if (
					player.getHistory("useCard", function (evt) {
						return get.type(evt.card) == "equip";
					}).length > 0
				)
					return false;
			},
			effect: {
				target_use(card, player, target) {
					if (
						player == target &&
						get.type(card) == "equip" &&
						!player.getHistory("useCard", function (evt) {
							return get.type(evt.card) == "equip";
						}).length
					)
						return [1, 3];
				},
			},
		},
	};
	lib.skill.junkshicai = {
		audio: "nzry_shicai_2",
		trigger: { player: "useCardAfter" },
		filter(event, player) {
			if (!event.cards.filterInD("oe").length) return false;
			return player.getHistory("useCard", evt => get.type2(evt.card) == get.type2(event.card)).indexOf(event) == 0;
		},
		prompt2(event, player) {
			const cards = event.cards.filterInD("oe");
			return "你可以将" + get.translation(cards) + (cards.length > 1 ? "以任意顺序" : "") + "置于牌堆顶，然后摸一张牌";
		},
		content() {
			"step 0";
			event.cards = trigger.cards.filterInD("oe");
			var lose_list = [];
			event.cards.forEach(card => {
				var owner = get.owner(card);
				if (owner) {
					var arr = lose_list.find(i => i[0] == owner);
					if (arr) arr[1].push(card);
					else lose_list.push([owner, [card]]);
				}
			});
			if (lose_list.length) {
				game.loseAsync({
					lose_list: lose_list,
				}).setContent("chooseToCompareLose");
			}
			("step 1");
			if (cards.length > 1) {
				var next = player.chooseToMove("恃才：将牌按顺序置于牌堆顶");
				next.set("list", [["牌堆顶", cards]]);
				next.set("reverse", _status.currentPhase && _status.currentPhase.next ? get.attitude(player, _status.currentPhase.next) > 0 : false);
				next.set("processAI", function (list) {
					var cards = list[0][1].slice(0);
					cards.sort(function (a, b) {
						return (_status.event.reverse ? 1 : -1) * (get.value(b) - get.value(a));
					});
					return [cards];
				});
			}
			("step 2");
			if (result.bool && result.moved && result.moved[0].length) cards = result.moved[0].slice(0);
			cards.reverse();
			game.cardsGotoPile(cards, "insert");
			game.log(player, "将", cards, "置于了牌堆顶");
			player.draw();
			player.addTempSkill("junkshicai_mark");
			var type = get.type(trigger.card);
			if (!player.storage.junkshicai_mark1) player.storage.junkshicai_mark1 = [];
			player.storage.junkshicai_mark1.push(type);
			var num = player.storage.junkshicai_mark1.sortByType().join("");
			player.storage.junkshicai_mark = "";
			player.addMark("junkshicai_mark", num);
		},
		subSkill: {
			mark: {
				intro: {
					content: function (storage, player, skill) {
						return player.storage.junkshicai_mark1;
					},
				},
				onremove: function (player) {
					player.removeMark("junkshicai_mark");
					delete player.storage.junkshicai_mark1;
				},
			},
			2: {
				audio: 2,
				charlotte: true,
				onremove(player, skill) {
					player.removeTip(skill);
				},
			},
		},
		ai: {
			reverseOrder: true,
			skillTagFilter(player) {
				if (
					player.getHistory("useCard", function (evt) {
						return get.type(evt.card) == "equip";
					}).length > 0
				)
					return false;
			},
		},
	};
	//==========许攸 恃才==========//
	//==========星魏延 骜肆==========//
	lib.skill.mbaosi = {
		audio: 2,
		trigger: { source: "damageSource" },
		forced: true,
		filter: function (event, player) {
			return player.inRange(event.player) && player.isPhaseUsing() && event.player.isIn() && !player.getStorage("mbaosi_inf").includes(event.player);
		},
		logTarget: "player",
		content: function () {
			player.addTempSkill("mbaosi_inf", "phaseUseAfter");
			trigger.player.addSkill("mbaosi_mark");
			player.markAuto("mbaosi_inf", [trigger.player]);
		},
		subSkill: {
			inf: {
				charlotte: true,
				onremove: true,
				forced: true,
				//intro: { content: "对$使用牌无次数限制" },
				mod: {
					cardUsableTarget: function (card, player, target) {
						if (player.getStorage("mbaosi_inf").includes(target)) return true;
					},
				},
			},
			mark: {
				group: "mbaosi_clean",
				mark: true,
				onremove: true,
				intro: {},
			},
			clean: {
				silent: true,
				forced: true,
				lastDo: true,
				trigger: {
					global: "phaseUseEnd",
				},
				content: function () {
					if (player.hasSkill("mbaosi_mark")) player.removeSkill("mbaosi_mark");
				},
			},
		},
	};
	//==========星魏延 骜肆==========//
	//==========赵统赵广 翊赞==========//
	lib.skill.yizan_use = {
		audio: "yizan_respond_shan",
		intro: {
			content: "已发动过#次",
		},
		enable: ["chooseToUse", "chooseToRespond"],
		hiddenCard: function (player, name) {
			if (get.type(name) != "basic") return false;
			if (!player.storage.yizan && player.countCards("hes") < 2) return false;
			return player.hasCard(function (card) {
				return get.type(card) == "basic";
			}, "hs");
		},
		filter: function (event, player) {
			if (!player.storage.yizan && player.countCards("hes") < 2) return false;
			if (
				!player.hasCard(function (card) {
					return get.type(card) == "basic";
				}, "hs")
			)
				return false;
			for (var name of lib.inpile) {
				if (get.type(name) != "basic") continue;
				if (event.filterCard({ name: name }, player, event)) return true;
				if (name == "sha") {
					for (var nature of lib.inpile_nature) {
						if (event.filterCard({ name: "sha", nature: nature }, player, event)) return true;
					}
				}
			}
			return false;
		},
		subSkill: {
			mark: {
				mark: true,
				marktext: "青刃可摸",
				intro: {},
				onremove: true,
			},
		},
		chooseButton: {
			dialog: function (event, player) {
				var list = [];
				for (var name of lib.inpile) {
					if (get.type(name) != "basic") continue;
					if (event.filterCard({ name: name }, player, event)) {
						list.push(["基本", "", name]);
					}
					if (name == "sha") {
						for (var nature of lib.inpile_nature) {
							if (event.filterCard({ name: name, nature: nature }, player, event)) list.push(["基本", "", "sha", nature]);
						}
					}
				}
				return ui.create.dialog("翊赞", [list, "vcard"], "hidden");
			},
			check: function (button) {
				var player = _status.event.player;
				var card = { name: button.link[2], nature: button.link[3] };
				if (
					_status.event.getParent().type != "phase" ||
					game.hasPlayer(function (current) {
						return player.canUse(card, current) && get.effect(current, card, player, player) > 0;
					})
				) {
					switch (button.link[2]) {
						case "tao":
						case "shan":
							return 5;
						case "jiu": {
							if (player.storage.yizan && player.countCards("hs", { type: "basic" }) > 2) return 3;
						}
						case "sha":
							if (button.link[3] == "fire") return 2.95;
							else if (button.link[3] == "thunder" || button.link[3] == "ice") return 2.92;
							else return 2.9;
					}
				}
				return 0;
			},
			backup: function (links, player) {
				return {
					audio: "yizan_respond_shan",
					filterCard: function (card, player, target) {
						if (player.storage.yizan) return get.type(card) == "basic";
						else if (ui.selected.cards.length) {
							if (get.type(ui.selected.cards[0]) == "basic") return true;
							return get.type(card) == "basic";
						}
						return true;
					},
					complexCard: true,
					selectCard: function () {
						var player = _status.event.player;
						if (player.storage.yizan) return 1;
						return 2;
					},
					check: function (card, player, target) {
						if (!ui.selected.cards.length && get.type(card) == "basic") return 6;
						else return 6 - get.value(card);
					},
					viewAs: { name: links[0][2], nature: links[0][3] },
					position: "hes",
					popname: true,
					precontent: function () {
						player.addMark("yizan_use", 1, false);
						if (_status.currentPhase == player) {
							player.addTempSkill("yizan_use_mark");
							player.addMark("yizan_use_mark", 1);
						}
					},
				};
			},
			prompt: function (links, player) {
				var str = player.storage.yizan ? "一张基本牌" : "两张牌(其中至少应有一张基本牌)";
				return "将" + str + "当做" + get.translation(links[0][3] || "") + get.translation(links[0][2]) + "使用或打出";
			},
		},
		ai: {
			order: function () {
				var player = _status.event.player;
				var event = _status.event;
				if (event.filterCard({ name: "jiu" }, player, event) && get.effect(player, { name: "jiu" }) > 0 && player.storage.yizan && player.countCards("hs", { type: "basic" }) > 2) {
					return 3.3;
				}
				return 3.1;
			},
			skillTagFilter: function (player, tag, arg) {
				if (tag == "fireAttack") return true;
				if (!player.storage.yizan && player.countCards("hes") < 2) return false;
				if (
					!player.hasCard(function (card) {
						return get.type(card) == "basic";
					}, "hes")
				) {
					return false;
				}
			},
			result: {
				player: 1,
			},
			respondSha: true,
			respondShan: true,
			fireAttack: true,
		},
	};
	//==========赵统赵广 翊赞==========//
	//==========朱建平 相面==========//
	lib.skill.dcxiangmian = {
		audio: 2,
		enable: "phaseUse",
		usable: 1,
		filter: function (event, player) {
			return game.hasPlayer(current => lib.skill.dcxiangmian.filterTarget(null, player, current));
		},
		filterTarget: function (card, player, target) {
			return !player.getStorage("dcxiangmian").includes(target) && player != target;
		},
		content: function () {
			"step 0";
			target.judge(card => -2 / Math.sqrt(get.number(card, false))).set("judge2", result => (result.bool === false ? true : false));
			("step 1");
			player.markAuto("dcxiangmian", [target]);
			target.addSkill("dcxiangmian_countdown");
			if (!target.storage["dcxiangmian_countdown"]) target.storage["dcxiangmian_countdown"] = [];
			[player.playerid, result.suit, result.number].forEach(i => target.storage["dcxiangmian_countdown"].push(i));
			var str = "相面" + get.translation(result.suit);
			target.markSkill("dcxiangmian_countdown", "", str);
		},
		intro: { content: "已对$发动过技能" },
		ai: {
			expose: 0.3,
			order: 10,
			result: { target: -5 },
		},
		subSkill: {
			countdown: {
				trigger: { player: "useCardAfter" },
				// mark: true,
				// marktext: "💀",
				silent: true,
				forced: true,
				charlotte: true,
				intro: {
					markcount: function (storage) {
						if (storage) {
							var list = storage.filter((_, i) => i % 3 == 2);
							return Math.min.apply(null, list);
						}
					},
					content: function (storage, player) {
						if (!storage) return;
						var str = "使用";
						str +=
							get.cnNumber(
								Math.min.apply(
									null,
									storage.filter((_, i) => i % 3 == 2)
								)
							) + "张牌后，或使用一张";
						for (var i = 0; i < storage.length / 3; i++) {
							str += get.translation(storage[i * 3 + 1]) + "、";
						}
						str = str.slice(0, -1);
						str += "后，失去等同于体力值的体力";
						return str;
					},
				},
				filter: function (event, player) {
					if (!player.getStorage("dcxiangmian_countdown").length) return false;
					//return (player.getStorage('dcxiangmian_countdown').filter((_,i)=>i%3==1)).includes(get.suit(event.card,player));
					return true;
				},
				content: function () {
					"step 0";
					var storage = player.getStorage("dcxiangmian_countdown");
					for (var i = 0; i < storage.length / 3; i++) {
						if (storage[i * 3 + 1] == get.suit(trigger.card, player)) {
							storage[i * 3 + 2] = 0;
						} else storage[i * 3 + 2]--;
					}
					var str = "相面" + get.translation(storage[1]);
					player.markSkill("dcxiangmian_countdown", "", str);
					("step 1");
					var storage = player.getStorage("dcxiangmian_countdown");
					for (var i = 0; i < storage.length / 3; i++) {
						if (storage[i * 3 + 2] <= 0) {
							if (!event.isMine() && !event.isOnline()) game.delayx();
							player.logSkill("dcxiangmian_countdown");
							player.storage["dcxiangmian_countdown"].splice(i * 3, 3);
							if (!player.getStorage("dcxiangmian_countdown").length) {
								player.removeSkill("dcxiangmian_countdown");
							}
							if (player.hp > 0) player.loseHp(player.hp);
							i--;
						}
					}
				},
				ai: {
					effect: {
						player_use: function (card, player, target) {
							if (typeof card != "object") return;
							var storage = player.getStorage("dcxiangmian_countdown");
							for (var i = 0; i < storage.length / 3; i++) {
								if ((storage[i * 3 + 2] == 1 || get.suit(card, player) == storage[i * 3 + 1]) && !player.canSave(player) && !get.tag(card, "save")) return "zeroplayertarget";
							}
						},
					},
				},
			},
		},
	};
	//==========朱建平 相面==========//
	//==========陈登 丰积==========//
	lib.skill.olfengji = {
		audio: 2,
		trigger: { global: "roundStart" },
		forced: true,
		locked: false,
		content: function () {
			"step 0";
			player
				.chooseTarget("丰积：请选择增加摸牌的目标", "令自己本轮摸牌阶段的额定摸牌数-1，且目标本轮摸牌阶段的额定摸牌数+2。或者点击「取消」，令自己本轮摸牌阶段的额定摸牌数+1", lib.filter.notMe)
				.set("ai", function (target) {
					var player = _status.event.player;
					var att = get.attitude(player, target),
						dist = get.distance(player, target, "absolute");
					if (att > 0) {
						if (target.hasJudge("lebu") || target.hasJudge("bingliang")) return 0;
						if (_status.event.goon) {
							return att / dist;
						}
						if (
							game.countPlayer(function (current) {
								return current != player && current != target && get.attitude(player, current) < 0 && get.distance(player, current, "absolute") < dist;
							}) >= target.hp
						)
							return 0;
						return att / dist;
					}
					if (player.hasSkill("olxuanhui", null, null, false) && !player.isTempBanned("olxuanhui") && att < 0) {
						const first = get.event().getTrigger().player,
							list = ["draw", "sha"];
						if (first == player || get.distance(player, first, "absolute") > dist) {
							const targets = [target.storage["olfengji_" + list[0]] || 0, target.storage["olfengji_" + list[1]] || 0];
							return 1 + targets.reduce((sum, num) => sum + num, 0);
						}
					}
					return 0;
				})
				.set("goon", player.skipList.includes("lebu"));
			("step 1");
			if (!player.storage.olfengji_draw) player.storage.olfengji_draw = 0;
			if (result.bool) {
				var target = result.targets[0];
				player.line(target, "thunder");
				player.storage.olfengji_draw--;
				if (!target.storage.olfengji_draw) target.storage.olfengji_draw = 0;
				target.storage.olfengji_draw += 2;
				target.addTempSkill("olfengji_draw", "roundStart");
				var str = "丰积 摸牌" + (target.storage.olfengji_draw > 0 ? "+" : "");
				target.markSkill("olfengji_draw", "", str);
			} else {
				player.storage.olfengji_draw++;
			}
			player.addTempSkill("olfengji_draw", "roundStart");
			var str = "丰积 摸牌" + (player.storage.olfengji_draw > 0 ? "+" : "");
			player.markSkill("olfengji_draw", "", str);
			("step 2");
			player.chooseTarget("丰积：请选择增加使用杀次数的目标", "令自己本轮使用杀的次数上限-1，且目标本轮使用杀的次数上限+2。或者点击「取消」，令自己本轮使用杀的次数上限+1", lib.filter.notMe).set("ai", function (target) {
				var player = _status.event.player;
				if (target.countMark("olfengji_draw") > 0 && target.getCardUsable("sha") < 2 && get.attitude(player, target) > 0) return get.attitude(player, target);
				if (player.hasSkill("olxuanhui", null, null, false) && !player.isTempBanned("olxuanhui") && get.attitude(player, target) < 0) {
					const first = get.event().getTrigger().player,
						list = ["draw", "sha"];
					if (first == player || get.distance(player, first, "absolute") > get.distance(player, target, "absolute")) {
						const targets = [target.storage["olfengji_" + list[0]] || 0, target.storage["olfengji_" + list[1]] || 0];
						return 1 + targets.reduce((sum, num) => sum + num, 0);
					}
				}
				return 0;
			});
			("step 3");
			if (!player.storage.olfengji_sha) player.storage.olfengji_sha = 0;
			if (result.bool) {
				var target = result.targets[0];
				player.line(target, "fire");
				player.storage.olfengji_sha--;
				if (!target.storage.olfengji_sha) target.storage.olfengji_sha = 0;
				target.storage.olfengji_sha += 2;
				target.addTempSkill("olfengji_sha", "roundStart");
				var str = "丰积 出杀" + (target.storage.olfengji_sha > 0 ? "+" : "");
				target.markSkill("olfengji_sha", "", str);
			} else {
				player.storage.olfengji_sha++;
			}
			player.addTempSkill("olfengji_sha", "roundStart");
			var str = "丰积 出杀" + (player.storage.olfengji_sha > 0 ? "+" : "");
			player.markSkill("olfengji_sha", "", str);
		},
		subSkill: {
			sha: {
				charlotte: true,
				onremove: true,
				intro: {
					content: function (storage) {
						return "使用【杀】的次数上限" + (storage >= 0 ? "+" : "") + storage;
					},
				},
				mod: {
					cardUsable: function (card, player, num) {
						if (card.name == "sha") return num + player.storage.olfengji_sha;
					},
				},
			},
			draw: {
				charlotte: true,
				onremove: true,
				intro: {
					content: function (storage) {
						return "额定摸牌数" + (storage >= 0 ? "+" : "") + storage;
					},
				},
				trigger: { player: "phaseDrawBegin2" },
				forced: true,
				filter: function (event, player) {
					return !event.numFixed;
				},
				content: function () {
					trigger.num += player.storage.olfengji_draw;
				},
			},
		},
	};
	//==========陈登 丰积==========//
	//==========tw陈武董袭 毅烈==========//
	lib.skill.twyilie = {
		audio: "spyilie",
		trigger: { player: "phaseUseBegin" },
		direct: true,
		content: function () {
			"step 0";
			player
				.chooseControl("选项一", "选项二", "背水！", "cancel2")
				.set("choiceList", ["本阶段内使用【杀】的次数上限+1", "本回合内使用【杀】指定处于连环状态的目标后，或使用【杀】被【闪】抵消时，摸一张牌", "背水！失去1点体力并依次执行上述所有选项"])
				.set("ai", function () {
					if (
						player.countCards("hs", function (card) {
							return get.name(card) == "sha" && player.hasValueTarget(card);
						}) > player.getCardUsable({ name: "sha" })
					) {
						return player.hp > 2 ? 2 : 0;
					}
					return 1;
				})
				.set("prompt", get.prompt("twyilie"));
			("step 1");
			if (result.control != "cancel2") {
				player.logSkill("twyilie");
				game.log(player, "选择了", "#g【毅烈】", "的", "#y" + result.control);
				if (result.index % 2 == 0) player.addTempSkill("twyilie_add", "phaseUseEnd");
				if (result.index > 0) player.addTempSkill("twyilie_miss");
				if (result.index == 2) player.loseHp();
			}
		},
		subSkill: {
			add: {
				charlotte: true,
				mod: {
					cardUsable: function (card, player, num) {
						if (card.name == "sha") return num + 1;
					},
				},
				marktext: "毅烈 多出杀",
				mark: true,
				intro: { content: "本阶段使用【杀】的次数上限+1" },
			},
			miss: {
				charlotte: true,
				audio: "spyilie",
				trigger: { player: ["useCardToTargeted", "shaMiss"] },
				filter: function (event, player, name) {
					if (name == "useCardToTargeted") return event.card.name == "sha" && event.target.isLinked();
					return true;
				},
				forced: true,
				content: function () {
					player.draw();
				},
				marktext: "毅烈 响应指定摸牌",
				mark: true,
				intro: { content: "本回合内使用【杀】指定处于连环状态的目标后，或使用【杀】被【闪】抵消时，摸一张牌" },
			},
		},
	};
	//==========tw陈武董袭 毅烈==========//
	//==========傅肜傅佥 血卫==========//
	lib.skill.dcxuewei = {
		audio: 2,
		trigger: { player: "phaseJieshuBegin" },
		direct: true,
		content: function () {
			"step 0";
			player
				.chooseTarget(get.prompt2("dcxuewei"), (card, player, target) => {
					return target.hp <= player.hp;
				})
				.set("ai", target => {
					var player = _status.event.player;
					return get.effect(target, { name: "tao" }, player, player) + 0.1;
				});
			("step 1");
			if (result.bool) {
				var target = result.targets[0];
				player.logSkill("dcxuewei", target);
				player.addTempSkill("dcxuewei_shelter", { player: "phaseBegin" });
				player.markAuto("dcxuewei_shelter", [target]);
				player.addTempSkill("dcxuewei_mark", {
					player: "phaseBegin",
				});
				player.storage.dcxuewei_mark = "";
				player.addMark("dcxuewei_mark", get.translation(target));
			}
		},
		ai: { threaten: 1.1 },
		subSkill: {
			shelter: {
				audio: "dcxuewei",
				trigger: { global: "damageBegin4" },
				filter: function (event, player) {
					return player.getStorage("dcxuewei_shelter").includes(event.player);
				},
				charlotte: true,
				forced: true,
				onremove: true,
				logTarget: "player",
				//marktext: "卫",
				//intro: { content: "保护对象：$" },
				content: function () {
					"step 0";
					trigger.cancel();
					("step 1");
					player.loseHp();
					if (trigger.player != player) game.asyncDraw([player, trigger.player]);
					else player.draw("nodelay");
					("step 2");
					game.delayx();
				},
				ai: {
					filterDamage: true,
					skillTagFilter: function (player, tag, arg) {
						if (arg && arg.player && arg.player.hasSkillTag("jueqing", false, player)) return false;
						return true;
					},
				},
			},
			mark: {
				mark: true,
				marktext: "血卫 ",
				intro: {},
			},
		},
	};
	//==========傅肜傅佥 血卫==========//
	//==========陆凯 卜筮==========//
	lib.skill.lkbushi = {
		audio: 2,
		getBushi: function (player) {
			if (!player.storage.lkbushi) return ["spade", "heart", "club", "diamond"];
			return player.storage.lkbushi;
		},
		onremove: true,
		trigger: { player: "phaseZhunbeiBegin" },
		direct: true,
		locked: false,
		content: function () {
			"step 0";
			var list = lib.skill.lkbushi.getBushi(player);
			list = list.map(function (i) {
				return ["", "", "lukai_" + i];
			});
			var next = player.chooseToMove("卜筮：是否调整〖卜筮〗的花色顺序？");
			next.set("list", [
				[
					"无次数限制/使用打出摸牌<br>可弃牌无效/结束阶段获得",
					[list, "vcard"],
					function (list) {
						var list2 = list.map(function (i) {
							return get.translation(i[2].slice(6));
						});
						return "你使用" + list2[0] + "牌时无次数限制；使用或打出" + list2[1] + "时，摸一张牌；<br>成为" + list2[2] + "牌目标后可弃一张牌无效；结束阶段获得一张" + list2[3] + "牌";
					},
				],
			]);
			next.set("processAI", function () {
				var player = _status.event.player;
				var list = lib.skill.lkbushi.getBushi(player);
				var list2 = [];
				var hs = player.getCards("hs", function (card) {
					return player.hasValueTarget(card);
				});
				list.sort(function (a, b) {
					return hs.filter(i => get.suit(i) == b).length - hs.filter(i => get.suit(i) == a).length;
				});
				list2.push(list.shift());
				hs = player.getCards("hs", "sha");
				list.sort(function (a, b) {
					return hs.filter(i => get.suit(i) == b).length - hs.filter(i => get.suit(i) == a).length;
				});
				list2.unshift(list.shift());
				list.randomSort();
				list2.addArray(list);
				return [list2.map(i => ["", "", "lukai_" + i])];
			});
			("step 1");
			if (result.bool) {
				var list = lib.skill.lkbushi.getBushi(player),
					list2 = result.moved[0].map(function (i) {
						return i[2].slice(6);
					});
				for (var i = 0; i < 4; i++) {
					if (list[i] != list2[i]) {
						player.logSkill("lkbushi");
						player.storage.lkbushi = list2;
						var str = "";
						for (var j = 0; j < 4; j++) {
							str += get.translation(list2[j]);
						}
						player.storage.lkbushi_mark = "";
						player.addMark("lkbushi_mark", str);
						game.log(player, "将", "#g【卜筮】", "的花色序列改为", str);
						game.delayx();
						break;
					}
				}
			}
		},
		mark: true,
		marktext: "筮",
		// intro: {
		// 	content: function (storage, player) {
		// 		var list = lib.skill.lkbushi.getBushi(player).map(i => get.translation(i));
		// 		return "①你使用" + list[0] + "牌无次数限制。②当你使用或打出" + list[1] + "牌后，你摸一张牌。③当你成为" + list[2] + "牌的目标后，你可以弃置一张牌，令此牌对你无效。④结束阶段开始时，你从牌堆或弃牌堆获得一张" + list[3] + "牌。⑤准备阶段开始时，你可调整此技能中四种花色的对应顺序。";
		// 	},
		// },
		group: ["lkbushi_unlimit", "lkbushi_draw", "lkbushi_defend", "lkbushi_gain", "lkbushi_mark"],
		subSkill: {
			unlimit: {
				mod: {
					cardUsable: function (card, player) {
						const list = lib.skill.lkbushi.getBushi(player),
							suit = get.suit(card);
						if (suit === "unsure" || list[0] === suit) return Infinity;
					},
				},
				trigger: { player: "useCard1" },
				forced: true,
				popup: false,
				silent: true,
				firstDo: true,
				filter: function (event, player) {
					if (event.addCount === false) return true;
					var list = lib.skill.lkbushi.getBushi(player);
					return list[0] == get.suit(event.card);
				},
				content: function () {
					trigger.addCount = false;
					var stat = player.getStat().card,
						name = trigger.card.name;
					if (stat[name] && typeof stat[name] == "number") stat[name]--;
				},
			},
			draw: {
				audio: "lkbushi",
				trigger: { player: ["useCard", "respond"] },
				forced: true,
				locked: false,
				filter: function (event, player) {
					var list = lib.skill.lkbushi.getBushi(player);
					return list[1] == get.suit(event.card);
				},
				content: function () {
					player.draw();
				},
			},
			defend: {
				audio: "lkbushi",
				trigger: { target: "useCardToTargeted" },
				direct: true,
				filter: function (event, player) {
					var list = lib.skill.lkbushi.getBushi(player);
					return list[2] == get.suit(event.card) && !event.excluded.includes(player) && player.countCards("he") > 0;
				},
				content: function () {
					"step 0";
					player
						.chooseToDiscard("he", get.prompt("lkbushi"), "弃置一张牌，令" + get.translation(trigger.card) + "对你无效")
						.set("ai", function (card) {
							if (_status.event.eff >= 0) return false;
							return -_status.event.eff * 1.1 - get.value(card);
						})
						.set("eff", get.effect(player, trigger.card, trigger.player, player)).logSkill = ["lkbushi_defend", trigger.player];
					("step 1");
					if (result.bool) {
						trigger.excluded.add(player);
					}
				},
			},
			gain: {
				audio: "lkbushi",
				trigger: { player: "phaseJieshuBegin" },
				forced: true,
				locked: false,
				content: function () {
					var list = lib.skill.lkbushi.getBushi(player);
					var card = get.cardPile(function (card) {
						return get.suit(card, false) == list[3];
					});
					if (card) player.gain(card, "gain2");
				},
			},
			mark: {
				mark: true,
				marktext: "卜筮",
				intro: {},
				init: function (player) {
					player.storage.lkbushi_mark = "";
					var str = "";
					//   str += get.translation('spade');
					str += "♠️♥️♣️️♦️";
					player.addMark("lkbushi_mark", str);
				},
				onremove: function (player) {
					player.unmarkSkill("lkbushi_mark");
				},
				sub: true,
			},
		},
	};
	//==========陆凯 卜筮==========//
	//==========祢衡 狂才==========//
	lib.skill.rekuangcai = {
		audio: 2,
		forced: true,
		trigger: { player: "phaseDiscardBegin" },
		filter: function (event, player) {
			return !player.getHistory("useCard").length || !player.getHistory("sourceDamage").length;
		},
		content: function () {
			lib.skill.rekuangcai.change(player, player.getHistory("useCard").length ? -1 : 1);
			if (player.storage.rekuangcai_change == 0) player.unmarkSkill("rekuangcai_mark");
			else {
				player.storage.rekuangcai_mark = "";
				var str = "";
				if (player.storage.rekuangcai_change > 0) str += "+";
				str += player.storage.rekuangcai_change;
				player.addMark("rekuangcai_mark", str);
			}
		},
		mod: {
			targetInRange: function (card, player) {
				if (player == _status.currentPhase) return true;
			},
			cardUsable: function (card, player) {
				if (player == _status.currentPhase) return Infinity;
			},
		},
		change: function (player, num) {
			if (typeof player.storage.rekuangcai_change != "number") player.storage.rekuangcai_change = 0;
			player.storage.rekuangcai_change += num;
			player.addSkill("rekuangcai_change");
		},
		group: ["rekuangcai_draw", "rekuangcai_mark"],
		subSkill: {
			draw: {
				audio: "rekuangcai",
				trigger: { player: "phaseJieshuBegin" },
				forced: true,
				filter: function (event, player) {
					return player.getHistory("sourceDamage").length > 0;
				},
				content: function () {
					player.draw(Math.min(5, player.getStat("damage")));
				},
			},
			change: {
				mod: {
					maxHandcard: function (player, num) {
						if (typeof player.storage.rekuangcai_change == "number") return num + player.storage.rekuangcai_change;
					},
				},
				charlotte: true,
				mark: true,
				// intro: {
				// 	content: num => "手牌上限" + (num < 0 ? "" : "+") + num,
				// },
			},
			mark: {
				mark: true,
				marktext: "狂才",
				intro: {},
			},
		},
	};
	//==========祢衡 狂才==========//
	//==========界郭淮 精策==========//
	lib.skill.rejingce_add = {
		trigger: { player: "loseEnd" },
		silent: true,
		firstDo: true,
		sourceSkill: "rejingce",
		filter: function (event, player) {
			if (event.getParent().name != "useCard" || player != _status.currentPhase) return false;
			var list = player.getStorage("rejingce2");
			for (var i of event.cards) {
				if (!list.includes(get.suit(i, player))) return true;
			}
			return false;
		},
		content: function () {
			if (!player.storage.rejingce2) player.storage.rejingce2 = [];
			for (var i of trigger.cards) {
				player.storage.rejingce2.add(get.suit(i, player));
				player.storage.rejingce2.add(get.type2(i, player));
			}
			player.storage.rejingce2.sort();
			var str = player.storage.rejingce2.sortBySuit().join(""),
				str2 = player.storage.rejingce2.sortByType().join("");
			player.addTempSkill("rejingce2");
			player.addTempSkill("rejingce_add_mark");
			player.storage.rejingce_add_mark = "";
			player.addMark("rejingce_add_mark", str);
			player.addTempSkill("rejingce_add_mark2");
			player.storage.rejingce_add_mark2 = "";
			player.addMark("rejingce_add_mark2", str2);
		},
		subSkill: {
			mark: {
				mark: true,
				marktext: "精策",
				onremove: true,
				intro: {},
			},
			mark2: {
				mark: true,
				marktext: "精策 ",
				onremove: true,
				intro: {},
			},
		},
	};
	lib.skill.rejingce2 = {
		onremove: true,
		intro: {
			content: "当前已使用花色：$",
		},
		mod: {
			maxHandcard: function (player, num) {
				var snum = 0;
				if (player.storage.rejingce2.includes("heart")) snum += 1;
				if (player.storage.rejingce2.includes("diamond")) snum += 1;
				if (player.storage.rejingce2.includes("spade")) snum += 1;
				if (player.storage.rejingce2.includes("club")) snum += 1;
				return num + snum;
			},
		},
	};
	//==========界郭淮 精策==========//
	//==========丁奉 奋迅==========//
	lib.skill.refenxun = {
		audio: "fenxun",
		enable: "phaseUse",
		usable: 1,
		position: "he",
		filterTarget: function (card, player, target) {
			return target != player;
		},
		content: function () {
			player.markAuto("refenxun2", targets);
			player.addTempSkill("refenxun2");
			player.storage.refenxun_mark = "";
			player.addTempSkill("refenxun_mark");
			player.addMark("refenxun_mark", get.translation(targets));
		},
		subSkill: {
			mark: {
				mark: true,
				marktext: "奋迅 ",
				intro: {},
				onremove: true,
			},
		},
		ai: {
			order: 6.5,
			result: {
				player: function (player, target) {
					if (get.distance(player, target) <= 1) return 0;
					var hs = player.getCards("h", "shunshou");
					if (hs.length && player.canUse(hs[0], target, false)) {
						return 1;
					}
					var geteff = function (current) {
						return (
							player.canUse("sha", current, false, true) &&
							get.effect(
								current,
								{
									name: "sha",
								},
								player,
								player
							) > 0
						);
					};
					if (player.hasSha() && geteff(target)) {
						var num = game.countPlayer(function (current) {
							return current != player && get.distance(player, current) <= 1 && geteff(current);
						});
						if (num == 0) {
							if (
								game.hasPlayer(function (current) {
									return player.canUse("sha", current) && geteff(current) && current != target;
								})
							) {
								return 1;
							}
						} else if (num == 1) {
							return 1;
						}
					}
					return 0;
				},
			},
		},
	};
	lib.skill.refenxun2 = {
		audio: "fenxun",
		trigger: {
			player: "phaseJieshuBegin",
		},
		forced: true,
		charlotte: true,
		filter: function (event, player) {
			return (
				player.getHistory("sourceDamage", function (evt) {
					return player.storage.refenxun2.includes(evt.player);
				}).length == 0 &&
				player.countCards("he", function (card) {
					return lib.filter.cardDiscardable(card, player, "refenxun2");
				}) > 0
			);
		},
		content: function () {
			player.chooseToDiscard("he", true);
		},
		onremove: true,
		mod: {
			globalFrom: function (from, to) {
				if (from.storage.refenxun2.includes(to)) {
					return -Infinity;
				}
			},
		},
	};
	//==========丁奉 奋迅==========//
	//==========刘宏 执笏==========//
	lib.skill.zhihu_mark = {
		onremove: function (player) {
			delete player.storage.zhihu_mark;
			player.removeSkills("zhihu");
		},
		trigger: { global: "phaseBeginStart" },
		firstDo: true,
		charlotte: true,
		silent: true,
		filter: function (event, player) {
			return event.player == player.storage.zhihu_mark;
		},
		content: function () {
			player.removeSkill("zhihu_mark");
		},
	};
	//==========刘宏 执笏==========//
	//==========tw蒋济 急筹==========//
	//去手杀ui skill main1 里搜索self.querySelector 上面加一行if(item.id=='twjichou_give') return;
	lib.skill.twjichou = {
		audio: 2,
		enable: "chooseToUse",
		group: ["twjichou_ban", "twjichou_give"],
		filter: function (event, player) {
			if (player.hasSkill("twjichou_used") && player.hasSkill("twjichou_given")) return false;
			if (!player.hasSkill("twjichou_used")) {
				var record = player.getStorage("twjichou");
				for (var i of lib.inpile) {
					var type = get.type(i);
					if (type == "trick" && !record.includes(i) && event.filterCard({ name: i, isCard: true }, player, event)) return true;
				}
			}
			return !player.hasSkill("twjichou_given") && player.countCards("h", i => player.getStorage("twjichou").includes(get.name(i))) && event.type == "phase";
		},
		chooseButton: {
			dialog: function (event, player) {
				var dialog = ui.create.dialog("急筹");
				if (
					!player.hasSkill("twjichou_given") &&
					event.type == "phase" &&
					player.countCards("h", card => {
						return player.getStorage("twjichou").includes(get.name(card));
					})
				) {
					dialog._chosenOpt = [];
					var table = document.createElement("div");
					table.classList.add("add-setting");
					table.style.margin = "0";
					table.style.width = "100%";
					table.style.position = "relative";
					var list = ["视为使用牌", "交出锦囊牌"];
					for (var i of list) {
						var td = ui.create.div(".shadowed.reduce_radius.pointerdiv.tdnode");
						td.innerHTML = "<span>" + i + "</span>";
						td.link = i;
						if (i == list[0]) {
							td.classList.add("bluebg");
							dialog._chosenOpt.add(td);
						}
						td.addEventListener(lib.config.touchscreen ? "touchend" : "click", function () {
							if (_status.dragged) return;
							if (_status.clicked) return;
							if (_status.justdragged) return;
							_status.tempNoButton = true;
							_status.clicked = true;
							setTimeout(function () {
								_status.tempNoButton = false;
							}, 500);
							var link = this.link;
							if (link == "交出锦囊牌") game.uncheck();
							var current = this.parentNode.querySelector(".bluebg");
							if (current) {
								current.classList.remove("bluebg");
								dialog._chosenOpt.remove(current);
							}
							dialog._chosenOpt.add(this);
							this.classList.add("bluebg");
							game.check();
						});
						table.appendChild(td);
						dialog.buttons.add(td);
					}
					dialog.content.appendChild(table);
				}
				var list = [],
					record = player.getStorage("twjichou");
				for (var name of lib.inpile) {
					if (get.type(name) == "trick" && !record.includes(name) && event.filterCard({ name: name, isCard: true }, player, event)) list.push(["锦囊", "", name]);
				}
				dialog.add([list, "vcard"]);
				return dialog;
			},
			filter: function (button, player) {
				var opts = _status.event.dialog._chosenOpt;
				if (opts && opts.length && opts[0].link == "交出锦囊牌" && typeof button.link != typeof opts[0].link) {
					return false;
				}
				if (opts && opts.length && opts[0].link == "视为使用牌" && typeof button.link != typeof opts[0].link && player.hasSkill("twjichou_used")) {
					return false;
				}
				return true;
			},
			select: function () {
				if (_status.event.dialog) {
					var opts = _status.event.dialog._chosenOpt;
					return opts && opts.length && opts[0].link == "交出锦囊牌" ? 0 : 1;
				}
				return 0;
			},
			check: function (button) {
				if (_status.event.getParent().type != "phase") return 1;
				var player = _status.event.player;
				if (["wugu", "zhulu_card", "yiyi", "lulitongxin", "lianjunshengyan", "diaohulishan"].includes(button.link[2])) return 0.1;
				return player.getUseValue({ name: button.link[2] });
			},
			backup: function (links, player) {
				var isUse = links.length == 1;
				var backup = get.copy(lib.skill["twjichou_" + (isUse ? "use" : "give")]);
				if (isUse) backup.viewAs = { name: links[0][2], isCard: true };
				return backup;
			},
			prompt: function (links, player) {
				var isUse = links.length == 1;
				return "急筹：" + (isUse ? "视为使用" + get.translation(links[0][2]) + "" : "选择要交出的牌和要交给的目标");
			},
		},
		hiddenCard: function (player, name) {
			if (player.hasSkill("twjichou_used")) return false;
			var type = get.type(name);
			return type == "trick" && !player.getStorage("twjichou").includes(name);
		},
		marktext: "筹",
		intro: {
			markcount: function (storage, player) {
				if (storage && storage.length) return storage.length;
				return 0;
			},
			content: "已记录牌名：$",
		},
		ai: {
			order: 1,
			result: {
				player: function (player) {
					if (_status.event.dying) return get.attitude(player, _status.event.dying);
					return 1;
				},
			},
		},
		subSkill: {
			backup: {},
			used: { charlotte: true },
			given: { charlotte: true },
			ban: {
				trigger: { global: "useCard1" },
				filter: function (event, player) {
					return player.getStorage("twjichou").includes(event.card.name);
				},
				forced: true,
				locked: false,
				silent: true,
				content: function () {
					trigger.directHit.add(player);
				},
				mod: {
					cardEnabled: function (card, player) {
						if (player.getStorage("twjichou").includes(card.name) && (get.position(card) == "h" || (card.cards && card.cards.some(i => get.position(i) == "h")))) return false;
					},
					cardSavable: function (card, player) {
						if (player.getStorage("twjichou").includes(card.name) && (get.position(card) == "h" || (card.cards && card.cards.some(i => get.position(i) == "h")))) return false;
					},
					aiValue: function (player, card) {
						if (get.type(card) != "trick" || _status.twjichou_give_aiCheck) return;
						if (!player.getFriends().length && player.getStorage("twjichou").includes(get.name(card))) return 0;
					},
					aiUseful: function () {
						return lib.skill.twjichou_ban.mod.aiValue.apply(this, arguments);
					},
				},
			},
			use: {
				filterCard: () => false,
				selectCard: -1,
				audio: "twjichou",
				popname: true,
				onuse: function (links, player) {
					player.markAuto("twjichou", [links.card.name]);
					player.syncStorage("twjichou");
					player.addTempSkill("twjichou_used");
				},
			},
			give: {
				audio: "twjichou",
				enable: "phaseUse",
				filter: function (event, player) {
					return player.hasSkill("twjichou_used") && !player.hasSkill("twjichou_given") && player.countCards("h", i => player.getStorage("twjichou").includes(get.name(i)));
				},
				filterTarget: function (card, player, target) {
					return target != player;
				},
				filterCard: function (card, player) {
					return player.getStorage("twjichou").includes(get.name(card));
				},
				check: function (card) {
					_status.twjichou_give_aiCheck = true;
					var val = get.value(card);
					delete _status.twjichou_give_aiCheck;
					return val;
				},
				prompt: () => "选择要交出的牌和要交给的目标",
				selectCard: [1, Infinity],
				discard: false,
				lose: false,
				delay: false,
				content: function () {
					player.give(cards, target);
					player.addTempSkill("twjichou_given", "phaseUseAfter");
				},
				ai: {
					order: 0.9,
					result: {
						target: function (player, target) {
							if (target.hasSkillTag("nogain")) return 0;
							if (target.hasJudge("lebu")) return 0;
							return target.getCards("h", card => player.getStorage("twjichou").includes(get.name(card))).reduce((p, c) => p + (target.getUseValue(c) || 1), 0);
						},
					},
				},
			},
		},
	};
	//==========tw蒋济 急筹==========//
	//==========沮授 渐营==========//
	lib.skill.jianying = {
		audio: 2,
		locked: false,
		mod: {
			aiOrder: function (player, card, num) {
				if (typeof card == "object" && player.isPhaseUsing()) {
					var evt = player.getLastUsed();
					if (!evt || !evt.card || evt.getParent("phaseUse") !== _status.event.getParent("phaseUse")) return num;
					if ((get.suit(evt.card) && get.suit(evt.card) == get.suit(card)) || (evt.card.number && evt.card.number == get.number(card))) {
						return num + 10;
					}
				}
			},
		},
		trigger: { player: "useCard" },
		frequent: true,
		filter: function (event, player) {
			if (!player.isPhaseUsing()) return false;
			var evt = player.getLastUsed(1);
			var suit = get.translation(get.suit(event.card)),
				num = get.strNumber(event.card.number);
			var str = suit + num;
			player.storage.jianying_mm = str;
			player.storage.jianying_mark = "";
			player.addMark("jianying_mark", str);
			player.addTempSkill("jianying_re");
			if (!evt || !evt.card) return false;
			var evt2 = evt.getParent("phaseUse");
			if (!evt2 || evt2.name != "phaseUse" || evt2 !== event.getParent("phaseUse")) return false;
			return (get.suit(evt.card) != "none" && get.suit(evt.card) == get.suit(event.card)) || (typeof get.number(evt.card, false) == "number" && get.number(evt.card, false) == get.number(event.card));
		},
		content: function () {
			player.draw();
		},
		subSkill: {
			mark: {
				onremove: function (player) {
					delete player.storage.jianying_mark;
				},
				intro: {
					content: function (s, p) {
						var str = "上个花色点数为：";
						str += p.storage.jianying_mm;
						return str;
					},
				},
			},
			re: {
				onremove: function (player) {
					player.removeMark("jianying_mark");
				},
			},
		},
	};
	//==========沮授 渐营==========//
	//==========手杀王元姬 尚俭==========//
	lib.skill.xinfu_shangjian = {
		trigger: {
			global: "phaseJieshuBegin",
			player: "loseAfter",
		},
		audio: 2,
		filter: function (event, player) {
			var num = 0;
			player.getHistory("lose", function (evt) {
				var evt2 = evt.getParent();
				if (evt2.name == "useCard" && evt2.player == player && get.type(evt2.card, null, false) == "equip") return;
				if (evt.cards2) num += evt.cards2.length;
			});
			player.storage.xinfu_shangjian_mark = num;
			player.addTempSkill("xinfu_shangjian_mark");
			player.markSkill("xinfu_shangjian_mark");

			if (event.name == "phaseJieshu") return num > 0 && num <= player.hp;
		},
		forced: true,
		content: function () {
			"step 0";
			var num = 0;
			player.getHistory("lose", function (evt) {
				var evt2 = evt.getParent();
				if (evt2.name == "useCard" && evt2.player == player && get.type(evt2.card, null, false) == "equip") return;
				if (evt.cards2) num += evt.cards2.length;
			});
			if (player.storage.xinfu_shangjian_mark > 0) player.draw(player.storage.xinfu_shangjian_mark);
		},
		subSkill: {
			mark: {
				onremove: function (player) {
					delete player.storage.xinfu_shangjian_mark;
				},
				intro: {
					content: function (s, p) {
						var str = "已经使用牌数：";
						str += get.translation(p.storage.xinfu_shangjian_mark);
						return str;
					},
				},
			},
		},
	};
	//==========手杀王元姬 尚俭==========//
	//==========手杀界袁绍 乱击==========//
	lib.skill.reluanji = {
		audio: 2,
		enable: "phaseUse",
		viewAs: {
			name: "wanjian",
		},
		filterCard: function (card, player) {
			if (!player.storage.reluanji) return true;
			return !player.storage.reluanji.includes(get.suit(card));
		},
		position: "hs",
		selectCard: 2,
		check: function (card) {
			var player = _status.event.player;
			var targets = game.filterPlayer(function (current) {
				return player.canUse("wanjian", current);
			});
			var num = 0;
			for (var i = 0; i < targets.length; i++) {
				var eff = get.sgn(
					get.effect(
						targets[i],
						{
							name: "wanjian",
						},
						player,
						player
					)
				);
				if (targets[i].hp == 1) {
					eff *= 1.5;
				}
				num += eff;
			}
			if (!player.needsToDiscard(-1)) {
				if (targets.length >= 7) {
					if (num < 2) return 0;
				} else if (targets.length >= 5) {
					if (num < 1.5) return 0;
				}
			}
			return 6 - get.value(card);
		},
		ai: {
			basic: {
				order: 8.9,
			},
		},
		group: ["reluanji_count", "reluanji_reset", "reluanji_respond", "reluanji_damage", "reluanji_draw"],
		subSkill: {
			reset: {
				trigger: {
					player: "phaseAfter",
				},
				silent: true,
				content: function () {
					delete player.storage.reluanji;
					delete player.storage.reluanji2;
				},
			},
			count: {
				trigger: {
					player: "useCard",
				},
				silent: true,
				filter: function (event) {
					return event.skill == "reluanji";
				},
				content: function () {
					player.storage.reluanji2 = trigger.card;
					if (!player.storage.reluanji) {
						player.storage.reluanji = [];
						player.storage.reluanji_mark = [];
					}
					for (var i = 0; i < trigger.cards.length; i++) {
						player.storage.reluanji.add(get.suit(trigger.cards[i]));

						var color = get.suit(trigger.cards[i]);
						if (!player.storage.reluanji_mark.includes(color)) {
							player.storage.reluanji_mark.push(color);
						}
					}
					player.storage.reluanji_mark.sort();
					var str = "";
					for (var color of player.storage.reluanji_mark) {
						str += get.translation(color);
					}
					player.storage.reluanji_mark2 = "";
					player.addMark("reluanji_mark2", str);
					player.addTempSkill("reluanji_mark");
				},
			},
			respond: {
				trigger: {
					global: "respond",
				},
				silent: true,
				filter: function (event) {
					return event.getParent(2).skill == "reluanji";
				},
				content: function () {
					trigger.player.draw();
				},
			},
			damage: {
				trigger: {
					source: "damage",
				},
				forced: true,
				silent: true,
				popup: false,
				filter: function (event, player) {
					return player.storage.reluanji2 && event.card == player.storage.reluanji2;
				},
				content: function () {
					delete player.storage.reluanji2;
				},
			},
			draw: {
				trigger: {
					player: "useCardAfter",
				},
				forced: true,
				silent: true,
				popup: false,
				filter: function (event, player) {
					return player.storage.reluanji2 && event.card == player.storage.reluanji2;
				},
				content: function () {
					player.draw(trigger.targets.length);
					delete player.storage.reluanji2;
				},
			},
			mark: {
				onremove: function (player) {
					player.removeMark("reluanji_mark2");
				},
			},
			mark2: {
				intro: {
					content: function (storage, player, skill) {
						var str = "";
						for (var color of player.storage.reluanji_mark) {
							str += get.translation(color);
						}
						return str;
					},
				},
			},
		},
	};
	//==========手杀界袁绍 乱击==========//
	//==========沙摩柯 蒺藜==========//
	lib.skill.gzjili = {
		mod: {
			aiOrder: function (player, card, num) {
				if (player.isPhaseUsing() && get.subtype(card) == "equip1" && !get.cardtag(card, "gifts")) {
					var range0 = player.getAttackRange();
					var range = 0;
					var info = get.info(card);
					if (info && info.distance && info.distance.attackFrom) {
						range -= info.distance.attackFrom;
					}
					if (player.getEquip(1)) {
						var num = 0;
						var info = get.info(player.getEquip(1));
						if (info && info.distance && info.distance.attackFrom) {
							num -= info.distance.attackFrom;
						}
						range0 -= num;
					}
					range0 += range;
					if (
						range0 == player.getHistory("useCard").length + player.getHistory("respond").length + 2 &&
						player.countCards("h", function (cardx) {
							return get.subtype(cardx) != "equip1" && player.getUseValue(cardx) > 0;
						})
					)
						return num + 10;
				}
			},
		},
		trigger: { player: ["useCard", "respond"] },
		frequent: true,
		locked: false,
		preHidden: true,
		filter: function (event, player) {
			player.storage.gzjili_mark = player.getHistory("useCard").length + player.getHistory("respond").length - 1;
			player.addMark("gzjili_mark");
			player.addTempSkill("gzjili_mark");
			// player.markSkill('gzjili_mark');
			return player.getHistory("useCard").length + player.getHistory("respond").length == player.getAttackRange();
		},
		audio: 2,
		content: function () {
			player.draw(player.getHistory("useCard").length + player.getHistory("respond").length);
		},
		subSkill: {
			mark: {
				intro: {
					content: function (storage, player, skill) {
						var str = "已使用牌数为：" + (player.getHistory("useCard").length + player.getHistory("respond").length);
						return str.slice(0);
					},
				},
				onremove: function (player) {
					var num = player.countMark("gzjili_mark");
					player.removeMark("gzjili_mark", num);
				},
			},
		},
		ai: {
			threaten: 1.8,
			effect: {
				target_use(card, player, target, current) {
					let used = target.getHistory("useCard").length + target.getHistory("respond").length;
					if (get.subtype(card) == "equip1" && !get.cardtag(card, "gifts")) {
						if (player != target || !player.isPhaseUsing()) return;
						let range0 = player.getAttackRange();
						let range = 0;
						let info = get.info(card);
						if (info && info.distance && info.distance.attackFrom) {
							range -= info.distance.attackFrom;
						}
						if (player.getEquip(1)) {
							let num = 0;
							let info = get.info(player.getEquip(1));
							if (info && info.distance && info.distance.attackFrom) {
								num -= info.distance.attackFrom;
							}
							range0 -= num;
						}
						range0 += range;
						let delta = range0 - used;
						if (delta < 0) return;
						let num = player.countCards("h", function (card) {
							return (get.cardtag(card, "gifts") || get.subtype(card) != "equip1") && player.getUseValue(card) > 0;
						});
						if (delta == 2 && num > 0) return [1, 3];
						if (num >= delta) return "zeroplayertarget";
					} else if (get.tag(card, "respondShan") > 0) {
						if (current < 0 && used == target.getAttackRange() - 1) {
							if (card.name === "sha") {
								if (
									!target.mayHaveShan(
										player,
										"use",
										target.getCards("h", i => {
											return i.hasGaintag("sha_notshan");
										})
									)
								)
									return;
							} else if (!target.mayHaveShan(player)) return 0.9;
							return [1, (used + 1) / 2];
						}
					} else if (get.tag(card, "respondSha") > 0) {
						if (current < 0 && used == target.getAttackRange() - 1 && target.mayHaveSha(player)) return [1, (used + 1) / 2];
					}
				},
			},
		},
	};
	//==========沙摩柯 蒺藜==========//
	//==========张琪瑛 法箓==========//
	lib.translate.xinfu_falu_spade = "紫薇";
	lib.translate.xinfu_falu_heart = "玉清";
	lib.translate.xinfu_falu_club = "后土";
	lib.translate.xinfu_falu_diamond = "勾陈";
	lib.skill.xinfu_falu = {
		subSkill: {
			spade: {},
			spade1: {
				marktext: "紫薇︎️",
				intro: {
					name: "紫薇",
					content: "♠️，修改判定",
				},
				sub: true,
			},
			heart: {},
			heart1: {
				marktext: "玉清︎️",
				intro: {
					name: "玉清",
					content: "♥️，伤害+1",
				},
				sub: true,
			},
			club: {},
			club1: {
				marktext: "后土",
				intro: {
					name: "后土",
					content: "♣️️️，吃个桃子",
				},
				sub: true,
			},
			diamond: {},
			diamond1: {
				marktext: "勾陈",
				intro: {
					name: "勾陈",
					content: "♦️，得牌+3",
				},
				sub: true,
			},
		},
		forced: true,
		audio: 2,
		trigger: {
			player: ["loseAfter", "enterGame"],
			global: "phaseBefore",
		},
		filter: function (event, player) {
			if (event.name != "lose") return event.name != "phase" || game.phaseNumber == 0;
			if (event.type != "discard") return false;
			for (var i = 0; i < event.cards2.length; i++) {
				if (!player.hasMark("xinfu_falu_" + get.suit(event.cards2[i]))) return true;
			}
			return false;
		},
		content: function () {
			if (trigger.name != "lose") {
				for (var i = 0; i < lib.suit.length; i++) {
					if (!player.hasMark("xinfu_falu_" + lib.suit[i])) player.addMark("xinfu_falu_" + lib.suit[i]);
					player.markSkill("xinfu_falu_" + lib.suit[i] + "1");
				}
				return;
			}
			for (var i = 0; i < trigger.cards2.length; i++) {
				var suit = get.suit(trigger.cards2[i]);
				if (!player.hasMark("xinfu_falu_" + suit)) player.addMark("xinfu_falu_" + suit);
				player.markSkill("xinfu_falu_" + suit + "1");
			}
		},
		ai: {
			threaten: 1.4,
		},
	};
	lib.skill.xinfu_zhenyi = {
		group: ["zhenyi_spade", "zhenyi_club", "zhenyi_heart"],
		trigger: {
			player: "damageEnd",
		},
		audio: 2,
		filter: function (event, player) {
			return player.hasMark("xinfu_falu_diamond");
		},
		prompt2: "弃置「勾陈♦」标记，从牌堆中获得每种类型的牌各一张。",
		content: function () {
			"step 0";
			player.removeMark("xinfu_falu_diamond");
			player.unmarkSkill("xinfu_falu_diamond1");
			event.num = 0;
			event.togain = [];
			("step 1");
			var card = get.cardPile(function (card) {
				for (var i = 0; i < event.togain.length; i++) {
					if (get.type(card, "trick") == get.type(event.togain[i], "trick")) return false;
				}
				return true;
			});
			if (card) {
				event.togain.push(card);
				event.num++;
				if (event.num < 3) event.redo();
			}
			("step 2");
			if (event.togain.length) {
				player.gain(event.togain, "gain2");
			}
		},
	};
	lib.skill.zhenyi_spade = {
		trigger: {
			global: "judge",
		},
		direct: true,
		filter: function (event, player) {
			return player.hasMark("xinfu_falu_spade");
		},
		content: function () {
			"step 0";
			var str = get.translation(trigger.player) + "的" + (trigger.judgestr || "") + "判定为" + get.translation(trigger.player.judging[0]) + "，是否发动【真仪】，弃置「紫薇♠」标记并修改判定结果？";
			player
				.chooseControl("spade", "heart", "diamond", "club", "cancel2")
				.set("prompt", str)
				.set("ai", function () {
					//return '取消';
					var judging = _status.event.judging;
					var trigger = _status.event.getTrigger();
					var res1 = trigger.judge(judging);
					var list = lib.suit.slice(0);
					var attitude = get.attitude(player, trigger.player);
					if (attitude == 0) return 0;
					var getj = function (suit) {
						return trigger.judge({
							name: get.name(judging),
							nature: get.nature(judging),
							suit: suit,
							number: 5,
						});
					};
					list.sort(function (a, b) {
						return (getj(b) - getj(a)) * get.sgn(attitude);
					});
					if ((getj(list[0]) - res1) * attitude > 0) return list[0];
					return "cancel2";
				})
				.set("judging", trigger.player.judging[0]);
			("step 1");
			if (result.control != "cancel2") {
				player.addExpose(0.25);
				player.removeMark("xinfu_falu_spade");
				player.unmarkSkill("xinfu_falu_spade1");
				player.logSkill("xinfu_zhenyi", trigger.player);
				//player.line(trigger.player);
				player.popup(result.control);
				game.log(player, "将判定结果改为了", "#y" + get.translation(result.control + 2) + 5);
				trigger.fixedResult = {
					suit: result.control,
					color: get.color({
						suit: result.control,
					}),
					number: 5,
				};
			}
		},
		ai: {
			rejudge: true,
			tag: {
				rejudge: 1,
			},
			expose: 0.5,
		},
	};
	lib.skill.zhenyi_club = {
		audio: "xinfu_zhenyi",
		enable: "chooseToUse",
		viewAsFilter: function (player) {
			if (player == _status.currentPhase) return false;
			return player.hasMark("xinfu_falu_club") && player.countCards("hs") > 0;
		},
		filterCard: true,
		position: "hs",
		viewAs: {
			name: "tao",
		},
		prompt: "弃置「后土♣」标记，将一张手牌当桃使用",
		check: function (card) {
			return 15 - get.value(card);
		},
		precontent: function () {
			player.removeMark("xinfu_falu_club");
			player.unmarkSkill("xinfu_falu_club1");
		},
		ai: {
			basic: {
				order: function (card, player) {
					if (player.hasSkillTag("pretao")) return 5;
					return 2;
				},
				useful: [6.5, 4, 3, 2],
				value: [6.5, 4, 3, 2],
			},
			result: {
				target: 2,
				target_use: function (player, target) {
					// if(player==target&&player.hp<=0) return 2;
					if (player.hasSkillTag("nokeep", true, null, true)) return 2;
					var nd = player.needsToDiscard();
					var keep = false;
					if (nd <= 0) {
						keep = true;
					} else if (nd == 1 && target.hp >= 2 && target.countCards("h", "tao") <= 1) {
						keep = true;
					}
					var mode = get.mode();
					if (target.hp >= 2 && keep && target.hasFriend()) {
						if (target.hp > 2 || nd == 0) return 0;
						if (target.hp == 2) {
							if (
								game.hasPlayer(function (current) {
									if (target != current && get.attitude(target, current) >= 3) {
										if (current.hp <= 1) return true;
										if ((mode == "identity" || mode == "versus" || mode == "chess") && current.identity == "zhu" && current.hp <= 2) return true;
									}
								})
							) {
								return 0;
							}
						}
					}
					if (target.hp < 0 && target != player && target.identity != "zhu") return 0;
					var att = get.attitude(player, target);
					if (att < 3 && att >= 0 && player != target) return 0;
					var tri = _status.event.getTrigger();
					if (mode == "identity" && player.identity == "fan" && target.identity == "fan") {
						if (tri && tri.name == "dying" && tri.source && tri.source.identity == "fan" && tri.source != target) {
							var num = game.countPlayer(function (current) {
								if (current.identity == "fan") {
									return current.countCards("h", "tao");
								}
							});
							if (num > 1 && player == target) return 2;
							return 0;
						}
					}
					if (mode == "identity" && player.identity == "zhu" && target.identity == "nei") {
						if (tri && tri.name == "dying" && tri.source && tri.source.identity == "zhong") {
							return 0;
						}
					}
					if (mode == "stone" && target.isMin() && player != target && tri && tri.name == "dying" && player.side == target.side && tri.source != target.getEnemy()) {
						return 0;
					}
					return 2;
				},
			},
			tag: {
				recover: 1,
				save: 1,
			},
		},
	};
	lib.skill.zhenyi_heart = {
		trigger: {
			source: "damageBegin1",
		},
		audio: "xinfu_zhenyi",
		filter: function (event, player) {
			return player.hasMark("xinfu_falu_heart");
		},
		check: function (event, player) {
			if (get.attitude(player, event.player) >= 0) return false;
			if (
				event.player.hasSkillTag("filterDamage", null, {
					player: player,
					card: event.card,
				})
			)
				return false;
			return true;
			//return player.hasMark('xinfu_falu_spade')||get.color(ui.cardPile.firstChild)=='black';
		},
		prompt2: function (event) {
			return "弃置「玉清♥」标记，令对" + get.translation(event.player) + "即将造成的伤害+1。";
		},
		logTarget: "player",
		content: function () {
			player.removeMark("xinfu_falu_heart");
			player.unmarkSkill("xinfu_falu_heart1");
			trigger.num++;
		},
	};
	//==========张琪瑛 法箓==========//
	//==========手杀杨仪 共损==========//
	lib.skill.gongsun = {
		audio: 2,
		trigger: {
			player: "phaseUseBegin",
		},
		direct: true,
		filter: function (event, player) {
			return player.countCards("he") > 1;
		},
		content: function () {
			"step 0";
			player.chooseCardTarget({
				prompt: get.prompt2("gongsun"),
				selectCard: 2,
				filterCard: lib.filter.cardDiscardable,
				filterTarget: lib.filter.notMe,
				position: "he",
				ai1: function (card) {
					var friend = 0,
						enemy = 0,
						player = _status.event.player;
					var num = game.countPlayer(function (target) {
						var att = get.attitude(player, target);
						if (att < 0) enemy++;
						if (target != player && att > 0) friend++;
						return true;
					});
					if (num > friend + enemy + 2) return 0;
					if (friend < enemy) return 0;
					if (card.name == "sha") return 10 - enemy;
					return 10 - enemy - get.value(card);
				},
				ai2: function (target) {
					return -get.attitude(_status.event.player, target) * (1 + target.countCards("h"));
				},
			});
			("step 1");
			if (result.bool) {
				var target = result.targets[0];
				event.target = target;
				player.logSkill("gongsun", target);
				player.discard(result.cards);
				player.addTempSkill("gongsun_shadow", {
					player: ["phaseBegin", "die"],
				});
				var list = [];
				for (var i = 0; i < lib.inpile.length; i++) {
					var name = lib.inpile[i];
					if (get.type(name) == "trick") list.push(["锦囊", "", name]);
					else if (get.type(name) == "basic") list.push(["基本", "", name]);
				}
				player.chooseButton(["请选择一个牌名", [list, "vcard"], true]).set("ai", function (button) {
					return button.link[2] == "sha" ? 1 : 0;
				});
			} else event.finish();
			("step 2");
			player.storage.gongsun_shadow.push([target, result.links[0][2]]);
			player.popup(result.links[0][2], "soil");
			game.log(player, "选择了", "" + get.translation(result.links[0][2]));
			player.storage.gongsun_markk = "";
			target.storage.gongsun_markk = "";
			var num = get.translation(result.links[0][2]).slice(0, 2);
			player.storage.gongsun_target = target;
			player.addMark("gongsun_markk", num);
			target.addMark("gongsun_markk", num);
		},
		subSkill: {
			markk: {
				intro: {},
			},
		},
	};
	lib.skill.gongsun_shadow = {
		global: "gongsun_shadow2",
		sourceSkill: "gongsun_shadow",
		init: function (player, skill) {
			if (!player.storage[skill]) player.storage[skill] = [];
		},
		onremove: function (player) {
			delete player.storage.gongsun_shadow;
			var targetk = player.storage.gongsun_target;
			targetk.removeMark("gongsun_markk");
			player.removeMark("gongsun_markk");
		},
		mod: {
			cardEnabled: function (card, player) {
				var list = player.storage.gongsun_shadow;
				for (var i = 0; i < list.length; i++) {
					if (list[i][1] == card.name) return false;
				}
			},
			cardRespondable: function (card, player) {
				var list = player.storage.gongsun_shadow;
				for (var i = 0; i < list.length; i++) {
					if (list[i][1] == card.name) return false;
				}
			},
			cardSavable: function (card, player) {
				var list = player.storage.gongsun_shadow;
				for (var i = 0; i < list.length; i++) {
					if (list[i][1] == card.name) return false;
				}
			},
			cardDiscardable: function (card, player) {
				var list = player.storage.gongsun_shadow;
				for (var i = 0; i < list.length; i++) {
					if (list[i][1] == card.name) return false;
				}
			},
		},
	};
	lib.skill.gongsun_shadow2 = {
		mod: {
			cardEnabled: function (card, player) {
				if (
					game.hasPlayer(function (current) {
						var list = current.storage.gongsun_shadow;
						if (!list) return false;
						for (var i = 0; i < list.length; i++) {
							if (list[i][0] == player && list[i][1] == card.name) return true;
						}
						return false;
					})
				)
					return false;
			},
			cardSavable: function (card, player) {
				if (
					game.hasPlayer(function (current) {
						var list = current.storage.gongsun_shadow;
						if (!list) return false;
						for (var i = 0; i < list.length; i++) {
							if (list[i][0] == player && list[i][1] == card.name) return true;
						}
						return false;
					})
				)
					return false;
			},
			cardRespondable: function (card, player) {
				if (
					game.hasPlayer(function (current) {
						var list = current.storage.gongsun_shadow;
						if (!list) return false;
						for (var i = 0; i < list.length; i++) {
							if (list[i][0] == player && list[i][1] == card.name) return true;
						}
						return false;
					})
				)
					return false;
			},
			cardDiscardable: function (card, player) {
				if (
					game.hasPlayer(function (current) {
						var list = current.storage.gongsun_shadow;
						if (!list) return false;
						for (var i = 0; i < list.length; i++) {
							if (list[i][0] == player && list[i][1] == card.name) return true;
						}
						return false;
					})
				)
					return false;
			},
		},
	};
	//==========手杀杨仪 共损==========//
	//==========sp蔡文姬 默识==========//
	lib.translate.mozhi1 = "默识1-";
	lib.translate.mozhi2 = "默识2-";
	lib.skill.mozhi1 = {
		intro: {},
	};
	lib.skill.mozhi2 = {
		intro: {},
	};
	lib.skill.mozhit = {
		audio: 2,
		trigger: {
			player: "useCard",
		},
		direct: true,
		popup: false,
		init: function (player, skill) {
			player.storage.mozhi3 = 1;
			player.storage.mozhi1 = "";
			player.storage.mozhi2 = "";
		},
		filter: function (event, player) {
			if (!player.isPhaseUsing()) return false;
			if (player.storage.mozhi3 > 2) return false;
			return ["basic", "trick"].includes(get.type(event.card));
		},
		content: function () {
			"step 0";
			var num = get.translation(trigger.card.name).slice(0, 2);
			if (player.storage.mozhi3 == 1) player.addMark("mozhi1", num);
			else player.addMark("mozhi2", num);
			player.storage.mozhi3++;
		},
	};
	lib.skill.mozhip = {
		trigger: {
			player: "phaseJieshuBegin",
		},
		lastDo: true,
		direct: true,
		popup: false,
		content: function () {
			player.unmarkSkill("mozhi1");
			player.unmarkSkill("mozhi2");
		},
	};
	lib.skill.mozhi = {
		audio: 2,
		trigger: {
			player: "phaseJieshuBegin",
		},
		direct: true,
		group: ["mozhit", "mozhip"],
		filter: function (event, player) {
			return (
				player.getHistory("useCard", function (evt) {
					return evt.isPhaseUsing() && ["basic", "trick"].includes(get.type(evt.card));
				}).length > 0 && player.countCards("hs") > 0
			);
		},
		content: function () {
			"step 0";
			event.count = 2;
			event.history = player.getHistory("useCard", function (evt) {
				return evt.isPhaseUsing() && ["basic", "trick"].includes(get.type(evt.card));
			});
			("step 1");
			event._result = {};
			if (event.count && event.history.length && player.countCards("hs")) {
				event.count--;
				player.removeMark("mozhi1");
				var card = event.history.shift().card;
				card = {
					name: card.name,
					nature: card.nature,
				};
				if (player.hasUseTarget(card, true, true)) {
					if (
						game.hasPlayer(function (current) {
							return player.canUse(card, current);
						})
					) {
						lib.skill.mozhix.viewAs = card;
						var next = player.chooseToUse();
						if (next.isOnline()) {
							player.send(function (card) {
								lib.skill.mozhix.viewAs = card;
							}, card);
						}
						next.logSkill = "mozhi";
						next.set("openskilldialog", "默识：将一张手牌当" + get.translation(card) + "使用");
						next.set("norestore", true);
						next.set("_backupevent", "mozhix");
						next.set("custom", {
							add: {},
							replace: {
								window: function () { },
							},
						});
						next.backup("mozhix");
					}
				}
			}
			("step 2");
			if (result && result.bool) event.goto(1);
			("step 3");
			player.removeMark("mozhi2");
			player.storage.mozhi3 = 1;
			player.storage.mozhi1 = "";
			player.storage.mozhi2 = "";
		},
	};
	//==========sp蔡文姬 默识==========//
	//==========戏志才 先辅==========//
	lib.skill.xianfu = {
		trigger: {
			global: "phaseBefore",
			player: "enterGame",
		},
		intro: {},
		locked: true,
		filter: function (event, player) {
			return game.hasPlayer(current => current != player) && (event.name != "phase" || game.phaseNumber == 0);
		},
		audio: 6,
		async cost(event, trigger, player) {
			const result = await player
				.chooseTarget("请选择【先辅】的目标", lib.translate.xianfu_info, true, function (card, player, target) {
					return target != player && (!player.storage.xianfu2 || !player.storage.xianfu2.includes(target));
				})
				.set("ai", function (target) {
					let att = get.attitude(_status.event.player, target);
					if (att > 0) return att + 1;
					if (att == 0) return Math.random();
					return att;
				})
				.set("animate", false)
				.forResult();
			event.result = {
				bool: true,
				cost_data: result.targets[0],
			};
		},
		logAudio: () => 2,
		async content(event, trigger, player) {
			let target = event.cost_data;
			player.storage.xianfu = "";
			//   num = get.translation(target);
			num = get.rawName(target.name);
			if (player == game.me) player.markSkill("xianfu", "", "先辅" + num);
			if (!player.storage.xianfu2) player.storage.xianfu2 = [];
			player.storage.xianfu2.push(target);
			player.addSkill("xianfu2");

			const func = (player, target) => {
				if (!target.storage.xianfu_mark) target.storage.xianfu_mark = [];
				target.storage.xianfu_mark.add(player);
				target.storage.xianfu_mark.sortBySeat();
				player.markSkill("xianfu", "", "先辅" + get.translation(target));
			};
			if (event.isMine()) func(player, target);
			else if (player.isOnline2()) player.send(func, player, target);
		},
	};
	lib.skill.xianfu2 = {
		audio: "xianfu",
		charlotte: true,
		trigger: {
			global: ["damageEnd", "recoverEnd"],
		},
		forced: true,
		filter: function (event, player) {
			if (event.player.isDead() || !player.storage.xianfu2 || !player.storage.xianfu2.includes(event.player) || event.num <= 0) return false;
			if (event.name == "damage") return true;
			return player.isDamaged();
		},
		logTarget: "player",
		content: function () {
			"step 0";
			var target = trigger.player;
			if (!target.storage.xianfu_mark) target.storage.xianfu_mark = [];
			target.storage.xianfu_mark.add(player);
			target.storage.xianfu_mark.sortBySeat();
			player.markSkill("xianfu", "", "先辅" + get.translation(target));
			game.delayx();
			("step 1");
			player[trigger.name](trigger.num, "nosource");
		},
		onremove: function (player) {
			if (!player.storage.xianfu2) return;
			game.countPlayer(function (current) {
				if (player.storage.xianfu2.includes(current) && current.storage.xianfu_mark) {
					current.storage.xianfu_mark.remove(player);
					if (!current.storage.xianfu_mark.length) current.unmarkSkill("xianfu_mark");
					else current.markSkill("xianfu_mark");
				}
			});
			delete player.storage.xianfu2;
		},
		group: "xianfu3",
	};
	//==========戏志才 先辅==========//
	//==========戏志才 筹策==========//
	lib.skill.chouce = {
		audio: 2,
		trigger: { player: "damageEnd" },
		content: function () {
			"step 0";
			event.num = trigger.num;
			("step 1");
			player.judge();
			("step 2");
			event.color = result.color;
			if (event.color == "black") {
				if (
					game.hasPlayer(function (current) {
						return current.countDiscardableCards(player, "hej") > 0;
					})
				)
					player
						.chooseTarget(
							"弃置一名角色区域内的一张牌",
							function (card, player, target) {
								return target.countDiscardableCards(player, "hej");
							},
							true
						)
						.set("ai", function (target) {
							var player = _status.event.player;
							var att = get.attitude(player, target);
							if (att < 0) {
								att = -Math.sqrt(-att);
							} else {
								att = Math.sqrt(att);
							}
							return att * lib.card.guohe.ai.result.target(player, target);
						});
				else event.finish();
			} else {
				var next = player.chooseTarget("令一名角色摸一张牌");
				if (player.storage.xianfu2 && player.storage.xianfu2.length) {
					next.set("prompt2", "（若目标为" + get.translation(player.storage.xianfu2) + "则改为摸两张牌）");
				}
				next.set("ai", function (target) {
					var player = _status.event.player;
					var att = get.attitude(player, target) / Math.sqrt(1 + target.countCards("h"));
					if (target.hasSkillTag("nogain")) att /= 10;
					if (player.storage.xianfu2 && player.storage.xianfu2.includes(target)) return att * 2;
					return att;
				});
			}
			("step 3");
			if (result.bool) {
				var target = result.targets[0];
				player.line(target, "green");
				if (event.color == "black") {
					player.discardPlayerCard(target, "hej", true);
				} else {
					if (player.storage.xianfu2 && player.storage.xianfu2.includes(target)) {
						if (!target.storage.xianfu_mark) target.storage.xianfu_mark = [];
						target.storage.xianfu_mark.add(player);
						target.storage.xianfu_mark.sortBySeat();
						player.markSkill("xianfu", "", "先辅" + get.translation(target));
						target.draw(2);
					} else {
						target.draw();
					}
				}
			}
			("step 4");
			if (--event.num > 0 && player.hasSkill("chouce")) {
				player.chooseBool(get.prompt2("chouce"));
			} else {
				event.finish();
			}
			("step 5");
			if (result.bool) {
				player.logSkill("chouce");
				event.goto(1);
			}
		},
		ai: {
			maixie: true,
			maixie_hp: true,
			effect: {
				target: function (card, player, target) {
					if (get.tag(card, "damage")) {
						if (player.hasSkillTag("jueqing", false, target)) return [1, -2];
						if (!target.hasFriend()) return;
						if (target.hp >= 4) return [1, get.tag(card, "damage") * 1.5];
						if (target.hp == 3) return [1, get.tag(card, "damage") * 1];
						if (target.hp == 2) return [1, get.tag(card, "damage") * 0.5];
					}
				},
			},
		},
	};
	//==========戏志才 筹策==========//
	// //==========颜良文丑 双雄==========//
	// lib.skill.shuangxiong = {
	// 	audio: true,
	// 	audioname: ["re_yanwen"],
	// 	trigger: {
	// 		player: "phaseDrawBegin1",
	// 	},
	// 	check: function (event, player) {
	// 		if (player.countCards("h") > player.hp) return true;
	// 		if (player.countCards("h") > 3) return true;
	// 		return false;
	// 	},
	// 	filter: function (event, player) {
	// 		return !event.numFixed;
	// 	},
	// 	preHidden: true,
	// 	content: function () {
	// 		player.judge().set("callback", lib.skill.shuangxiong.callback);
	// 		trigger.changeToZero();
	// 	},
	// 	subSkill: {
	// 		m: {
	// 			intro: {},
	// 		},
	// 	},
	// 	callback: function () {
	// 		player.gain(card, "gain2");
	// 		player.addTempSkill("shuangxiong2");
	// 		player.storage.shuangxiong = event.judgeResult.color;
	// 		player.storage.shuangxiong_m = "";
	// 		num = player.storage.shuangxiong == "red" ? "♠️️♣️️️决斗" : "♥️♦️决斗";
	// 		player.addMark("shuangxiong_m", num);
	// 	},
	// };
	// lib.skill.shuangxiong2 = {
	// 	audio: true,
	// 	audioname: ["re_yanwen"],
	// 	enable: "chooseToUse",
	// 	prompt: function () {
	// 		var player = _status.event.player;
	// 		var str = "将一张" + (player.storage.shuangxiong != "red" ? "红" : "黑") + "色手牌当做【决斗】使用";
	// 		return str;
	// 	},
	// 	viewAs: {
	// 		name: "juedou",
	// 	},
	// 	position: "hs",
	// 	onremove: function (player) {
	// 		player.removeMark("shuangxiong_m");
	// 	},
	// 	filterCard: function (card, player) {
	// 		return get.color(card) != player.storage.shuangxiong;
	// 	},
	// 	check: function (card) {
	// 		return 8 - get.value(card);
	// 	},
	// 	ai: {
	// 		basic: {
	// 			order: 10,
	// 			useful: 1,
	// 			value: 5.5,
	// 		},
	// 		wuxie: function (target, card, player, viewer) {
	// 			if (player == game.me && get.attitude(viewer, player) > 0) {
	// 				return 0;
	// 			}
	// 		},
	// 		result: {
	// 			target: -1.5,
	// 			player: function (player, target, card) {
	// 				if (
	// 					player.hasSkillTag(
	// 						"directHit_ai",
	// 						true,
	// 						{
	// 							target: target,
	// 							card: card,
	// 						},
	// 						true
	// 					)
	// 				) {
	// 					return 0;
	// 				}
	// 				if (get.damageEffect(target, player, target) > 0 && get.attitude(player, target) > 0 && get.attitude(target, player) > 0) {
	// 					return 0;
	// 				}
	// 				var hs1 = target.getCards("h", "sha");
	// 				var hs2 = player.getCards("h", "sha");
	// 				if (hs1.length > hs2.length + 1) {
	// 					return -2;
	// 				}
	// 				var hsx = target.getCards("h");
	// 				if (hsx.length > 2 && hs2.length == 0 && hsx[0].number < 6) {
	// 					return -2;
	// 				}
	// 				if (hsx.length > 3 && hs2.length == 0) {
	// 					return -2;
	// 				}
	// 				if (hs1.length > hs2.length && (!hs2.length || hs1[0].number > hs2[0].number)) {
	// 					return -2;
	// 				}
	// 				return -0.5;
	// 			},
	// 		},
	// 		tag: {
	// 			respond: 2,
	// 			respondSha: 2,
	// 			damage: 1,
	// 		},
	// 	},
	// };
	// //==========颜良文丑 双雄==========//
	// //==========手杀界颜良文丑 双雄==========//
	lib.skill.reshuangxiong = {
		trigger: {
			player: "phaseDrawBegin1",
		},
		group: "reshuangxiong2",
		audio: "shuangxiong",
		audioname: ["re_yanwen"],
		check: function (event, player) {
			if (player.countCards("h") > player.hp) return true;
			if (player.countCards("h") > 3) return true;
			return false;
		},
		filter: function (event, player) {
			return !event.numFixed;
		},
		content: function () {
			"step 0";
			trigger.changeToZero();
			event.cards = get.cards(2);
			event.videoId = lib.status.videoId++;
			game.broadcastAll(
				function (player, id, cards) {
					var str;
					if (player == game.me && !_status.auto) {
						str = "【双雄】选择获得其中一张牌";
					} else {
						str = "双雄";
					}
					var dialog = ui.create.dialog(str, cards);
					dialog.videoId = id;
				},
				player,
				event.videoId,
				event.cards
			);
			event.time = get.utc();
			game.addVideo("showCards", player, ["双雄", get.cardsInfo(event.cards)]);
			game.addVideo("delay", null, 2);
			("step 1");
			var next = player.chooseButton([1, 1], true);
			next.set("dialog", event.videoId);
			next.set("ai", function (button) {
				var player = _status.event.player;
				var color = get.color(button.link);
				var value = get.value(button.link, player);
				if (
					player.countCards("h", {
						color: color,
					}) > player.countCards("h", ["red", "black"].remove(color)[0])
				)
					value += 5;
				return value;
			});
			("step 2");
			if (result.bool && result.links) {
				var cards2 = [];
				for (var i = 0; i < result.links.length; i++) {
					cards2.push(result.links[i]);
					cards.remove(result.links[i]);
				}
				game.cardsDiscard(cards);
				event.card2 = cards2[0];
			}
			var time = 1000 - (get.utc() - event.time);
			if (time > 0) {
				game.delay(0, time);
			}
			("step 3");
			game.broadcastAll("closeDialog", event.videoId);
			var card2 = event.card2;
			player.gain(card2, "gain2");
			player.addTempSkill("shuangxiong2");
			player.storage.shuangxiong = get.color(card2);
			player.storage.shuangxiong_m = "";
			num = player.storage.shuangxiong == "red" ? "♠️️♣️️️决斗" : "♦️♥️决斗";
			player.addMark("shuangxiong_m", num);
		},
	};
	// //==========手杀界颜良文丑 双雄==========//
	//==========马岱 潜袭==========//
	lib.skill.qianxi = {
		audio: 2,
		trigger: { player: "phaseZhunbeiBegin" },
		preHidden: true,
		content: function () {
			"step 0";
			player.draw();
			player.chooseToDiscard("he", true).set("ai", card => {
				let player = get.event("player");
				if (get.color(card, player)) return 7 - get.value(card, player);
				return 4 - get.value(card, player);
			});
			("step 1");
			if (!result.bool) {
				event.finish();
				return;
			}
			event.color = get.color(result.cards[0], result.cards[0].original == "h" ? player : false);
			player
				.chooseTarget(function (card, player, target) {
					return player != target && get.distance(player, target) <= 1;
				}, true)
				.set("ai", function (target) {
					return -get.attitude(_status.event.player, target);
				});
			("step 2");
			if (result.bool && result.targets.length) {
				result.targets[0].storage.qianxi2 = event.color;
				player.line(result.targets, "green");
				result.targets[0].addTempSkill("qianxi2");
				result.targets[0].markSkill("qianxi2");
				var num = event.color == "red" ? "红" : "黑";
				result.targets[0].storage.qianxi_m = "";
				result.targets[0].addMark("qianxi_m", num);
			}
		},
		subSkill: {
			m: {
				intro: {
					content: function (color) {
						return "不能使用或打出" + get.translation(color) + "色的手牌";
					},
				},
			},
		},
		ai: {
			directHit_ai: true,
			skillTagFilter: function (player, tag, arg) {
				if (tag !== "directHit_ai" || !arg.target.hasSkill("qianxi2")) return false;
				if (arg.card.name == "sha")
					return (
						arg.target.storage.qianxi2 == "red" &&
						(!arg.target.hasSkillTag(
							"freeShan",
							false,
							{
								player: player,
								card: arg.card,
							},
							true
						) ||
							player.hasSkillTag("unequip", false, {
								name: arg.card ? arg.card.name : null,
								target: arg.target,
								card: arg.card,
							}) ||
							player.hasSkillTag("unequip_ai", false, {
								name: arg.card ? arg.card.name : null,
								target: arg.target,
								card: arg.card,
							}))
					);
				return arg.target.storage.qianxi2 == "black";
			},
		},
	};
	lib.skill.qianxi2 = {
		forced: true,
		mark: true,
		audio: false,
		sourceSkill: "qianxi",
		content: function () {
			player.removeSkill("qianxi2");
			delete player.storage.qianxi2;
			player.removeMark("qianxi_m");
		},
		onremove: function (player) {
			player.removeMark("qianxi_m");
		},
		mod: {
			cardEnabled2: function (card, player) {
				if (get.color(card) == player.storage.qianxi2 && get.position(card) == "h") return false;
			},
		},
	};
	//==========马岱 潜袭==========//
	//==========界马岱 潜袭==========//
	lib.skill.reqianxi = {
		audio: 2,
		trigger: { player: "phaseZhunbeiBegin" },
		frequent: true,
		content: function () {
			"step 0";
			player.draw();
			("step 1");
			if (
				player.hasCard(card => {
					return lib.filter.cardDiscardable(card, player, "reqianxi");
				}, "he")
			)
				player.chooseToDiscard("he", true).set("ai", card => {
					let player = get.event("player");
					if (get.color(card, player)) return 7 - get.value(card, player);
					return 4 - get.value(card, player);
				});
			else event.finish();
			("step 2");
			if (result.bool && game.hasPlayer(current => current != player && get.distance(player, current) <= 1)) {
				var color = get.color(result.cards[0], player);
				event.color = color;
				color = get.translation(color);
				player
					.chooseTarget(true, "选择【潜袭】的目标", "令其本回合不能使用或打出" + color + "牌，且" + color + "防具失效，且回复体力时，你摸两张牌", function (card, player, target) {
						return target != player && get.distance(player, target) <= 1;
					})
					.set("ai", function (target) {
						return -get.attitude(_status.event.player, target) * Math.sqrt(1 + target.countCards("he"));
					});
			} else event.finish();
			("step 3");
			if (result.bool) {
				var target = result.targets[0];
				player.line(target, "green");
				target.storage.reqianxi_effect = [event.color, player];
				target.addTempSkill("reqianxi_effect");
				target.markSkill("reqianxi_effect");
				target.storage.reqianxi_m = "";
				var num = event.color == "red" ? "红" : "黑";
				target.addMark("reqianxi_m", num);
			}
		},
		subSkill: {
			effect: {
				charlotte: true,
				onremove: function (player) {
					player.removeMark("reqianxi_m");
				},
				mod: {
					cardEnabled2: function (card, player) {
						if (get.itemtype(card) == "card" && get.color(card) == player.getStorage("reqianxi_effect")[0]) return false;
					},
				},
				trigger: { player: "recoverEnd" },
				forced: true,
				popup: false,
				filter: function (event, player) {
					return player.storage.reqianxi_effect && player.storage.reqianxi_effect[1].isIn();
				},
				content: function () {
					var target = player.storage.reqianxi_effect[1];
					target.logSkill("reqianxi", player);
					target.draw(2);
				},
				ai: {
					unequip2: true,
					skillTagFilter: function (player) {
						var evt = _status.event,
							color = player.getStorage("reqianxi_effect")[0];
						if (evt.name == "lose" && evt.loseEquip) {
							var card = evt.cards[evt.num];
							if (card && get.subtype(card, false) == "equip2" && get.color(card) == color) return true;
							return false;
						} else {
							var equip = player.getEquip(2);
							if (equip && get.color(equip) == color) return true;
							return false;
						}
					},
				},
			},
			m: {
				intro: {
					content: function (storage, player) {
						var color = get.translation(storage[0]),
							source = get.translation(player.storage.reqianxi_effect[1]);
						return "本回合不能使用或打出" + color + "色牌，且" + color + "色防具失效，且回复体力时，" + source + "摸两张牌";
					},
				},
			},
		},
	};
	//==========界马岱 潜袭==========//
	//==========手杀朱灵 战意==========//
	lib.skill.xinzhanyi = {
		audio: "zhanyi",
		enable: "phaseUse",
		usable: 1,
		filterCard: true,
		position: "he",
		check: function (card) {
			var player = _status.event.player;
			if (player.hp < 3) return 0;
			var type = get.type(card, "trick");
			if (type == "trick") {
				return 6 - get.value(card);
			} else if (type == "equip") {
				if (
					player.hasSha() &&
					game.hasPlayer(function (current) {
						return player.canUse("sha", current) && get.attitude(player, current) < 0 && get.effect(current, { name: "sha" }, player, player) > 0;
					})
				) {
					return 6 - get.value(card);
				}
			}
			return 0;
		},
		content: function () {
			player.loseHp();
			player.storage.xinzhanyi_m = "";
			switch (get.type(cards[0], "trick", cards[0].original == "h" ? player : false)) {
				case "basic":
					player.addTempSkill("xinzhanyi_basic");
					num = "基本牌";
					break;
				case "equip":
					player.addTempSkill("xinzhanyi_equip");
					num = "装备牌";
					break;
				case "trick":
					player.addTempSkill("xinzhanyi_trick");
					player.draw(3);
					nun = "锦囊牌";
					break;
			}
			player.addMark("xinzhanyi_m", num);
		},
		subSkill: {
			m: {
				intro: {},
			},
		},
		ai: {
			order: 9.1,
			result: {
				player: 1,
			},
		},
	};
	lib.skill.xinzhanyi_basic = {
		group: ["xinzhanyi_basic1"],
		onremove: function (p, s) {
			delete p.storage[s + 1];
		},
		hiddenCard: function (player, name) {
			return get.type(name) == "basic" && player.countCards("h", { type: "basic" }) > 0;
		},
		enable: "chooseToUse",
		sourceSkill: "xinzhanyi",
		filter: function (event, player) {
			if (
				!player.hasCard(function (card) {
					return get.type(card) == "basic";
				}, "hs")
			)
				return false;
			for (var name of lib.inpile) {
				if (get.type(name) != "basic") continue;
				if (event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) return true;
			}
			return false;
		},
		chooseButton: {
			dialog: function (event, player) {
				var list = [];
				for (var name of lib.inpile) {
					if (get.type(name) != "basic") continue;
					if (event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) list.push(["基本", "", name]);
					if (name != "sha") continue;
					for (var j of lib.inpile_nature) {
						if (event.filterCard({ name: name, nature: j }, player, event)) list.push(["基本", "", "sha", j]);
					}
				}
				return ui.create.dialog("战意", [list, "vcard"], "hidden");
			},
			check: function (button) {
				var player = _status.event.player;
				var card = { name: button.link[2], nature: button.link[3] };
				if (
					game.hasPlayer(function (current) {
						return player.canUse(card, current) && get.effect(current, card, player, player) > 0;
					})
				) {
					switch (button.link[2]) {
						case "tao":
							return 5;
						case "jiu": {
							if (player.countCards("hs", { type: "basic" }) >= 2) return 3;
							return 0;
						}
						case "sha":
							if (button.link[3] == "fire") return 2.95;
							else if (button.link[3] == "thunder" || button.link[3] == "ice") return 2.92;
							else return 2.9;
					}
				}
				return 0;
			},
			backup: function (links, player) {
				return {
					audio: "zhanyi",
					sourceSkill: "xinzhanyi",
					filterCard: function (card, player, target) {
						return get.type(card) == "basic";
					},
					check: function (card, player, target) {
						return 9 - get.value(card);
					},
					viewAs: { name: links[0][2], nature: links[0][3] },
					position: "hs",
					popname: true,
				};
			},
			prompt: function (links, player) {
				return "将一张基本牌当做" + get.translation(links[0][3] || "") + get.translation(links[0][2]) + "使用";
			},
		},
		onremove: function (player) {
			player.removeMark("xinzhanyi_m");
		},
		ai: {
			order: function () {
				var player = _status.event.player;
				var event = _status.event;
				if (event.filterCard({ name: "jiu" }, player, event) && get.effect(player, { name: "jiu" }) > 0 && player.countCards("hs", { type: "basic" }) >= 2) {
					return 3.3;
				}
				return 3.1;
			},
			respondSha: true,
			skillTagFilter: function (player, tag, arg) {
				if (
					player.hasCard(function (card) {
						return get.type(card) == "basic";
					}, "hs")
				) {
					if (tag == "respondSha") {
						if (arg != "use") return false;
					}
				} else {
					return false;
				}
			},
			result: {
				player: 1,
			},
		},
	};
	lib.skill.xinzhanyi_equip = {
		audio: "zhanyi",
		trigger: { player: "useCardToPlayered" },
		forced: true,
		sourceSkill: "xinzhanyi",
		filter: function (event, player) {
			return event.card.name == "sha" && event.target.countCards("he") > 0 && event.targets.length == 1;
		},
		check: function (event, player) {
			return get.attitude(player, event.target) < 0;
		},
		onremove: function (player) {
			player.removeMark("xinzhanyi_m");
		},
		content: function () {
			"step 0";
			trigger.target.chooseToDiscard("he", true, 2);
			("step 1");
			if (result.bool && result.cards && result.cards.length) {
				const cards = result.cards.filterInD("d");
				if (cards.length == 1) {
					event._result = { bool: true, links: result.cards.slice(0) };
				} else if (cards.length > 1) {
					player.chooseButton(["选择获得其中的一张牌", result.cards.slice(0)], true).set("ai", function (button) {
						return get.value(button.link);
					});
				} else event.finish();
			} else event.finish();
			("step 2");
			if (result.links) player.gain(result.links, "gain2");
		},
	};
	lib.skill.xinzhanyi_trick = {
		mod: {
			wuxieRespondable: function () {
				return false;
			},
		},
		onremove: function (player) {
			player.removeMark("xinzhanyi_m");
		},
	};
	//==========手杀朱灵 战意==========//
	//==========手杀羊徽瑜 弘仪==========//
	lib.skill.hongyi = {
		audio: 2,
		enable: "phaseUse",
		usable: 1,
		filterTarget: function (card, player, target) {
			return player != target;
		},
		check: function (card) {
			var num = Math.min(2, game.dead.length);
			if (!num) return 1;
			if (num == 1) return 7 - get.value(card);
			return 5 - get.value(card);
		},
		position: "he",
		content: function () {
			player.addTempSkill("hongyi2", { player: "phaseBeginStart" });
			player.storage.hongyi2 = target;
			target.addSkill("hongyi_mark2");
			// player.storage.hongyi_mark='';
			// num=get.translation(target.name);
			// player.addMark('hongyi_mark',num);
		},
		onremove: function (player) {
			player.removeMark("hongyi_mark");
			for (var i of game.players) {
				game.log(i);
				i.removeSkill("hongyi_mark2");
			}
		},
		subSkill: {
			mark2: { mark: true, intro: { content: "你每次造成伤害时你进行一次判定，若为黑色，此次伤害-1,若为红色，受伤角色摸一张牌" }, sub: true },
			mark: {
				intro: {
					content: function (storage, player, skill) {
						return player.storage.hongyi_mark;
					},
				},
			},
		},
		ai: {
			order: 1,
			result: {
				target: function (player, target) {
					if (target.hasJudge("lebu")) return -0.5;
					return -1 - target.countCards("h");
				},
			},
		},
	};
	lib.skill.hongyi2 = {
		audio: "hongyi",
		trigger: {
			global: "damageBegin1",
		},
		charlotte: true,
		forced: true,
		logTarget: "source",
		sourceSkill: "hongyi",
		filter: function (event, player) {
			return player.storage.hongyi2.contains(event.source);
		},
		content: function () {
			"step 0";
			trigger.source.judge();
			("step 1");
			if (result.color == "black") trigger.num--;
			else trigger.player.draw();
		},
		onremove: function (player) {
			player.removeMark("hongyi_mark");
			for (var i of game.players) {
				i.removeSkill("hongyi_mark2");
			}
		},
		// intro:{
		// content:"已选中$为技能目标",
		// },
		init: function (player, skill) {
			if (!player.storage[skill]) player.storage[skill] = [];
		},
	};
	lib.skill.requanfeng_gain = {
		audio: "quanfeng",
		trigger: { global: "die" },
		sourceSkill: "requanfeng",
		filter: function (event, player) {
			return (
				event.player.getStockSkills("仲村由理", "天下第一").filter(function (skill) {
					var info = get.info(skill);
					return info && !info.hiddenSkill && !info.zhuSkill && !info.charlotte;
				}).length > 0
			);
		},
		logTarget: "player",
		skillAnimation: true,
		animationColor: "thunder",
		prompt2: "（限定技）失去技能【劝封】，并获得该角色武将牌上的所有技能，然后加1点体力上限并回复1点体力",
		content: function () {
			player.awakenSkill("requanfeng");
			player.removeSkill("hongyi");
			for (var i of game.players) {
				i.removeSkill("hongyi_mark2");
			}
			player.storage.requanfeng_gain_mark = "";
			var str = get.translation(trigger.player);
			player.addMark("requanfeng_gain_mark", str);
			var skills = trigger.player.getStockSkills("仲村由理", "天下第一").filter(function (skill) {
				var info = get.info(skill);
				return info && !info.hiddenSkill && !info.zhuSkill && !info.charlotte;
			});
			if (skills.length) {
				for (var i of skills) player.addSkillLog(i);
				game.broadcastAll(function (list) {
					game.expandSkills(list);
					for (var i of list) {
						var info = lib.skill[i];
						if (!info) continue;
						if (!info.audioname2) info.audioname2 = {};
						info.audioname2.yanghuiyu = "quanfeng";
					}
				}, skills);
			}
			player.gainMaxHp();
			player.recover();
		},
		subSkill: {
			mark: {
				intro: {
					content: function (storage, player, skill) {
						return "已获得：" + player.storage.requanfeng_gain_mark + "的技能";
					},
				},
			},
		},
	};
	//==========手杀羊徽瑜 弘仪==========//
	//==========手杀羊徽瑜 劝封==========//
	lib.translate.requanfeng_gain_info = true;
	lib.skill.requanfeng_gain = {
		audio: "quanfeng",
		trigger: { global: "die" },
		filter: function (event, player) {
			return (
				event.player.getStockSkills("仲村由理", "天下第一").filter(function (skill) {
					var info = get.info(skill);
					return info && !info.hiddenSkill && !info.zhuSkill && !info.charlotte;
				}).length > 0
			);
		},
		logTarget: "player",
		skillAnimation: true,
		animationColor: "thunder",
		prompt2: "（限定技）失去技能【劝封】，并获得该角色武将牌上的所有技能，然后加1点体力上限并回复1点体力",
		content: function () {
			player.awakenSkill("requanfeng");
			player.removeSkill("hongyi");
			for (var i of game.players) {
				i.removeSkill("hongyi_mark2");
			}
			player.storage.requanfeng_gain_mark = "";
			var str = get.translation(trigger.player);
			player.addMark("requanfeng_gain_mark", str);
			var skills = trigger.player.getStockSkills("仲村由理", "天下第一").filter(function (skill) {
				var info = get.info(skill);
				return info && !info.hiddenSkill && !info.zhuSkill && !info.charlotte;
			});
			if (skills.length) {
				for (var i of skills) player.addSkillLog(i);
				game.broadcastAll(function (list) {
					game.expandSkills(list);
					for (var i of list) {
						var info = lib.skill[i];
						if (!info) continue;
						if (!info.audioname2) info.audioname2 = {};
						info.audioname2.yanghuiyu = "quanfeng";
					}
				}, skills);
			}
			player.gainMaxHp();
			player.recover();
		},
		subSkill: {
			mark: {
				intro: {
					content: function (storage, player, skill) {
						return "已获得：" + player.storage.requanfeng_gain_mark + "的技能";
					},
				},
			},
		},
	};
	//==========手杀羊徽瑜 劝封==========//
	//==========手杀荀谌 谋识==========//
	lib.skill.mjmouzhi = {
		audio: 2,
		trigger: {
			player: "damageBegin2",
		},
		forced: true,
		filter: function (event, player) {
			if (!event.card || get.suit(event.card) == "none") return false;
			var all = player.getAllHistory("damage");
			if (!all.length) return false;
			return all[all.length - 1].card && get.suit(all[all.length - 1].card) == get.suit(event.card);
		},
		content: function () {
			trigger.cancel();
		},
		group: "mjmouzhi_mark",
		ai: {
			effect: {
				target: function (card, player, target) {
					if (get.tag(card, "damage")) {
						var color = get.suit(card);
						if (color == "none") return;
						var all = target.getAllHistory("damage");
						if (!all.length || !all[all.length - 1].card) return;
						if (get.suit(all[all.length - 1].card) == color) return "zerotarget";
					}
				},
			},
		},
		subSkill: {
			kk: {
				intro: {},
				sub: true,
			},
			mark: {
				trigger: {
					player: "damage",
				},
				silent: true,
				firstDo: true,
				content: function () {
					if (!trigger.card || get.suit(trigger.card) == "none") player.unmarkSkill("mjmouzhi_kk");
					else {
						var xx = get.suit(trigger.card);
						var cc = get.translation(xx);
						player.storage.mjmouzhi_kk = "";
						player.addSkill("mjmouzhi_kk");
						player.addMark("mjmouzhi_kk", cc);
						game.broadcastAll(
							function (player, suit) {
								if (player.marks.mjmouzhi) player.marks.mjmouzhi.firstChild.innerHTML = get.translation(suit);
								player.storage.mjmouzhi = suit;
							},
							player,
							get.suit(trigger.card)
						);
					}
				},
				sub: true,
				forced: true,
				popup: false,
			},
		},
	};
	//==========手杀荀谌 谋识==========//
	//==========杨婉 追还==========//
	lib.skill.zhuihuan = {
		audio: 2,
		trigger: { player: "phaseJieshuBegin" },
		direct: true,
		filter: function (event, player) {
			return game.hasPlayer(function (current) {
				return !current.hasSkill("zhuihuan2_new");
			});
		},
		content: function () {
			"step 0";
			player
				.chooseTarget(get.prompt("zhuihuan"), "令一名角色获得“追还”效果", function (card, player, target) {
					return !target.hasSkill("zhuihuan2_new");
				})
				.set("ai", function (target) {
					var player = _status.event.player,
						att = get.attitude(player, target);
					if (target.hasSkill("maixie") || target.hasSkill("maixie_defend")) att /= 3;
					if (target != player) att /= Math.pow(game.players.length - get.distance(player, target, "absolute"), 0.7);
					return att;
				})
				.set("animate", false);
			("step 1");
			if (result.bool) {
				var target = result.targets[0];
				player.logSkill("zhuihuan");
				target.addTempSkill("zhuihuan2_new", { player: "phaseZhunbei" });
				if (player == game.me || player.isUnderControl()) {
					target.addTempSkill("zhuihuan_mark", {
						player: "phaseZhunbei",
					});
				}
				game.delayx();
			}
		},
		subSkill: {
			mark: {
				mark: true,
				intro: {},
				sub: true,
			},
		},
	};
	//==========杨婉 追还==========//
	//==========杜袭 避凶==========//
	lib.skill.bixiong = {
		audio: 2,
		trigger: {
			player: "loseAfter",
			global: "loseAsyncAfter",
		},
		forced: true,
		filter: function (event, player) {
			if (event.type != "discard" || event.getlx === false || event.getParent("phaseDiscard").player != player) return false;
			var evt = event.getl(player);
			return evt && evt.hs && evt.hs.length > 0;
		},
		content: function () {
			var cards = [],
				hs = trigger.getl(player).hs;
			for (var i of hs) cards.add(get.suit(i, player));
			player.addTempSkill("bixiong2", { player: "phaseBegin" });
			player.markAuto("bixiong2", cards);
			player.markAuto("bixiong_mark", cards);
			var str = "";
			str = cards.sortBySuit().join("");
			/* if (cards.indexOf('heart') != -1) str += '♥️';
			if (cards.indexOf('diamond') != -1) str += '♦️️';
			if (cards.indexOf('spade') != -1) str += '♠️️';
			if (cards.indexOf('club') != -1) str += '♣️️';*/
			player.storage.bixiong_mark = "";
			player.addTempSkill("bixiong_mark", {
				player: "phaseBegin",
			});
			player.addMark("bixiong_mark", str);
		},
	};
	lib.skill.bixiong2 = {
		onremove: true,
		mod: {
			targetEnabled: function (card, player, target) {
				if (player !== target && target.getStorage("bixiong2").includes(get.suit(card))) return false;
			},
		},
		//intro: { content: "不能成为其他角色$牌的目标" },
	};
	//==========杜袭 避凶==========//
	//==========张虎 同援==========//
	lib.skill.zhtongyuan = {
		audio: "tongyuan",
		trigger: {
			player: ["useCardAfter", "respondAfter"],
		},
		forced: true,
		filter: function (event, player) {
			var type = get.type2(event.card, false);
			return (type == "basic" || type == "trick") && get.color(event.card, false) == "red" && !player.hasMark("zhtongyuan_" + type);
		},
		content: function () {
			var type = get.type2(trigger.card, false);
			if (!player.storage.zhtongyuan_xg1) player.storage.zhtongyuan_xg1 = [];
			var str = "";
			if (get.type2(trigger.card) == "trick") str = "锦";
			else if (get.type2(trigger.card) == "basic") str = "基";
			var num = "";
			if (player.storage.zhtongyuan_xg1.indexOf(str) == -1) player.storage.zhtongyuan_xg1 += str;
			if (player.storage.zhtongyuan_xg1.indexOf("基") != -1) num += "基";
			if (player.storage.zhtongyuan_xg1.indexOf("锦") != -1) num += "锦";
			player.storage.zhtongyuan_xg = "";
			if (!player.hasMark("zhtongyuan_" + type)) {
				player.addMark("zhtongyuan_" + type, 1, false);
				//  player.addTempSkill('zhtongyuan_xg');
				player.addMark("zhtongyuan_xg", player.storage.zhtongyuan_xg1);
				game.log(player, "修改了技能", "#g【摧坚】");
			}
		},
		group: ["zhtongyuan_basic", "zhtongyuan_trick"],
		subSkill: {
			xg: {
				intro: {},
				sub: true,
			},
			basic: {
				trigger: {
					player: "useCard2",
				},
				direct: true,
				locked: true,
				filter: function (event, player) {
					if (!player.hasMark("zhtongyuan_basic") || !player.hasMark("zhtongyuan_trick")) return false;
					var card = event.card;
					if (get.color(card, false) != "red" || get.type(card, null, true) != "basic") return false;
					var info = get.info(card);
					if (info.allowMultiple == false) return false;
					if (event.targets && !info.multitarget) {
						if (
							game.hasPlayer(function (current) {
								return !event.targets.includes(current) && lib.filter.targetEnabled2(card, player, current);
							})
						) {
							return true;
						}
					}
					return false;
				},
				content: function () {
					"step 0";
					var prompt2 = "为" + get.translation(trigger.card) + "增加一个目标";
					player
						.chooseTarget(get.prompt("zhtongyuan"), function (card, player, target) {
							var player = _status.event.player;
							return !_status.event.targets.includes(target) && lib.filter.targetEnabled2(_status.event.card, player, target);
						})
						.set("prompt2", prompt2)
						.set("ai", function (target) {
							var trigger = _status.event.getTrigger();
							var player = _status.event.player;
							return get.effect(target, trigger.card, player, player);
						})
						.set("card", trigger.card)
						.set("targets", trigger.targets);
					("step 1");
					if (result.bool) {
						if (!event.isMine() && !event.isOnline()) game.delayx();
						event.targets = result.targets;
					} else {
						event.finish();
					}
					("step 2");
					if (event.targets) {
						player.logSkill("zhtongyuan", event.targets);
						trigger.targets.addArray(event.targets);
					}
				},
				sub: true,
			},
			trick: {
				audio: "zhtongyuan",
				trigger: {
					player: "useCard",
				},
				forced: true,
				filter: function (event, player) {
					if (!player.hasMark("zhtongyuan_basic") || !player.hasMark("zhtongyuan_trick")) return false;
					var card = event.card;
					return get.color(card, false) == "red" && get.type(card, null, false) == "trick";
				},
				content: function () {
					trigger.directHit.addArray(game.filterPlayer());
					game.log(trigger.card, "不可被响应");
				},
				sub: true,
			},
		},
	};
	//==========张虎 同援==========//
	//==========吴苋 怠宴==========//
	lib.skill.daiyan = {
		audio: 2,
		trigger: {
			player: "phaseJieshuBegin",
		},
		direct: true,
		init: function () {
			lib.onwash.push(function () {
				delete _status.daiyan_notao;
			});
		},
		content: function () {
			"step 0";
			player
				.chooseTarget(get.prompt2("daiyan"), function (card, player, target) {
					return target != player;
				})
				.set("ai", function (target) {
					var player = _status.event.player;
					var att = get.attitude(player, target);
					if (att > 0) {
						if (_status.daiyan_notao) {
							return 0;
						} else {
							if (target == player.storage.daiyan) return 0;
							return (2 * att) / Math.sqrt(1 + target.hp);
						}
					} else {
						if (_status.daiyan_notao) {
							if (target == player.storage.daiyan) return -3 * att;
							return -att;
						} else {
							return 0;
						}
					}
				});
			("step 1");
			if (result.bool) {
				var target = result.targets[0];
				target.addSkill("daiyan_mark");
				player.logSkill("daiyan", target);
				var tao = get.cardPile2(function (card) {
					return get.suit(card) == "heart" && get.type(card) == "basic";
				});
				if (tao) {
					target.gain(tao, "gain2");
				} else {
					_status.daiyan_notao = true;
				}
				if (target == player.storage.daiyan) {
					target.loseHp();
				}
			} else {
				if (player.storage.daiyan != undefined) {
					player.storage.daiyan.removeSkill("daiyan_mark");
					delete player.storage.daiyan;
				}
			}
			("step 2");
			var target = result.targets[0];
			if (target != player.storage.daiyan && player.storage.daiyan != undefined) {
				player.storage.daiyan.removeSkill("daiyan_mark");
			}
			("step 3");
			var target = result.targets[0];
			player.storage.daiyan = target;
		},
		ai: {
			threaten: 1.5,
			expose: 0.2,
		},
		subSkill: {
			mark: {
				mark: true,
				intro: {},
				sub: true,
			},
		},
	};
	//==========吴苋 怠宴==========//
	//==========手杀张恭 遣信==========//
	lib.skill.reqianxin2 = {
		trigger: {
			player: "phaseZhunbeiBegin",
		},
		forced: true,
		popup: false,
		charlotte: true,
		init: function (player, skill) {
			if (!player.storage[skill]) player.storage[skill] = [];
		},
		mark: true,
		marktext: "遣信",
		intro: {
			name: "遣信",
		},
		onremove: true,
		filter: function (event, player) {
			var list = player.storage.reqianxin2;
			if (Array.isArray(list)) {
				var hs = player.getCards("h");
				for (var i = 0; i < list.length; i++) {
					if (hs.includes(list[i][0]) && list[i][1].isIn()) return true;
				}
			}
			return false;
		},
		content: function () {
			"step 0";
			var current = player.storage.reqianxin2.shift();
			event.source = current[1];
			if (!event.source.isIn() || !player.getCards("h").includes(current[0])) event.goto(3);
			("step 1");
			source.logSkill("reqianxin", player);
			player
				.chooseControl()
				.set("choiceList", ["令" + get.translation(source) + "摸两张牌", "令自己本回合的手牌上限-2"])
				.set("prompt", get.translation(source) + "发动了【遣信】，请选择一项")
				.set("source", source)
				.set("ai", function () {
					var player = _status.event.player;
					if (get.attitude(player, _status.event.source) > 0) return 0;
					if (player.maxHp - player.countCards("h") > 1) return 1;
					return Math.random() > 0.5 ? 0 : 1;
				});
			("step 2");
			if (result.index == 0) source.draw(2);
			else {
				player.addTempSkill("reqianxin3");
				player.addMark("reqianxin3", 2, false);
			}
			("step 3");
			if (player.storage.reqianxin2.length) event.goto(0);
			else player.removeSkill("reqianxin2");
		},
	};
	lib.skill.reqianxin3 = {
		mark: true,
		marktext: "手牌上限-",
		intro: {
			name: "遣信",
			content: "手牌上限-#",
		},
		onremove: true,
		mod: {
			maxHandcard: function (player, num) {
				return num - player.countMark("reqianxin3");
			},
		},
	};
	//==========手杀张恭 遣信==========//
	//==========手杀界孟获 再起==========//
	lib.skill.rezaiqi = {
		count: function () {
			var num = 0;
			game.countPlayer2(function (current) {
				current.getHistory("lose", function (evt) {
					if (evt.position == ui.discardPile) {
						for (var i = 0; i < evt.cards.length; i++) {
							if (get.color(evt.cards[i]) == "red") num++;
						}
					}
				});
			});
			game.getGlobalHistory("cardMove", function (evt) {
				if (evt.name == "cardsDiscard") {
					for (var i = 0; i < evt.cards.length; i++) {
						if (get.color(evt.cards[i]) == "red") num++;
					}
				}
			});
			return num;
		},
		audio: 2,
		direct: true,
		filter: function (event, player) {
			return lib.skill.rezaiqi.count() > 0;
		},
		trigger: {
			player: "phaseJieshuBegin",
		},
		content: function () {
			"step 0";
			player.chooseTarget([1, lib.skill.rezaiqi.count()], get.prompt2("rezaiqi")).ai = function (target) {
				return get.attitude(_status.event.player, target);
			};
			player.unmarkSkill("rezaiqizheng");
			delete player.storage.rezaiqizheng;
			("step 1");
			if (result.bool) {
				var targets = result.targets;
				targets.sortBySeat();
				player.line(targets, "fire");
				player.logSkill("rezaiqi", targets);
				event.targets = targets;
			} else event.finish();
			("step 2");
			event.current = targets.shift();
			if (player.isHealthy())
				event._result = {
					index: 0,
				};
			else
				event.current
					.chooseControl()
					.set("choiceList", ["摸一张牌", "令" + get.translation(player) + "回复一点体力"])
					.set("ai", function () {
						if (get.attitude(event.current, player) > 0) return 1;
						return 0;
					});
			("step 3");
			if (result.index == 1) {
				event.current.line(player);
				player.recover();
			} else event.current.draw();
			game.delay();
			if (targets.length) event.goto(2);
		},
		group: "rezaiqizheng",
	};
	lib.skill.rezaiqizheng = {
		trigger: {
			global: ["loseAfter", "cardsDiscardAfter"],
		},
		marktext: "再起",
		intro: {
			name: "再起",
		},
		forced: true,
		filter: function (event, player) {
			if (player != _status.currentPhase) return false;
			if (event.name == "lose" && event.position != ui.discardPile) return false;
			var num = event.cards.length;
			for (var i = 0; i < event.cards.length; i++) {
				var card = event.cards[i];
				if (get.color(card) == "red") player.addMark("rezaiqizheng");
			}
		},
		content: function () { },
	};
	//==========手杀界孟获 再起==========//
	//==========吕范 典财==========//
	lib.skill.spdiancai = {
		audio: 2,
		trigger: {
			global: "phaseJieshuBegin",
		},
		direct: true,
		filter: function (event, player) {
			return (
				player != event.player &&
				player.hasHistory("lose", function (evt) {
					return evt.hs && evt.hs.length > 0;
				})
			);
		},
		content: function () {
			"step 0";
			var num = 0;
			player.getHistory("lose", function (evt) {
				if (evt.hs) num += evt.hs.length;
			});
			num = Math.min(num, game.countPlayer());
			player.chooseTarget(get.prompt("spdiancai"), [1, num], "令至多" + get.cnNumber(num) + "名角色各摸一张牌").set("ai", function (target) {
				return get.attitude(_status.event.player, target);
			});
			player.unmarkSkill("spdiancai_kk");
			delete player.storage.spdiancai_kk;
			("step 1");
			if (result.bool) {
				var targets = result.targets.sortBySeat(trigger.player);
				player.logSkill("spdiancai", targets);
				if (targets.length == 1) {
					targets[0].draw();
					event.finish();
				} else game.asyncDraw(targets);
			} else event.finish();
			("step 2");
			game.delayx();
		},
		group: "spdiancai_kk",
		subSkill: {
			kk: {
				intro: {
					content: "回合结束可以选择#名角色摸一张牌",
				},
				trigger: {
					player: "loseBegin",
				},
				forced: true,
				priority: 10,
				silent: true,
				filter: function (event, player) {
					if (player != _status.currentPhase) return true;
					return false;
				},
				content: function () {
					var xx = trigger.cards.length;
					player.addMark("spdiancai_kk", xx);
				},
				sub: true,
			},
		},
	};
	//==========吕范 典财==========//
	//==========许贡 业仇==========//
	lib.skill.yechou2 = {
		mark: true,
		marktext: "业仇",
		intro: {
			content: "每个回合结束时失去1点体力直到回合开始",
		},
		trigger: {
			global: "phaseAfter",
		},
		forced: true,
		sourceSkill: "yechou",
		content: function () {
			player.loseHp();
		},
	};
	//==========许贡 业仇==========//
	//==========许贡 表召==========//
	lib.skill.biaozhao = {
		audio: 2,
		intro: {
			content: "expansion",
			markcount: "expansion",
		},
		onremove: function (player, skill) {
			var cards = player.getExpansions(skill);
			if (cards.length) player.loseToDiscardpile(cards);
		},
		trigger: {
			player: "phaseJieshuBegin",
		},
		direct: true,
		filter: function (event, player) {
			return player.countCards("he") > 0 && !player.getExpansions("biaozhao").length;
		},
		content: function () {
			"step 0";
			player.chooseCard("he", get.prompt("biaozhao"), "将一张牌置于武将牌上作为“表”").ai = function (card) {
				return 6 - get.value(card);
			};
			("step 1");
			if (result.bool) {
				player.logSkill("biaozhao");
				player.addToExpansion(result.cards, player, "give").gaintag.add("biaozhao");
				var cc = get.translation(get.suit(result.cards[0]));
				var xx = get.strNumber(result.cards[0].number);
				player.markSkill("biaozhao", "", "表召 " + cc + xx);
			}
		},
		ai: {
			notemp: true,
		},
		group: ["biaozhao2", "biaozhao3"],
	};
	//==========许贡 表召==========//
	//==========手杀许贡 表召==========//
	lib.skill.rebiaozhao = {
		audio: "biaozhao",
		intro: {
			content: "expansion",
			markcount: "expansion",
		},
		trigger: {
			player: "phaseJieshuBegin",
		},
		direct: true,
		filter: function (event, player) {
			return player.countCards("he") > 0 && !player.getExpansions("rebiaozhao").length;
		},
		content: function () {
			"step 0";
			player.chooseCard("he", get.prompt("rebiaozhao"), "将一张牌置于武将牌上作为“表”").ai = function (card) {
				return 6 - get.value(card);
			};
			("step 1");
			if (result.bool) {
				player.logSkill("rebiaozhao");
				player.addToExpansion(player, "give", result.cards).gaintag.add("rebiaozhao");
				var cc = get.translation(get.suit(result.cards[0]));
				var xx = get.strNumber(result.cards[0].number);
				player.markSkill("rebiaozhao", "", "表召 " + cc + xx);
			}
		},
		onremove: function (player, skill) {
			var cards = player.getExpansions(skill);
			if (cards.length) player.loseToDiscardpile(cards);
		},
		ai: {
			notemp: true,
		},
		group: ["rebiaozhao2", "rebiaozhao3"],
	};
	//==========手杀许贡 表召==========//
	//==========手杀审配 烈直==========//
	lib.skill.liezhi = {
		audio: 2,
		group: "liezhi_damage",
		trigger: {
			player: "phaseZhunbeiBegin",
		},
		direct: true,
		filter: function (event, player) {
			return !player.hasSkill("liezhi_disable");
		},
		content: function () {
			"step 0";
			player.chooseTarget(get.prompt("liezhi"), "弃置至多两名其他角色区域内的各一张牌", [1, 2], function (card, player, target) {
				return target != player && target.countDiscardableCards(player, "hej") > 0;
			}).ai = function (target) {
				var player = _status.event.player;
				return get.effect(
					target,
					{
						name: "guohe",
					},
					player,
					player
				);
			};
			("step 1");
			if (result.bool) {
				result.targets.sortBySeat();
				event.targets = result.targets;
				player.line(result.targets, "green");
				player.logSkill("liezhi", result.targets);
			} else event.finish();
			("step 2");
			event.current = targets.shift();
			player.discardPlayerCard(event.current, "hej", true);
			if (targets.length) event.redo();
		},
		subSkill: {
			disable: {
				sub: true,
				trigger: {
					player: "phaseAfter",
				},
				forced: true,
				mark: true,
				marktext: "烈直 失效",
				intro: {
					name: "烈直",
				},
				silent: true,
				popup: false,
				charlotte: true,
				content: function () {
					player.removeSkill("liezhi_disable");
				},
			},
			damage: {
				trigger: {
					player: "damage",
				},
				forced: true,
				silent: true,
				popup: false,
				content: function () {
					player.addSkill("liezhi_disable");
				},
				sub: true,
			},
		},
	};
	//==========手杀审配 烈直==========//
	//==========高干 拒关==========//
	lib.skill.juguan = {
		audio: 2,
		enable: "phaseUse",
		usable: 1,
		filter: function (event, player) {
			return (
				event.filterCard(
					{
						name: "sha",
					},
					player,
					event
				) ||
				event.filterCard(
					{
						name: "juedou",
					},
					player,
					event
				)
			);
		},
		chooseButton: {
			dialog: function () {
				return ui.create.dialog("拒关", [["sha", "juedou"], "vcard"]);
			},
			filter: function (button, player) {
				var evt = _status.event.getParent();
				return evt.filterCard(
					{
						name: button.link[2],
					},
					player,
					evt
				);
			},
			check: function (button) {
				return (
					_status.event.player.getUseValue({
						name: button.link[2],
					}) * (button.link[2] == "juedou" ? 3 : 1)
				);
			},
			backup: function (links) {
				return {
					audio: "juguan",
					viewAs: { name: links[0][2] },
					filterCard: true,
					check: function (card) {
						return 6 - get.value(card);
					},
					position: "hs",
					onuse: function (result, player) {
						player.addTempSkill("juguan_effect");
					},
				};
			},
			prompt: function (links) {
				return "将一张手牌当做" + get.translation(links[0][2]) + "使用";
			},
		},
		ai: {
			order: function (item, player) {
				return Math.max(get.order({ name: "sha" }), get.order({ name: "juedou" })) + 0.2;
			},
			result: { player: 1 },
		},
		subSkill: {
			effect: {
				trigger: { global: "damage" },
				forced: true,
				charlotte: true,
				firstDo: true,
				silent: true,
				popup: false,
				filter: function (event, player) {
					var evt = event.getParent("useCard");
					return event.card && evt && event.card == evt.card && evt.skill == "juguan_backup" && evt.player == player;
				},
				content: function () {
					player.addSkill("juguan_draw");
					player.markSkill("juguan_draw", "", "拒关 " + get.translation(trigger.player));
					player.markAuto("juguan_draw", [trigger.player]);
				},
			},
			draw: {
				audio: "juguan",
				trigger: { player: "phaseDrawBegin" },
				forced: true,
				charlotte: true,
				onremove: true,
				content: function () {
					player.removeSkill("juguan_draw");
					if (!trigger.numFixed) trigger.num += 2;
				},
				group: "juguan_clear",
				intro: {
					content: "若没有受到$的伤害，则下个摸牌阶段多摸两张牌",
				},
			},
			clear: {
				trigger: { player: "damage" },
				forced: true,
				charlotte: true,
				firstDo: true,
				silent: true,
				popup: false,
				filter: function (event, player) {
					return player.storage.juguan_draw && player.storage.juguan_draw.includes(event.source);
				},
				content: function () {
					player.unmarkAuto("juguan_draw", [trigger.source]);
					if (!player.storage.juguan_draw || !player.storage.juguan_draw.length) player.removeSkill("juguan_draw");
				},
			},
		},
	};
	//==========高干 拒关==========//
	//==========曹节 守玺==========//
	lib.skill.shouxi = {
		audio: 2,
		trigger: {
			target: "useCardToTargeted",
		},
		direct: true,
		init: function (player) {
			if (!player.storage.shouxi) player.storage.shouxi = [];
		},
		filter: function (event, player) {
			return event.card.name == "sha" && event.player.isAlive();
		},
		content: function () {
			"step 0";
			var list = lib.inpile.filter(function (i) {
				if (player.storage.shouxi.includes(i)) return false;
				var type = get.type(i);
				if (type == "basic" || type == "trick") return true;
				return false;
			});
			for (var i = 0; i < list.length; i++) {
				list[i] = [get.type(list[i]), "", list[i]];
			}
			player.chooseButton([get.prompt("shouxi", trigger.player), [list, "vcard"]]).set("ai", function (button) {
				return Math.random();
			});
			("step 1");
			if (result.bool) {
				player.logSkill("shouxi");
				var name = result.links[0][2];
				event.vcard = result.links;
				event.cardname = name;
				player.storage.shouxi.add(name);
				player.addSkill("shouxi_mark");
				player.addMark("shouxi_mark");
			} else {
				event.finish();
			}
			("step 2");
			var name = event.cardname;
			trigger.player
				.chooseToDiscard(function (card) {
					return card.name == _status.event.cardname;
				})
				.set("ai", function (card) {
					if (_status.event.att < 0) {
						return 10 - get.value(card);
					}
					return 0;
				})
				.set("att", get.attitude(trigger.player, player))
				.set("cardname", name)
				.set("dialog", ["守玺：请弃置一张【" + get.translation(name) + "】，否则此【杀】对" + get.translation(player) + "无效", [event.vcard, "vcard"]]);
			("step 3");
			if (result.bool == false) {
				trigger.excluded.push(player);
			} else {
				trigger.player.gainPlayerCard(player);
			}
		},
		ai: {
			effect: {
				target: function (card, player, target, current) {
					if (card.name == "sha" && get.attitude(player, target) < 0) {
						return 0.3;
					}
				},
			},
		},
		subSkill: {
			mark: {
				intro: {
					content: function (s, p) {
						var str = "已记录牌名：";
						str += get.translation(p.storage.shouxi);
						return str;
					},
				},
				sub: true,
			},
		},
	};
	//==========曹节 守玺==========//
	//==========界许诸 裸衣==========//
	lib.skill.reluoyi2 = {
		trigger: {
			source: "damageBegin1",
		},
		sourceSkill: "luoyi",
		marktext: "裸衣",
		mark: true,
		intro: {
			name: "裸衣",
			content: "你使用【杀】或【决斗】造成伤害时，伤害+1。",
		},
		filter: function (event) {
			return event.card && (event.card.name == "sha" || event.card.name == "juedou") && event.notLink();
		},
		forced: true,
		content: function () {
			trigger.num++;
		},
		ai: {
			damageBonus: true,
		},
	};
	//==========界许诸 裸衣==========//
	//==========蔡文姬 断肠==========//
	lib.skill.duanchang = {
		audio: 2,
		audioname: ["re_caiwenji"],
		forbid: ["boss"],
		trigger: {
			player: "die",
		},
		forced: true,
		forceDie: true,
		skillAnimation: true,
		animationColor: "gray",
		filter: function (event) {
			return event.source && event.source.isIn();
		},
		content: function () {
			trigger.source.clearSkills();
			trigger.source.addSkill("duanchang_mark");
		},
		logTarget: "source",
		ai: {
			threaten: function (player, target) {
				if (target.hp == 1) return 0.2;
				return 1.5;
			},
			effect: {
				target: function (card, player, target, current) {
					if (!target.hasFriend()) return;
					if (target.hp <= 1 && get.tag(card, "damage")) return [1, 0, 0, -2];
				},
			},
		},
		subSkill: {
			mark: {
				marktext: "断肠",
				mark: true,
				intro: {
					name: "断肠",
				},
				sub: true,
			},
		},
	};
	//==========蔡文姬 断肠==========//
	//==========手杀界刘表 宗室==========//
	lib.skill.rezongshi_paoxiao = {
		mark: true,
		marktext: "杀 不限次数",
		intro: {
			name: "无限杀",
		},
		mod: {
			cardUsable: function (card, player, num) {
				if (card.name == "sha") return Infinity;
			},
		},
	};
	//==========手杀界刘表 宗室==========//
	//==========手杀界刘表 自守==========//
	lib.skill.rezishou = {
		audio: "zishou",
		audioname: ["re_liubiao"],
		trigger: {
			player: "phaseDrawBegin2",
		},
		check: function (event, player) {
			return (
				player.countCards("h") <= (player.hasSkill("zongshi") ? player.maxHp : player.hp - 2) ||
				player.skipList.includes("phaseUse") ||
				!player.countCards("h", function (card) {
					return get.tag(card, "damage") && player.hasUseTarget(card);
				})
			);
		},
		filter: function (event, player) {
			return !event.numFixed;
		},
		content: function () {
			trigger.num += game.countGroup();
			player.addTempSkill("rezishou2");
			player.addTempSkill("rezishou_mark");
			player.markSkill("rezishou_mark", "", "自守");
		},
		ai: {
			threaten: 1.5,
		},
		subSkill: {
			mark: {
				intro: {},
				sub: true,
			},
		},
	};
	//==========手杀界刘表 自守==========//
	//==========十周年界刘表 自守==========//
	lib.skill.decadezishou = {
		audio: 2,
		inherit: "rezishou",
		group: "decadezishou_zhiheng",
		ai: {
			threaten: 1.8,
		},
		audioname: ["re_liubiao"],
		trigger: {
			player: "phaseDrawBegin2",
		},
		check: function (event, player) {
			return (
				player.countCards("h") <= (player.hasSkill("zongshi") ? player.maxHp : player.hp - 2) ||
				player.skipList.includes("phaseUse") ||
				!player.countCards("h", function (card) {
					return get.tag(card, "damage") && player.hasUseTarget(card);
				})
			);
		},
		filter: function (event, player) {
			return !event.numFixed;
		},
		content: function () {
			trigger.num += game.countGroup();
			player.addTempSkill("rezishou2");
			player.addTempSkill("decadezishou_mark");
			player.markSkill("decadezishou_mark", "", "自守");
		},
		subSkill: {
			mark: {
				intro: {},
				sub: true,
			},
		},
	};
	//==========十周年界刘表 自守==========//
	//==========刘表 自守==========//
	lib.skill.zishou = {
		audio: 2,
		audioname: ["re_liubiao"],
		trigger: {
			player: "phaseDrawBegin2",
		},
		check: function (event, player) {
			return player.countCards("h") <= (player.hasSkill("zongshi") ? player.maxHp : player.hp - 2) || player.skipList.includes("phaseUse");
		},
		filter: function (event, player) {
			return !event.numFixed;
		},
		content: function () {
			trigger.num += game.countGroup();
			player.addTempSkill("zishou2");
			player.unmarkSkill("rezongshi_paoxiao");
			player.addTempSkill("zishou_mark");
			player.markSkill("zishou_mark", "", "自守");
		},
		ai: {
			threaten: 1.5,
		},
		subSkill: {
			mark: {
				intro: {},
				sub: true,
			},
		},
	};
	//==========刘表 自守==========//
	//==========周鲂 断发==========//
	lib.skill.xinfu_duanfa = {
		init: function (player) {
			player.storage.xinfu_duanfa = 0;
		},
		audio: 2,
		enable: "phaseUse",
		position: "he",
		filter: function (card, player) {
			return player.storage.xinfu_duanfa < player.maxHp;
		},
		filterCard: function (card) {
			return get.color(card) == "black";
		},
		selectCard: function () {
			var player = _status.event.player;
			return [1, player.maxHp - player.storage.xinfu_duanfa];
		},
		check: function (card) {
			return 6 - get.value(card);
		},
		delay: false,
		content: function () {
			player.draw(cards.length);
			player.storage.xinfu_duanfa += cards.length;
			player.addTempSkill("xinfu_duanfa_mark");
			player.addMark("xinfu_duanfa_mark", cards.length);
		},
		group: "xinfu_duanfa_clear",
		subSkill: {
			mark: {
				intro: {},
				onremove: function (player) {
					player.unmarkSkill("xinfu_duanfa_mark");
					delete player.storage.xinfu_duanfa_mark;
				},
				sub: true,
			},
			clear: {
				trigger: {
					player: "phaseBefore",
				},
				forced: true,
				silent: true,
				popup: false,
				content: function () {
					player.storage.xinfu_duanfa = 0;
				},
				sub: true,
			},
		},
		ai: {
			order: 1,
			result: {
				player: 1,
			},
		},
	};
	//==========周鲂 断发==========//
	//==========严畯 观潮==========//
	lib.skill.xinfu_guanchao = {
		subSkill: {
			dizeng: {
				trigger: {
					player: "useCard",
				},
				audio: "xinfu_guanchao",
				forced: true,
				mod: {
					aiOrder: function (player, card, num) {
						if (typeof card.number != "number") return;
						var history = player.getHistory("useCard", function (evt) {
							return evt.isPhaseUsing();
						});
						if (history.length == 0) return num + 10 * (14 - card.number);
						var num = get.number(history[0].card);
						if (!num) return;
						for (var i = 1; i < history.length; i++) {
							var num2 = get.number(history[i].card);
							if (!num2 || num2 <= num) return;
							num = num2;
						}
						if (card.number > num) return num + 10 * (14 - card.number);
					},
				},
				filter: function (event, player) {
					var history = player.getHistory("useCard", function (evt) {
						return evt.isPhaseUsing();
					});
					if (history.length < 2) return false;
					if (!num2 || num2 <= num) {
						player.unmarkSkill("xinfu_guanchaog2_mark2");
					}
					var num = get.number(history[0].card);
					if (!num) return false;
					for (var i = 1; i < history.length; i++) {
						var num2 = get.number(history[i].card);
						if (!num2 || num2 <= num) return false;
						num = num2;
					}
					return true;
				},
				content: function () {
					player.draw();
					var number = get.number(trigger.card, player);
					player.storage.xinfu_guanchaog2_mark2 = "";
					player.addMark("xinfu_guanchaog2_mark2", number);
				},
				sub: true,
			},
			dijian: {
				init: function (player) {
					player.storage.guanchao = 0;
				},
				onremove: function (player) {
					delete player.storage.guanchao;
				},
				trigger: {
					player: "useCard",
				},
				audio: "xinfu_guanchao",
				forced: true,
				mod: {
					aiOrder: function (player, card, num) {
						if (typeof card.number != "number") return;
						var history = player.getHistory("useCard", function (evt) {
							return evt.isPhaseUsing();
						});
						if (history.length == 0) return num + 10 * card.number;
						var num = get.number(history[0].card);
						if (!num) return;
						for (var i = 1; i < history.length; i++) {
							var num2 = get.number(history[i].card);
							if (!num2 || num2 >= num) return;
							num = num2;
						}
						if (card.number < num) return num + 10 * card.number;
					},
				},
				filter: function (event, player) {
					var history = player.getHistory("useCard", function (evt) {
						return evt.isPhaseUsing();
					});
					if (history.length < 2) return false;
					if (!num2 || num2 >= num) {
						player.unmarkSkill("xinfu_guanchaog2_mark");
					}
					var num = get.number(history[0].card);
					if (!num) return false;
					for (var i = 1; i < history.length; i++) {
						var num2 = get.number(history[i].card);
						if (!num2 || num2 >= num) return false;
						num = num2;
					}
					return true;
				},
				content: function () {
					player.draw();
					var number = get.number(trigger.card, player);
					player.storage.xinfu_guanchaog2_mark = "";
					player.addMark("xinfu_guanchaog2_mark", number);
				},
				sub: true,
			},
		},
		audio: 2,
		trigger: {
			player: "phaseUseBegin",
		},
		direct: true,
		content: function () {
			"step 0";
			var list = ["递增", "递减", "取消"];
			player
				.chooseControl(list)
				.set("prompt", get.prompt2("xinfu_guanchao"))
				.set("ai", function () {
					return [0, 1].randomGet();
				});
			("step 1");
			switch (result.control) {
				case "递增": {
					player.logSkill("xinfu_guanchao");
					player.addTempSkill("xinfu_guanchao_dizeng", "phaseUseEnd");
					player.addTempSkill("xinfu_guanchaog3", "phaseUseEnd");
					player.addTempSkill("xinfu_guanchaog2_mark2", "phaseUseEnd");

					break;
				}
				case "递减": {
					player.logSkill("xinfu_guanchao");
					player.addTempSkill("xinfu_guanchao_dijian", "phaseUseEnd");
					player.addTempSkill("xinfu_guanchaog2", "phaseUseEnd");
					player.addTempSkill("xinfu_guanchaog2_mark", "phaseUseEnd");
					break;
				}
				case "取消": {
					break;
				}
			}
		},
	};
	lib.skill.xinfu_guanchaog2 = {
		trigger: {
			player: "useCard2",
		},
		forced: true,
		usable: 1,
		content: function () {
			var number = get.number(trigger.card, player);
			player.storage.xinfu_guanchaog2_mark = "";
			player.addMark("xinfu_guanchaog2_mark", number);
		},
		subSkill: {
			mark: {
				marktext: "观潮 减",
				mark: true,
				intro: {
					name: "观潮",
				},
				onremove: function (player) {
					player.unmarkSkill("xinfu_guanchaog2_mark");
					delete player.storage.xinfu_guanchaog2_mark;
				},
				sub: true,
			},
			mark2: {
				marktext: "观潮 增",
				mark: true,
				intro: {
					name: "观潮",
				},
				onremove: function (player) {
					player.unmarkSkill("xinfu_guanchaog2_mark2");
					delete player.storage.xinfu_guanchaog2_mark2;
				},
				sub: true,
			},
		},
	};
	lib.skill.xinfu_guanchaog3 = {
		trigger: {
			player: "useCard2",
		},
		forced: true,
		usable: 1,
		content: function () {
			var number = get.number(trigger.card, player);
			player.storage.xinfu_guanchaog2_mark2 = "";
			player.addMark("xinfu_guanchaog2_mark2", number);
		},
	};
	//==========严畯 观潮==========//
	//==========陈武董袭 毅烈==========//
	lib.skill.spyilie = {
		audio: 2,
		trigger: {
			player: "phaseUseBegin",
		},
		direct: true,
		content: function () {
			"step 0";
			player
				.chooseControl("选项一", "选项二", "背水！", "cancel2")
				.set("choiceList", ["本阶段内使用【杀】的次数上限+1", "本回合内使用【杀】被【闪】抵消时摸一张牌", "背水！失去1点体力并依次执行上述所有选项"])
				.set("ai", function () {
					if (
						player.countCards("hs", function (card) {
							return get.name(card) == "sha" && player.hasValueTarget(card);
						}) >
						player.getCardUsable({
							name: "sha",
						})
					)
						return 0;
					return 1;
				});
			("step 1");
			if (result.control != "cancel2") {
				player.logSkill("spyilie");
				game.log(player, "选择了", "#g【毅烈】", "的", "#y" + result.control);
				if (result.index % 2 == 0) player.addTempSkill("spyilie_add", "phaseUseEnd");
				if (result.index > 0) player.addTempSkill("spyilie_miss");
				if (result.index == 2) player.loseHp();
			}
		},
		subSkill: {
			add: {
				charlotte: true,
				mark: true,
				marktext: "毅烈 次数+1",
				intro: {},
				mod: {
					cardUsable: function (card, player, num) {
						if (card.name == "sha") return num + 1;
					},
				},
				sub: true,
			},
			miss: {
				charlotte: true,
				audio: "spyilie",
				mark: true,
				marktext: "毅烈 被闪摸牌",
				intro: {},
				trigger: {
					player: "shaMiss",
				},
				forced: true,
				content: function () {
					player.draw();
				},
				sub: true,
			},
		},
	};
	//==========陈武董袭 毅烈==========//
	//==========吉本 指誓==========//
	lib.skill.zhishi = {
		audio: 2,
		trigger: {
			player: "phaseJieshuBegin",
		},
		direct: true,

		content: function () {
			"step 0";
			player.chooseTarget(get.prompt2("zhishi")).set("ai", function (target) {
				var player = _status.event.player;
				var att = get.attitude(player, target);
				if (att <= 4) return 0;
				if (target.hasSkillTag("nogain")) att /= 10;
				return att;
			});
			("step 1");
			if (result.bool) {
				var target = result.targets[0];
				player.logSkill("zhishi", target);
				player.storage.zhishi_mark = target;
				player.addTempSkill("zhishi_mark", {
					player: "phaseBegin",
				});
				player.addTempSkill("zhishi_xg", {
					player: "phaseBegin",
				});
				player.storage.zhishi_xg = "";
				player.markSkill("zhishi_xg", "", "指誓 " + get.translation(target));
			}
		},
		ai: {
			expose: 0.3,
		},
		subSkill: {
			xg: {
				intro: {},
				sub: true,
			},
			mark: {
				trigger: {
					global: ["dying", "useCardToTargeted"],
				},
				direct: true,
				charlotte: true,
				filter: function (event, player) {
					if (!player.getExpansions("xunli").length) return false;
					var target = player.storage.zhishi_mark;
					if (event.name == "dying") return event.player == target;
					return event.card.name == "sha" && event.target == target;
				},
				content: function () {
					"step 0";
					var target = player.storage.zhishi_mark;
					event.target = target;
					player.chooseButton([get.prompt("zhishi", target), '<div class="text center">弃置任意张“疠”并令其摸等量的牌</div>', player.getExpansions("xunli")], [1, Infinity]).set("ai", function (button) {
						var player = _status.event.player,
							target = player.storage.zhishi_mark;
						if (target.hp < 1 && target != get.zhu(player)) return 0;
						if (target.hasSkillTag("nogain")) return 0;
						return 3 - player.getUseValue(card, false);
					});
					("step 1");
					if (result.bool) {
						player.logSkill("zhishi", target);
						player.loseToDiscardpile(result.links);
						target.draw(result.links.length);
					}
				},
				// mark:"character",
				// intro:{
				// content:"决定帮助$，具体帮不帮另说",
				// },
				sub: true,
			},
		},
	};
	//==========吉本 指誓==========//
	//==========张让 滔乱==========//
	lib.skill.taoluan = {
		audio: 2,
		enable: ["chooseToUse", "chooseToRespond"],
		filter: function (event, player) {
			if (!player.countCards("hse") || player.hasSkill("taoluan3")) return false;
			for (var i of lib.inpile) {
				var type = get.type(i);
				if (
					(type == "basic" || type == "trick") &&
					lib.filter.filterCard(
						{
							name: i,
						},
						player,
						event
					)
				)
					return true;
			}
			return false;
		},
		hiddenCard: function (player, name) {
			return !player.getStorage("taoluan").includes(name) && player.countCards("hes") > 0 && !player.hasSkill("taoluan3") && lib.inpile.includes(name);
		},
		init: function (player) {
			if (!player.storage.taoluan) player.storage.taoluan = [];
		},
		onremove: true,
		chooseButton: {
			dialog: function (event, player) {
				var list = [];
				for (var i = 0; i < lib.inpile.length; i++) {
					var name = lib.inpile[i];
					if (player.storage.taoluan && player.storage.taoluan.includes(name)) continue;
					if (name == "sha") {
						if (
							event.filterCard(
								{
									name: name,
								},
								player,
								event
							)
						)
							list.push(["基本", "", "sha"]);
						for (var j of lib.inpile_nature) {
							if (
								event.filterCard(
									{
										name: name,
										nature: j,
									},
									player,
									event
								)
							)
								list.push(["基本", "", "sha", j]);
						}
					} else if (
						get.type(name) == "trick" &&
						event.filterCard(
							{
								name: name,
							},
							player,
							event
						)
					)
						list.push(["锦囊", "", name]);
					else if (
						get.type(name) == "basic" &&
						event.filterCard(
							{
								name: name,
							},
							player,
							event
						)
					)
						list.push(["基本", "", name]);
				}
				if (list.length == 0) {
					return ui.create.dialog("滔乱已无可用牌");
				}
				return ui.create.dialog("滔乱", [list, "vcard"]);
			},
			filter: function (button, player) {
				return _status.event.getParent().filterCard(
					{
						name: button.link[2],
					},
					player,
					_status.event.getParent()
				);
			},
			check: function (button) {
				var player = _status.event.player;
				if (player.countCards("hs", button.link[2]) > 0) return 0;
				if (button.link[2] == "wugu") return 0;
				var effect = player.getUseValue(button.link[2]);
				if (effect > 0) return effect;
				return 0;
			},
			backup: function (links, player) {
				return {
					filterCard: true,
					audio: "taoluan",
					selectCard: 1,
					popname: true,
					check: function (card) {
						return 6 - get.value(card);
					},
					position: "hes",
					viewAs: {
						name: links[0][2],
						nature: links[0][3],
					},
					onuse: function (result, player) {
						player.storage.taoluan.add(result.card.name);
						player.addSkill("taoluan_mark");
						player.addMark("taoluan_mark");
					},
				};
			},
			prompt: function (links, player) {
				return "将一张牌当做" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "使用";
			},
		},
		ai: {
			skillTagFilter: function (player) {
				if (!player.countCards("hes") || player.hasSkill("taoluan3")) return false;
				if (!player.storage.taoluan.includes("tao")) {
				} else if (player.isDying() && !player.storage.taoluan.includes("jiu")) {
				} else return false;
			},
			order: 4,
			result: {
				player: function (player) {
					var allshown = true,
						players = game.filterPlayer();
					for (var i = 0; i < players.length; i++) {
						if (players[i].ai.shown == 0) {
							allshown = false;
						}
						if (players[i] != player && players[i].countCards("h") && get.attitude(player, players[i]) > 0) {
							return 1;
						}
					}
					if (allshown) return 1;
					return 0;
				},
			},
			threaten: 1.9,
		},
		group: ["taoluan2"],
		subSkill: {
			mark: {
				intro: {
					content: function (s, p) {
						var str = "已使用牌名：";
						str += get.translation(p.storage.taoluan);
						return str;
					},
				},
				sub: true,
			},
		},
	};
	lib.skill.taoluan3 = {
		init: function (player) {
			player.shixiaoSkill("taoluan");
		},
		onremove: function (player) {
			player.unshixiaoSkill("taoluan");
		},
	};
	//==========张让 滔乱==========//
	//==========十周年庞德公 隐逸==========//
	lib.skill.yinyi = {
		audio: 2,
		trigger: {
			player: "damageBegin1",
		},
		forced: true,
		usable: 1,
		filter: function (event, player) {
			return event.source && event.source.hp != player.hp && !lib.linked.includes(event.nature) && event.source.countCards("h") != player.countCards("h");
		},
		content: function () {
			player.unmarkSkill("yinyi1_mark");
			trigger.cancel();
		},
		ai: {
			effect: {
				target: function (card, player, target, current) {
					if (get.tag(card, "damage")) {
						if (player.hp == target.hp) return;
						var cards = [card];
						if (card.cards && card.cards.length) cards.addArray(card.cards);
						if (ui.selected.cards.length) cards.addArray(ui.selected.cards);
						if (
							player.countCards("h", function (card) {
								return !cards.includes(card);
							}) == target.countCards("h")
						)
							return;
						return "zerotarget";
					}
				},
			},
		},
		group: "yinyi1",
	};
	lib.skill.yinyi1 = {
		trigger: {
			global: "phaseZhunbeiBegin",
		},
		forced: true,
		audio: false,
		content: function () {
			player.addSkill("yinyi1_mark");
			player.markSkill("yinyi1_mark");
		},
		subSkill: {
			mark: {
				marktext: "隐逸",
				mark: true,
				intro: {
					name: "隐逸",
				},
				sub: true,
			},
		},
	};
	//==========十周年庞德公 隐逸==========//
	//==========手杀崔琰 雅俊==========//
	lib.skill.spyajun = {
		audio: 2,
		trigger: {
			player: "phaseUseBegin",
		},
		direct: true,
		filter: function (event, player) {
			var hs = player.getCards("h");
			return (
				hs.length > 0 &&
				!player.hasSkillTag("noCompareSource") &&
				player.hasHistory("gain", function (evt) {
					for (var i of evt.cards) {
						if (hs.includes(i)) return true;
					}
					return false;
				}) &&
				game.hasPlayer(function (current) {
					return current != player && player.canCompare(current);
				})
			);
		},
		content: function () {
			"step 0";
			var cards = [],
				hs = player.getCards("h");
			player.getHistory("gain", function (evt) {
				cards.addArray(evt.cards);
			});
			cards = cards.filter(function (i) {
				return hs.includes(i);
			});
			player.chooseCardTarget({
				prompt: get.prompt("spyajun"),
				prompt2: "操作提示：选择一张本回合新获得的牌作为拼点牌，然后选择一名拼点目标",
				cards: cards,
				filterCard: function (card) {
					return _status.event.cards.includes(card);
				},
				filterTarget: function (card, player, target) {
					return player.canCompare(target);
				},
				ai1: function (card) {
					return get.number(card) - get.value(card);
				},
				ai2: function (target) {
					return -get.attitude(_status.event.player, target) * Math.sqrt(5 - Math.min(4, target.countCards("h"))) * (target.hasSkillTag("noh") ? 0.5 : 1);
				},
			});
			("step 1");
			if (result.bool) {
				var target = result.targets[0];
				player.logSkill("spyajun", target);
				var next = player.chooseToCompare(target);
				if (!next.fixedResult) next.fixedResult = {};
				next.fixedResult[player.playerid] = result.cards[0];
			} else event.finish();
			("step 2");
			if (result.bool) {
				var cards = [result.player, result.target].filterInD("d");
				if (cards.length) {
					player.chooseButton(["是否将一张牌置于牌堆顶？", cards]).set("ai", function (button) {
						if (get.color(button.link) == "black") return 1;
						return 0;
					});
				} else event.finish();
			} else {
				// player.addMark('spyajun_less',1,false);
				player.addTempSkill("spyajun_less");
				event.finish();
			}
			("step 3");
			if (result.bool) {
				var card = result.links[0];
				card.fix();
				ui.cardPile.insertBefore(card, ui.cardPile.firstChild);
				game.updateRoundNumber();
				game.log(player, "将", card, "置于牌堆顶");
			}
		},
		group: "spyajun_draw",
		subSkill: {
			draw: {
				audio: "spyajun",
				trigger: {
					player: "phaseDrawBegin2",
				},
				forced: true,
				locked: false,
				filter: function (event, player) {
					return !event.numFixed;
				},
				content: function () {
					trigger.num++;
				},
				sub: true,
			},
			less: {
				onremove: true,
				charlotte: true,
				marktext: "雅俊 没赢",
				mark: true,
				intro: {
					content: "手牌上限-1",
				},
				mod: {
					maxHandcard: function (player, num) {
						return num - 1;
					},
				},
				sub: true,
			},
		},
	};
	//==========手杀崔琰 雅俊==========//
	//==========十周年马日磾 秉节==========//
	lib.skill.bingjie = {
		trigger: { player: "phaseUseBegin" },
		check: function (event, player) {
			return (
				player.maxHp > 3 &&
				player.isDamaged() &&
				player.hasCard(function (card) {
					return (
						game.hasPlayer(function (current) {
							return current != player && get.attitude(player, current) < 0 && player.canUse(card, current, null, true) && get.effect(current, card, player, player) > 0;
						}) && player.hasValueTarget(card)
					);
				}, "hs")
			);
		},
		content: function () {
			"step 0";
			player.loseMaxHp();
			("step 1");
			player.addTempSkill("bingjie_effect");
			game.delayx();
		},
		subSkill: {
			effect: {
				audio: "bingjie",
				trigger: { player: "useCardToPlayered" },
				mark: true,
				intro: {
					name: "秉节",
				},
				forced: true,
				charlotte: true,
				logTarget: "target",
				filter: function (event, player) {
					return event.target != player && (event.card.name == "sha" || get.type(event.card, false) == "trick") && event.target.countCards("he") > 0;
				},
				content: function () {
					"step 0";
					trigger.target.chooseToDiscard("he", true);
					("step 1");
					if (result.bool && result.cards.length && get.color(result.cards[0], trigger.target) == get.color(trigger.card)) {
						game.log(trigger.target, "不能响应", trigger.card);
						trigger.directHit.push(trigger.target);
					}
				},
				ai: {
					effect: {
						player: function (card, player, target) {
							if (player !== target && get.itemtype(target) === "player" && (card.name === "sha" || get.type(card, false) === "trick") && target.countCards("he") && !target.hasSkillTag("noh")) return [1, 0, 1, -1];
						},
					},
				},
			},
		},
	};
	//==========十周年马日磾 秉节==========//
	//==========十周年曹嵩 礼赂==========//
	lib.skill.cslilu = {
		audio: 2,
		trigger: {
			player: "phaseDrawBegin1",
		},
		filter: function (event, player) {
			return !event.numFixed;
		},
		check: function (event, player) {
			return (
				Math.min(player.maxHp, 5) - player.countCards("h") > 3 ||
				game.hasPlayer(function (current) {
					return current != player && get.attitude(player, current) > 0;
				})
			);
		},
		content: function () {
			"step 0";
			trigger.changeToZero();
			("step 1");
			player.drawTo(Math.min(player.maxHp, 5));
			("step 2");
			if (player.countCards("h") > 0) {
				var str = "将至少一张手牌交给一名其他角色";
				var num = player.countMark("cslilu");
				if (num < player.countCards("h")) {
					if (num > 0) str += "。若给出的牌数大于" + get.cnNumber(num) + "张，则你";
					else str += "，并";
					str += "加1点体力上限并回复1点体力";
				}
				player.chooseCardTarget({
					prompt: str,
					filterCard: true,
					filterTarget: lib.filter.notMe,
					selectCard: [1, Infinity],
					forced: true,
					ai1: function (card) {
						if (ui.selected.cards.length < _status.event.goon) {
							if (
								get.tag(card, "damage") &&
								game.hasPlayer(function (current) {
									current != player && get.attitude(player, current) > 0 && !current.hasSkillTag("nogain") && !current.hasJudge("lebu") && current.hasValueTarget(card);
								})
							)
								return 1;
							return 1 / Math.max(0.1, get.value(card));
						}
						return 0;
					},
					ai2: function (target) {
						return Math.sqrt(5 - Math.min(4, target.countCards("h"))) * get.attitude(_status.event.player, target);
					},
					goon: (function () {
						if (
							!game.hasPlayer(function (current) {
								return current != player && get.attitude(player, current) > 0 && !current.hasSkillTag("nogain") && !current.hasJudge("lebu");
							})
						)
							return 1;
						if (num < player.countCards("h")) return num + 1;
						return 1;
					})(),
				});
			} else event.finish();
			("step 3");
			if (result.bool) {
				var num = player.countMark("cslilu");
				result.targets[0].gain(result.cards, player, "giveAuto");
				if (result.cards.length > num) {
					player.storage.cslilu_mark = "";
					player.addSkill("cslilu_mark");
					player.addMark("cslilu_mark", result.cards.length);
					player.gainMaxHp();
					player.recover();
				} else {
					player.storage.cslilu_mark = "";
					player.addSkill("cslilu_mark");
					player.addMark("cslilu_mark", result.cards.length);
				}
				player.storage.cslilu = result.cards.length;
				player.markSkill("cslilu");
			}
		},
		subSkill: {
			mark: {
				intro: {},
				sub: true,
			},
		},
	};
	//==========十周年曹嵩 礼赂==========//
	//==========手杀司马师 景略==========//
	lib.skill.jinglve = {
		audio: 2,
		enable: "phaseUse",
		usable: 1,
		filter: function (event, player) {
			if (player.hasSkill("jinglve2")) return false;
			return game.hasPlayer(function (current) {
				return current != player && current.countCards("h") > 0;
			});
		},
		filterTarget: function (card, player, target) {
			return target != player && target.countCards("h") > 0;
		},
		content: function () {
			"step 0";
			if (!player.storage.jinglve4) player.storage.jinglve4 = [];
			player.storage.jinglve4.add(target);
			player.chooseButton(["选择一张牌作为「死士」", target.getCards("h")], true).set("ai", function (button) {
				var target = _status.event.getParent().target;
				var card = button.link;
				var val = target.getUseValue(card);
				if (val > 0) return val;
				return get.value(card);
			});
			("step 1");
			if (result.bool) {
				var gg = " ";
				if (player == game.me || player.isUnderControl()) {
					var xx = get.translation(result.links[0].name).slice(0, 2);
					var cc = get.translation(get.suit(result.links[0]));
					var zz = get.number(result.links[0]);
					if (zz == undefined) zz = "";
					else {
						if ([1, 11, 12, 13].includes(zz)) {
							zz = {
								1: "A",
								11: "J",
								12: "Q",
								13: "K",
							}[zz];
						}
					}
					var gg = cc + zz + xx;
				}
				target.storage.jinglve_mark = "";
				target.addSkill("jinglve_mark");
				target.markSkill("jinglve_mark", "", "死士 " + gg);
				player.storage.jinglve2 = target;
				player.storage.jinglve3 = result.links[0];
				player.addSkill("jinglve2");
			}
		},
		ai: {
			order: 12,
			result: {
				target: -1,
			},
		},
		subSkill: {
			mark: {
				intro: {
					name: "死士",
				},
				sub: true,
			},
		},
	};
	lib.skill.jinglve2 = {
		mark: true,
		intro: {
			name: "死士",
			mark: function (dialog, content, player) {
				dialog.addText("记录目标");
				dialog.add([content]);
				if (player == game.me || player.isUnderControl()) {
					dialog.addText("死士牌");
					dialog.add([player.storage.jinglve3]);
				}
			},
		},
		onremove: function (player) {
			player.storage.jinglve2.unmarkSkill("jinglve_mark");
			delete player.storage.jinglve2;
			delete player.storage.jinglve3;
		},
		trigger: {
			global: ["dieEnd", "loseEnd", "gainEnd"],
		},
		silent: true,
		lastDo: true,
		charlotte: true,
		filter: function (event, player) {
			if (event.name != "gain" && event.player != player.storage.jinglve2) return false;
			return event.name == "die" || (event.cards.includes(player.storage.jinglve3) && (event.name == "gain" || (event.position != ui.ordering && event.position != ui.discardPile)));
		},
		content: function () {
			player.removeSkill("jinglve2");
			player.storage.jinglve2.removeSkill("jinglve_mark");
		},
		group: "jinglve3",
		forced: true,
		popup: false,
	};
	lib.skill.jinglve3 = {
		audio: "jinglve",
		trigger: {
			global: ["loseAfter", "useCard", "phaseAfter", "cardsDiscardAfter"],
		},
		filter: function (event, player) {
			if (event.player && event.player != player.storage.jinglve2) return false;
			if (event.name == "phase") return event.player.getCards("hej").includes(player.storage.jinglve3);
			if (!event.cards.includes(player.storage.jinglve3)) return false;
			return event.name == "useCard" || get.position(player.storage.jinglve3, true) == "d" || event.position == ui.discardPile;
		},
		forced: true,
		charlotte: true,
		logTarget: "player",
		content: function () {
			if (trigger.name == "useCard") {
				trigger.all_excluded = true;
				trigger.targets.length = 0;
			} else {
				if (trigger.name == "phase") {
					player.gain(player.storage.jinglve3, trigger.player, "giveAuto");
				} else if (get.position(player.storage.jinglve3, true) == "d") player.gain(player.storage.jinglve3, "gain2");
			}
			player.removeSkill("jinglve2");
		},
	};
	//==========手杀司马师 景略==========//
	//==========张宝 咒缚==========//
	lib.skill.rezhoufu = {
		audio: "zhoufu",
		enable: "phaseUse",
		usable: 1,
		filter: function (event, player) {
			return player.countCards("he") > 0;
		},
		filterCard: true,
		filterTarget: function (card, player, target) {
			return target != player && !target.getExpansions("rezhoufu_judge").length;
		},
		check: function (card) {
			return 6 - get.value(card);
		},
		position: "he",
		discard: false,
		lose: false,
		delay: false,
		content: function () {
			target.addToExpansion(cards, player, "give").gaintag.add("rezhoufu_judge");
			var cc = get.suit(cards, player, "give");
			var xx = get.translation(cc);
			target.storage.rezhoufu_judge = "";
			target.addSkill("rezhoufu_judge");
			target.markSkill("rezhoufu_judge", "", "咒缚 " + xx);
		},
		ai: {
			order: 1,
			result: {
				target: -1,
			},
		},
		group: ["rezhoufu_judge", "rezhoufu_losehp"],
		subSkill: {
			judge: {
				audio: "zhoufu",
				init: player => {
					player.storage.rezhoufu_judge_markcount = 0;
				},
				onremove: player => {
					delete player.storage.rezhoufu_judge_markcount;
					let cards = player.getExpansions("rezhoufu_judge");
					if (cards.length) player.loseToDiscardpile(cards);
				},
				intro: {
					content: "expansion",
				},
				trigger: { player: "judgeBefore" },
				forced: true,
				charlotte: true,
				filter: function (event, player) {
					return !event.directresult && player.getExpansions("rezhoufu_judge").length;
				},
				content: function () {
					trigger.directresult = player.getExpansions("rezhoufu_judge")[0];
					player.storage.rezhoufu_judge_markcount = 0;
				},
			},
			losehp: {
				audio: "zhoufu",
				trigger: { global: "phaseEnd" },
				forced: true,
				filter: function (event, player) {
					return game.hasPlayer(function (current) {
						return current.hasHistory("lose", function (evt) {
							if (!evt || !evt.xs || !evt.xs.length) return false;
							for (var i in evt.gaintag_map) {
								if (evt.gaintag_map[i].includes("rezhoufu_judge")) return true;
							}
							return false;
						});
					});
				},
				logTarget: function (current) {
					return game
						.filterPlayer(function (current) {
							return current.hasHistory("lose", function (evt) {
								if (!evt || !evt.xs || !evt.xs.length) return false;
								for (var i in evt.gaintag_map) {
									if (evt.gaintag_map[i].includes("rezhoufu_judge")) return true;
								}
								return false;
							});
						})
						.sortBySeat();
				},
				content: function () {
					var targets = game
						.filterPlayer(function (current) {
							return current.hasHistory("lose", function (evt) {
								if (!evt || !evt.xs || !evt.xs.length) return false;
								for (var i in evt.gaintag_map) {
									if (evt.gaintag_map[i].includes("rezhoufu_judge")) return true;
								}
								return false;
							});
						})
						.sortBySeat();
					while (targets.length) {
						targets.shift().loseHp();
					}
				},
			},
		},
	};
	//==========张宝 咒缚==========//
	//==========十周年张宝 咒缚==========//
	lib.skill.xinzhoufu = {
		audio: "zhoufu",
		enable: "phaseUse",
		usable: 1,
		filter: function (event, player) {
			return player.countCards("he") > 0;
		},
		filterCard: true,
		filterTarget: function (card, player, target) {
			return target != player && !target.getExpansions("xinzhoufu2").length;
		},
		check: function (card) {
			return 6 - get.value(card);
		},
		position: "he",
		discard: false,
		lose: false,
		delay: false,
		content: function () {
			target.addToExpansion(cards, player, "give").gaintag.add("xinzhoufu2");
			var cc = get.suit(cards, player, "give");
			var xx = get.translation(cc);
			target.storage.xinzhoufu2 = "";
			target.addSkill("xinzhoufu_judge");
			target.markSkill("xinzhoufu2", "", "咒缚 " + xx);
		},
		ai: {
			order: 9,
			result: {
				target: function (player, target) {
					if (player.inRange(target)) return -1.3;
					return -1;
				},
			},
		},
		subSkill: {
			judge: {
				audio: "zhoufu",
				trigger: { player: "judgeBefore" },
				forced: true,
				charlotte: true,
				filter: function (event, player) {
					return !event.directresult && player.getExpansions("xinzhoufu2").length;
				},
				content: function () {
					var cards = [player.getExpansions("xinzhoufu2")[0]];
					trigger.directresult = cards[0];
				},
			},
		},
	};
	//==========十周年张宝 咒缚==========//
	//==========田豫 追讨==========//
	lib.skill.zhuitao = {
		audio: 2,
		direct: true,
		locked: false,
		trigger: {
			player: "phaseZhunbeiBegin",
		},
		filter: function (event, player) {
			var storage = player.getStorage("zhuitao");
			return game.hasPlayer(function (current) {
				return current != player && !storage.includes(current);
			});
		},
		content: function () {
			"step 0";
			player
				.chooseTarget(get.prompt("zhuitao"), "令自己至一名其他角色的距离-1", function (card, player, target) {
					return target != player && !player.getStorage("zhuitao").includes(target);
				})
				.set("ai", function (target) {
					var player = _status.event.player;
					var att = get.attitude(player, target);
					if (att < 0 && get.distance(player, target) == 2) return 100;
					return get.distance(player, target) * (1 - get.sgn(att) / 3);
				});
			("step 1");
			if (result.bool) {
				player.logSkill("zhuitao", result.targets[0]);
				player.markAuto("zhuitao", result.targets);
				var target = result.targets[0];
				target.addSkill("zhuitao_c");
				game.delayx();
			}
		},
		mod: {
			globalFrom: function (player, target, distance) {
				if (player.getStorage("zhuitao").includes(target)) return distance - 1;
			},
		},
		group: "zhuitao_remove",
		subSkill: {
			c: {
				mark: true,
				marktext: "追讨",
				intro: {},
				sub: true,
			},
			remove: {
				audio: "zhuitao",
				trigger: {
					source: "damageSource",
				},
				forced: true,
				filter: function (event, player) {
					return player.getStorage("zhuitao").includes(event.player);
					if (target.hasSkill("zhuitao_c")) return true;
				},
				logTarget: "player",
				content: function () {
					player.unmarkAuto("zhuitao", [trigger.player]);
					var target = trigger.player;
					if (target.hasSkill("zhuitao_c")) target.removeSkill("zhuitao_c");
				},
				sub: true,
			},
		},
	};
	//==========田豫 追讨==========//
	//==========十周年界郭淮 精策==========//
	lib.skill.decadejingce = {
		audio: 2,
		trigger: {
			player: "phaseJieshuBegin",
		},
		frequent: true,
		filter: function (event, player) {
			return player.getHistory("useCard").length >= player.hp;
		},
		content: function () {
			"step 0";
			var list = [],
				history = player.getHistory("useCard");
			for (var i of history) {
				let suit = get.suit(i.card);
				if (lib.suit.includes(suit)) list.add(suit);
				if (list.length >= player.hp) break;
			}
			if (list.length >= player.hp) event.goon = true;
			else player.chooseControl("摸牌阶段", "出牌阶段").set("prompt", "精策：选择要执行的额外阶段");
			("step 1");
			const evt = trigger.getParent("phase", true, true);
			if (event.goon || result.index == 0) {
				if (evt && evt.phaseList) evt.phaseList.splice(evt.num + 1, 0, "phaseDraw|decadejingce");
				player.unmarkSkill("decadejingce1_mark");
				player.removeSkill("decadejingce1_xg");
				player.unmarkSkill("decadejingce1_xg");
			}
			if (event.goon || result.index == 1) {
				if (evt && evt.phaseList) evt.phaseList.splice(evt.num + 1, 0, "phaseUse|decadejingce");
				player.unmarkSkill("decadejingce1_mark");
				player.removeSkill("decadejingce1_xg");
				player.unmarkSkill("decadejingce1_xg");
				player.addMark("decadejingce", 1, false);
			}
		},
		group: ["decadejingce1"],
	};
	lib.skill.decadejingce1 = {
		trigger: {
			player: "useCard2",
		},
		forced: true,
		audio: false,
		filter: function (event, player) {
			if (event.name == "phase") return true;
			if (player != _status.currentPhase) return false;
			return true;
		},
		content: function () {
			if (player.countMark("decadejingce") == 0) {
				player.addTempSkill("decadejingce1_xg");
				player.addMark("decadejingce1_xg");
			}
			player.addTempSkill("decadejingce1_mark");
			if (!player.storage.decadejingce1_mark1) player.storage.decadejingce1_mark1 = [];
			player.storage.decadejingce1_mark1.add(get.suit(trigger.card));
			var str = player.storage.decadejingce1_mark1.sortBySuit().join("");
			var cc = get.suit(trigger.card);
			/*     if (player.storage.decadejingce1_mark1.includes('heart')) str += '♥️️';
			if (player.storage.decadejingce1_mark1.includes('diamond')) str += '♦️️';
			if (player.storage.decadejingce1_mark1.includes('spade')) str += '♠️️';
			if (player.storage.decadejingce1_mark1.includes('club')) str += '♣️️';*/
			player.storage.decadejingce1_mark = "";
			if (player.countMark("decadejingce") == 0) {
				player.addMark("decadejingce1_mark", str);
			}
		},
		subSkill: {
			mark: {
				marktext: "精策",
				intro: {
					name: "精策",
				},
				onremove: function (player) {
					player.removeMark("decadejingce1_mark1");
					player.removeMark("decadejingce1_xg");
					delete player.storage.decadejingce1_mark1;
					delete player.storage.decadejingce1_xg;
					delete player.storage.decadejingce;
				},
			},
			xg: {
				marktext: "精策",
				intro: {
					name: "精策",
				},
				onremove: function (player) {
					player.removeMark("decadejingce1_mark1");
					player.removeMark("decadejingce1_xg");
					delete player.storage.decadejingce1_mark1;
					delete player.storage.decadejingce1_xg;
					delete player.storage.decadejingce;
				},
				sub: true,
			},
		},
	};
	//==========十周年界郭淮 精策==========//
	//==========手杀袁涣 奉节==========//
	lib.skill.fengjie = {
		audio: 2,
		trigger: {
			player: "phaseZhunbeiBegin",
		},
		forced: true,
		filter: function (event, player) {
			return game.hasPlayer(current => current != player);
		},
		content: function () {
			"step 0";
			player.chooseTarget("请选择【奉节】的目标", "选择一名其他角色并获得如下效果直到你下回合开始：一名角色的结束阶段开始时，你将手牌摸至（至多摸至四张）或弃置至与其体力值相等。", lib.filter.notMe, true).set("ai", function (target) {
				return (target.hp - player.countCards("h")) / get.threaten(target);
			});
			("step 1");
			if (result.bool) {
				var target = result.targets[0];
				player.line(target, "green");
				game.log(player, "选择了", target);
				player.storage.fengjie2 = target;
				player.addTempSkill("fengjie2", {
					player: "phaseBegin",
				});
				game.delayx();
				player.storage.fengjie_mark = "";
				player.addTempSkill("fengjie_mark", {
					player: "phaseBegin",
				});
				player.markSkill("fengjie_mark", "", "奉节 " + get.translation(target));
			}
		},
		subSkill: {
			mark: {
				intro: {},
				sub: true,
			},
		},
	};
	//==========手杀袁涣 奉节==========//
	//==========手杀谯周 星卜==========//
	lib.skill.xingbu = {
		audio: 2,
		trigger: { player: "phaseJieshuBegin" },
		prompt2: "展示牌堆顶的三张牌，并可以根据其中红色牌的数量，令一名其他角色获得一种效果",
		content: function () {
			"step 0";
			var cards = get.cards(3);
			for (var i = cards.length - 1; i--; i >= 0) {
				ui.cardPile.insertBefore(cards[i], ui.cardPile.firstChild);
			}
			game.updateRoundNumber();
			event.cards = cards;
			//game.cardsGotoOrdering(cards);
			player.showCards(cards, get.translation(player) + "发动了【星卜】");
			("step 1");
			var num = 0;
			for (var i of cards) {
				if (get.color(i, false) == "red") num++;
			}
			player.chooseTarget("是否选择一名其他角色获得星卜效果（" + get.cnNumber(num) + "张）？", lib.filter.notMe).set("ai", function (target) {
				var player = _status.event.player,
					num = _status.event.getParent().num;
				var att = get.attitude(player, target);
				if (num < 3) att *= -1;
				if (num == 2 && target.hasJudge("lebu")) att *= -1.4;
				return att;
			});
			if (num == 0) num = 1;
			event.num = num;
			("step 2");
			if (result.bool) {
				var skill = "xingbu_effect" + num,
					target = result.targets[0];
				player.line(target, "green");
				game.log(player, "选择了", target);
				target.addTempSkill(skill, { player: "phaseEnd" });
				target.addMark(skill, 1, false);
				game.delayx();
			}
		},
		subSkill: {
			effect1: {
				charlotte: true,
				onremove: true,
				marktext: "星卜 荧惑守心",
				intro: { content: "准备阶段开始时弃置#张手牌" },
				trigger: { player: "phaseZhunbeiBegin" },
				forced: true,
				filter: function (event, player) {
					return player.countCards("h") > 0;
				},
				content: function () {
					player.chooseToDiscard("h", true, player.countMark("xingbu_effect1"));
				},
			},
			effect2: {
				charlotte: true,
				onremove: true,
				marktext: "星卜 白虹贯日",
				intro: { content: "使用【杀】的次数上限-#，跳过弃牌阶段" },
				mod: {
					cardUsable: function (card, player, num) {
						if (card.name == "sha") return num - player.countMark("xingbu_effect2");
					},
				},
				trigger: { player: "phaseDiscardBegin" },
				forced: true,
				content: function () {
					trigger.cancel();
				},
			},
			effect3: {
				charlotte: true,
				onremove: true,
				marktext: "星卜 五星连珠",
				intro: { content: "摸牌阶段多摸2*#张牌，使用【杀】的次数上限+#。" },
				trigger: { player: ["phaseDrawBegin2"] },
				forced: true,
				filter: function (event, player) {
					return !event.numFixed;
				},
				content: function () {
					if (trigger.name == "phaseDraw") trigger.num += player.countMark("xingbu_effect3") * 2;
				},
				mod: {
					cardUsable: function (card, player, num) {
						if (card.name == "sha") return num + player.countMark("xingbu_effect3");
					},
				},
			},
		},
	};
	//==========手杀谯周 星卜==========//

	//==========ol董承 血诏==========//
	lib.skill.xuezhao = {
		enable: "phaseUse",
		usable: 1,
		filter: function (event, player) {
			return player.maxHp > 0 && player.countCards("h") > 0;
		},
		filterCard: true,
		position: "h",
		filterTarget: function (card, player, target) {
			return player != target;
		},
		selectTarget: function () {
			return [1, _status.event.player.maxHp];
		},
		check: function (card) {
			return 2 * (_status.event.player.maxHp + 2) - get.value(card);
		},
		content: function () {
			"step 0";
			if (!target.countCards("he"))
				event._result = {
					bool: false,
				};
			else
				target.chooseCard("he", "交给" + get.translation(player) + "一张牌并摸一张牌，或不能响应其使用的牌直到回合结束").set("ai", function (card) {
					var player = _status.event.player,
						target = _status.event.getParent().player,
						val = get.value(card);
					if (get.attitude(player, target) > 0) {
						if (get.name(card, target) == "sha" && target.hasValueTarget(card)) return 30 - val;
						return 20 - val;
					}
					return -val;
				});
			("step 1");
			if (result.bool) {
				player.addTempSkill("xuezhao_sha");
				player.addMark("xuezhao_sha", 1, false);
				player.gain(result.cards, target, "giveAuto");
				target.draw();
			} else {
				player.addTempSkill("xuezhao_hit");
				target.addTempSkill("xuezhao_mark");
				player.markAuto("xuezhao_hit", [target]);
			}
		},
		ai: {
			threaten: 2.4,
			order: 3.6,
			result: {
				player: function (player, target) {
					if (get.attitude(target, player) > 0) {
						if (
							target.countCards("e", function (card) {
								return get.value(card, target) < 0;
							})
						)
							return 3;
						return Math.sqrt(target.countCards("he"));
					}
					if (
						target.mayHaveShan() &&
						player.countCards("hs", function (card) {
							return !ui.selected.cards.includes(card) && get.name(card) == "sha" && player.canUse(card, target) && get.effect(target, card, player, player) != 0;
						})
					)
						return -Math.sqrt(Math.abs(get.attitude(player, target))) / 2;
					return 0.1;
				},
			},
		},
		subSkill: {
			mark: {
				mark: true,
				marktext: "血昭 不可响应",
				intro: { content: "篡汉，其心可诛！" },
				sub: true,
			},
			sha: {
				charlotte: true,
				onremove: true,
				marktext: "血昭 次数+",
				intro: {
					content: "多杀#刀，誓诛曹贼！",
				},
				mod: {
					cardUsable: function (card, player, num) {
						if (card.name == "sha") return num + player.countMark("xuezhao_sha");
					},
				},
				sub: true,
			},
			hit: {
				charlotte: true,
				onremove: true,
				// marktext:"诏",
				// intro:{
				// content:"$篡汉，其心可诛！",
				// },
				trigger: {
					player: "useCard1",
				},
				forced: true,
				popup: false,
				content: function () {
					trigger.directHit.addArray(player.getStorage("xuezhao_hit"));
				},
				ai: {
					directHit_ai: true,
					skillTagFilter: function (player, tag, arg) {
						return player.getStorage("xuezhao_hit").includes(arg.target);
					},
				},
				sub: true,
			},
		},
	};
	//==========ol董承 血诏==========//
	//==========吕玲绮 帼武==========//
	lib.skill.guowu = {
		trigger: {
			player: "phaseUseBegin",
		},
		filter: function (event, player) {
			return player.countCards("h") > 0;
		},
		preHidden: true,
		content: function () {
			"step 0";
			var hs = player.getCards("h");
			player.showCards(hs, get.translation(player) + "发动了【帼武】");
			var list = [];
			for (var i of hs) {
				list.add(get.type2(i, player));
				if (list.length >= 3) break;
			}
			if (list.length >= 1) {
				var card = get.discardPile(function (i) {
					return i.name == "sha";
				});
				if (card) player.gain(card, "gain2");
			}
			if (list.length >= 2) player.addTempSkill("guowu_dist", "phaseUseAfter");
			if (list.length >= 3) player.addTempSkill("guowu_add", "phaseUseAfter");
			player.addTempSkill("guowu_mark", "phaseUseAfter");
			player.addMark("guowu_mark", list.length);
		},
		subSkill: {
			mark: {
				intro: {},
				onremove: function (player) {
					delete player.storage.guowu_mark;
				},
				sub: true,
			},
			dist: {
				charlotte: true,
				mod: {
					targetInRange: () => true,
				},
				sub: true,
			},
			add: {
				charlotte: true,
				trigger: {
					player: "useCard1",
				},
				direct: true,
				filter: function (event, player) {
					var info = get.info(event.card, false);
					if (info.allowMultiple == false) return false;
					if (event.card.name != "sha" && info.type != "trick") return false;
					if (event.targets && !info.multitarget) {
						if (
							game.hasPlayer(function (current) {
								return !event.targets.includes(current) && lib.filter.targetEnabled2(event.card, player, current) && lib.filter.targetInRange(event.card, player, current);
							})
						) {
							return true;
						}
					}
					return false;
				},
				content: function () {
					"step 0";
					var num = game.countPlayer(function (current) {
						return !trigger.targets.includes(current) && lib.filter.targetEnabled2(trigger.card, player, current) && lib.filter.targetInRange(trigger.card, player, current);
					});
					player
						.chooseTarget("帼武：是否为" + get.translation(trigger.card) + "增加" + (num > 1 ? "至多两个" : "一个") + "目标？", [1, Math.min(2, num)], function (card, player, target) {
							var trigger = _status.event.getTrigger();
							var card = trigger.card;
							return !trigger.targets.includes(target) && lib.filter.targetEnabled2(card, player, target) && lib.filter.targetInRange(card, player, target);
						})
						.set("ai", function (target) {
							var player = _status.event.player;
							var card = _status.event.getTrigger().card;
							return get.effect(target, card, player, player);
						});
					("step 1");
					if (result.bool) {
						if (player != game.me && !player.isOnline()) game.delayx();
					} else event.finish();
					("step 2");
					var targets = result.targets.sortBySeat();
					player.logSkill("guowu_add", targets);
					trigger.targets.addArray(targets);
					if (get.mode() == "guozhan") player.removeSkill("guowu_add");
				},
				sub: true,
			},
		},
	};
	//==========吕玲绮 帼武==========//
	//==========手杀司马昭 怠攻==========//
	lib.skill.xinfu_daigong = {
		usable: 1,
		audio: 2,
		trigger: {
			player: "damageBegin4",
		},
		filter: function (event, player) {
			return event.source != undefined && player.countCards("h") > 0;
		},
		content: function () {
			"step 0";
			player.showHandcards();
			player.unmarkSkill("xinfu_daigong1_mark");
			("step 1");
			var cards = player.getCards("h");
			var suits = [];
			for (var i = 0; i < cards.length; i++) {
				suits.add(get.suit(cards[i]));
			}
			trigger.source
				.chooseCard("he", "交给" + get.translation(player) + "一张满足条件的牌，否则防止此伤害。", function (card) {
					return !_status.event.suits.includes(get.suit(card));
				})
				.set("suits", suits).ai = function (card) {
					var player = _status.event.player;
					var target = _status.event.getParent("xinfu_daigong").player;
					if (get.damageEffect(target, player, player) > 0) return 6.5 - get.value(card);
					return 0;
				};
			("step 2");
			if (result.bool) {
				trigger.source.give(result.cards, player, true);
			} else trigger.cancel();
		},
		group: ["xinfu_daigong1"],
	};
	lib.skill.xinfu_daigong1 = {
		trigger: {
			global: "phaseZhunbeiBegin",
		},
		forced: true,
		audio: false,
		content: function () {
			player.addSkill("xinfu_daigong1_mark");
			player.markSkill("xinfu_daigong1_mark");
		},
		subSkill: {
			mark: {
				marktext: "怠攻",
				mark: true,
				intro: {
					name: "怠攻",
				},
				sub: true,
			},
		},
	};
	//==========手杀司马昭 怠攻==========//
	//==========毛介 秉清==========//
	lib.skill.bingqing = {
		audio: 2,
		trigger: {
			player: "useCardAfter",
		},
		filter(event, player) {
			const evt = event.getParent("phaseUse");
			if (!evt || !evt.player || evt.player != player) return false;
			const suit = get.suit(event.card);
			if (!lib.suit.includes(suit)) return false;
			if (
				player
					.getHistory("useCard", evtx => {
						return evtx.getParent("phaseUse") == evt && get.suit(evtx.card) == suit;
					})
					.indexOf(event) != 0
			)
				return false;
			return Array.from({ length: 3 })
				.map((_, i) => i + 2)
				.includes(
					player
						.getHistory(
							"useCard",
							evtx => {
								return evtx.getParent("phaseUse") == evt && lib.suit.includes(get.suit(evtx.card));
							},
							event
						)
						.reduce((list, evtx) => list.add(get.suit(evtx.card)), []).length
				);
		},
		async cost(event, trigger, player) {
			const evt = trigger.getParent("phaseUse");
			const num = player
				.getHistory(
					"useCard",
					evtx => {
						return evtx.getParent("phaseUse") == evt && lib.suit.includes(get.suit(evtx.card));
					},
					trigger
				)
				.reduce((list, evtx) => list.add(get.suit(evtx.card)), []).length;
			let prompt, filterTarget, ai;
			switch (num) {
				case 2:
					prompt = "令一名角色摸两张牌";
					filterTarget = function (card, player, target) {
						return true;
					};
					ai = function (target) {
						var player = _status.event.player;
						var att = get.attitude(player, target);
						if (target.hasSkill("nogain")) att /= 10;
						return att / Math.sqrt(Math.min(5, 1 + target.countCards("h")));
					};
					break;
				case 3:
					prompt = "弃置一名角色区域内的一张牌";
					filterTarget = function (card, player, target) {
						return target.hasCard(function (card) {
							return lib.filter.canBeDiscarded(card, player, target);
						}, "hej");
					};
					ai = function (target) {
						var player = _status.event.player;
						return get.effect(
							target,
							{
								name: "guohe",
							},
							player,
							player
						);
					};
					break;
				case 4:
					prompt = "对一名其他角色造成1点伤害";
					filterTarget = function (card, player, target) {
						return target != player;
					};
					ai = function (target) {
						var player = _status.event.player;
						return get.damageEffect(target, player, player);
					};
					break;
				default:
					event.result = { bool: false };
					return;
			}
			let result = await player.chooseTarget(get.prompt("bingqing"), prompt, filterTarget).set("ai", ai).forResult();
			result.cost_data = num;
			event.result = result;
		},
		async content(event, trigger, player) {
			const target = event.targets[0];
			switch (event.cost_data) {
				case 2:
					await target.draw(2);
					break;
				case 3:
					await player.discardPlayerCard(target, true, "hej");
					break;
				case 4:
					await target.damage();
					break;
			}
		},
		group: ["bingqing1"],
	};
	lib.skill.bingqing1 = {
		trigger: {
			player: "useCard2",
		},
		forced: true,
		audio: false,
		filter: function (event, player) {
			//  if (event.name == 'phaseUse') return true;
			var evt = event.getParent("phaseUse");
			if (evt.player == player) return true;
			//  if (player != _status.currentPhase) return false; return true;
		},
		content: function () {
			player.addTempSkill("bingqing1_mark");
			if (!player.storage.bingqing1_mark1) player.storage.bingqing1_mark1 = [];
			player.storage.bingqing1_mark1.add(get.suit(trigger.card));
			var str = player.storage.bingqing1_mark1.sortBySuit().join("");
			var cc = get.suit(trigger.card);
			/*   if (player.storage.bingqing1_mark1.includes('heart')) str += '♥️️';
			if (player.storage.bingqing1_mark1.includes('diamond')) str += '♦️️';
			if (player.storage.bingqing1_mark1.includes('spade')) str += '♠️️';
			if (player.storage.bingqing1_mark1.includes('club')) str += '♣️️';*/
			player.storage.bingqing1_mark = "";
			player.addMark("bingqing1_mark", str);
		},
		subSkill: {
			mark: {
				marktext: "秉清",
				intro: {
					name: "秉清",
				},
				onremove: function (player) {
					player.removeMark("bingqing1_mark1");
					delete player.storage.bingqing1_mark1;
				},
			},
		},
	};
	//==========毛介 秉清==========//
	//==========十周年孙鲁育 魅步==========//
	lib.skill.remeibu = {
		audio: "meibu",
		trigger: {
			global: "phaseUseBegin",
		},
		filter: function (event, player) {
			return event.player != player && event.player.isAlive() && event.player.inRange(player) && player.countCards("he") > 0;
		},
		direct: true,
		derivation: ["rezhixi"],
		checkx: function (event, player) {
			if (get.attitude(player, event.player) >= 0) return false;
			return event.player.countCards("h") > event.player.hp;
		},
		content: function () {
			"step 0";
			var check = lib.skill.new_meibu.checkx(trigger, player);
			player
				.chooseToDiscard(get.prompt2("remeibu", trigger.player), "he")
				.set("ai", function (card) {
					if (_status.event.check) return 6 - get.value(card);
					return 0;
				})
				.set("check", check)
				.set("logSkill", ["remeibu", trigger.player]);
			("step 1");
			if (result.bool) {
				var target = trigger.player;
				var card = result.cards[0];
				player.line(target, "green");
				player.markAuto("remeibu_gain", [get.suit(card, player)]);
				player.addTempSkill("remeibu_gain");
				target.addTempSkill("rezhixi", "phaseUseEnd");
				var suit = get.suit(card);
				var cc = get.translation(suit);
				target.storage.remeibu_mark = "";
				target.addTempSkill("remeibu_mark");
				target.addMark("remeibu_mark", cc);
			}
		},
		ai: {
			expose: 0.2,
		},
		subSkill: {
			mark: {
				intro: {},
				sub: true,
			},
			gain: {
				trigger: {
					global: "loseAfter",
				},
				forced: true,
				charlotte: true,
				popup: false,
				onremove: true,
				filter: function (event, player) {
					return event.getParent(3).name == "rezhixi" && player.getStorage("remeibu_gain").includes(get.suit(event.cards[0], event.player)) && get.position(event.cards[0]) == "d";
				},
				content: function () {
					player.gain(trigger.cards[0], "gain2");
				},
				sub: true,
			},
		},
	};
	//==========十周年孙鲁育 魅步==========//
	//==========十周年界高顺 陷阵==========//
	lib.skill.decadexianzhen = {
		audio: 2,
		enable: "phaseUse",
		usable: 1,
		filterTarget: function (card, player, target) {
			return player.canCompare(target);
		},
		filter: function (event, player) {
			return player.countCards("h") > 0 && !player.hasSkill("decadexianzhen2") && !player.hasSkill("decadexianzhen3");
		},
		content: function () {
			"step 0";
			player.chooseToCompare(target);
			("step 1");
			if (result.bool) {
				player.storage.decadexianzhen2 = target;
				player.addTempSkill("decadexianzhen2");
				target.addTempSkill("decadexianzhen_mark");
			} else {
				player.addTempSkill("decadexianzhen3");
				player.addTempSkill("decadexianzhen_mark2");
			}
		},
		ai: {
			order: function (name, player) {
				var cards = player.getCards("h");
				if (player.countCards("h", "sha") == 0) {
					return 1;
				}
				for (var i = 0; i < cards.length; i++) {
					if (cards[i].name != "sha" && get.number(cards[i]) > 11 && get.value(cards[i]) < 7) {
						return 9;
					}
				}
				return (
					get.order({
						name: "sha",
					}) - 1
				);
			},
			result: {
				player: function (player) {
					if (player.countCards("h", "sha") > 0) return 0;
					var num = player.countCards("h");
					if (num > player.hp) return 0;
					if (num == 1) return -2;
					if (num == 2) return -1;
					return -0.7;
				},
				target: function (player, target) {
					var num = target.countCards("h");
					if (num == 1) return -1;
					if (num == 2) return -0.7;
					return -0.5;
				},
			},
			threaten: 1.3,
		},
		subSkill: {
			mark: {
				marktext: "陷阵",
				mark: true,
				intro: {
					name: "陷阵",
					content: "你对其使用牌无次数限制和距离限制",
				},
				sub: true,
			},
			mark2: {
				marktext: "陷阵 没赢",
				mark: true,
				intro: {
					name: "陷阵 没赢",
					content: "不能使用牌",
				},
				sub: true,
			},
		},
	};
	//==========十周年界高顺 陷阵==========//
	//==========高顺 陷阵==========//
	lib.skill.xinxianzhen = {
		audio: "xianzhen",
		inherit: "xianzhen",
		enable: "phaseUse",
		usable: 1,
		filterTarget: function (card, player, target) {
			return player.canCompare(target);
		},
		filter: function (event, player) {
			return player.countCards("h") > 0;
		},
		content: function () {
			"step 0";
			player.chooseToCompare(target);
			("step 1");
			if (result.bool) {
				player.storage[event.name] = target;
				player.addTempSkill(event.name + 2);
				target.addTempSkill("xinxianzhen_mark");
			} else {
				player.addTempSkill(event.name + 3);
				player.addTempSkill("xinxianzhen_mark2");
			}
		},
		ai: {
			order: function (name, player) {
				var cards = player.getCards("h");
				if (player.countCards("h", "sha") == 0) {
					return 1;
				}
				for (var i = 0; i < cards.length; i++) {
					if (cards[i].name != "sha" && get.number(cards[i]) > 11 && get.value(cards[i]) < 7) {
						return 9;
					}
				}
				return (
					get.order({
						name: "sha",
					}) - 1
				);
			},
			result: {
				player: function (player) {
					if (player.countCards("h", "sha") > 0) return 0;
					var num = player.countCards("h");
					if (num > player.hp) return 0;
					if (num == 1) return -2;
					if (num == 2) return -1;
					return -0.7;
				},
				target: function (player, target) {
					var num = target.countCards("h");
					if (num == 1) return -1;
					if (num == 2) return -0.7;
					return -0.5;
				},
			},
			threaten: 1.3,
		},
		subSkill: {
			mark: {
				marktext: "陷阵",
				mark: true,
				intro: {
					name: "陷阵",
					content: "你对其使用牌无次数限制和距离限制",
				},
				sub: true,
			},
			mark2: {
				marktext: "陷阵 没赢",
				mark: true,
				intro: {
					name: "陷阵 没赢",
					content: "不能使用牌",
				},
				sub: true,
			},
		},
	};
	//==========高顺 陷阵==========//
	//==========手杀界高顺 陷阵==========//
	lib.skill.rexianzhen = {
		audio: 2,
		enable: "phaseUse",
		usable: 1,
		filterTarget: function (card, player, target) {
			return player.canCompare(target);
		},
		filter: function (event, player) {
			return player.countCards("h") > 0;
		},
		content: function () {
			"step 0";
			player.chooseToCompare(target);
			("step 1");
			if (result.player && get.name(result.player, player) == "sha") player.addTempSkill("rexianzhen4");
			if (result.bool) {
				player.storage[event.name] = target;
				player.addTempSkill(event.name + 2);
				target.addTempSkill("rexianzhen_mark");
			} else {
				player.addTempSkill(event.name + 3);
				player.addTempSkill("rexianzhen_mark2");
			}
		},
		ai: {
			order: function (name, player) {
				var cards = player.getCards("h");
				if (player.countCards("h", "sha") == 0) {
					return 1;
				}
				for (var i = 0; i < cards.length; i++) {
					if (cards[i].name != "sha" && get.number(cards[i]) > 11 && get.value(cards[i]) < 7) {
						return 9;
					}
				}
				return (
					get.order({
						name: "sha",
					}) - 1
				);
			},
			result: {
				player: function (player) {
					if (player.countCards("h", "sha") > 0) return 0;
					var num = player.countCards("h");
					if (num > player.hp) return 0;
					if (num == 1) return -2;
					if (num == 2) return -1;
					return -0.7;
				},
				target: function (player, target) {
					var num = target.countCards("h");
					if (num == 1) return -1;
					if (num == 2) return -0.7;
					return -0.5;
				},
			},
			threaten: 1.3,
		},
		subSkill: {
			mark: {
				marktext: "陷阵",
				mark: true,
				intro: {
					name: "陷阵",
					content: "你对其使用牌无次数限制和距离限制",
				},
				sub: true,
			},
			mark2: {
				marktext: "陷阵 没赢",
				mark: true,
				intro: {
					name: "陷阵 没赢",
					content: "不能使用牌",
				},
				sub: true,
			},
		},
	};
	//==========手杀界高顺 陷阵==========//
	//==========郭皇后 矫诏==========//
	lib.skill.jiaozhao = {
		mod: {
			targetEnabled: function (card, player, target) {
				if (card.storage && card.storage.jiaozhao && card.storage.jiaozhao == target) return false;
			},
		},
		enable: "phaseUse",
		usable: 1,
		audio: 2,
		check: function (card) {
			return 8 - get.value(card);
		},
		filter: function (event, player) {
			return player.countMark("xindanxin") < 2 && player.countCards("h") > 0;
		},
		filterCard: true,
		discard: false,
		lose: false,
		delay: false,
		locked: false,
		content: function () {
			"step 0";
			player.showCards(cards);
			("step 1");
			if (player.countMark("xindanxin") > 1) {
				event.target = player;
			} else {
				var targets = game.filterPlayer();
				targets.remove(player);
				targets.sort(function (a, b) {
					return Math.max(1, get.distance(player, a)) - Math.max(1, get.distance(player, b));
				});
				var distance = Math.max(1, get.distance(player, targets[0]));
				for (var i = 1; i < targets.length; i++) {
					if (Math.max(1, get.distance(player, targets[i])) > distance) {
						targets.splice(i);
						break;
					}
				}
				player
					.chooseTarget("请选择【矫诏】的目标", true, function (card, player, target) {
						return _status.event.targets.includes(target);
					})
					.set("ai", function (target) {
						return get.attitude(_status.event.player, target);
					})
					.set("targets", targets);
			}
			("step 2");
			if (!event.target) {
				event.target = result.targets[0];
				player.line(result.targets, "green");
			}
			if (!event.target) {
				event.finish();
				return;
			}
			var list = [];
			for (var i = 0; i < lib.inpile.length; i++) {
				var name = lib.inpile[i];
				if (name == "sha") {
					list.push(["基本", "", "sha"]);
					for (var j of lib.inpile_nature) list.push(["基本", "", "sha", j]);
				} else if (get.type(name) == "basic") list.push(["基本", "", name]);
				else if (player.countMark("xindanxin") > 0 && get.type(name) == "trick") list.push(["锦囊", "", name]);
			}
			event.target
				.chooseButton(["矫诏", [list, "vcard"]], true)
				.set("ai", function (button) {
					var player = _status.event.getParent().player,
						card = {
							name: button.link[2],
							nature: button.link[3],
							storage: {
								jiaozhao: player,
							},
						};
					return player.getUseValue(card, null, true) * _status.event.att;
				})
				.set("att", get.attitude(event.target, player) > 0 ? 1 : -1);
			("step 3");
			var chosen = result.links[0][2];
			var nature = result.links[0][3];
			var fakecard = {
				name: chosen,
				storage: {
					jiaozhao: player,
				},
			};
			if (nature) fakecard.nature = nature;
			event.target.showCards(
				game.createCard({
					name: chosen,
					nature: nature,
					suit: cards[0].suit,
					number: cards[0].number,
				}),
				get.translation(event.target) + "声明了" + get.translation(chosen)
			);
			player.storage.jiaozhao = cards[0];
			player.storage.jiaozhao_card = fakecard;
			game.broadcastAll(
				function (name, card) {
					lib.skill.jiaozhao2.viewAs = fakecard;
					card.addGaintag("jiaozhao");
				},
				fakecard,
				cards[0]
			);
			player.addTempSkill("jiaozhao2", "phaseUseEnd");
			player.storage.jiaozhao_mark = "";
			player.addTempSkill("jiaozhao_mark");
			player.markSkill("jiaozhao_mark", "", "矫诏-" + get.translation(chosen));
		},
		ai: {
			order: 9,
			result: {
				player: 1,
			},
		},
		group: "jiaozhao3",
		subSkill: {
			mark: {
				intro: {},
				sub: true,
			},
		},
	};
	//==========郭皇后 矫诏==========//
	//==========界郭皇后 矫诏==========//
	lib.skill.rejiaozhao = {
		audio: 2,
		enable: "phaseUse",
		group: "rejiaozhao_base",
		mod: {
			targetEnabled: function (card, player, target) {
				if (player == target && card.storage && card.storage.rejiaozhao) return false;
			},
		},
		filter: function (event, player) {
			return player.hasMark("redanxin") && player.countCards("h") && player.getStorage("rejiaozhao_clear").length < player.countMark("redanxin");
		},
		chooseButton: {
			dialog: function (event, player) {
				var list = [],
					storage = player.getStorage("rejiaozhao_clear");
				for (var name of lib.inpile) {
					var type = get.type(name);
					if ((type == "basic" || type == "trick") && !storage.includes(type)) {
						list.push([type, "", name]);
						if (name == "sha") {
							for (var nature of lib.inpile_nature) list.push([type, "", name, nature]);
						}
					}
				}
				return ui.create.dialog("惮心", [list, "vcard"]);
			},
			filter: function (button, player) {
				var card = {
					name: button.link[2],
					nature: button.link[3],
				};
				if (player.countMark("redanxin") < 2)
					card.storage = {
						rejiaozhao: true,
					};
				var evt = _status.event.getParent();
				return evt.filterCard(card, player, evt);
			},
			check: function (button) {
				var card = {
					name: button.link[2],
					nature: button.link[3],
				},
					player = _status.event.player;
				if (player.countMark("redanxin") < 2)
					card.storage = {
						rejiaozhao: true,
					};
				return player.getUseValue(card, null, true);
			},
			backup: function (links, player) {
				var next = {
					audio: "redanxin",
					viewAs: {
						name: links[0][2],
						nature: links[0][3],
					},
					filterCard: true,
					position: "h",
					popname: true,
					ai1: card => 8 - get.value(card),
					onuse: function (result, player) {
						player.addTempSkill("rejiaozhao_clear", "phaseUseAfter");
						player.markAuto("rejiaozhao_clear", [get.type(result.card)]);
					},
				};
				if (player.countMark("redanxin") < 2)
					next.viewAs.storage = {
						rejiaozhao: true,
					};
				return next;
			},
			prompt: function (links) {
				return "将一张手牌当做" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "使用";
			},
		},
		ai: {
			order: 6,
			result: {
				player: 1,
			},
		},
		derivation: ["rejiaozhao_lv2", "rejiaozhao_lv3"],
		subSkill: {
			clear: {
				onremove: true,
				sub: true,
			},
			base: {
				audio: "rejiaozhao",
				enable: "phaseUse",
				usable: 1,
				filter: function (event, player) {
					if (player.hasMark("redanxin")) return false;
					return player.countCards("h") > 0 && game.hasPlayer(current => current != player);
				},
				filterCard: true,
				position: "h",
				discard: false,
				lose: false,
				check: function (card) {
					return 1 / Math.max(1, _status.event.player.getUseValue(card));
				},
				prompt: "出牌阶段限一次。你可以展示一张手牌，并令一名距离你最近的角色选择一种基本牌或普通锦囊牌的牌名。你可将此牌当做其声明的牌使用直到此阶段结束（你不是此牌的合法目标）。",
				content: function () {
					"step 0";
					player.showCards(cards);
					("step 1");
					var targets = game.filterPlayer();
					targets.remove(player);
					targets.sort(function (a, b) {
						return Math.max(1, get.distance(player, a)) - Math.max(1, get.distance(player, b));
					});
					var distance = Math.max(1, get.distance(player, targets[0]));
					for (var i = 1; i < targets.length; i++) {
						if (Math.max(1, get.distance(player, targets[i])) > distance) {
							targets.splice(i);
							break;
						}
					}
					player
						.chooseTarget("请选择【矫诏】的目标", true, function (card, player, target) {
							return _status.event.targets.includes(target);
						})
						.set("ai", function (target) {
							return get.attitude(_status.event.player, target);
						})
						.set("targets", targets);
					("step 2");
					if (!result.bool) {
						event.finish();
						return;
					}
					var target = result.targets[0];
					event.target = target;
					var list = [];
					for (var i = 0; i < lib.inpile.length; i++) {
						var name = lib.inpile[i];
						if (name == "sha") {
							list.push(["基本", "", "sha"]);
							for (var j of lib.inpile_nature) list.push(["基本", "", "sha", j]);
						} else if (get.type(name) == "basic") list.push(["基本", "", name]);
						else if (get.type(name) == "trick") list.push(["锦囊", "", name]);
					}
					target
						.chooseButton(["矫诏", [list, "vcard"]], true)
						.set("ai", function (button) {
							var player = _status.event.getParent().player,
								card = {
									name: button.link[2],
									nature: button.link[3],
									storage: {
										rejiaozhao: true,
									},
								};
							return player.getUseValue(card, null, true) * _status.event.att;
						})
						.set("att", get.attitude(event.target, player) > 0 ? 1 : -1);
					("step 3");
					var chosen = result.links[0][2];
					var nature = result.links[0][3];
					var fakecard = {
						name: chosen,
						storage: {
							rejiaozhao: true,
						},
					};
					if (nature) fakecard.nature = nature;
					event.target.showCards(
						game.createCard({
							name: chosen,
							nature: nature,
							suit: cards[0].suit,
							number: cards[0].number,
						}),
						get.translation(event.target) + "声明了" + get.translation(chosen)
					);
					player.storage.rejiaozhao_viewas = fakecard;
					cards[0].addGaintag("rejiaozhao");
					player.addTempSkill("rejiaozhao_viewas", "phaseUseEnd");
					var cc = get.translation(chosen);
					player.storage.rejiaozhao_mark = "";
					player.addTempSkill("rejiaozhao_mark");
					player.markSkill("rejiaozhao_mark", "", "矫诏-" + cc);
				},
				ai: {
					order: 9,
					result: {
						player: 1,
					},
				},
				sub: true,
			},
			backup: {
				audio: "rejiaozhao",
				sub: true,
			},
			mark: {
				intro: {},
				sub: true,
			},
			viewas: {
				enable: "phaseUse",
				mod: {
					targetEnabled: function (card, player, target) {
						if (player == target && card.storage && card.storage.rejiaozhao) return false;
					},
				},
				filter: function (event, player) {
					if (!player.storage.rejiaozhao_viewas) return false;
					var cards = player.getCards("h", function (card) {
						return card.hasGaintag("rejiaozhao");
					});
					if (!cards.length) return false;
					if (!game.checkMod(cards[0], player, "unchanged", "cardEnabled2", player)) return false;
					var card = get.autoViewAs(player.storage.rejiaozhao_viewas, cards);
					return event.filterCard(card, player, event);
				},
				viewAs: function (cards, player) {
					return player.storage.rejiaozhao_viewas;
				},
				filterCard: function (card) {
					return card.hasGaintag("rejiaozhao");
				},
				selectCard: -1,
				position: "h",
				popname: true,
				prompt: function () {
					return "将“矫诏”牌当做" + get.translation(_status.event.player.storage.rejiaozhao_viewas) + "使用";
				},
				onremove: function (player) {
					player.removeGaintag("rejiaozhao");
					delete player.storage.rejiaozhao_viewas;
				},
				ai: {
					order: 8,
				},
				sub: true,
			},
		},
	};
	//==========界郭皇后 矫诏==========//
	//==========界鲁肃 好施==========//
	lib.skill.olhaoshi = {
		trigger: { player: "phaseDrawBegin2" },
		filter: function (event, player) {
			return !event.numFixed;
		},
		check: function (event, player) {
			return (
				player.countCards("h") + 2 + event.num <= 5 ||
				game.hasPlayer(function (target) {
					return (
						!game.hasPlayer(function (current) {
							return current != player && current != target && current.countCards("h") < target.countCards("h");
							player.unmarkSkill("olhaoshi_mark");
						}) && get.attitude(player, target) > 0
					);
				})
			);
		},
		content: function () {
			trigger.num += 2;
			player.addTempSkill("olhaoshi_give", "phaseDrawAfter");
		},
		subSkill: {
			mark: {
				intro: {},
				sub: true,
			},
			give: {
				trigger: { player: "phaseDrawEnd" },
				forced: true,
				charlotte: true,
				popup: false,
				filter: function (event, player) {
					return player.countCards("h") > 5;
				},
				content: function () {
					"step 0";
					var targets = game.filterPlayer(function (target) {
						return (
							target != player &&
							!game.hasPlayer(function (current) {
								return current != player && current != target && current.countCards("h") < target.countCards("h");
							})
						);
					}),
						num = Math.floor(player.countCards("h") / 2);
					player.chooseCardTarget({
						position: "h",
						filterCard: true,
						filterTarget: function (card, player, target) {
							return _status.event.targets.contains(target);
						},
						targets: targets,
						selectTarget: targets.length == 1 ? -1 : 1,
						selectCard: num,
						prompt: "将" + get.cnNumber(num) + "张手牌交给一名手牌数最少的其他角色",
						forced: true,
						ai1: function (card) {
							var goon = false,
								player = _status.event.player;
							for (var i of _status.event.targets) {
								if (get.attitude(i, player) > 0 && get.attitude(player, i) > 0) goon = true;
								break;
							}
							if (goon) {
								if (
									!player.hasValueTarget(card) ||
									(card.name == "sha" &&
										player.countCards("h", function (cardx) {
											return cardx.name == "sha" && !ui.selected.cards.contains(cardx);
										}) > player.getCardUsable("sha"))
								)
									return 2;
								return Math.max(2, get.value(card) / 4);
							}
							return 1 / Math.max(1, get.value(card));
						},
						ai2: function (target) {
							return get.attitude(_status.event.player, target);
						},
					});
					("step 1");
					if (result.bool) {
						var target = result.targets[0];
						player.line(target, "green");
						player.give(result.cards, target);
						player.markAuto("olhaoshi_help", [target]);
						player.addTempSkill("olhaoshi_help", { player: "phaseBeginStart" });
					}
				},
			},
			help: {
				trigger: { target: "useCardToTargeted" },
				direct: true,
				charlotte: true,
				onremove: true,
				filter: function (event, player) {
					if (!player.storage.olhaoshi_help || !player.storage.olhaoshi_help.length) return false;
					if (event.card.name != "sha" && get.type(event.card) != "trick") return false;
					for (var i of player.storage.olhaoshi_help) {
						if (i.countCards("h") > 0) return true;
					}
					return false;
				},
				content: function () {
					"step 0";
					if (!event.targets) event.targets = player.storage.olhaoshi_help.slice(0).sortBySeat();
					event.target = event.targets.shift();
					event.target
						.chooseCard("h", "好施：是否将一张手牌交给" + get.translation(player) + "？")
						.set("ai", function (card) {
							var player = _status.event.player,
								target = _status.event.getTrigger().player;
							if (!_status.event.goon) {
								if (get.value(card, player) < 0 || get.value(card, target) < 0) return 1;
								return 0;
							}
							var cardx = _status.event.getTrigger().card;
							if (card.name == "shan" && get.tag(cardx, "respondShan") && target.countCards("h", "shan") < player.countCards("h", "shan")) return 2;
							if (card.name == "sha" && (cardx.name == "juedou" || (get.tag(card, "respondSha") && target.countCards("h", "sha") < player.countCards("h", "sha")))) return 2;
							if (get.value(card, target) > get.value(card, player) || target.getUseValue(card) > player.getUseValue(card)) return 1;
							if (player.hasSkillTag("noh")) return 0.5 / Math.max(1, get.value(card, player));
							return 0;
						})
						.set("goon", get.attitude(event.target, player) > 0);
					("step 1");
					if (result.bool) {
						target.logSkill("olhaoshi_help", player);
						target.give(result.cards, player);
					}
					if (targets.length) event.goto(0);
				},
			},
		},
	};
	//==========界鲁肃 好施==========//
	//==========十周年沮授 渐营==========//
	lib.skill.dcjianying = {
		audio: 2,
		locked: false,
		mod: {
			aiOrder: function (player, card, num) {
				if (typeof card == "object" && player.isPhaseUsing()) {
					var evt = lib.skill.dcjianying.getLastUsed(player);
					if (evt && evt.card && ((get.suit(evt.card) && get.suit(evt.card) == get.suit(card)) || (evt.card.number && evt.card.number == get.number(card)))) {
						return num + 10;
					}
				}
			},
		},
		trigger: {
			player: "useCard",
		},
		frequent: true,
		getLastUsed: function (player, event) {
			var history = player.getAllHistory("useCard");
			var index;
			if (event) index = history.indexOf(event) - 1;
			else index = history.length - 2;
			if (index >= 0) return history[index];
			return false;
		},
		filter: function (event, player) {
			var evt = lib.skill.dcjianying.getLastUsed(player, event);
			if (!evt || !evt.card) return false;
			return (get.suit(evt.card) != "none" && get.suit(evt.card) == get.suit(event.card)) || (typeof get.number(evt.card, false) == "number" && get.number(evt.card, false) == get.number(event.card));
		},
		content: function () {
			player.draw();
		},
		group: "dcjianying2",
	};
	lib.skill.dcjianying2 = {
		trigger: {
			player: "useCard2",
		},
		forced: true,
		content: function () {
			var suit = get.suit(trigger.card, player);
			if (suit == undefined) suit = "无色";
			var number = get.number(trigger.card, player);
			if (number == undefined) number = "";
			else {
				if ([1, 11, 12, 13].includes(number)) {
					number = {
						1: "A",
						11: "J",
						12: "Q",
						13: "K",
					}[number];
				}
			}
			var cc = get.translation(suit) + number;
			player.storage.dcjianying2_mark = "";
			player.addSkill("dcjianying2_mark");
			player.addMark("dcjianying2_mark", cc);
		},
		subSkill: {
			mark: {
				marktext: "渐营",
				intro: {
					name: "渐营",
				},
				sub: true,
			},
		},
	};
	//==========十周年沮授 渐营==========//
	//==========王甫赵累 殉义==========//
	lib.skill.xunyi = {
		audio: 2,
		trigger: {
			global: ["phaseBefore", "dieAfter"],
			player: "enterGame",
		},
		direct: true,
		filter: function (event, player) {
			if (event.name == "die") return event.player == player.storage.xunyi2;
			return !player.storage.xunyi2 && (event.name != "phase" || game.phaseNumber == 0);
		},
		content: function () {
			"step 0";
			player.unmarkSkill("xunyi_mark");
			player.removeSkill("xunyi2");
			player.chooseTarget(lib.filter.notMe, get.prompt2("xunyi")).set("ai", function (target) {
				var player = _status.event.player;
				return Math.max(1 + get.attitude(player, target) * get.threaten(target), Math.random());
			});
			("step 1");
			if (result.bool) {
				var target = result.targets[0];
				player.logSkill("xunyi", target);
				player.storage.xunyi2 = target;
				player.addSkill("xunyi2");
				player.storage.xunyi_mark = "";
				player.addSkill("xunyi_mark");
				player.markSkill("xunyi_mark", "", "殉义 " + get.translation(target));
			}
		},
		subSkill: {
			mark: {
				intro: {},
				sub: true,
			},
		},
	};
	lib.skill.xunyi2 = {
		audio: "xunyi",
		trigger: {
			global: "damageSource",
		},
		forced: true,
		charlotte: true,
		filter: function (event, player) {
			var list = [player, player.storage.xunyi2];
			return list.includes(event.source) && !list.includes(event.player);
		},
		logTarget: function (event, player) {
			return player.storage.xunyi2;
		},
		content: function () {
			(player == trigger.source ? player.storage.xunyi2 : player).draw();
		},
		group: "xunyi3",
	};
	//==========王甫赵累 殉义==========//
	//==========界韩当 弓骑==========//
	lib.skill.xingongji = {
		enable: "phaseUse",
		usable: 1,
		audio: 2,
		position: "he",
		filterCard: true,
		filter: function (event, player) {
			return player.countCards("h") > 0;
		},
		check: function (card) {
			var base = 0,
				player = _status.event.player,
				suit = get.suit(card, player),
				added = false,
				added2 = false,
				added3;
			if (
				get.type(card) == "equip" &&
				game.hasPlayer(function (target) {
					var att = get.attitude(player, target);
					if (att >= 0) return 0;
					if (
						target.countCards("he", function (card) {
							return get.value(card) > 5;
						})
					)
						return -att;
				})
			)
				base += 6;
			var hs = player.getCards("h");
			var muniu = player.getEquip("muniu");
			if (muniu && card != muniu && muniu.cards) hs = hs.concat(muniu.cards);
			for (var i of hs) {
				if (i != card && get.name(i) == "sha") {
					if (get.suit(i, player) == suit) {
						if (player.hasValueTarget(i, false)) {
							added3 = true;
							base += 5.5;
						}
					} else {
						if (player.hasValueTarget(i, false)) added2 = true;
						if (!added && !player.hasValueTarget(i, null, true) && player.hasValueTarget(i, false, true)) {
							base += 4;
							added = true;
						}
					}
				}
			}
			if (added3 && !added2) base -= 4.5;
			return base - get.value(card);
		},
		content: function () {
			"step 0";
			if (!player.storage.xingongji2) player.storage.xingongji2 = [];
			player.storage.xingongji2.add(get.suit(cards[0], player));
			player.addTempSkill("xingongji2");
			var str = player.storage.xingongji2.sortBySuit().join("");

			player.storage.xingongji_mark = "";
			player.addTempSkill("xingongji_mark");
			player.addMark("xingongji_mark", str);

			("step 1");
			if (get.type(cards[0], null, cards[0].original == "h" ? player : false) == "equip") {
				player
					.chooseTarget("是否弃置一名角色的一张牌？", function (card, player, target) {
						return player != target && target.countCards("he") > 0;
					})
					.set("ai", function (target) {
						var att = get.attitude(player, target);
						if (att >= 0) return 0;
						if (
							target.countCards("he", function (card) {
								return get.value(card) > 5;
							})
						)
							return -att;
						return -att * 0.8;
					});
			} else {
				event.finish();
			}
			("step 2");
			if (result.bool) {
				player.line(result.targets, "green");
				player.discardPlayerCard(result.targets[0], "he", true);
			}
		},
		ai: {
			order: 4.5,
			result: {
				player: 1,
			},
		},
		subSkill: {
			mark: {
				intro: {},
				sub: true,
			},
		},
	};
	lib.skill.xingongji2 = {
		charlotte: true,
		onremove: true,
		mod: {
			attackRangeBase: function () {
				return Infinity;
			},
			cardUsable: function (card, player) {
				if (card.name == "sha" && player.storage.xingongji2.includes(get.suit(card))) return Infinity;
			},
			aiOrder: function (player, card, num) {
				if (get.name(card) == "sha" && !player.storage.xingongji2.includes(get.suit(card))) return num + 1;
			},
		},
		// mark:true,
		// intro:{
		// content:"使用$花色的杀无次数限制",
		// },
	};
	//==========界韩当 弓骑==========//
	//==========徐荣 凶镬==========//
	lib.skill.xinfu_xionghuo = {
		audio: 2,
		enable: "phaseUse",
		filter: function (event, player) {
			return player.countMark("xinfu_xionghuo") > 0;
		},
		filterTarget: function (card, player, target) {
			return player != target && !target.hasMark("xinfu_xionghuo");
		},
		content: function () {
			player.removeMark("xinfu_xionghuo", 1);
			target.addMark("xinfu_xionghuo", 1);
		},
		ai: {
			order: 11,
			result: {
				target: function (player, target) {
					if (
						(player.countMark("xinfu_xionghuo") >= 2 ||
							!game.hasPlayer(function (current) {
								return current != player && get.attitude(player, current) < 0 && current.hasMark("xinfu_xionghuo");
							})) &&
						player.countCards("h", function (card) {
							return (
								get.tag(card, "damage") &&
								player.canUse(card, target, null, true) &&
								player.getUseValue(card) > 0 &&
								get.effect_use(target, card, player) > 0 &&
								target.hasSkillTag("filterDamage", null, {
									player: player,
									card: card,
								})
							);
						})
					)
						return 3 / Math.max(1, target.hp);
					if (
						(!player.hasUnknown() &&
							game.countPlayer(function (current) {
								return get.attitude(player, current) < 0;
							}) <= 1) ||
						player.countMark("xinfu_xionghuo") >= 2
					) {
						return -1;
					}
					return 0;
				},
			},
			effect: {
				player: function (card, player, target) {
					if (
						player != target &&
						get.tag(card, "damage") &&
						target &&
						target.hasMark("xinfu_xionghuo") &&
						!target.hasSkillTag("filterDamage", null, {
							player: player,
							card: card,
						})
					)
						return [1, 0, 1, -2];
				},
			},
			threaten: 1.6,
		},
		marktext: "暴戾",
		intro: {
			name: "暴戾",
			content: "mark",
		},
		group: ["xinfu_xionghuo_init", "xinfu_xionghuo_damage", "xinfu_xionghuo_effect"],
		subSkill: {
			init: {
				audio: "xinfu_xionghuo",
				trigger: {
					global: "phaseBefore",
					player: "enterGame",
				},
				filter: function (event, player) {
					if (player.countMark("xinfu_xionghuo") >= 3) return false;
					return event.name != "phase" || game.phaseNumber == 0;
				},
				forced: true,
				locked: false,
				content: function () {
					player.addMark("xinfu_xionghuo", 3 - player.countMark("xinfu_xionghuo"));
				},
			},
			damage: {
				audio: "xinfu_xionghuo",
				trigger: { source: "damageBegin1" },
				filter: function (event, player) {
					return event.player.countMark("xinfu_xionghuo") > 0 && event.player != player;
				},
				forced: true,
				locked: false,
				logTarget: "player",
				content: function () {
					trigger.num++;
				},
			},
			effect: {
				audio: "xinfu_xionghuo",
				trigger: { global: "phaseUseBegin" },
				filter: function (event, player) {
					return event.player.countMark("xinfu_xionghuo") > 0 && event.player != player;
				},
				line: false,
				forced: true,
				locked: false,
				logTarget: "player",
				content: function () {
					"step 0";
					trigger.player.removeMark("xinfu_xionghuo", trigger.player.countMark("xinfu_xionghuo"));
					("step 1");
					var num = get.rand(0, 2);
					switch (num) {
						case 0: {
							player.line(trigger.player, "fire");
							trigger.player.damage("fire");
							trigger.player.addTempSkill("xinfu_xionghuo_disable");
							trigger.player.markAuto("xinfu_xionghuo_disable", [player]);
							break;
						}
						case 1: {
							player.line(trigger.player, "water");
							trigger.player.loseHp();
							trigger.player.addMark("xinfu_xionghuo_low", 1, false);
							trigger.player.addTempSkill("xinfu_xionghuo_low");
							break;
						}
						case 2: {
							player.line(trigger.player, "green");
							/*
							var card1=trigger.player.getCards('h').randomGet();
							var card2=trigger.player.getCards('e').randomGet();
							var list=[];
							if(card1) list.push(card1);
							if(card2) list.push(card2);
							if(list.length) player.gain(list,trigger.player,'giveAuto','bySelf');
							*/
							const cards = trigger.player.getGainableCards(player, "he");
							if (cards.length) player.gain(cards.randomGets(2), trigger.player, "giveAuto", "bySelf");
							break;
						}
					}
					("step 2");
					game.delay();
				},
			},
			disable: {
				mod: {
					playerEnabled: function (card, player, target) {
						if (card.name == "sha" && player.getStorage("xinfu_xionghuo_disable").includes(target)) return false;
					},
				},
				charlotte: true,
				onremove: true,
				mark: true,
				marktext: "凶镬 禁止用杀",
				intro: { content: "不能对$使用【杀】" },
			},
			low: {
				mod: {
					maxHandcard: function (player, num) {
						return num - player.countMark("xinfu_xionghuo_low");
					},
				},
				charlotte: true,
				onremove: true,
				mark: true,
				marktext: "凶镬 减手牌上限",
				intro: { content: "手牌上限-#" },
			},
		},
	};
	//==========徐荣 凶镬==========//
	//==========徐荣 杀绝==========//
	lib.skill.xinfu_shajue = {
		audio: 2,
		trigger: { global: "dying" },
		filter: function (event, player) {
			if (event.player == player) return false;
			const bool1 = !player.hasSkill("xinfu_xionghuo") || player.countMark("xinfu_xionghuo") < 3;
			const bool2 = event.player.hp < 0 && get.itemtype(event.parent.cards) == "cards" && event.parent.cards.some(card => get.position(card, true) == "o");
			return bool1 || bool2;
		},
		forced: true,
		content: function () {
			if (!player.hasSkill("xinfu_xionghuo") || player.countMark("xinfu_xionghuo") < 3) player.addMark("xinfu_xionghuo", 1);
			if (trigger.player.hp < 0 && get.itemtype(trigger.parent.cards) == "cards" && trigger.parent.cards.some(card => get.position(card, true) == "o")) {
				player.gain(
					trigger.parent.cards.filter(card => get.position(card, true) == "o"),
					"gain2"
				);
			}
		},
		ai: {
			combo: "xinfu_xionghuo",
		},
	};
	//==========旧徐荣 杀绝==========//
	//==========旧徐荣 凶镬==========//
	lib.skill.old_xionghuo = {
		audio: "xinfu_xionghuo",
		enable: "phaseUse",
		filter: function (event, player) {
			return player.countMark("old_xionghuo") > 0;
		},
		filterTarget: function (card, player, target) {
			return player != target && !target.hasMark("old_xionghuo");
		},
		content: function () {
			player.removeMark("old_xionghuo", 1);
			target.addMark("old_xionghuo", 1);
		},
		ai: {
			order: 11,
			result: {
				target: function (player, target) {
					if (
						(player.countMark("old_xionghuo") >= 2 ||
							!game.hasPlayer(function (current) {
								return current != player && get.attitude(player, current) < 0 && current.hasMark("old_xionghuo");
							})) &&
						player.countCards("h", function (card) {
							return (
								get.tag(card, "damage") &&
								player.canUse(card, target, null, true) &&
								player.getUseValue(card) > 0 &&
								get.effect_use(target, card, player) > 0 &&
								target.hasSkillTag("filterDamage", null, {
									player: player,
									card: card,
								})
							);
						})
					)
						return 3 / Math.max(1, target.hp);
					if (
						(!player.hasUnknown() &&
							game.countPlayer(function (current) {
								return get.attitude(player, current) < 0;
							}) <= 1) ||
						player.countMark("old_xionghuo") >= 2
					) {
						return -1;
					}
					return 0;
				},
			},
			effect: {
				player: function (card, player, target) {
					if (
						player != target &&
						get.tag(card, "damage") &&
						target &&
						target.hasMark("old_xionghuo") &&
						!target.hasSkillTag("filterDamage", null, {
							player: player,
							card: card,
						})
					)
						return [1, 0, 1, -2];
				},
			},
			threaten: 1.6,
		},
		marktext: "暴戾",
		intro: {
			name: "暴戾",
			content: "mark",
		},
		group: ["old_xionghuo_init", "old_xionghuo_damage", "old_xionghuo_effect"],
		subSkill: {
			init: {
				audio: "xinfu_xionghuo",
				trigger: {
					global: "phaseBefore",
					player: "enterGame",
				},
				filter: function (event, player) {
					return event.name != "phase" || game.phaseNumber == 0;
				},
				forced: true,
				locked: false,
				content: function () {
					player.addMark("old_xionghuo", 3);
				},
			},
			damage: {
				audio: "xinfu_xionghuo",
				trigger: { source: "damageBegin1" },
				filter: function (event, player) {
					return event.player.countMark("old_xionghuo") > 0 && event.player != player;
				},
				forced: true,
				locked: false,
				logTarget: "player",
				content: function () {
					trigger.num++;
				},
			},
			effect: {
				audio: "xinfu_xionghuo",
				trigger: { global: "phaseUseBegin" },
				filter: function (event, player) {
					return event.player.countMark("old_xionghuo") > 0 && event.player != player;
				},
				line: false,
				forced: true,
				locked: false,
				logTarget: "player",
				content: function () {
					"step 0";
					trigger.player.removeMark("old_xionghuo", trigger.player.countMark("old_xionghuo"));
					("step 1");
					var num = get.rand(0, 2);
					switch (num) {
						case 0: {
							player.line(trigger.player, "fire");
							trigger.player.damage("fire");
							trigger.player.addTempSkill("old_xionghuo_disable");
							trigger.player.markAuto("old_xionghuo_disable", [player]);
							break;
						}
						case 1: {
							player.line(trigger.player, "water");
							trigger.player.loseHp();
							trigger.player.addMark("old_xionghuo_low", 1, false);
							trigger.player.addTempSkill("old_xionghuo_low");
							break;
						}
						case 2: {
							player.line(trigger.player, "green");
							var card1 = trigger.player.getCards("h").randomGet();
							var card2 = trigger.player.getCards("e").randomGet();
							var list = [];
							if (card1) list.push(card1);
							if (card2) list.push(card2);
							if (list.length) player.gain(list, trigger.player, "giveAuto", "bySelf");
							break;
						}
					}
					("step 2");
					game.delay();
				},
			},
			disable: {
				mod: {
					playerEnabled: function (card, player, target) {
						if (card.name == "sha" && player.getStorage("old_xionghuo_disable").includes(target)) return false;
					},
				},
				charlotte: true,
				onremove: true,
				mark: true,
				marktext: "凶镬 禁止用杀",
				intro: { content: "不能对$使用【杀】" },
			},
			low: {
				mod: {
					maxHandcard: function (player, num) {
						return num - player.countMark("old_xionghuo_low");
					},
				},
				charlotte: true,
				onremove: true,
				mark: true,
				marktext: "凶镬 减手牌上限",
				intro: { content: "手牌上限-#" },
			},
		},
	};
	//==========旧徐荣 凶镬==========//
	//==========旧徐荣 杀绝==========//
	lib.skill.old_shajue = {
		audio: "xinfu_shajue",
		trigger: { global: "dying" },
		filter: function (event, player) {
			return event.player != player;
		},
		forced: true,
		content: function () {
			player.addMark("old_xionghuo", 1);
			if (trigger.player.hp < 0 && get.itemtype(trigger.parent.cards) == "cards" && trigger.parent.cards.some(card => get.position(card, true) == "o")) {
				player.gain(
					trigger.parent.cards.filter(card => get.position(card, true) == "o"),
					"gain2"
				);
			}
		},
		ai: {
			combo: "old_xionghuo",
		},
	};
	//==========旧徐荣 杀绝==========//
	//==========手杀孙邵 定仪==========//
	lib.skill.mjdingyi = {
		audio: 2,
		trigger: {
			global: "phaseBefore",
			player: "enterGame",
		},
		forced: true,
		locked: false,
		filter: function (event, player) {
			return event.name != "phase" || game.phaseNumber == 0;
		},
		logTarget: function () {
			return game.players;
		},
		content: function () {
			"step 0";
			var list = [];
			for (var i = 0; i < 4; i++) list.push(lib.skill["mjdingyi_" + i].title);
			player
				.chooseControl()
				.set("choiceList", list)
				.set("prompt", "定仪：请选择一个全局效果")
				.set("ai", function (target) {
					var list1 = player.getEnemies().length;
					var list2 = game.players.length - list1;
					if (list2 - list1 > 1) return 0;
					if (game.players.length < 6) return 2;
					return 3;
				});
			("step 1");
			if (typeof result.index == "number") {
				var skill = "mjdingyi_" + result.index;
				game.log(player, "选择了", "#g" + lib.skill[skill].title);
				for (var i of game.players) i.addSkill(skill);
				game.delayx();
			}
		},
		subSkill: {
			0: {
				title: "摸牌阶段的额定摸牌数+1",
				charlotte: true,
				mark: true,
				marktext: "定仪 额外摸牌",
				trigger: {
					player: "phaseDrawBegin",
				},
				forced: true,
				filter: function (event, player) {
					return !event.numFixed;
				},
				content: function () {
					trigger.num += (player.storage.mjdingyi_plus || 0) + 1;
				},
				intro: {
					content: function (storage, player) {
						return "摸牌阶段的额定摸牌数+" + 1 * ((player.storage.mjdingyi_plus || 0) + 1);
					},
				},
			},
			1: {
				title: "手牌上限+2",
				charlotte: true,
				mark: true,
				marktext: "定仪 手牌上限",
				mod: {
					maxHandcard: function (player, num) {
						return num + 2 * ((player.storage.mjdingyi_plus || 0) + 1);
					},
				},
				intro: {
					content: function (storage, player) {
						return "手牌上限+" + 2 * ((player.storage.mjdingyi_plus || 0) + 1);
					},
				},
			},
			2: {
				title: "攻击范围+1",
				charlotte: true,
				mark: true,
				marktext: "定仪 攻击范围",
				mod: {
					attackRange: function (player, num) {
						return num + ((player.storage.mjdingyi_plus || 0) + 1);
					},
				},
				intro: {
					content: function (storage, player) {
						return "攻击范围+" + ((player.storage.mjdingyi_plus || 0) + 1);
					},
				},
			},
			3: {
				title: "脱离濒死状态后回复1点体力",
				charlotte: true,
				mark: true,
				marktext: "定仪 额外回复",
				trigger: {
					player: "dyingAfter",
				},
				forced: true,
				filter: function (event, player) {
					return player.isDamaged();
				},
				content: function () {
					player.recover((player.storage.mjdingyi_plus || 0) + 1);
				},
				intro: {
					content: function (storage, player) {
						return "脱离濒死状态后回复" + ((player.storage.mjdingyi_plus || 0) + 1) + "点体力";
					},
				},
			},
		},
	};
	//==========手杀孙邵 定仪==========//
	//==========手杀孙邵 罪辞==========//
	lib.skill.mjzuici = {
		audio: 2,
		trigger: {
			player: "damageEnd",
		},
		filter: function (event, player) {
			if (!event.source || !event.source.isIn()) return false;
			for (var i = 0; i < 4; i++) {
				if (event.source.hasSkill("mjdingyi_" + i)) return true;
			}
			return false;
		},
		logTarget: "source",
		check: () => false,
		content: function () {
			"step 0";
			var target = trigger.source;
			event.target = target;
			for (var i = 0; i < 4; i++) {
				if (target.hasSkill("mjdingyi_" + i)) target.removeSkill("mjdingyi_" + i);
				if (target.hasSkill("fanbei")) target.removeSkill("fanbei");
			}
			("step 1");
			var list = get.zhinangs();
			if (list.length) {
				player.chooseButton(["选择要令" + get.translation(target) + "获得的智囊", [list, "vcard"]], true);
			} else event.finish();
			("step 2");
			if (result.bool) {
				var card = get.cardPile2(function (card) {
					return card.name == result.links[0][2];
				});
				if (card) target.gain(card, "gain2");
			}
		},
	};
	//==========手杀孙邵 罪辞==========//
	//==========手杀孙邵 辅弼==========//
	lib.skill.mjfubi = {
		audio: 2,
		enable: "phaseUse",
		filter: function (event, player) {
			if (player.hasSkill("mjfubi_round")) return false;
			return game.hasPlayer(function (current) {
				for (var i = 0; i < 4; i++) {
					if (current.hasSkill("mjdingyi_" + i)) return true;
				}
			});
		},
		filterCard: true,
		selectCard: [0, 1],
		filterTarget: function (card, player, target) {
			if (ui.selected.cards.length) {
				for (var i = 0; i < 4; i++) {
					if (target.hasSkill("mjdingyi_" + i)) return true;
				}
			}
			var num = 0;
			for (var i = 0; i < 4; i++) {
				if (target.hasSkill("mjdingyi_" + i)) return true;
			}
			return num > 1 && num < 4;
		},
		check: () => false,
		position: "he",
		content: function () {
			"step 0";
			player.addTempSkill("mjfubi_round", "roundStart");
			if (cards.length) {
				player.addSkill("mjfubi_clear");
				player.markAuto("mjfubi_clear", [target]);
				target.addMark("mjdingyi_plus", 1, false);
				target.addSkill("fanbei");
				game.log(target, "的", "#g【定仪】", "效果翻倍");
				event.finish();
				return;
			}
			var list = [],
				nums = [];
			for (var i = 0; i < 4; i++) {
				if (!target.hasSkill("mjdingyi_" + i)) {
					list.push(lib.skill["mjdingyi_" + i].title);
					nums.push(i);
				}
			}
			if (list.length) {
				event.nums = nums;
				player
					.chooseControl()
					.set("choiceList", list)
					.set("prompt", "辅弼：请选择为" + get.translation(target) + "更换的〖定仪〗效果")
					.set("ai", function () {
						var player = _status.event.player,
							target = _status.event.getParent().target;
						if (get.attitude(player, target) > 0 && !target.hasSkill("mjdingyi_0")) return 0;
						return _status.event.getParent().nums.length - 1;
					});
			} else event.finish();
			("step 1");
			for (var i = 0; i < 4; i++) {
				if (target.hasSkill("mjdingyi_" + i)) target.removeSkill("mjdingyi_" + i);
			}
			target.addSkill("mjdingyi_" + event.nums[result.index]);
			game.log(target, "的效果被改为", "#g" + lib.skill["mjdingyi_" + event.nums[result.index]].title);
		},
		ai: {
			order: 10,
			expose: 0,
			result: {
				target: function (player, target) {
					if (target.hasSkill("mjdingyi_0")) return -1;
					return 2;
				},
			},
		},
		subSkill: {
			round: {},
			clear: {
				trigger: {
					player: ["phaseBegin", "dieBegin"],
				},
				forced: true,
				popup: false,
				charlotte: true,
				content: function () {
					while (player.storage.mjfubi_clear && player.storage.mjfubi_clear.length) {
						var target = player.storage.mjfubi_clear.shift();
						if (target.hasMark("mjdingyi_plus")) target.removeMark("mjdingyi_plus", 1, false);
						if (target.hasSkill("fanbei")) target.removeSkill("fanbei");
					}
					delete player.storage.mjfubi_clear;
					player.removeSkill("mjfubi_clear");
				},
			},
		},
	};
	//翻倍标记
	lib.skill.fanbei = {
		mark: true,
		marktext: "定仪 翻倍",
		intro: {
			name: "翻倍",
			content: "mark",
		},
	};
	//==========手杀孙邵 辅弼==========//
	//==========陆抗 决堰==========//
	lib.skill.drlt_jueyan1 = {
		mod: {
			cardUsable: function (card, player, num) {
				if (card.name == "sha") return num + 3;
			},
		},
		mark: true,
		marktext: "杀的次数+3",
		intro: {
			name: "决堰 - 武器",
			content: "本回合内可以多使用三张【杀】",
		},
	};
	lib.skill.drlt_jueyan2 = {
		mod: {
			targetInRange: function (card, player, target, now) {
				return true;
			},
		},
		mark: true,
		marktext: "无限距离",
		intro: {
			name: "决堰 - 坐骑",
			content: "本回合内使用牌没有距离限制",
		},
	};
	lib.skill.drlt_jueyan3 = {
		mod: {
			maxHandcard: function (player, num) {
				return num + 3;
			},
		},
		mark: true,
		marktext: "手牌上限+3",
		intro: {
			name: "决堰 - 防具",
			content: "本回合内手牌上限+3",
		},
	};
	//==========陆抗 决堰==========//
	//==========郝昭 镇骨==========//
	lib.skill.drlt_zhenggu_mark = {
		init: function (player, skill) {
			if (!player.storage[skill]) player.storage[skill] = [];
		},
		marktext: "镇骨",
		intro: {
			name: "镇骨",
			content: "已成为$〖镇骨〗的目标",
		},
	};
	//==========郝昭 镇骨==========//
	//==========陈琳 笔伐==========//
	lib.skill.bifa2 = {
		trigger: {
			player: "phaseZhunbeiBegin",
		},
		forced: true,
		charlotte: true,
		audio: false,
		filter: function (event, player) {
			return player.storage.bifa2 && player.getExpansions("bifa2").includes(player.storage.bifa2[0]);
		},
		content: function () {
			"step 0";
			if (player.storage.bifa2[1].isAlive() && player.countCards("h")) {
				player
					.chooseCard(get.translation(player.storage.bifa2[1]) + "的笔伐牌为：", function (card) {
						return get.type(card, "trick") == _status.event.type;
					})
					.set("ai", function (card) {
						return 8 - get.value(card);
					})
					.set("type", get.type(player.storage.bifa2[0], "trick"))
					.set("promptx", [[player.storage.bifa2[0]], "请交给其一张与此牌类别相同的手牌，否则失去1点体力"]);
			} else {
				event.directfalse = true;
			}
			("step 1");
			if (result.bool && !event.directfalse) {
				player.storage.bifa2[1].gain(result.cards, player, "giveAuto");
				player.gain(player.storage.bifa2[0], "draw");
			} else {
				player.loseHp();
			}
			("step 2");
			player.removeSkill("bifa2");
		},
		marktext: "笔伐",
		intro: {
			markcount: 1,
			name: "笔伐",
			content: "已成为〖笔伐〗的目标",
		},
		onremove: function (player, skill) {
			var cards = player.getExpansions(skill);
			if (cards.length) player.loseToDiscardpile(cards);
			delete player.storage[skill];
		},
	};
	//==========陈琳 笔伐==========//
	/*神诸葛亮 三件套*/
	lib.translate.qixing_bg = "七星";
	lib.translate.dawu2_bg = "大雾";
	lib.translate.kuangfeng2_bg = "狂风";
	//刘封
	lib.translate.xiansi_bg = "陷嗣";
	//嵇康
	lib.translate.juexiang_club_bg = "绝响";
	//==========刘琦 问计==========//
	lib.skill.rewenji = {
		audio: "spwenji",
		trigger: {
			player: "phaseUseBegin",
		},
		direct: true,
		filter: function (event, player) {
			return game.hasPlayer(function (current) {
				return current != player && current.countCards("he");
			});
		},
		content: function () {
			"step 0";
			player
				.chooseTarget(get.prompt2("rewenji"), function (card, player, target) {
					return target != player && target.countCards("he");
				})
				.set("ai", function (target) {
					var att = get.attitude(_status.event.player, target);
					if (att > 0) return Math.sqrt(att) / 10;
					return 5 - att;
				});
			("step 1");
			if (result.bool) {
				var target = result.targets[0];
				event.target = target;
				player.logSkill("rewenji", target);
				target.chooseCard("he", true, "问计：将一张牌交给" + get.translation(player));
			} else {
				event.finish();
			}
			("step 2");
			if (result.bool) {
				player.addTempSkill("rewenji_respond");
				player.storage.rewenji_respond = get.type2(result.cards[0], target);
				event.target.give(result.cards, player, true);
				var cc = get.translation(result.cards[0].name);
				player.storage.rewenji_mark = "";
				player.addTempSkill("rewenji_mark");
				player.markSkill("rewenji_mark", "", "问计 " + cc);
			}
		},
		subSkill: {
			respond: {
				onremove: true,
				trigger: {
					player: "useCard",
				},
				forced: true,
				charlotte: true,
				audio: "spwenji",
				filter: function (event, player) {
					return get.type2(event.card) == player.storage.rewenji_respond;
				},
				content: function () {
					trigger.directHit.addArray(
						game.filterPlayer(function (current) {
							return current != player;
						})
					);
				},
				ai: {
					directHit_ai: true,
					skillTagFilter: function (player, tag, arg) {
						return get.type2(arg.card) == player.storage.rewenji_respond;
					},
				},
				sub: true,
			},
			mark: {
				onremove: function (player) {
					delete player.storage.rewenji_mark;
					player.removeMark("rewenji_mark");
				},
				intro: {},
				sub: true,
			},
		},
	};
	//==========刘琦 问计==========//
	//==========十周年王朗 鼓舌==========//
	lib.skill.regushe = {
		audio: "gushe",
		enable: "phaseUse",
		filterTarget: function (card, player, target) {
			return player.canCompare(target);
		},
		selectTarget: [1, 3],
		filter: function (event, player) {
			return player.countMark("regushe") + player.countMark("regushe2") < 7 && player.countCards("h") > 0;
		},
		multitarget: true,
		multiline: true,
		content: function () {
			player.addTempSkill("regushe2");
			player.chooseToCompare(targets).callback = lib.skill.regushe.callback;
			player.unmarkSkill("regushe_mark2");
			var mark2 = 7 - (player.countMark("regushe") + player.countMark("regushe2"));
			if (mark2 <= 0) {
				var mark2 = 0;
			}
			player.storage.regushe_mark2 = "";
			player.addTempSkill("regushe_mark2");
			player.markSkill("regushe_mark2", "", "鼓舌可用: " + mark2);
		},
		marktext: "饶舌",
		intro: {
			name: "饶舌",
			content: "mark",
		},
		callback: function () {
			"step 0";
			if (event.winner !== player) {
				target.chat(lib.skill.gushe.chat[player.countMark("regushe")]);
				game.delay();
				player.addMark("regushe", 1);
				if (player.countMark("regushe") >= 7) {
					player.die();
				}
			} else player.addMark("regushe2", 1, false);
			("step 1");
			if (event.winner !== player) {
				target
					.chooseToDiscard("he", "弃置一张牌，或令" + get.translation(player) + "摸一张牌")
					.set("ai", function (card) {
						if (_status.event.goon) return 6 - get.value(card);
						return 0;
					})
					.set("goon", get.attitude(target, player) < 0);
			} else {
				event.goto(3);
			}
			player.unmarkSkill("regushe_mark2");
			var mark2 = 7 - (player.countMark("regushe") + player.countMark("regushe2"));
			if (mark2 <= 0) {
				var mark2 = 0;
			}
			player.storage.regushe_mark2 = "";
			player.addTempSkill("regushe_mark2");
			player.markSkill("regushe_mark2", "", "鼓舌可用: " + mark2);
			("step 2");
			if (!result.bool) player.draw();
			("step 3");
			if (event.winner !== target) {
				player.chooseToDiscard("he", "弃置一张牌，或摸一张牌").set("ai", function () {
					return -1;
				});
			} else {
				event.finish();
			}
			("step 4");
			if (!result.bool) player.draw();
		},
		ai: {
			order: 7,
			result: {
				target: function (player, target) {
					var num = ui.selected.targets.length + 1;
					if (num + player.countMark("regushe") <= 6) return -1;
					var hs = player.getCards("h");
					for (var i = 0; i < hs.length; i++) {
						if (get.value(hs[i]) <= 6) {
							switch (hs[i].number) {
								case 13:
									return -1;
								case 12:
									if (player.countMark("regushe") + num <= 8) return -1;
									break;
								case 11:
									if (player.countMark("regushe") + num <= 7) return -1;
									break;
								default:
									if (hs[i].number > 5 && player.countMark("regushe") + num <= 6) return -1;
							}
						}
					}
					return 0;
				},
			},
		},
		subSkill: {
			mark: {
				onremove: function (player) {
					delete player.storage.rewenji_mark;
					player.removeMark("regushe_mark");
				},
				intro: {},
				sub: true,
			},
			mark2: {
				intro: {},
				sub: true,
			},
		},
	};
	//==========十周年王朗 鼓舌==========//
	//==========ol孙鲁育 魅步==========//
	lib.skill.new_meibu = {
		audio: "meibu",
		trigger: {
			global: "phaseUseBegin",
		},
		filter: function (event, player) {
			return event.player != player && event.player.isIn() && player.countCards("he") > 0 && event.player.inRange(player);
		},
		direct: true,
		derivation: ["new_zhixi"],
		checkx: function (event, player) {
			if (get.attitude(player, event.player) >= 0) return false;
			var e2 = player.getEquip(2);
			if (e2) {
				if (e2.name == "tengjia" || e2.name == "rewrite_tengjia") return true;
				if (e2.name == "bagua" || e2.name == "rewrite_bagua") return true;
			}
			return event.player.countCards("h") > event.player.hp;
		},
		content: function () {
			"step 0";
			var check = lib.skill.new_meibu.checkx(trigger, player);
			player
				.chooseToDiscard(get.prompt2("new_meibu", trigger.player), "he")
				.set("ai", function (card) {
					if (_status.event.check) return 6 - get.value(card);
					return 0;
				})
				.set("check", check)
				.set("logSkill", ["new_meibu", trigger.player]);
			("step 1");
			if (result.bool) {
				var target = trigger.player;
				var card = result.cards[0];
				player.line(target, "green");
				target.addTempSkills("new_zhixi", "phaseUseAfter");
				target.addTempSkill("new_zhixi_recover", "phaseUseEnd");
				if (card.name != "sha" && !(get.type(card, "trick") == "trick" && get.color(card) == "black")) {
					target.addTempSkill("new_meibu_range", "phaseUseAfter");
					target.markAuto("new_meibu_range", player);
				}
				/*target.markSkillCharacter("new_meibu", player, "魅步", "锁定技，出牌阶段，你至多可使用X张牌，你使用了锦囊牌后不能再使用牌（X为你的体力值）。");*/
				var mark = target.hp - target.countMark("new_zhixi");
				player.storage.new_zhixi_mark = "";
				target.addTempSkill("new_zhixi_mark");
				target.markSkill("new_zhixi_mark", "", "止息 " + mark);
			}
		},
		ai: {
			expose: 0.2,
		},
		subSkill: {
			range: {
				onremove: true,
				charlotte: true,
				mod: {
					globalFrom: function (from, to, num) {
						if (from.getStorage("new_meibu_range").includes(to)) {
							return -Infinity;
						}
					},
				},
				sub: true,
			},
		},
	};
	//==========ol孙鲁育 魅步==========//
	//==========孙鲁育 止息==========//
	lib.skill.new_zhixi = {
		mod: {
			cardEnabled: function (card, player) {
				if (player.storage.new_zhixi2 || player.countMark("new_zhixi") >= player.hp) return false;
			},
			cardUsable: function (card, player) {
				if (player.storage.new_zhixi2 || player.countMark("new_zhixi") >= player.hp) return false;
			},
			cardSavable: function (card, player) {
				if (player.storage.new_zhixi2 || player.countMark("new_zhixi") >= player.hp) return false;
			},
		},
		trigger: {
			player: "useCard1",
		},
		forced: true,
		popup: false,
		firstDo: true,
		init: function (player, skill) {
			player.storage[skill] = 0;
			var evt = _status.event.getParent("phaseUse");
			if (evt && evt.player == player) {
				player.getHistory("useCard", function (evtx) {
					if (evtx.getParent("phaseUse") == evt) {
						player.storage[skill]++;
						if (get.type2(evtx.card) == "trick") player.storage.new_zhixi2 = true;
					}
				});
			}
		},
		onremove: function (player) {
			player.unmarkSkill("new_meibu");
			player.unmarkSkill("new_zhixi_mark");
			player.unmarkSkill("new_zhixi_mark2");
			delete player.storage.new_zhixi;
			delete player.storage.new_zhixi2;
		},
		content: function () {
			player.addMark("new_zhixi", 1, false);
			if (get.type2(trigger.card) == "trick") {
				player.storage.new_zhixi2 = true;
				player.addMark("new_zhixi_mark2", 1, false);
			}
			("step 1");
			player.unmarkSkill("new_zhixi_mark");
			var mark = player.hp - player.countMark("new_zhixi");
			player.storage.new_zhixi_mark = "";
			player.addTempSkill("new_zhixi_mark");
			player.markSkill("new_zhixi_mark", "", "止息 " + mark);
		},
		subSkill: {
			mark: true,
			mark: {
				intro: {},
				sub: true,
			},
			mark2: {
				marktext: "止息 锦",
				mark: true,
				intro: {
					name: "止息",
					content: "你使用过锦囊牌，不能再用牌啦",
				},
				sub: true,
			},
		},
		ai: {
			presha: true,
			pretao: true,
			neg: true,
			nokeep: true,
		},
	};
	lib.skill.new_zhixi_recover = {
		trigger: {
			player: "changeHp",
		},
		forced: true,
		content: function () {
			if (player.hp > player.countMark("new_zhixi")) {
				player.unmarkSkill("new_zhixi_mark");
			}
			var mark = player.hp - player.countMark("new_zhixi");
			player.storage.new_zhixi_mark = "";
			player.addTempSkill("new_zhixi_mark");
			player.markSkill("new_zhixi_mark", "", "止息 " + mark);
		},
	};
	//==========孙鲁育 止息==========//
	//==========神太史慈 神著==========//
	lib.skill.shenzhu = {
		audio: 2,
		trigger: {
			player: "useCardAfter",
		},
		forced: true,
		filter: function (event, player) {
			return event.card.name == "sha" && event.card.isCard && event.cards.length == 1;
		},
		content: function () {
			"step 0";
			player
				.chooseControl()
				.set("choiceList", ["摸一张牌，且本回合使用【杀】的次数上限+1", "摸三张牌，且本回合不能再使用【杀】"])
				.set("ai", () => (_status.event.player.hasSha() ? 0 : 1));
			("step 1");
			if (result.index == 0) {
				player.draw();
				player.addTempSkill("shenzhu_more");
				player.addMark("shenzhu_more", 1, false);
			} else {
				player.draw(3);
				player.addTempSkill("shenzhu_less");
			}
		},
		subSkill: {
			more: {
				charlotte: true,
				onremove: true,
				mod: {
					cardUsable: function (card, player, num) {
						if (card.name == "sha") return num + player.countMark("shenzhu_more");
					},
				},
				sub: true,
			},
			less: {
				mark: true,
				marktext: "神著 不能出杀",
				intro: {
					name: "不能出杀",
					content: "mark",
				},
				charlotte: true,
				mod: {
					cardEnabled: function (card) {
						if (card.name == "sha") return false;
					},
				},
				sub: true,
			},
		},
	};
	//==========神太史慈 神著==========//
	//==========十周年留赞 奋音==========//
	lib.skill.refenyin = {
		audio: 2,
		trigger: {
			global: ["loseAfter", "cardsDiscardAfter"],
		},
		forced: true,
		filter: function (event, player) {
			if (player != _status.currentPhase) return false;
			if (event.name == "lose" && event.position != ui.discardPile) return false;
			var list = [];
			var num = event.cards.length;
			for (var i = 0; i < event.cards.length; i++) {
				var card = event.cards[i];
				list.add(get.suit(card, event.cards2 && event.cards2.includes(card) ? event.player : false));
			}
			game.getGlobalHistory(
				"cardMove",
				function (evt) {
					if (evt == event || (evt.name != "lose" && evt.name != "cardsDiscard")) return false;
					if (evt.name == "lose" && evt.position != ui.discardPile) return false;
					num += evt.cards.length;
					for (var i = 0; i < evt.cards.length; i++) {
						var card = evt.cards[i];
						list.remove(get.suit(card, evt.cards2 && evt.cards2.includes(card) ? evt.player : false));
					}
				},
				event
			);
			player.storage.refenyin_mark2 = num;
			return list.length > 0;
		},
		content: function () {
			var list = [];
			var list2 = [];
			for (var i = 0; i < trigger.cards.length; i++) {
				var card = trigger.cards[i];
				var suit = get.suit(card, trigger.cards2 && trigger.cards2.includes(card) ? trigger.player : false);
				list.add(suit);
				list2.add(suit);
			}
			game.getGlobalHistory(
				"cardMove",
				function (evt) {
					if (evt == trigger || (evt.name != "lose" && evt.name != "cardsDiscard")) return false;
					if (evt.name == "lose" && evt.position != ui.discardPile) return false;
					for (var i = 0; i < evt.cards.length; i++) {
						var card = evt.cards[i];
						var suit = get.suit(card, evt.cards2 && evt.cards2.includes(card) ? evt.player : false);
						list.remove(suit);
						list2.add(suit);
						player.storage.refenyin_mark1 = suit;
					}
				},
				trigger
			);
			list2.sort();
			player.draw(list.length);
			var str = list2.sortBySuit().join("");
			player.storage.refenyin_mark = "";
			player.addTempSkill("refenyin_mark");
			player.removeMark("refenyin_mark");
			player.addMark("refenyin_mark", str);
		},
		group: ["refenyin_1"],
		subSkill: {
			mark: {
				onremove: function (player) {
					delete player.storage.refenyin_mark;
					delete player.storage.refenyin_mark2;
					player.removeMark("refenyin_mark");
				},
				intro: {
					content: function (s, p) {
						var str = "本回合已经进入过弃牌堆的卡牌的花色：";
						for (var i = 0; i < s.length; i++) {
							str += get.translation(s[i]);
						}
						str += "<br>本回合进入过弃牌堆的牌数：";
						str += p.storage.refenyin_mark2;
						return str;
					},
				},
				sub: true,
			},
		},
	};
	lib.skill.refenyin_1 = {
		trigger: {
			global: ["loseAfter", "cardsDiscardAfter"],
		},
		forced: true,
		//      silent:true,
		filter: function (event, player) {
			if (player == _status.currentPhase) return true;
			return false;
		},
		content: function () {
			if (player.storage.refenyin_mark2 > 0) {
				var mark = player.storage.refenyin_mark2;
				player.storage.refenyin_1_mark = "";
				player.addTempSkill("refenyin_1_mark");
				player.addMark("refenyin_1_mark", mark);
			}
		},
		subSkill: {
			mark: {
				marktext: "奋音弃牌:",
				intro: {
					name: "奋音",
				},
				onremove: function (player) {
					player.unmarkSkill("refenyin_1_mark");
					delete player.storage.refenyin_1_mark;
				},
				sub: true,
			},
		},
	};
	//==========十周年留赞 奋音==========//
	//==========十周年界曹真 司敌==========//
	lib.skill.residi_push = {
		trigger: {
			global: "phaseUseBegin",
		},
		direct: true,
		filter: function (event, player) {
			return event.player != player && player.getExpansions("residi").length > 0;
		},
		content: function () {
			"step 0";
			player.chooseButton([get.prompt("residi", trigger.player), player.getExpansions("residi")]).set("ai", function (button) {
				var player = _status.event.player;
				var target = _status.event.getTrigger().player;
				if (get.attitude(player, target) > -1) return 0;
				var card = button.link;
				var color = get.color(button.link, false);
				var eff = target.countCards("h", function (card) {
					return get.color(card, target) == color && target.hasValueTarget(card);
				});
				if (
					!target.countCards("h", function (card) {
						return get.color(card, target) == color && get.name(card, target) == "sha" && target.hasValueTarget(card);
					})
				)
					eff += 1.5;
				if (
					!target.countCards("h", function (card) {
						return get.color(card, target) == color && get.type2(card, target) == "trick" && target.hasValueTarget(card);
					})
				)
					eff += 1.5;
				return eff - 1;
			});
			("step 1");
			if (result.bool) {
				if (!trigger.residi) trigger.residi = [];
				trigger.residi.push(player);
				var card = result.links[0];
				var target = trigger.player;
				player.logSkill("residi", target);
				player.loseToDiscardpile(card);
				var color = get.color(card, false);
				if (!target.storage.residi2) target.storage.residi2 = [];
				target.storage.residi2.add(color);
				target.addTempSkill("residi2", "phaseUseAfter");
				player.storage.residi_push = color == "red" ? "红色牌" : "黑色牌";
				var cc = player.storage.residi_push;
				target.markSkill("residi2", "", "司敌 " + cc);
				player.addTempSkill("residi3", "phaseUseAfter");
			}
		},
	};
	//==========十周年界曹真 司敌==========//
	//==========诸葛瞻 父荫==========//
	lib.skill.xinfu_fuyin = {
		trigger: {
			target: "useCardToTargeted",
		},
		forced: true,
		audio: 2,
		filter: function (event, player) {
			if (event.player.countCards("h") < player.countCards("h")) return false;
			if (event.card.name != "sha" && event.card.name != "juedou") return false;
			return !game.hasPlayer2(function (current) {
				return (
					current.getHistory("useCard", function (evt) {
						return evt != event.getParent() && evt.card && ["sha", "juedou"].includes(evt.card.name) && evt.targets.includes(player);
					}).length > 0
				);
			});
		},
		content: function () {
			trigger.getParent().excluded.add(player);
		},
		group: ["xinfu_fuyin1", "xinfu_fuyin2"],
	};
	lib.skill.xinfu_fuyin1 = {
		trigger: {
			global: "phaseZhunbeiBegin",
		},
		forced: true,
		audio: false,
		content: function () {
			player.addSkill("xinfu_fuyin1_mark");
			player.markSkill("xinfu_fuyin1_mark");
		},
		subSkill: {
			mark: {
				marktext: "父荫",
				mark: true,
				intro: {
					name: "父荫",
				},
				sub: true,
			},
		},
	};
	lib.skill.xinfu_fuyin2 = {
		trigger: {
			target: "useCardToTargeted",
		},
		filter: function (event, player) {
			if (event.card.name == "juedou" || event.card.name == "sha") return true;
		},
		forced: true,
		audio: false,
		content: function () {
			player.unmarkSkill("xinfu_fuyin1_mark");
		},
	};
	//==========诸葛瞻 父荫==========//
	//==========十周年朱灵 战意==========//
	lib.skill.dczhanyi = {
		audio: 2,
		trigger: {
			player: "phaseUseBegin",
		},
		direct: true,
		filter: function (event, player) {
			var list = ["basic", "trick", "equip"];
			var list2 = [];
			var hs = player.getCards("he");
			for (var card of hs) {
				var type = get.type2(card, player);
				if (list.includes(type)) {
					var bool = lib.filter.cardDiscardable(card, player, "dczhanyi");
					if (bool) list2.add(type);
					else {
						list.remove(type);
						list2.remove(type);
					}
				}
			}
			return list2.length > 0;
		},
		content: function () {
			"step 0";
			var list = ["basic", "trick", "equip"];
			var list2 = [];
			var hs = player.getCards("he");
			for (var card of hs) {
				var type = get.type2(card, player);
				if (list.includes(type)) {
					var bool = lib.filter.cardDiscardable(card, player, "dczhanyi");
					if (bool) list2.add(type);
					else {
						list.remove(type);
						list2.remove(type);
					}
				}
			}
			player
				.chooseControl(list2, "cancel2")
				.set("prompt", get.prompt("dczhanyi"))
				.set("prompt2", "弃置一种类型的所有牌")
				.set("ai", function () {
					var player = _status.event.player;
					var getval = function (control) {
						if (control == "cancel2") return 0;
						var hs = player.getCards("h"),
							eff = 0;
						var es = player.getCards("e");
						var ss = player.getCards("s");
						var sha = player.getCardUsable({
							name: "sha",
						});
						for (var i of hs) {
							var type = get.type2(i);
							if (type == control) {
								eff -= get.value(i, player);
							} else {
								switch (type) {
									case "basic":
										if (sha > 0 && get.name(card) == "sha") {
											sha--;
											var add = 3;
											if (!player.hasValueTarget(card) && player.hasValueTarget(card, false)) add += player.getUseValue(card, false);
											eff += add;
										}
										break;
									case "trick":
										if (player.hasValueTarget(card)) eff += 6;
										break;
									case "equip":
										if (
											player.hasValueTarget({
												name: "guohe_copy2",
											})
										)
											eff += player.getUseValue({
												name: "guohe_copy2",
											});
										break;
								}
							}
						}
						if (control == "equip") {
							for (var i of es) eff -= get.value(i, player);
						} else {
							for (var i of ss) {
								var type = get.type2(i);
								if (type == control) continue;
								switch (type) {
									case "basic":
										if (sha > 0 && get.name(card) == "sha") {
											sha--;
											var add = 3;
											if (!player.hasValueTarget(card) && player.hasValueTarget(card, false)) add += player.getUseValue(card, false);
											eff += add;
										}
										break;
									case "trick":
										if (player.hasValueTarget(card)) eff += 6;
										break;
									case "equip":
										if (
											player.hasValueTarget({
												name: "guohe_copy2",
											})
										)
											eff += player.getUseValue({
												name: "guohe_copy2",
											});
										break;
								}
							}
						}
						return eff;
					};
					var controls = _status.event.controls.slice(0);
					var eff = 0,
						current = "cancel2";
					for (var i of controls) {
						var effx = getval(i);
						if (effx > eff) {
							eff = effx;
							current = i;
						}
					}
					return current;
				});
			("step 1");
			var type = result.control;
			if (type != "cancel2") {
				event.type = type;
				var cards = player.getCards("he", function (card) {
					return get.type2(card, player) == type;
				});
				if (cards.length) {
					player.logSkill("dczhanyi");
					player.discard(cards);
				} else event.finish();
			} else event.finish();
			("step 2");
			var list = ["basic", "trick", "equip"];
			for (var i of list) {
				if (i != event.type) player.addTempSkill("dczhanyi_" + i);
			}
		},
		subSkill: {
			basic: {
				charlotte: true,
				marktext: "战意 基本牌",
				mark: true,
				intro: {
					content: "使用基本牌无距离限制，且伤害值和回复值基数+1",
				},
				trigger: {
					source: ["damageBegin1", "recoverBegin"],
				},
				forced: true,
				filter: function (event, player) {
					var evt = event.getParent();
					return evt.type == "card" && get.type(evt.card, false) == "basic";
				},
				logTarget: "player",
				content: function () {
					trigger.num++;
				},
				mod: {
					targetInRange: function (card) {
						if (get.type(card) == "basic") return true;
					},
				},
				ai: {
					damageBonus: true,
				},
				sub: true,
			},
			trick: {
				charlotte: true,
				marktext: "战意 锦囊牌",
				mark: true,
				intro: {
					content: "使用锦囊牌时摸一张牌，且锦囊牌不计入本回合的手牌上限",
				},
				trigger: {
					player: "useCard",
				},
				forced: true,
				filter: function (event, player) {
					return get.type2(event.card) == "trick";
				},
				content: function () {
					player.draw();
				},
				mod: {
					ignoredHandcard: function (card, player) {
						if (get.type2(card, player) == "trick") return true;
					},
					cardDiscardable: function (card, player, name) {
						if (name == "phaseDiscard" && get.type2(card, player) == "trick") return false;
					},
				},
				sub: true,
			},
			equip: {
				charlotte: true,
				marktext: "战意 装备牌",
				mark: true,
				intro: {
					content: "使用装备牌时，可弃置一名其他角色的一张牌",
				},
				trigger: {
					player: "useCard",
				},
				direct: true,
				filter: function (event, player) {
					return get.type(event.card) == "equip" && game.hasPlayer(target => target != player && target.countDiscardableCards(player, "he") > 0);
				},
				content: function () {
					"step 0";
					player
						.chooseTarget("战意：是否弃置一名其他角色的一张牌？", function (card, player, target) {
							return target != player && target.countDiscardableCards(player, "he") > 0;
						})
						.set("ai", function (target) {
							var player = _status.event.player;
							return get.effect(
								target,
								{
									name: "guohe_copy2",
								},
								player,
								player
							);
						});
					("step 1");
					if (result.bool) {
						var target = result.targets[0];
						player.logSkill("dczhanyi_equip", target);
						player.discardPlayerCard(target, "he", true);
					}
				},
				sub: true,
			},
		},
	};
	//==========十周年十周年朱灵 战意==========//
	//==========界伏皇后 惶恐==========//
	lib.skill.rezhuikong = {
		audio: 2,
		trigger: {
			global: "phaseZhunbeiBegin",
		},
		check: function (event, player) {
			if (get.attitude(player, event.player) < -2) {
				var cards = player.getCards("h");
				if (cards.length > player.hp) return true;
				for (var i = 0; i < cards.length; i++) {
					var useful = get.useful(cards[i]);
					if (useful < 5) return true;
					if (get.number(cards[i]) > 7 && useful < 7) return true;
				}
			}
			return false;
		},
		logTarget: "player",
		filter: function (event, player) {
			return player.hp < player.maxHp && player.canCompare(event.player);
		},
		content: function () {
			"step 0";
			player.chooseToCompare(trigger.player).set(
				"small",
				player.hp > 1 &&
				get.effect(
					player,
					{
						name: "sha",
					},
					trigger.player,
					player
				) > 0 &&
				Math.random() < 0.9
			);
			("step 1");
			if (result.bool) {
				trigger.player.addTempSkill("zishou2");
				trigger.player.addTempSkill("rezhuikong_makr");
				event.finish();
			} else if (result.target && get.position(result.target) == "d") player.gain(result.target, "gain2", "log");
			("step 2");
			var card = {
				name: "sha",
				isCard: true,
			};
			if (trigger.player.canUse(card, player, false)) trigger.player.useCard(card, player, false);
		},
		subSkill: {
			makr: {
				mark: true,
				marktext: "惶恐",
				intro: {
					name: "你很害怕",
					content: "mark",
				},
			},
		},
	};
	//==========十周年界伏皇后 惶恐==========//
	//==========陈到 往烈==========//
	lib.skill.drlt_wanglie2 = {
		mark: true,
		marktext: "往烈",
		intro: {
			name: "不能用牌啦",
			content: "mark",
		},
		mod: {
			cardEnabled: function (card, player) {
				return false;
			},
		},
	};
	//==========陈到 往烈==========//
	//==========杨修 鸡肋==========//
	lib.skill.jilei = {
		trigger: {
			player: "damageEnd",
		},
		audio: 2,
		direct: true,
		filter: function (event) {
			return event.source && event.source.isIn();
		},
		content: function () {
			"step 0";
			player
				.chooseControl("basic", "trick", "equip", "cancel2", function () {
					var source = _status.event.source;
					if (get.attitude(_status.event.player, source) > 0) return "cancel2";
					var list = ["basic", "trick", "equip"].filter(function (name) {
						return !source.storage.jilei2 || !source.storage.jilei2.includes(name);
					});
					if (!list.length) return "cancel2";
					if (
						list.includes("trick") &&
						source.countCards("h", function (card) {
							return get.type(card, source) == "trick" && source.hasValueTarget(card);
						}) > 1
					)
						return "trick";
					return list[0];
				})
				.set("prompt", get.prompt2("jilei", trigger.source))
				.set("source", trigger.source);
			("step 1");
			if (result.control != "cancel2") {
				player.logSkill("jilei", trigger.source);
				player.popup(get.translation(result.control) + "牌");
				trigger.source.addTempSkill("jilei2", {
					player: "phaseBegin",
				});
				trigger.source.storage.jilei2.add(result.control);
				trigger.source.updateMarks("jilei2");
				if (!trigger.source.storage.jilei3) trigger.source.storage.jilei3 = [];
				var str = "";
				if (result.control == "trick") str = "锦";
				else if (result.control == "basic") str = "基";
				else if (result.control == "equip") str = "装";
				var num = "";
				if (trigger.source.storage.jilei3.indexOf(str) == -1) trigger.source.storage.jilei3 += str;
				if (trigger.source.storage.jilei3.indexOf("基") != -1) num += "基";
				if (trigger.source.storage.jilei3.indexOf("锦") != -1) num += "锦";
				if (trigger.source.storage.jilei3.indexOf("装") != -1) num += "装";
				trigger.source.addTempSkill("jilei2_mark", {
					player: "phaseBegin",
				});
				trigger.source.storage.jilei2_mark = "";
				trigger.source.addMark("jilei2_mark", num);
			}
		},
		ai: {
			maixie_defend: true,
			threaten: 0.7,
		},
	};
	lib.skill.jilei2 = {
		unique: true,
		charlotte: true,
		/*  intro:{
							  content:function(storage){
								  return '不能使用、打出或弃置'+get.translation(storage)+'牌';
							  },
						  },*/
		init: function (player, skill) {
			if (!player.storage[skill]) player.storage[skill] = [];
		},
		sourceSkill: "jilei",
		onremove: function (player) {
			player.unmarkSkill("jilei2_mark");
			delete player.storage.jilei2_mark;
			delete player.storage.jilei2;
			delete player.storage.jilei3;
			delete player.storage.gzjilei3;
		},
		/*  mark:true,*/
		/*onremove:true,*/
		mod: {
			cardDiscardable: function (card, player) {
				if (player.storage.jilei2.includes(get.type(card, "trick"))) return false;
			},
			cardEnabled: function (card, player) {
				if (player.storage.jilei2.includes(get.type(card, "trick"))) return false;
			},
			cardRespondable: function (card, player) {
				if (player.storage.jilei2.includes(get.type(card, "trick"))) return false;
			},
			cardSavable: function (card, player) {
				if (player.storage.jilei2.includes(get.type(card, "trick"))) return false;
			},
		},
		subSkill: {
			mark: {
				mark: true,
				intro: {},
				sub: true,
			},
		},
	};
	lib.skill.gzjilei = {
		inherit: "jilei",
		content: function () {
			"step 0";
			player
				.chooseControl("basic", "trick", "equip", "cancel2", function () {
					var source = _status.event.source;
					if (get.attitude(_status.event.player, source) > 0) return "cancel2";
					var list = ["basic", "trick", "equip"].filter(function (name) {
						return !source.storage.jilei2 || !source.storage.jilei2.includes(name);
					});
					if (!list.length) return "cancel2";
					if (
						list.includes("trick") &&
						source.countCards("h", function (card) {
							return get.type(card, source) == "trick" && source.hasValueTarget(card);
						}) > 1
					)
						return "trick";
					return list[0];
				})
				.set("prompt", get.prompt2("jilei", trigger.source))
				.set("source", trigger.source)
				.setHiddenSkill("gzjilei");
			("step 1");
			if (result.control != "cancel2") {
				player.logSkill("gzjilei", trigger.source);
				player.chat(get.translation(result.control) + "牌");
				game.log(player, "声明了", "#y" + get.translation(result.control) + "牌");
				trigger.source.addTempSkill("jilei2", {
					player: "phaseBegin",
				});
				trigger.source.storage.jilei2.add(result.control);
				trigger.source.updateMarks("jilei2");
				game.delayx();
				if (!trigger.source.storage.gzjilei3) trigger.source.storage.gzjilei3 = [];
				var str = "";
				if (result.control == "trick") str = "锦";
				else if (result.control == "basic") str = "基";
				else if (result.control == "equip") str = "装";
				var num = "";
				if (trigger.source.storage.gzjilei3.indexOf(str) == -1) trigger.source.storage.gzjilei3 += str;
				if (trigger.source.storage.gzjilei3.indexOf("基") != -1) num += "基";
				if (trigger.source.storage.gzjilei3.indexOf("锦") != -1) num += "锦";
				if (trigger.source.storage.gzjilei3.indexOf("装") != -1) num += "装";
				trigger.source.addTempSkill("jilei2_mark", {
					player: "phaseBegin",
				});
				trigger.source.storage.jilei2_mark = "";
				trigger.source.addMark("jilei2_mark", num);
			}
		},
		trigger: {
			player: "damageEnd",
		},
		audio: 2,
		direct: true,
		filter: function (event) {
			return event.source && event.source.isIn();
		},
		ai: {
			maixie_defend: true,
			threaten: 0.7,
		},
	};
	//==========杨修 鸡肋==========//
	//==========界黄盖 诈降==========//
	lib.skill.zhaxiang2 = {
		mark: true,
		marktext: "诈降",
		intro: {
			name: "诈降",
			content: "mark",
		},
		mod: {
			targetInRange: function (card, player, target, now) {
				if (card.name == "sha" && get.color(card) == "red") return true;
			},
			cardUsable: function (card, player, num) {
				if (card.name == "sha") return num + player.storage.zhaxiang2;
			},
		},
		onremove: true,
		trigger: {
			player: "useCard",
		},
		forced: true,
		filter: function (event, player) {
			return event.card && event.card.name == "sha" && get.color(event.card) == "red";
		},
		content: function () {
			trigger.directHit.addArray(game.players);
		},
		ai: {
			directHit_ai: true,
			skillTagFilter: function (player, tag, arg) {
				return arg.card.name == "sha" && get.color(arg.card) == "red";
			},
		},
	};
	//==========界黄盖 诈降==========//
	//==========张松 献图==========//
	lib.skill.xiantu = {
		audio: "xiantu1",
		group: "xiantu2",
		trigger: {
			global: "phaseUseBegin",
		},
		filter: function (event, player) {
			return event.player != player;
		},
		logTarget: "player",
		check: function (event, player) {
			if (get.attitude(player, event.player) < 5) return false;
			if (player.maxHp - player.hp >= 2) return false;
			if (player.hp == 1) return false;
			if (player.hp == 2 && player.countCards("h") < 2) return false;
			if (event.player.countCards("h") >= event.player.hp) return false;
			return true;
		},
		content: function () {
			"step 0";
			if (get.mode() !== "identity" || player.identity !== "nei") player.addExpose(0.2);
			player.draw(2);
			player.addTempSkill("xiantu_mark");
			("step 1");
			player.chooseCard(2, "he", true, "交给" + get.translation(trigger.player) + "两张牌").set("ai", function (card) {
				if (ui.selected.cards.length && card.name == ui.selected.cards[0].name) return -1;
				if (get.tag(card, "damage")) return 1;
				if (get.type(card) == "equip") return 1;
				return 0;
			});
			("step 2");
			trigger.player.gain(result.cards, player, "giveAuto");
			trigger.player.addSkill("xiantu4");
			trigger.player.storage.xiantu4.push(player);
		},
		ai: {
			threaten: 1.1,
			expose: 0.3,
		},
		subSkill: {
			mark: {
				mark: true,
				marktext: "献图",
				intro: {},
				sub: true,
			},
		},
	};
	//==========张松 献图==========//
	//==========界张松 献图==========//
	lib.skill.rexiantu = {
		audio: 2,
		trigger: { global: "phaseUseBegin" },
		filter: function (event, player) {
			return event.player != player;
		},
		logTarget: "player",
		check: function (event, player) {
			if (get.attitude(player, event.player) < 5) return false;
			if (player.maxHp - player.hp >= 2) return false;
			if (player.hp == 1) return false;
			if (player.hp == 2 && player.countCards("h") < 2) return false;
			if (event.player.countCards("h") >= event.player.hp) return false;
			return true;
		},
		content: function () {
			"step 0";
			if (get.mode() !== "identity" || player.identity !== "nei") player.addExpose(0.2);
			player.draw(2);
			player.addTempSkill("rexiantu_mark");
			("step 1");
			var cards = player.getCards("he");
			if (!cards.length) event.finish();
			else if (cards.length <= 2) event._result = { cards: cards };
			else
				player.chooseCard(2, "he", true, "交给" + get.translation(trigger.player) + "两张牌").set("ai", function (card) {
					if (ui.selected.cards.length && card.name == ui.selected.cards[0].name) return -1;
					if (get.tag(card, "damage")) return 1;
					if (get.type(card) == "equip") return 1;
					return 0;
				});
			("step 2");
			player.give(result.cards, trigger.player);
			trigger.player.addTempSkill("rexiantu_check", "phaseUseAfter");
			trigger.player.markAuto("rexiantu_check", [player]);
		},
		ai: {
			threaten: 1.1,
			expose: 0.3,
		},
		subSkill: {
			mark: {
				mark: true,
				marktext: "献图",
				intro: {},
				sub: true,
			},
			check: {
				charlotte: true,
				trigger: { player: "phaseUseEnd" },
				forced: true,
				popup: false,
				onremove: true,
				filter: function (event, player) {
					return !player.getHistory("sourceDamage", evt => {
						return evt.getParent("phaseUse") == event;
					}).length;
				},
				content: function () {
					var targets = player.getStorage("rexiantu_check");
					targets.sortBySeat();
					for (var i of targets) {
						if (i.isIn()) {
							i.loseHp();
						}
					}
					player.removeSkill("rexiantu_check");
				},
			},
		},
	};
	//==========界张松 献图==========//
	//==========岑昏 极奢==========//
	lib.skill.jishe = {
		audio: 2,
		enable: "phaseUse",
		filter: function (event, player) {
			return player.getHandcardLimit() > 0;
		},
		init: function (player) {
			player.storage.jishe = 0;
		},
		usable: 20,
		locked: false,
		content: function () {
			player.draw();
			player.addTempSkill("jishe2");
			player.addMark("jishe2", 1, false);
			player.storage.jishe++;
			player.unmarkSkill("jishe_mark");
			var mark = player.getHandcardLimit();
			player.storage.jishe_mark = "";
			player.addTempSkill("jishe_mark");
			player.markSkill("jishe_mark", "", "极奢 " + mark);
		},
		ai: {
			order: 10,
			result: {
				player: function (player) {
					if (!player.needsToDiscard(1)) {
						return 1;
					}
					return 0;
				},
			},
		},
		group: ["jishe3"],
		subSkill: {
			mark: {
				//  mark:true,
				intro: {},
				sub: true,
			},
		},
	};
	lib.skill.jishe2 = {
		mod: {
			maxHandcard: function (player, num) {
				return num - player.countMark("jishe2");
			},
		},
		onremove: true,
		charlotte: true,
		// marktext:'奢',
		// intro:{content:'手牌上限-#'},
	};
	//==========岑昏 极奢==========//
	//==========界曹彰 将驰==========//
	lib.skill.rejiangchi = {
		audio: 2,
		trigger: {
			player: "phaseUseBegin",
		},
		direct: true,
		content: function () {
			"step 0";
			var list = ["弃牌", "摸牌", "取消"];
			if (!player.countCards("he")) list.remove("弃牌");
			player
				.chooseControl(list, function () {
					var player = _status.event.player;
					if (list.includes("弃牌")) {
						if (player.countCards("h") > 3 && player.countCards("h", "sha") > 1) {
							return "弃牌";
						}
						if (player.countCards("h", "sha") > 2) {
							return "弃牌";
						}
					}
					if (!player.countCards("h", "sha")) {
						return "摸牌";
					}
					return "cancel2";
				})
				.set("prompt", get.prompt2("rejiangchi"));
			("step 1");
			if (result.control == "弃牌") {
				player.chooseToDiscard(true, "he");
				player.addTempSkill("jiangchi2", "phaseUseEnd");
				player.addTempSkill("rejiangchi_mark", "phaseUseEnd");
				player.logSkill("rejiangchi");
			} else if (result.control == "摸牌") {
				player.draw();
				player.addTempSkill("rejiangchi3", "phaseUseEnd");
				player.addTempSkill("rejiangchi_mark2", "phaseUseEnd");
				player.logSkill("rejiangchi");
			}
		},
		subSkill: {
			mark: {
				mark: true,
				marktext: "将驰 多出杀",
				intro: {},
				sub: true,
			},
			mark2: {
				mark: true,
				marktext: "将驰 不能出杀",
				intro: {},
				sub: true,
			},
		},
	};
	//==========界曹彰 将驰==========//
	//==========魏延 奇谋==========//
	lib.skill.qimou = {
		unique: true,
		limited: true,
		audio: 2,
		enable: "phaseUse",
		filter: function (event, player) {
			return !player.storage.qimou;
		},
		init: function (player) {
			player.storage.qimou = false;
		},
		mark: true,
		intro: {
			content: "limited",
		},
		skillAnimation: true,
		animationColor: "orange",
		content: function () {
			"step 0";
			var shas = player.getCards("h", "sha");
			var num;
			if (player.hp >= 4 && shas.length >= 3) {
				num = 3;
			} else if (player.hp >= 3 && shas.length >= 2) {
				num = 2;
			} else {
				num = 1;
			}
			var map = {};
			var list = [];
			for (var i = 1; i <= player.hp; i++) {
				var cn = get.cnNumber(i, true);
				map[cn] = i;
				list.push(cn);
			}
			event.map = map;
			player.awakenSkill("qimou");
			player.storage.qimou = true;
			player
				.chooseControl(list, function () {
					return get.cnNumber(_status.event.goon, true);
				})
				.set("prompt", "失去任意点体力")
				.set("goon", num);
			("step 1");
			var num = event.map[result.control] || 1;
			player.storage.qimou2 = num;
			player.loseHp(num);
			player.addTempSkill("qimou2");
			player.storage.qimou_mark = "";
			var cc = num;
			player.addTempSkill("qimou_mark");
			player.markSkill("qimou_mark", "", "奇谋 " + cc);
		},
		subSkill: {
			mark: {
				// mark:true,
				intro: {},
				sub: true,
			},
		},
		ai: {
			order: 2,
			result: {
				player: function (player) {
					if (player.hp == 1) return 0;
					var shas = player.getCards("h", "sha");
					if (!shas.length) return 0;
					var card = shas[0];
					if (!lib.filter.cardEnabled(card, player)) return 0;
					if (lib.filter.cardUsable(card, player)) return 0;
					var mindist;
					if (player.hp >= 4 && shas.length >= 3) {
						mindist = 4;
					} else if (player.hp >= 3 && shas.length >= 2) {
						mindist = 3;
					} else {
						mindist = 2;
					}
					if (
						game.hasPlayer(function (current) {
							return current.hp <= mindist - 1 && get.distance(player, current, "attack") <= mindist && player.canUse(card, current, false) && get.effect(current, card, player, player) > 0;
						})
					) {
						return 1;
					}
					return 0;
				},
			},
		},
	};
	//==========魏延 奇谋==========//
	//==========张奋 陷筑==========//
	lib.skill.dcxianzhu = {
		audio: 2,
		trigger: {
			source: "damageSource",
		},
		direct: true,
		filter: function (event, player) {
			if (!event.card || event.card.name != "sha") return false;
			var card = player.getEquip("dagongche");
			if (!card) return false;
			var num = 0;
			for (var i = 1; i <= 3; i++) {
				var key = "大攻车选项" + get.cnNumber(i, true);
				if (card.storage[key]) num += card.storage[key];
			}
			return num < 5;
		},
		content: function () {
			"step 0";
			var choiceList = ["令【杀】无距离限制且无视防具", "令【杀】的可选目标数+1", "令后续的弃牌数量+1"];
			var list = [];
			var card = player.getEquip("dagongche");
			for (var i = 1; i <= 3; i++) {
				var key = "大攻车选项" + get.cnNumber(i, true);
				var num = card.storage[key];
				if (i == 1) {
					if (!num) list.push("选项一");
					else choiceList[0] = '<span style="opacity:0.5; ">' + choiceList[0] + "（已强化）</span>";
				} else {
					list.push("选项" + get.cnNumber(i, true));
					if (num) choiceList[i - 1] += "（已强化" + num + "次）";
				}
			}
			player
				.chooseControl(list, "cancel2")
				.set("prompt", "是否发动【陷筑】强化【大攻车】？")
				.set("choiceList", choiceList)
				.set("ai", function () {
					var player = _status.event.player,
						controls = _status.event.controls.slice(0);
					var getval = function (choice) {
						var card = player.getEquip("dagongche");
						if (choice == "选项一") {
							card.storage.大攻车选项一 = 1;
							var goon = false;
							if (
								game.hasPlayer(function (current) {
									var eff1 = 0,
										eff2 = 0;
									var cardx = {
										name: "sha",
										isCard: true,
									};
									if (player.canUse(cardx, current)) eff1 = get.effect(current, cardx, player, player);
									cardx.storage = {
										dagongche: true,
									};
									if (player.canUse(cardx, current)) eff2 = get.effect(current, cardx, player, player);
									return eff2 > eff1;
								})
							)
								goon = true;
							delete card.storage.大攻车选项一;
							if (goon) return 5;
							return 0;
						} else if (choice == "选项二") {
							var num = 1;
							if (card.storage.大攻车选项二) num += card.storage.大攻车选项二;
							var cardx = {
								name: "sha",
								isCard: true,
							};
							if (
								game.countPlayer(function (current) {
									return player.canUse(cardx, current) && get.effect(current, cardx, player, player) > 0;
								}) > num
							)
								return 2;
						} else if (choice == "选项三") return 1;
						return 0;
					};
					var eff = 0,
						current = "cancel2";
					for (var i of controls) {
						var effx = getval(i);
						if (effx > eff) {
							eff = effx;
							current = i;
						}
					}
					return current;
				});
			("step 1");
			if (result.control != "cancel2") {
				player.addMark("dcxianzhu");
				player.logSkill("dcxianzhu");
				var card = player.getEquip("dagongche"),
					key = "大攻车" + result.control;
				if (!card.storage[key]) card.storage[key] = 0;
				card.storage[key]++;
				lib.skill.dcwanglu.broadcast(player);
			}
			if (card.storage.大攻车选项一 != undefined) {
				player.storage.大攻车选项一 = "已强化";
			} else {
				player.storage.大攻车选项一 = "未强化";
			}
			if (card.storage.大攻车选项二 != undefined) {
				player.storage.大攻车选项二 = card.storage.大攻车选项二;
			}
			if (card.storage.大攻车选项三 != undefined) {
				player.storage.大攻车选项三 = card.storage.大攻车选项三 + 1;
			}
		},
		mark: true,
		init: function (player) {
			(player.storage.dcxianzhu = 0), (player.storage.大攻车选项一 = "未强化"), (player.storage.大攻车选项二 = 0), (player.storage.大攻车选项三 = 1);
		},
		intro: {
			mark: function (dialog, storage, player) {
				if (player.storage.dcxianzhu < 5) {
					str = "大攻车升级了 :" + '<font color="#FFD700">' + player.storage.dcxianzhu + '<font color="#FFFFFF">' + "次";
				} else {
					str = "大攻车升级了 :" + '<font color="#FF3300">' + player.storage.dcxianzhu + '<font color="#FFFFFF">' + "次";
				}
				str += "<br>无视距离和防具: ";
				str += '<font color="#66FF00">' + player.storage.大攻车选项一 + '<font color="#FFFFFF">';
				str += "<br>额外选择角色: ";
				str += '<font color="#66FF00">' + player.storage.大攻车选项二 + '<font color="#FFFFFF">' + "名";
				str += "<br>造成伤害弃置: ";
				str += '<font color="#66FF00">' + player.storage.大攻车选项三 + '<font color="#FFFFFF">' + "张牌";
				if (player.getEquip("dagongche")) {
					return str;
				} else {
					return "未装备大攻车";
				}
			},
		},
	};
	//==========张奋 陷筑==========//
	//==========张奋 拆械==========//
	lib.skill.dcchaixie = {
		audio: 2,
		trigger: {
			player: ["loseAfter"],
			global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
		},
		forced: true,
		filter: function (event, player) {
			var evt = event.getl(player);
			if (!evt || !evt.es || !evt.es.length) return false;
			for (var card of evt.es) {
				if (card.name == "dagongche") {
					for (var i = 1; i <= 3; i++) {
						if (card.storage["大攻车选项" + get.cnNumber(i, true)]) return true;
					}
				}
			}
			return false;
		},
		content: function () {
			var num = 0;
			var evt = trigger.getl(player);
			for (var card of evt.es) {
				if (card.name == "dagongche") {
					for (var i = 1; i <= 3; i++) {
						var key = "大攻车选项" + get.cnNumber(i, true);
						if (card.storage[key]) num += card.storage[key];
					}
				}
			}
			player.draw(num);
			player.storage.大攻车选项一 = "未强化";
			player.storage.大攻车选项二 = 0;
			player.storage.大攻车选项三 = 1;
			player.storage.dcxianzhu = 0;
		},
	};
	//==========张奋 拆械==========//
	//==========界魏延 奇谋==========//
	lib.skill.reqimou = {
		unique: true,
		limited: true,
		audio: 2,
		enable: "phaseUse",
		skillAnimation: true,
		animationColor: "orange",
		async content(event, trigger, player) {
			player.awakenSkill(event.name);
			const { result } = await player.chooseNumbers(get.prompt(event.name), [{ prompt: "请选择你要失去的体力值", min: 1, max: player.getHp() }], true).set("processAI", () => {
				const player = get.player();
				let num = player.getHp() - 1;
				if (player.countCards("hs", { name: ["tao", "jiu"] })) {
					num = player.getHp();
				}
				return [num];
			});
			const number = result.numbers[0];
			player.storage.reqimou2 = number;
			await player.loseHp(number);
			await player.draw(number);
			player.addTempSkill("reqimou2");
			player.storage.reqimou_mark = "";
			var cc = number;
			player.addTempSkill("reqimou_mark");
			player.markSkill("reqimou_mark", "", "奇谋 " + cc);
		},
		subSkill: {
			mark: {
				intro: {},
				sub: true,
			},
		},
		ai: {
			order: 14,
			result: {
				player(player) {
					if (player.hp < 3) return false;
					var mindist = player.hp;
					if (player.countCards("hs", card => player.canSaveCard(card, player))) mindist++;
					if (
						game.hasPlayer(function (current) {
							return get.distance(player, current) <= mindist && player.canUse("sha", current, false) && get.effect(current, { name: "sha" }, player, player) > 0;
						})
					) {
						return 1;
					}
					return 0;
				},
			},
		},
	};
	//==========界魏延 奇谋==========//
	//==========吴范 预言==========//
	lib.skill.wfyuyan = {
		audio: 2,
		derivation: "refenyin",
		trigger: {
			global: "roundStart",
		},
		forced: true,
		content: function () {
			"step 0";
			var next = player
				.chooseTarget("请选择【预言】的目标", true)
				.set("animate", false)
				.set("ai", function () {
					return Math.random();
				});
			("step 1");
			if (result.bool) {
				player.storage.wfyuyan = result.targets[0];
				player.addSkill("wfyuyan_dying");
				player.addSkill("wfyuyan_damage");
				if (player == game.me || player.isUnderControl()) {
					player.unmarkSkill("wfyuyan_mark");
					player.storage.wfyuyan_mark = "";
					player.addTempSkill("wfyuyan_mark");
					player.markSkill("wfyuyan_mark", "", "预言 " + get.translation(result.targets[0]));
				}
			}
		},
		subSkill: {
			mark: {
				intro: {},
				sub: true,
			},
			dying: {
				trigger: {
					global: "dying",
				},
				forced: true,
				charlotte: true,
				popup: false,
				content: function () {
					if (trigger.player == player.storage.wfyuyan) {
						player.logSkill("wfyuyan", trigger.player);
						player.addTempSkill("iwasawa_refenyin", {
							player: "phaseEnd",
						});
					}
					player.removeSkill("wfyuyan_dying");
				},
				sub: true,
			},
			damage: {
				trigger: {
					global: "damageSource",
				},
				forced: true,
				popup: false,
				charlotte: true,
				filter: function (event, player) {
					return event.source && event.source.isIn();
				},
				content: function () {
					if (trigger.source == player.storage.wfyuyan) {
						player.logSkill("wfyuyan", trigger.source);
						player.draw(2);
					}
					player.removeSkill("wfyuyan_damage");
				},
				sub: true,
			},
		},
	};
	//==========吴范 预言==========//
	//==========张星彩 枪舞==========//
	lib.skill.qiangwu = {
		audio: 2,
		enable: "phaseUse",
		usable: 1,
		content: function () {
			"step 0";
			player.judge(card => {
				if (
					game.hasPlayer(cur => {
						return get.event("player").canUse("sha", cur);
					})
				)
					return get.number(card);
				return 1 / get.number(card);
			});
			("step 1");
			player.storage.qiangwu = result.number;
			player.addTempSkill("qiangwu3", "phaseUseEnd");
			var zz = result.number;
			if (zz == undefined) zz = "";
			else {
				if ([1, 11, 12, 13].includes(zz)) {
					zz = {
						1: "A",
						11: "J",
						12: "Q",
						13: "K",
					}[zz];
				}
			}
			player.storage.qiangwu_mark = "";
			player.addTempSkill("qiangwu_mark");
			player.markSkill("qiangwu_mark", "", "枪舞 " + zz);
		},
		subSkill: {
			mark: {
				intro: {},
			},
		},
		ai: {
			result: {
				player: 1,
			},
			order: 11,
		},
	};
	//==========张星彩 枪舞==========//
	//==========手杀界曹植 成章==========//
	lib.skill.chengzhang = {
		trigger: {
			player: "phaseZhunbeiBegin",
		},
		derivation: "rejiushi_mark",
		forced: true,
		unique: true,
		juexingji: true,
		skillAnimation: true,
		animationColor: "water",
		filter: function (event, player) {
			var num = 0;
			player.getAllHistory("sourceDamage", function (evt) {
				num += evt.num;
			});
			if (num >= 7) return true;
			player.getAllHistory("damage", function (evt) {
				num += evt.num;
			});
			return num >= 7;
		},
		content: function () {
			player.unmarkSkill("chengzhang_a");
			player.markSkill("rejiushi_mark");
			player.awakenSkill("chengzhang");
			player.storage.chengzhang = true;
			player.recover();
			player.draw();
		},
		group: ["chengzhang_a"],
	};
	lib.skill.chengzhang_a = {
		marktext: "成章",
		intro: {
			name: "成章",
			content: "当前有#个标记",
		},
		sourceSkill: "chengzhang",
		trigger: {
			player: "damageAfter",
			source: "damageSource",
		},
		forced: true,
		content: function () {
			player.addMark("chengzhang_a", trigger.num);
		},
	};
	lib.skill.rejiushi_mark = {
		mark: true,
		marktext: "酒诗 2级",
		intro: {
			content: "当你需要使用【酒】时，若你的武将牌正面向上，你可以翻面，视为使用一张【酒】。当你受到伤害后，若你的武将牌背面向上，你可以翻面。当你翻面时，你获得牌堆中的一张随机锦囊。",
		},
	};
	//==========手杀界曹植 成章==========//
	//==========手杀花蔓 嬉战==========//
	lib.skill.spxizhan = {
		audio: 5,
		trigger: { global: "phaseBegin" },
		filter: function (event, player) {
			return player != event.player;
		},
		logAudio(event, player, name, indexedData, costResult) {
			if (!costResult.cards.length) return "spxizhan2.mp3";
			let suit = get.suit(costResult.cards[0]);
			return "spxizhan" + [null, "spade", null, "heart", "club", "diamond"].indexOf(suit) + ".mp3";
		},
		async cost(event, trigger, player) {
			const result = await player
				.chooseToDiscard("he", "嬉战：弃置一张牌或失去1点体力", "根据弃置的牌对" + get.translation(trigger.player) + "视为使用如下牌：<br>♠，其使用【酒】；♥，你使用【无中生有】<br>♣，对其使用【铁索连环】；♦：对其使用火【杀】")
				.set("ai", function (card) {
					var player = _status.event.player,
						target = _status.event.getTrigger().player;
					var suit = get.suit(card, player),
						list;
					switch (suit) {
						case "spade":
							list = [{ name: "jiu" }, target, target];
							break;
						case "heart":
							list = [{ name: "wuzhong" }, player, player];
							break;
						case "club":
							list = [{ name: "tiesuo" }, player, target];
							break;
						case "diamond":
							list = [{ name: "sha", nature: "fire" }, player, target];
							break;
					}
					list[0].isCard = true;
					var eff = 0;
					if (list[1].canUse(list[0], list[2], false)) eff = get.effect(list[2], list[0], list[1], player);
					if (eff >= 0 || suit == "club") eff = Math.max(eff, 5);
					return eff * 1.5 - get.value(card);
				})
				.set("chooseonly", true)
				.forResult();
			event.result = {
				bool: true,
				cards: result.cards || [],
				targets: [trigger.player],
			};
		},
		async content(event, trigger, player) {
			if (event.cards && event.cards.length) {
				await player.discard(event.cards);
				player.addTempSkill("spxizhan_spfangzong");
				player.tempBanSkill("spfangzong");
				var target = trigger.player,
					card = event.cards[0],
					suit = get.suit(card, player);
				if (!lib.suit.includes(suit) || ((!target || !target.isIn()) && suit != "heart")) return;
				switch (suit) {
					case "spade":
						await target.chooseUseTarget("jiu", true);
						break;
					case "heart":
						await player.chooseUseTarget("wuzhong", true);
						break;
					case "club":
						if (player.canUse("tiesuo", target)) await player.useCard({ name: "tiesuo", isCard: true }, target);
						break;
					case "diamond":
						if (player.canUse({ name: "sha", isCard: true, nature: "fire" }, target, false)) {
							await player.useCard({ name: "sha", isCard: true, nature: "fire" }, target, false);
						}
						break;
				}
			} else {
				await player.loseHp();
			}
		},
		subSkill: {
			spfangzong: {
				mark: true,
				marktext: "芳踪 失效",
				intro: {
					name: "芳踪 失效",
					content: "mark",
				},
				charlotte: true,
				sub: true,
			},
		},
		ai: {
			halfneg: true,
		},
	};
	//==========手杀花蔓 嬉战==========//
	//==========手杀界朱然 胆守==========//
	lib.skill.mobiledanshou = {
		trigger: {
			global: "phaseJieshuBegin",
		},
		audio: 2,
		direct: true,
		filter: function (event, player) {
			if (player == event.player) return false;
			var num = event.player.getHistory("useCard", function (evt) {
				return evt.targets.includes(player);
			}).length;
			return num == 0 || (event.player.isAlive() && num <= player.countCards("he"));
		},
		content: function () {
			"step 0";
			var num = trigger.player.getHistory("useCard", function (evt) {
				return evt.targets.includes(player);
			}).length;
			event.num = num;
			if (num == 0) {
				if (player.hasSkill("mobiledanshou"))
					event._result = {
						bool: true,
					};
				else player.chooseBool("是否发动【胆守】摸一张牌？", lib.translate.mobiledanshou_info);
			} else event.goto(2);
			("step 1");
			if (result.bool) {
				player.logSkill("mobiledanshou");
				player.draw();
			}
			event.finish();
			("step 2");
			player
				.chooseToDiscard(num, get.prompt("mobiledanshou", trigger.player), "弃置" + get.translation(num) + "张牌并对其造成1点伤害", "he")
				.set("ai", function (card) {
					if (!_status.event.goon) return 0;
					var num = _status.event.getParent().num;
					if (num == 1) return 8 - get.value(card);
					if (num == 2) return 6.5 - get.value(card);
					return 5 - get.value(card);
				})
				.set("goon", get.damageEffect(trigger.player, player, player) > 0).logSkill = ["mobiledanshou", trigger.player];
			("step 3");
			if (result.bool) {
				player.addExpose(0.2);
				trigger.player.damage();
			}
		},
		group: ["mobiledanshou_cc"],
	};
	lib.skill.mobiledanshou_cc = {
		trigger: {
			target: "useCardToTarget",
		},
		forced: true,
		sourceSkill: "mobiledanshou",
		content: function () {
			var num = trigger.player.getHistory("useCard", function (evt) {
				return evt.targets.includes(player) && trigger.player != player;
			}).length;
			event.num = num;
			if (num > 0) {
				player.unmarkSkill("mobiledanshou_cc_mark");
				player.storage.mobiledanshou_cc_mark = "";
				player.addTempSkill("mobiledanshou_cc_mark");
				player.markSkill("mobiledanshou_cc_mark", "", "胆守 " + num);
			}
		},
		subSkill: {
			mark: {
				intro: {
					name: "胆守",
				},
				sub: true,
			},
		},
	};
	//==========手杀界朱然 胆守==========//
	//==========樊玉凤 醮影==========//
	lib.skill.jiaoying = {
		audio: 2,
		trigger: {
			source: "gainEnd",
		},
		forced: true,
		filter: function (event, player) {
			if (player == event.player) return false;
			var evt = event.getl(player);
			return evt && evt.hs && evt.hs.length;
		},
		logTarget: "player",
		content: function () {
			var target = trigger.player;
			if (!target.storage.jiaoying2) target.storage.jiaoying2 = [];
			var cs = trigger.getl(player).hs;
			for (var i of cs) target.storage.jiaoying2.add(get.color(i, player));
			player.storage.jiaoying5 = target.storage.jiaoying2 == "red" ? "" : "黑";
			player.storage.jiaoying6 = target.storage.jiaoying2 == "black" ? "" : "红";
			var cc = player.storage.jiaoying5 + player.storage.jiaoying6 + "色牌";
			target.unmarkSkill("jiaoying2");
			target.addTempSkill("jiaoying2");
			target.markSkill("jiaoying2", "", "醮影 " + cc);
			player.addTempSkill("jiaoying3");
			if (!player.storage.jiaoying3) player.storage.jiaoying3 = [];
			player.storage.jiaoying3.add(target);
		},
		ai: {
			directHit_ai: true,
			skillTagFilter: function (player, tag, arg) {
				var target = arg.target;
				if (target.getStorage("jiaoying2").includes("red") && get.tag(arg.card, "respondShan") && !target.hasSkillTag("respondShan", true, null, true)) return true;
				return false;
			},
		},
	};
	//==========樊玉凤 醮影==========//
	//==========手杀祢衡 狂才==========//
	lib.skill.kuangcai = {
		audio: 2,
		trigger: { player: "phaseUseBegin" },
		filter: function (event, player) {
			return !event.player.isMad();
		},
		content: function () {
			game.broadcastAll(function (player) {
				if (!player.forceCountChoose) player.forceCountChoose = {};
				player.forceCountChoose.phaseUse = 5;
			}, player);
			player.addSkill("kuangcai_use");
			player.addSkill("kuangcai_cancel");
			player.addTempSkill("kuangcai_mark");
			//ui.auto.hide();
		},
		subSkill: {
			use: {
				mod: {
					cardUsable: function (card) {
						if (get.info(card) && get.info(card).forceUsable) return;
						return Infinity;
					},
					targetInRange: function () {
						return true;
					},
					aiOrder: function (player, card, num) {
						var name = get.name(card);
						if (name == "tao") return num + 7 + Math.pow(player.getDamagedHp(), 2);
						if (name == "sha") return num + 6;
						if (get.subtype(card) == "equip2") return num + get.value(card) / 3;
					},
				},
				trigger: { player: "useCard" },
				forced: true,
				charlotte: true,
				silent: true,
				popup: false,
				onremove: function (player) {
					player.unmarkSkill("kuangcai_use");
					delete player.storage.kuangcai_use;
				},
				marktext: "狂才",
				intro: {
					name: "狂才",
					content: "mark",
				},
				filter: function (event, player) {
					if (!player.forceCountChoose || !player.forceCountChoose.phaseUse) {
						return false;
					}
					return true;
				},
				content: function () {
					player.unmarkSkill("kuangcai_mark");
					player.addMark("kuangcai_use", 1);
					player.draw();
					if (player.forceCountChoose.phaseUse == 1) {
						var evt = event.getParent("phaseUse");
						if (evt) evt.skipped = true;
					} else
						game.broadcastAll(function (player) {
							player.forceCountChoose.phaseUse--;
						}, player);
				},
			},
			cancel: {
				trigger: { player: "phaseUseEnd" },
				firstDo: true,
				silent: true,
				charlotte: true,
				content: function () {
					game.broadcastAll(function (player) {
						delete player.forceCountChoose;
					}, player);
					//ui.auto.show();
					player.removeSkill("kuangcai_use");
					player.removeSkill("kuangcai_cancel");
				},
			},
			mark: {
				mark: true,
				marktext: "狂才 0",
				intro: {
					name: "狂才",
				},
			},
		},
		ai: {
			threaten: 4.5,
		},
	};
	//==========手杀祢衡 狂才==========//
	//==========唐姬 抗歌==========//
	lib.skill.kangge = {
		audio: 2,
		trigger: { player: "phaseBegin" },
		direct: true,
		filter: function (event, player) {
			return player.phaseNumber == 1 && !player.storage.kangge && game.hasPlayer(current => current != player);
		},
		content: function () {
			"step 0";
			player.chooseTarget("请选择【抗歌】的目标", "其于回合外摸牌后，你摸等量的牌；其进入濒死状态时，你可令其回复体力至1点；其死亡后，你弃置所有牌并失去1点体力", lib.filter.notMe, true).set("ai", function (target) {
				return get.attitude(_status.event.player, target);
			});
			("step 1");
			if (result.bool) {
				var target = result.targets[0];
				player.logSkill("kangge", target);
				if (get.mode() != "identity" || player.identity != "nei") {
					if (target.identityShown || (typeof target.ai.expose == "number" && target.ai.expose > 0.5)) player.addExpose(0.4);
				}
				player.addSkill("kangge_clear");
				player.storage.kangge = target;
				player.markSkill("kangge", "", "抗歌 " + get.translation(result.targets[0]));
				game.delayx();
			}
		},
		intro: { content: "已指定$为目标" },
		group: ["kangge_draw", "kangge_dying", "kangge_die"],
		subSkill: {
			draw: {
				audio: "kangge",
				trigger: {
					global: ["gainAfter", "loseAsyncAfter"],
				},
				forced: true,
				filter: function (event, player) {
					if (player.countMark("kangge_draw") >= 3) return false;
					var target = player.storage.kangge;
					return target && target != _status.currentPhase && event.getg(target).length > 0;
				},
				logTarget: "player",
				content: function () {
					var num = Math.min(3 - player.countMark("kangge_draw"), trigger.getg(player.storage.kangge).length);
					player.addMark("kangge_draw", num, false);
					player.draw(num);
				},
			},
			clear: {
				trigger: { global: "phaseBeginStart" },
				forced: true,
				firstDo: true,
				popup: false,
				charlotte: true,
				filter: function (event, player) {
					return player.countMark("kangge_draw") > 0;
				},
				content: function () {
					player.removeMark("kangge_draw", player.countMark("kangge_draw"), false);
				},
			},
			dying: {
				audio: "kangge",
				trigger: { global: "dying" },
				logTarget: "player",
				filter: function (event, player) {
					return event.player == player.storage.kangge && event.player.hp < 1 && !player.hasSkill("kangge_temp");
				},
				check: function (event, player) {
					return get.attitude(player, event.player) > 0;
				},
				prompt2: "令其将体力值回复至1点",
				content: function () {
					trigger.player.recover(1 - trigger.player.hp);
					player.addTempSkill("kangge_temp", "roundStart");
				},
			},
			temp: {},
			die: {
				audio: "kangge",
				trigger: { global: "dieAfter" },
				filter: function (event, player) {
					return event.player == player.storage.kangge;
				},
				forced: true,
				content: function () {
					var cards = player.getCards("he");
					if (cards.length) player.discard(cards);
					player.loseHp();
				},
			},
		},
		ai: {
			threaten: 2,
		},
	};
	//==========唐姬 抗歌==========//
	//==========张翼 执义==========//
	lib.skill.rezhiyi = {
		audio: "zhiyi",
		trigger: { global: "phaseJieshuBegin" },
		forced: true,
		filter: function (event, player) {
			return (
				player.getHistory("useCard", function (card) {
					return get.type(card.card) == "basic";
				}).length > 0 ||
				player.getHistory("respond", function (card) {
					return get.type(card.card) == "basic";
				}).length > 0
			);
		},
		content: function () {
			"step 0";
			var list = [];
			player.getHistory("useCard", function (evt) {
				if (get.type(evt.card) != "basic") return;
				var name = evt.card.name;
				if (name == "sha") {
					var nature = evt.card.nature;
					switch (nature) {
						case "fire":
							name = "huosha";
							break;
						case "thunder":
							name = "leisha";
							break;
						case "kami":
							name = "kamisha";
							break;
						case "ice":
							name = "icesha";
							break;
						case "stab":
							name = "cisha";
							break;
					}
				}
				list.add(name);
			});
			player.getHistory("respond", function (evt) {
				if (get.type(evt.card) != "basic") return;
				var name = evt.card.name;
				if (name == "sha") {
					var nature = evt.card.nature;
					switch (nature) {
						case "fire":
							name = "huosha";
							break;
						case "thunder":
							name = "leisha";
							break;
						case "kami":
							name = "kamisha";
							break;
						case "ice":
							name = "icesha";
							break;
						case "stab":
							name = "cisha";
							break;
					}
				}
				list.add(name);
			});
			player.chooseButton(
				[
					"执义：选择要使用的牌，或点取消摸一张牌",
					[
						list.map(function (name) {
							return ["基本", "", name];
						}),
						"vcard",
					],
				],
				function (button) {
					return _status.event.player.getUseValue({
						name: button.link[2],
						nature: button.link[3],
					});
				},
				function (button) {
					return _status.event.player.hasUseTarget({
						name: button.link[2],
						nature: button.link[3],
					});
				}
			);
			("step 1");
			if (!result.bool) player.draw();
			else player.chooseUseTarget({ name: result.links[0][2], isCard: true, nature: result.links[0][3] }, true);
		},
		group: ["rezhiyi1"],
	};
	lib.skill.rezhiyi1 = {
		trigger: {
			player: ["respondBegin", "useCardBegin"],
		},
		sourceSkill: "rezhiyi",
		filter: function (event, player) {
			if (event.card.name == "sha" || event.card.name == "shan" || event.card.name == "tao" || event.card.name == "jiu") return true;
		},
		forced: true,
		content: function () {
			player.addTempSkill("rezhiyi1_mark");
		},
		subSkill: {
			mark: {
				marktext: "执义",
				mark: true,
				intro: {
					name: "执义",
				},
				sub: true,
			},
		},
	};
	//==========张翼 执义==========//
	//==========界吕蒙 博图==========//
	lib.skill.rebotu = {
		audio: "botu",
		trigger: {
			player: "phaseJieshuBegin",
		},
		frequent: true,
		filter: function (event, player) {
			if (player.countMark("rebotu_used") >= Math.min(3, game.countPlayer())) return false;
			var suits = [];
			game.getGlobalHistory("cardMove", function (evt) {
				if (suits.length >= 4) return;
				if (evt.name == "lose") {
					if (evt.position == ui.discardPile) {
						for (var i of evt.cards) suits.add(get.suit(i, false));
					}
				} else {
					if (evt.name == "cardsDiscard") {
						for (var i of evt.cards) suits.add(get.suit(i, false));
					}
				}
			});
			return suits.length >= 4;
		},
		content: function () {
			player.addTempSkill("rebotu_used", "roundStart");
			player.addMark("rebotu_used", 1, false);
			player.insertPhase();
		},
		group: "rebotu_mark",
		subSkill: {
			used: {
				onremove: true,
				sub: true,
			},
			mark: {
				trigger: {
					global: ["loseAfter", "cardsDiscardAfter"],
					player: "phaseAfter",
				},
				forced: true,
				firstDo: true,
				silent: true,
				filter: function (event, player) {
					if (event.name == "phase") return true;
					if (player != _status.currentPhase) return false;
					if (event.name == "lose") return event.position == ui.discardPile;
					return true;
				},
				content: function () {
					if (trigger.name == "phase") {
						player.unmarkSkill("rebotu_mark");
						return;
					}
					var suits = [];
					game.getGlobalHistory("cardMove", function (evt) {
						if (suits.length >= 4) return;
						if (evt.name == "lose") {
							if (evt.position == ui.discardPile) {
								for (var i of evt.cards) suits.add(get.suit(i, false));
							}
						} else {
							if (evt.name == "cardsDiscard") {
								for (var i of evt.cards) suits.add(get.suit(i, false));
							}
						}
					});
					player.storage.rebotu_mark = suits;
					//     player.markSkill('rebotu_mark');
					var str = "";
					str = player.storage.rebotu_mark.sortBySuit().join("");
					//    player.unmarkSkill('rebotu_mark2');
					player.addTempSkill("rebotu_mark2");
					player.storage.rebotu_mark2 = "";
					//       player.removeMark('rebotu_mark2')
					player.addMark("rebotu_mark2", str);
					//  player.markSkill("rebotu_mark2", '', '博图 ' + str);
				},
				intro: {
					onunmark: true,
					content: "本回合已有$花色的牌进入过弃牌堆",
				},
				sub: true,
				popup: false,
			},
			mark2: {
				intro: {},
				sub: true,
			},
		},
	};
	// lib.translate.rebotu_mark2='博图';
	//==========界吕蒙 博图==========//
	//==========手杀王元姬 谦冲==========//
	lib.skill.xinfu_qianchong = {
		audio: 3,
		mod: {
			targetInRange: function (card, player, target) {
				if (player.storage.xinfu_qianchong.includes(get.type(card, "trick"))) {
					return true;
				}
			},
			cardUsable: function (card, player, num) {
				if (player.storage.xinfu_qianchong.includes(get.type(card, "trick"))) return Infinity;
			},
		},
		group: ["xinfu_qianchong_clear", "weimu", "mingzhe"],
		subSkill: {
			clear: {
				sub: true,
				forced: true,
				silent: true,
				popup: false,
				trigger: {
					player: "phaseAfter",
				},
				content: function () {
					player.storage.xinfu_qianchong = [];
				},
			},
			mark: {
				intro: {},
				sub: true,
			},
		},
		init: function (event, player) {
			event.storage[player] = [];
		},
		trigger: {
			player: "phaseUseBegin",
		},
		locked: false,
		direct: true,
		filter: function (event, player) {
			var es = player.getCards("e");
			if (!es.length) return true;
			var col = get.color(es[0]);
			for (var i = 0; i < es.length; i++) {
				if (get.color(es[i]) != col) return true;
			}
			return false;
		},
		content: function () {
			"step 0";
			var list = ["basic", "trick", "equip", "cancel2"];
			for (var i = 0; i < player.storage.xinfu_qianchong.length; i++) {
				list.remove(player.storage.xinfu_qianchong[i]);
			}
			if (list.length > 1) {
				player
					.chooseControl(list)
					.set("ai", function () {
						return list[0];
					})
					.set("prompt", get.prompt("xinfu_qianchong"))
					.set("prompt2", get.translation("xinfu_qianchong_info"));
			} else event.finish();
			("step 1");
			if (result.control && result.control != "cancel2") {
				player.logSkill("xinfu_qianchong");
				player.storage.xinfu_qianchong.add(result.control);
				var str = get.translation(result.control) + "牌";
				game.log(player, "声明了", "#y" + str);
				player.popup(str, "thunder");
				player.storage.xinfu_qianchong_mark = "";
				player.addTempSkill("xinfu_qianchong_mark");
				player.markSkill("xinfu_qianchong_mark", "", "谦冲 " + str);
			}
		},
	};
	//==========手杀王元姬 谦冲==========//
	//==========关索 撷芳==========//
	lib.skill.xiefang = {
		trigger: {
			global: ["dieEnd", "gameDrawEnd"],
		},
		forced: true,
		content: function () {
			var cc = game.countPlayer(function (current) {
				return current.hasSex("female");
			});
			player.unmarkSkill("xiefang_mark");
			if (cc > 0) {
				player.storage.xiefang_mark = "";
				player.addSkill("xiefang_mark");
				player.markSkill("xiefang_mark", "", "撷芳- " + cc);
			}
		},
		subSkill: {
			mark: {
				intro: {},
				sub: true,
			},
		},
		mod: {
			globalFrom: function (from, to, distance) {
				return (
					distance -
					game.countPlayer(function (current) {
						return current.hasSex("female");
					})
				);
			},
		},
	};
	//==========关索 撷芳==========//
	//==========鲁芝 清忠==========//
	lib.skill.qingzhong = {
		audio: "weijing",
		trigger: {
			player: "phaseUseBegin",
		},
		check: function (event, player) {
			if (
				game.hasPlayer(function (current) {
					return current != player && current.isMinHandcard() && get.attitude(player, current) > 0;
				})
			) {
				return true;
			}
			if (player.countCards("h") <= 2) return true;
			// if(player.countCards('h')<=3&&!player.countCards('h','shan')) return true;
			//if(player.countCards('h',{type:'basic'})<=1) return true;
			return false;
		},
		content: function () {
			player.draw(2);
			player.addTempSkill("qingzhong_give");
			player.addTempSkill("qingzhong_mark");
		},
		subSkill: {
			give: {
				audio: "qingzhong",
				trigger: {
					player: "phaseUseEnd",
				},
				filter: function (event, player) {
					return !player.isMinHandcard(true);
				},
				forced: true,
				content: function () {
					"step 0";
					var list = game.filterPlayer(function (current) {
						return current.isMinHandcard();
					});
					if (list.length == 1) {
						if (list[0] != player) {
							player.line(list[0], "green");
							player.swapHandcards(list[0]);
						}
						event.finish();
					} else {
						player
							.chooseTarget(true, "清忠：选择一名手牌最少的角色与其交换手牌", function (card, player, target) {
								return target.isMinHandcard();
							})
							.set("ai", function (target) {
								return get.attitude(_status.event.player, target);
							});
					}
					("step 1");
					if (result.bool) {
						var target = result.targets[0];
						if (target != player) {
							player.line(target, "green");
							player.swapHandcards(target);
						}
					}
				},
				sub: true,
			},
			mark: {
				mark: true,
				marktext: "清忠",
				intro: {
					name: "清忠",
					content: "mark",
				},
				sub: true,
			},
		},
	};
	//==========鲁芝 清忠==========//
	//==========蔡贞姬 天音==========//
	lib.skill.tianyin = {
		audio: 2,
		trigger: {
			player: "phaseJieshuBegin",
		},
		forced: true,
		filter: function (event, player) {
			var list = [];
			player.getHistory("useCard", function (evt) {
				list.add(get.type2(evt.card, false));
			});
			for (var i = 0; i < ui.cardPile.childNodes.length; i++) {
				if (!list.includes(get.type2(ui.cardPile.childNodes[i], false))) return true;
			}
			return false;
		},
		content: function () {
			var list = [],
				cards = [];
			player.getHistory("useCard", function (evt) {
				list.add(get.type2(evt.card, false));
			});
			for (var i = 0; i < ui.cardPile.childNodes.length; i++) {
				var type = get.type2(ui.cardPile.childNodes[i], false);
				if (!list.includes(type)) {
					list.push(type);
					cards.push(ui.cardPile.childNodes[i]);
				}
			}
			player.gain(cards, "gain2");
		},
		group: ["tianyin1"],
	};
	lib.skill.tianyin1 = {
		trigger: {
			player: "useCardBegin",
		},
		forced: true,
		audio: false,
		sourceSkill: "tianyin",
		filter: function (event, player) {
			if (event.name == "phase") return true;
			if (player != _status.currentPhase) return false;
			return true;
		},
		content: function () {
			player.addTempSkill("tianyin1_mark");
			if (!player.storage.tianyin1_mark1) player.storage.tianyin1_mark1 = [];
			var str = "";
			if (get.type(trigger.card) == "trick") str = "锦";
			if (get.type(trigger.card) == "delay") str = "锦";
			else if (get.type(trigger.card) == "basic") str = "基";
			else if (get.type(trigger.card) == "equip") str = "装";
			var num = "";
			if (player.storage.tianyin1_mark1.indexOf(str) == -1) player.storage.tianyin1_mark1 += str;
			if (player.storage.tianyin1_mark1.indexOf("基") != -1) num += "基";
			if (player.storage.tianyin1_mark1.indexOf("锦") != -1) num += "锦";
			if (player.storage.tianyin1_mark1.indexOf("装") != -1) num += "装";
			player.storage.tianyin1_mark = "";
			player.addMark("tianyin1_mark", num);
		},
		subSkill: {
			mark: {
				marktext: "天音",
				intro: {
					name: "天音",
					content: function (storage, player, skill) {
						return player.storage.tianyin1_mark1;
					},
				},
				onremove: function (player) {
					player.removeMark("tianyin1_mark1");
					delete player.storage.tianyin1_mark1;
				},
			},
		},
	};
	//==========蔡贞姬 天音==========//
	//==========手杀刘晔 筹略==========//
	lib.skill.choulve = {
		audio: 2,
		trigger: { player: "phaseUseBegin" },
		filter: function (event, player) {
			return game.hasPlayer(function (current) {
				return current != player && current.countCards("he");
			});
		},
		async cost(event, trigger, player) {
			let str = "令一名其他角色交给你一张牌";
			const history = player.getAllHistory("damage", function (evt) {
				return evt.card && evt.card.name && lib.card[evt.card.name];
			});
			if (history.length) event.cardname = history[history.length - 1].card.name;
			if (event.cardname) {
				str += "。若其如此做，视为你使用【" + get.translation(event.cardname) + "】";
			}
			let goon = true;
			if (event.cardname) {
				goon = game.hasPlayer(function (current) {
					return player.canUse(event.cardname, current) && get.effect(current, { name: event.cardname }, player, player) > 0;
				});
			}
			const result = await player
				.chooseTarget(get.prompt("choulve"), str, function (card, player, target) {
					return target != player && target.countCards("he");
				})
				.set("ai", function (target) {
					const event = get.event();
					if (!event.goon) return 0;
					var player = event.player;
					if (get.attitude(player, target) >= 0 && get.attitude(target, player) >= 0) {
						return Math.sqrt(target.countCards("he"));
					}
					return 0;
				})
				.set("goon", goon)
				.forResult();
			if (result.bool) {
				result.cost_data = { cardname: event.cardname };
				event.result = result;
			}
		},
		content: function () {
			"step 0";
			event.cardname = event.cost_data.cardname;
			var target = targets[0];
			target
				.chooseCard("he", "是否交给" + get.translation(player) + "一张牌？", event.cardname ? "若如此做，视为" + get.translation(player) + "使用【" + get.translation(event.cardname) + "】" : null)
				.set("ai", function (card) {
					if (_status.event.goon) return 7 - get.value(card);
					return 0;
				})
				.set("goon", get.attitude(target, player) > 1);
			event.target = target;
			("step 1");
			if (result.bool) {
				event.target.give(result.cards, player);
				if (event.cardname) {
					player.chooseUseTarget(event.cardname, true, false);
				}
			}
		},
		group: ["choulve1"],
	};
	lib.skill.choulve1 = {
		trigger: {
			player: "damageBegin",
		},
		forced: true,
		sourceSkill: "choulve",
		content: function () {
			var kk = get.translation(trigger.card.name);
			player.storage.choulve1_mark = "";
			player.addSkill("choulve1_mark");
			player.addMark("choulve1_mark", kk);
		},
		subSkill: {
			mark: {
				marktext: "筹略",
				intro: {
					name: "筹略",
				},
				sub: true,
			},
		},
	};
	//==========手杀刘晔 筹略==========//
	//==========手杀羊祜 明伐==========//
	lib.skill.mingfa = {
		audio: 2,
		trigger: {
			player: "phaseUseBegin",
		},
		direct: true,
		filter: function (event, player) {
			return (
				player.storage.mingfa &&
				player.countCards("h") > 0 &&
				player.getCards("he").includes(player.storage.mingfa) &&
				!player.hasSkillTag("noCompareSource") &&
				game.hasPlayer(function (current) {
					return current != player && player.canCompare(current);
				})
			);
		},
		content: function () {
			"step 0";
			player.unmarkSkill("mingfa_xg");
			event.card = player.storage.mingfa;
			delete player.storage.mingfa;
			player
				.chooseTarget(get.prompt("mingfa"), "用" + get.translation(event.card) + "和一名其他角色拼点", function (card, player, target) {
					return player.canCompare(target);
				})
				.set("ai", function (target) {
					var player = _status.event.player,
						card = _status.event.getParent().card;
					if (
						card.number > 9 ||
						!target.countCards("h", function (cardx) {
							return cardx.number >= card.number + 2;
						})
					)
						return -get.attitude(player, target) / Math.sqrt(target.countCards("h"));
					return 0;
				});
			("step 1");
			if (result.bool) {
				var target = result.targets[0];
				event.target = target;
				player.logSkill("mingfa", target);
				var next = player.chooseToCompare(target);
				if (!next.fixedResult) next.fixedResult = {};
				next.fixedResult[player.playerid] = event.card;
			} else {
				player.removeGaintag("mingfa");
				event.finish();
			}
			("step 2");
			if (result.bool) {
				player.gainPlayerCard(target, true, "he");
				if (event.card.number == 1) event.finish();
			} else {
				player.addTempSkill("mingfa_block");
				event.finish();
			}
			("step 3");
			var card = get.cardPile2(function (card) {
				return card.number == event.card.number - 1;
			});
			if (card) player.gain(card, "gain2");
		},
		group: ["mingfa_choose", "mingfa_add", "mingfa_mark"],
		subSkill: {
			xg: {
				intro: {},
				sub: true,
			},
			block: {
				mod: {
					playerEnabled: function (card, player, target) {
						if (player != target) return false;
					},
				},
				sub: true,
			},
			choose: {
				trigger: {
					player: "phaseJieshuBegin",
				},
				direct: true,
				filter: function (event, player) {
					return player.countCards("he") > 0;
				},
				content: function () {
					"step 0";
					player.chooseCard("he", get.prompt("mingfa"), "选择展示自己的一张牌").set("ai", function (card) {
						return Math.min(13, get.number(card) + 2) / Math.pow(Math.min(2, get.value(card)), 0.25);
					});
					("step 1");
					if (result.bool) {
						var card = result.cards[0];
						player.logSkill("mingfa");
						player.removeGaintag("mingfa");
						player.addGaintag(card, "mingfa");
						player.storage.mingfa = card;
						player.showCards(card, get.translation(player) + "发动了【明伐】");
						player.unmarkSkill("mingfa_xg");
						var xx = get.translation(result.cards[0].name).slice(0, 2);
						var cc = get.translation(get.suit(result.cards[0]));
						var zz = get.number(result.cards[0]);
						if (zz == undefined) zz = "";
						else {
							if ([1, 11, 12, 13].includes(zz)) {
								zz = {
									1: "A",
									11: "J",
									12: "Q",
									13: "K",
								}[zz];
							}
						}
						var xxgg = cc + zz + xx;
						player.storage.mingfa_xg = "";
						player.addTempSkill("mingfa_xg", {
							player: "phaseZhunbeiBegin",
						});
						player.markSkill("mingfa_xg", "", "明伐" + xxgg);
					}
				},
				sub: true,
			},
			add: {
				trigger: {
					player: "compare",
					target: "compare",
				},
				filter: function (event) {
					return !event.iwhile;
				},
				forced: true,
				locked: false,
				content: function () {
					if (player == trigger.player) {
						trigger.num1 += 2;
						if (trigger.num1 > 13) trigger.num1 = 13;
					} else {
						trigger.num2 += 2;
						if (trigger.num2 > 13) trigger.num2 = 13;
					}
					game.log(player, "的拼点牌点数+2");
				},
				sub: true,
			},
			mark: {
				trigger: {
					player: "gainEnd",
				},
				silent: true,
				firstDo: true,
				filter: function (event, player) {
					return player.storage.mingfa && event.cards.includes(player.storage.mingfa) && player.getCards("h").includes(player.storage.mingfa);
				},
				content: function () {
					player.addGaintag(player.storage.mingfa, "mingfa");
				},
				sub: true,
				forced: true,
				popup: false,
			},
		},
	};
	//==========手杀羊祜 明伐==========//
	//==========王基 奇制==========//
	lib.skill.qizhi = {
		audio: 2,
		trigger: {
			player: "useCardToPlayered",
		},
		direct: true,
		filter: function (event, player) {
			if (!event.targets) return false;
			if (!event.isFirstTarget) return false;
			if (_status.currentPhase != player) return false;
			var type = get.type(event.card, "trick");
			if (type != "basic" && type != "trick") return false;
			if (event.noai) return false;
			return game.hasPlayer(function (target) {
				return !event.targets.includes(target) && target.countCards("he") > 0;
			});
		},
		content: function () {
			"step 0";
			player
				.chooseTarget(get.prompt("qizhi"), "弃置一名角色的一张牌，然后其摸一张牌", function (card, player, target) {
					return !_status.event.targets.includes(target) && target.countCards("he") > 0;
				})
				.set("ai", function (target) {
					var player = _status.event.player;
					if (target == player) return 2;
					if (get.attitude(player, target) <= 0) {
						return 1;
					}
					return 0.5;
				})
				.set("targets", trigger.targets);
			("step 1");
			if (result.bool) {
				player.getHistory("custom").push({ qizhi: true });
				player.logSkill("qizhi", result.targets);
				player.discardPlayerCard(result.targets[0], true, "he");
				event.target = result.targets[0];
			} else {
				event.finish();
			}
			("step 2");
			event.target.draw();
			player.addTempSkill("qizhi_mark");
			player.addMark("qizhi_mark", 1);
		},
		subSkill: {
			mark: {
				marktext: "奇制",
				intro: {
					name: "奇制",
					content: "mark",
				},
				onremove: function (player) {
					player.unmarkSkill("qizhi_mark");
					delete player.storage.qizhi_mark;
				},
				sub: true,
			},
		},
	};
	//==========王基 奇制==========//
	//==========界郭图 急攻==========//
	lib.skill.rejigong = {
		audio: 2,
		direct: true,
		trigger: { player: "phaseUseBegin" },
		content: function () {
			"step 0";
			player
				.chooseControl("一张", "两张", "三张", "cancel2")
				.set("prompt", get.prompt2("rejigong"))
				.set("ai", () => "三张");
			("step 1");
			if (result.control != "cancel2") {
				player.logSkill("rejigong");
				player.addTempSkill("rejigong2");
				player.addTempSkill("rejigong_mark");
				player.addTempSkill("rejigong_mark2");
				player.draw(1 + result.index);
			}
		},
		subSkill: {
			mark2: {
				mark: true,
				marktext: "急攻 0",
				intro: {},
				sub: true,
			},
			mark: {
				intro: {
					content: "你的手牌上限为#",
				},
				trigger: {
					source: "damageSource",
				},
				init: function (player) {
					player.storage.rejigong_mark = 0;
				},
				onremove: function (player) {
					player.unmarkSkill("rejigong_mark");
					delete player.storage.rejigong_mark;
				},
				audio: false,
				forced: true,
				content: function () {
					player.unmarkSkill("rejigong_mark2");
					player.addMark("rejigong_mark", trigger.num);
				},
				sub: true,
			},
		},
	};
	//==========界郭图 急攻==========//
	//==========界钟繇 活墨==========//
	lib.skill.rehuomo_a = {
		marktext: "活墨",
		intro: {
			name: "活墨",
			content: "mark",
		},
		onremove: function (player) {
			player.removeMark("rehuomo_a1");
			delete player.storage.rehuomo_a1;
			player.storage.rehuomo_a;
		},
	};
	lib.skill.rehuomo = {
		enable: "chooseToUse",
		hiddenCard: function (player, name) {
			return (
				["sha", "shan", "tao", "jiu"].includes(name) &&
				(!player.storage.rehuomo || !player.storage.rehuomo[name]) &&
				player.hasCard(function (card) {
					return get.color(card) == "black" && get.type(card) != "basic";
				}, "he")
			);
		},
		filter: function (event, player) {
			if (!player.storage.rehuomo) player.storage.rehuomo = {};
			if (
				(!player.storage.rehuomo.sha &&
					event.filterCard(
						{
							name: "sha",
						},
						player,
						event
					)) ||
				(!player.storage.rehuomo.jiu &&
					event.filterCard(
						{
							name: "jiu",
						},
						player,
						event
					)) ||
				(!player.storage.rehuomo.shan &&
					event.filterCard(
						{
							name: "shan",
						},
						player,
						event
					)) ||
				(!player.storage.rehuomo.tao &&
					event.filterCard(
						{
							name: "tao",
						},
						player,
						event
					))
			) {
				return player.hasCard(function (card) {
					return get.color(card) == "black" && get.type(card) != "basic";
				}, "he");
			}
			return false;
		},
		chooseButton: {
			dialog: function (event, player) {
				var list = [];
				if (
					!player.storage.rehuomo.sha &&
					event.filterCard(
						{
							name: "sha",
						},
						player,
						event
					)
				) {
					list.push(["基本", "", "sha"]);
					for (var j of lib.inpile_nature) list.push(["基本", "", "sha", j]);
				}
				if (
					!player.storage.rehuomo.tao &&
					event.filterCard(
						{
							name: "tao",
						},
						player,
						event
					)
				) {
					list.push(["基本", "", "tao"]);
				}
				if (
					!player.storage.rehuomo.shan &&
					event.filterCard(
						{
							name: "shan",
						},
						player,
						event
					)
				) {
					list.push(["基本", "", "shan"]);
				}
				if (
					!player.storage.rehuomo.jiu &&
					event.filterCard(
						{
							name: "jiu",
						},
						player,
						event
					)
				) {
					list.push(["基本", "", "jiu"]);
				}
				return ui.create.dialog("活墨", [list, "vcard"], "hidden");
			},
			check: function (button) {
				var player = _status.event.player;
				var card = {
					name: button.link[2],
					nature: button.link[3],
				};
				if (
					game.hasPlayer(function (current) {
						return player.canUse(card, current) && get.effect(current, card, player, player) > 0;
					})
				) {
					switch (button.link[2]) {
						case "tao":
							return 5;
						case "jiu":
							return 3.01;
						case "shan":
							return 3.01;
						case "sha":
							if (button.link[3] == "fire") return 2.95;
							else if (button.link[3] == "fire") return 2.92;
							else return 2.9;
					}
				}
				return 0;
			},
			backup: function (links, player) {
				return {
					check: function (card) {
						return 1 / Math.max(0.1, get.value(card));
					},
					filterCard: function (card) {
						return get.type(card) != "basic" && get.color(card) == "black";
					},
					viewAs: {
						name: links[0][2],
						nature: links[0][3],
						suit: "none",
						number: null,
						isCard: true,
					},
					position: "he",
					popname: true,
					ignoreMod: true,
					precontent: function () {
						"step 0";
						player.logSkill("rehuomo");
						var card = event.result.cards[0];
						event.card = card;
						player.$throw(card, 1000);
						game.log(player, "将", card, "置于牌堆顶");
						event.result.card = {
							name: event.result.card.name,
							nature: event.result.card.nature,
						};
						event.result.cards = [];
						player.lose(card, ui.cardPile, "visible", "insert");
						if (!player.storage.rehuomo_a1) player.storage.rehuomo_a1 = "";
						var cc = get.translation(event.result.card);
						var num = "";
						if (player.storage.rehuomo_a1.indexOf(cc) == -1) player.storage.rehuomo_a1 += cc;
						if (player.storage.rehuomo_a1.indexOf("杀") != -1) num += "杀";
						//    if(player.storage.rehuomo_a1.indexOf('火杀')!=-1)num+='火杀';
						//     if(player.storage.rehuomo_a1.indexOf('雷杀')!=-1)num+='雷杀';
						if (player.storage.rehuomo_a1.indexOf("桃") != -1) num += "桃";
						if (player.storage.rehuomo_a1.indexOf("闪") != -1) num += "闪";
						if (player.storage.rehuomo_a1.indexOf("酒") != -1) num += "酒";
						player.storage.rehuomo_a = "";
						player.addTempSkill("rehuomo_a");
						player.addMark("rehuomo_a", num);
						("step 1");
						game.delay();
					},
				};
			},
			prompt: function (links, player) {
				return "将一张黑色非基本牌置于牌堆顶并视为使用一张" + get.translation(links[0][3] || "") + get.translation(links[0][2]);
			},
		},
		ai: {
			order: function () {
				var player = _status.event.player;
				var event = _status.event;
				if (
					!player.storage.rehuomo.jiu &&
					event.filterCard(
						{
							name: "jiu",
						},
						player,
						event
					) &&
					get.effect(player, {
						name: "jiu",
					}) > 0
				) {
					return 3.1;
				}
				return 2.9;
			},
			respondSha: true,
			fireAttack: true,
			respondShan: true,
			skillTagFilter: function (player, tag, arg) {
				if (tag == "fireAttack") return true;
				if (
					player.hasCard(function (card) {
						return get.color(card) == "black" && get.type(card) != "basic";
					}, "he")
				) {
					if (!player.storage.rehuomo) player.storage.rehuomo = {};
					if (tag == "respondSha") {
						if (arg != "use") return false;
						if (player.storage.rehuomo.sha) return false;
					} else if (tag == "respondShan") {
						if (player.storage.rehuomo.shan) return false;
					} else {
						if (player.storage.rehuomo.tao && player.storage.rehuomo.jiu) return false;
					}
				} else {
					return false;
				}
			},
			result: {
				player: 1,
			},
		},
	};
	//==========界钟繇 活墨==========//
	//==========谋黄忠 烈弓==========//
	lib.skill.sbliegong = {
		audio: 2,
		mod: {
			cardnature: function (card, player) {
				if (!player.getVEquip(1) && get.name(card, player) == "sha") return false;
			},
		},
		trigger: {
			player: "useCardToPlayered",
		},
		filter: function (event, player) {
			return !event.getParent()._sbliegong_player && event.targets.length == 1 && event.card.name == "sha" && player.getStorage("sbliegong").length > 0;
		},
		prompt2: function (event, player) {
			var str = "",
				storage = player.getStorage("sbliegong");
			if (storage.length > 1) {
				str += "亮出牌堆顶的" + get.cnNumber(storage.length - 1) + "张牌并增加伤害；且";
			}
			str += "令" + get.translation(event.target) + "不能使用花色为";
			for (var i = 0; i < storage.length; i++) {
				str += get.translation(storage[i]);
			}
			str += "的牌响应" + get.translation(event.card);
			return str;
		},
		logTarget: "target",
		check: function (event, player) {
			var target = event.target;
			if (get.attitude(player, target) > 0) return false;
			if (
				target.hasSkillTag("filterDamage", null, {
					player: player,
					card: event.card,
				})
			)
				return false;
			var storage = player.getStorage("sbliegong");
			if (storage.length >= 4) return true;
			if (storage.length < 3) return false;
			if (target.hasShan()) return storage.includes("heart") && storage.includes("diamond");
			return true;
		},
		content: function () {
			var storage = player.getStorage("sbliegong").slice(0);
			var num = storage.length - 1;
			var evt = trigger.getParent();
			if (num > 0) {
				if (typeof evt.baseDamage != "number") evt.baseDamage = 1;
				var cards = get.cards(num);
				player.showCards(cards.slice(0), get.translation(player) + "发动了【烈弓】");
				while (cards.length > 0) {
					var card = cards.pop();
					if (storage.includes(get.suit(card, false))) evt.baseDamage++;
					ui.cardPile.insertBefore(card, ui.cardPile.firstChild);
				}
				game.updateRoundNumber();
			}
			evt._sbliegong_player = player;
			player.addTempSkill("sbliegong_clear");
			var target = trigger.target;
			target.addTempSkill("sbliegong_block");
			if (!target.storage.sbliegong_block) target.storage.sbliegong_block = [];
			target.storage.sbliegong_block.push([evt.card, storage]);
			//   player.unmarkSkill('sbliegong_mark');
		},
		ai: {
			threaten: 3.5,
			directHit_ai: true,
			halfneg: true,
			skillTagFilter: function (player, tag, arg) {
				if (arg && arg.card && arg.card.name == "sha") {
					var storage = player.getStorage("sbliegong");
					if (storage.length < 3 || !storage.includes("heart") || !storage.includes("diamond")) return false;
					var target = arg.target;
					if (target.hasSkill("bagua_skill") || target.hasSkill("bazhen") || target.hasSkill("rw_bagua_skill")) return false;
					return true;
				}
				return false;
			},
		},

		group: "sbliegong_count",
		subSkill: {
			mark: {
				intro: {},
				sub: true,
			},
			clear: {
				trigger: {
					player: "useCardAfter",
				},
				forced: true,
				charlotte: true,
				popup: false,
				filter: function (event, player) {
					return event._sbliegong_player == player;
				},
				content: function () {
					player.unmarkSkill("sbliegong");
					player.unmarkSkill("sbliegong_mark");
					player.storage.sbliegong = [];
				},
				sub: true,
			},
			block: {
				mod: {
					cardEnabled: function (card, player) {
						if (!player.storage.sbliegong_block) return;
						var suit = get.suit(card);
						if (suit == "none") return;
						var evt = _status.event;
						if (evt.name != "chooseToUse") evt = evt.getParent("chooseToUse");
						if (!evt || !evt.respondTo || evt.respondTo[1].name != "sha") return;
						for (var i of player.storage.sbliegong_block) {
							if (i[1].includes(suit)) return false;
						}
					},
				},
				trigger: {
					player: ["damageBefore", "damageCancelled", "damageZero"],
					target: ["shaMiss", "useCardToExcluded", "useCardToEnd"],
					global: ["useCardEnd"],
				},
				forced: true,
				firstDo: true,
				charlotte: true,
				popup: false,
				onremove: function (player) {
					delete player.storage.sbliegong_block;
					delete player.storage.sbliegong_blocker;
				},
				filter: function (event, player) {
					if (!event.card || !player.storage.sbliegong_block) return false;
					for (var i of player.storage.sbliegong_block) {
						if (i[0] == event.card) return true;
					}
					return false;
				},
				content: function () {
					var storage = player.storage.sbliegong_block;
					for (var i = 0; i < storage.length; i++) {
						if (storage[i][0] == trigger.card) {
							storage.splice(i--, 1);
						}
					}
					if (!storage.length) player.removeSkill("sbliegong_block");
					else lib.skill.sbliegong.updateBlocker(target);
				},
			},
			count: {
				trigger: {
					player: "useCard",
					target: "useCardToTargeted",
				},
				forced: true,
				locked: false,
				popup: false,
				filter: function (event, player, name) {
					if (name != "useCard" && player == event.player) return false;
					var suit = get.suit(event.card);
					if (!lib.suit.includes(suit)) return false;
					if (player.storage.sbliegong && player.storage.sbliegong.includes(suit)) return false;
					return true;
				},
				content: function () {
					player.markAuto("sbliegong", [get.suit(trigger.card)]);
					if (!player.storage.sbliegong) player.storage.sbliegong = [];
					player.storage.sbliegongx = player.storage.sbliegong.sortBySuit().join("");
					player.storage.sbliegong_mark = "";
					player.addMark("sbliegong_mark", player.storage.sbliegongx);
				},
				sub: true,
			},
		},
	};
	//==========谋黄忠 烈弓==========//
	//==========神张飞 神裁==========//
	lib.skill.shencai = {
		audio: 2,
		enable: "phaseUse",
		usable: 1,
		filter: function (event, player) {
			var count = player.getStat("skill").shencai;
			if (count && count > player.countMark("shencai")) return false;
			return true;
		},
		filterTarget: lib.filter.notMe,
		onremove: true,
		prompt: "请选择一名其他角色",
		content: function () {
			var next = target.judge();
			next.callback = lib.skill.shencai.contentx;
		},
		ai: {
			order: 8,
			result: { target: -1 },
		},
		contentx: function () {
			var card = event.judgeResult.card;
			var player = event.getParent(2).player;
			var target = event.getParent(2).target;
			var list = [],
				str = lib.skill.shencai.getStr(card);
			player.gain(card, "gain2");
			for (var i in lib.skill.shencai.filterx) {
				if (str.indexOf(lib.skill.shencai.filterx[i]) != -1) list.push("shencai_" + i);
			}
			if (list.length) {
				for (var i in lib.skill.shencai.filterx) {
					var num = target.countMark("shencai_" + i);
					if (num > 0) {
						target.removeMark("shencai_" + i, num);
						target.removeSkill("shencai_" + i);
					}
				}
				if (target.isIn()) {
					for (var i of list) {
						target.addSkill(i);
						target.addMark(i, 1);
					}
				}
			} else if (target.isIn()) {
				player.gainPlayerCard(target, true, "hej");
				target.addMark("shencai_death", 1);
				target.addSkill("shencai_death");
			}
		},
		filterx: {
			losehp: "体力",
			weapon: "武器",
			respond: "打出",
			distance: "距离",
		},
		getStr: function (node) {
			var str = "",
				name = node.name;
			if (lib.translate[name + "_info"]) {
				if (lib.card[name].type && lib.translate[lib.card[name].type]) str += "" + get.translation(lib.card[name].type) + "牌|";
				if (get.subtype(name)) {
					str += "" + get.translation(get.subtype(name)) + "|";
				}
				if (lib.card[name] && lib.card[name].addinfomenu) {
					str += "" + lib.card[name].addinfomenu + "|";
				}
				if (get.subtype(name) == "equip1") {
					var added = false;
					if (lib.card[node.name] && lib.card[node.name].distance) {
						var dist = lib.card[node.name].distance;
						if (dist.attackFrom) {
							added = true;
							str += "攻击范围：" + (-dist.attackFrom + 1) + "|";
						}
					}
					if (!added) {
						str += "攻击范围：1|";
					}
				}
			}
			if (lib.card[name].cardPrompt) {
				str += "" + lib.card[name].cardPrompt(node) + "|";
			} else if (lib.translate[name + "_info"]) {
				str += "" + lib.translate[name + "_info"] + "|";
			}
			if (lib.card[name].yingbian_prompt && get.is.yingbian(node)) {
				if (typeof lib.card[name].yingbian_prompt == "function") str += "应变：" + lib.card[name].yingbian_prompt(node) + "|";
				else str += "应变：" + lib.card[name].yingbian_prompt + "|";
			}
			return str;
		},
		subSkill: {
			losehp: {
				charlotte: true,
				marktext: "笞",
				trigger: { player: "damageEnd" },
				forced: true,
				content: function () {
					player.loseHp(trigger.num);
				},
				ai: {
					effect: {
						target: function (card, player, target, current) {
							if (get.tag(card, "damage") && current < 0) return 1.6;
						},
					},
				},
				intro: {
					name: "神裁 - 体力",
					name2: "笞",
					content: "锁定技。当你受到伤害后，你失去等量的体力。",
					onunmark: true,
				},
			},
			weapon: {
				charlotte: true,
				marktext: "杖",
				trigger: { target: "useCardToTargeted" },
				forced: true,
				filter: function (event, player) {
					return event.card.name == "sha";
				},
				content: function () {
					trigger.directHit.add(player);
					game.log(player, "不可响应", trigger.card);
				},
				intro: {
					name: "神裁 - 武器",
					name2: "杖",
					content: "锁定技。当你成为【杀】的目标后，你不能使用牌响应此【杀】。",
					onunmark: true,
				},
				global: "shencai_weapon_ai",
			},
			ai: {
				ai: {
					directHit_ai: true,
					skillTagFilter: function (player, tag, arg) {
						if (!arg || !arg.card || arg.card.name != "sha") return false;
						if (!arg.target || !arg.target.hasSkill("shencai_weapon")) return false;
						return true;
					},
				},
			},
			respond: {
				charlotte: true,
				marktext: "徒",
				trigger: {
					player: "loseAfter",
					global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
				},
				forced: true,
				filter: function (event, player) {
					if (
						!player.hasCard(function (card) {
							return lib.filter.cardDiscardable(card, player, "shencai_respond");
						}, "h")
					)
						return false;
					var evt = event.getParent("shencai_respond");
					if (evt && evt.player == player) return false;
					evt = event.getl(player);
					return evt && evt.hs && evt.hs.length > 0;
				},
				content: function () {
					var cards = player.getCards("h", function (card) {
						return lib.filter.cardDiscardable(card, player, "shencai_respond");
					});
					if (cards.length > 0) player.discard(cards.randomGet());
				},
				intro: {
					name: "神裁 - 打出",
					name2: "徒",
					content: "锁定技。当你失去手牌后，你随机弃置一张手牌（不嵌套触发）。",
					onunmark: true,
				},
			},
			distance: {
				charlotte: true,
				marktext: "流",
				trigger: { player: "phaseJieshuBegin" },
				forced: true,
				content: function () {
					player.turnOver();
				},
				intro: {
					name: "神裁 - 距离",
					name2: "流",
					content: "锁定技。结束阶段开始时，你翻面。",
					onunmark: true,
				},
			},
			death: {
				charlotte: true,
				marktext: "死",
				mod: {
					maxHandcard: function (player, num) {
						return num - player.countMark("shencai_death");
					},
				},
				trigger: { player: "phaseEnd" },
				forced: true,
				filter: function (event, player) {
					return player.countMark("shencai_death") > game.countPlayer();
				},
				content: function () {
					player.die();
				},
				intro: {
					name: "神裁 - 死",
					name2: "死",
					content: "锁定技。你的角色手牌上限-#；回合结束时，若场上存活人数小于#，则你死亡。",
					onunmark: true,
				},
			},
		},
	};
	//==========神张飞 神裁==========//
	//==========神张飞 巡使==========//
	lib.skill.xunshi = {
		audio: 2,
		mod: {
			cardname: function (card) {
				if (lib.skill.xunshi.isXunshi(card) && get.position(card) == "h") return "sha";
			},
			cardnature: function (card) {
				if (lib.skill.xunshi.isXunshi(card) && get.position(card) == "h") return false;
			},
			suit: function (card) {
				if (lib.skill.xunshi.isXunshi(card) && get.position(card) == "h") return "none";
			},
			targetInRange: function (card) {
				if (get.color(card) == "none") return true;
			},
			cardUsable: function (card) {
				if (get.color(card) == "none") return Infinity;
			},
		},
		isXunshi: function (card) {
			var info = lib.card[card.name];
			if (!info || (info.type != "trick" && info.type != "delay")) return false;
			if (info.notarget) return false;
			if (info.selectTarget != undefined) {
				if (Array.isArray(info.selectTarget)) {
					if (info.selectTarget[0] < 0) return !info.toself;
					return info.selectTarget[0] != 1 || info.selectTarget[1] != 1;
				} else {
					if (info.selectTarget < 0) return !info.toself;
					return info.selectTarget != 1;
				}
			}
			return false;
		},
		trigger: { player: "useCard2" },
		forced: true,
		filter: function (event, player) {
			return get.color(event.card) == "none";
		},
		content: function () {
			"step 0";
			if (player.countMark("shencai") < 4 && player.hasSkill("shencai", null, null, false)) {
				player.addMark("shencai", 1, false);
				lib.skill.shencai.usable++;
			}
			var level = player.countMark("shencai");
			if (level == 1) {
				lib.translate["shencai_info"] = "出牌阶段限两次，你可以令一名其他角色进行判定且你获得判定牌。若判定牌包含以下内容，其获得（已有标记则改为修改）对应标记：{⒈体力：“笞”标记，每次受到伤害后失去等量体力；⒉武器：“杖”标记，无法响应【杀】；⒊打出：“徒”标记，以此法外失去手牌后随机弃置一张手牌；⒋距离：“流”标记，结束阶段将武将牌翻面}；若判定牌不包含以上内容，该角色获得一个“死”标记且手牌上限-X、X大于场上存活人数的角色回合结束时，其直接死亡（X为其“死”标记数）。";
			}
			if (level == 2) {
				lib.translate["shencai_info"] = "出牌阶段限三次，你可以令一名其他角色进行判定且你获得判定牌。若判定牌包含以下内容，其获得（已有标记则改为修改）对应标记：{⒈体力：“笞”标记，每次受到伤害后失去等量体力；⒉武器：“杖”标记，无法响应【杀】；⒊打出：“徒”标记，以此法外失去手牌后随机弃置一张手牌；⒋距离：“流”标记，结束阶段将武将牌翻面}；若判定牌不包含以上内容，该角色获得一个“死”标记且手牌上限-X、X大于场上存活人数的角色回合结束时，其直接死亡（X为其“死”标记数）。";
			}
			if (level == 3) {
				lib.translate["shencai_info"] = "出牌阶段限四次，你可以令一名其他角色进行判定且你获得判定牌。若判定牌包含以下内容，其获得（已有标记则改为修改）对应标记：{⒈体力：“笞”标记，每次受到伤害后失去等量体力；⒉武器：“杖”标记，无法响应【杀】；⒊打出：“徒”标记，以此法外失去手牌后随机弃置一张手牌；⒋距离：“流”标记，结束阶段将武将牌翻面}；若判定牌不包含以上内容，该角色获得一个“死”标记且手牌上限-X、X大于场上存活人数的角色回合结束时，其直接死亡（X为其“死”标记数）。";
			}
			if (level == 4) {
				lib.translate["shencai_info"] = "出牌阶段限五次，你可以令一名其他角色进行判定且你获得判定牌。若判定牌包含以下内容，其获得（已有标记则改为修改）对应标记：{⒈体力：“笞”标记，每次受到伤害后失去等量体力；⒉武器：“杖”标记，无法响应【杀】；⒊打出：“徒”标记，以此法外失去手牌后随机弃置一张手牌；⒋距离：“流”标记，结束阶段将武将牌翻面}；若判定牌不包含以上内容，该角色获得一个“死”标记且手牌上限-X、X大于场上存活人数的角色回合结束时，其直接死亡（X为其“死”标记数）。";
			}
			if (trigger.addCount !== false) {
				trigger.addCount = false;
				var stat = player.getStat().card,
					name = trigger.card.name;
				if (typeof stat[name] == "number") stat[name]--;
			}
			var info = get.info(trigger.card);
			if (info.allowMultiple == false) event.finish();
			else if (trigger.targets && !info.multitarget) {
				if (
					!game.hasPlayer(function (current) {
						return !trigger.targets.includes(current) && lib.filter.targetEnabled2(trigger.card, player, current);
					})
				)
					event.finish();
			} else event.finish();
			("step 1");
			var prompt2 = "为" + get.translation(trigger.card) + "增加任意个目标";
			player
				.chooseTarget(
					get.prompt("xunshi"),
					function (card, player, target) {
						var player = _status.event.player;
						return !_status.event.targets.includes(target) && lib.filter.targetEnabled2(_status.event.card, player, target);
					},
					[1, Infinity]
				)
				.set("prompt2", prompt2)
				.set("ai", function (target) {
					var trigger = _status.event.getTrigger();
					var player = _status.event.player;
					return get.effect(target, trigger.card, player, player);
				})
				.set("card", trigger.card)
				.set("targets", trigger.targets);
			("step 2");
			if (result.bool) {
				if (!event.isMine() && !event.isOnline()) game.delayx();
				event.targets = result.targets;
			} else {
				event.finish();
			}
			("step 3");
			if (event.targets) {
				player.line(event.targets, "fire");
				trigger.targets.addArray(event.targets);
			}
		},
	};
	//==========神张飞 巡使==========//
	//==========手杀留赞 奋音==========//
	lib.skill.fenyin = {
		locked: false,
		mod: {
			aiOrder: function (player, card, num) {
				if (typeof card == "object" && player == _status.currentPhase) {
					var evt = player.getLastUsed();
					if (evt && evt.card && get.color(evt.card) != "none" && get.color(card) != "none" && get.color(evt.card) != get.color(card)) {
						return num + 10;
					}
				}
			},
		},
		audio: 2,
		trigger: {
			player: "useCard",
		},
		frequent: true,
		//usable:3,
		filter: function (event, player) {
			if (_status.currentPhase != player) return false;
			var evt = player.getLastUsed(1);
			var color2 = get.color(event.card);
			//            player.storage.fenyin_mark = '';
			player.storage.fenyin_mark = color2 == "red" ? "红" : "黑";
			//          var    str=color2 == 'red' ? '红' : '黑';
			//     player.addMark('fenyin_mark',str);
			player.addTempSkill("fenyin_mark");
			if (!evt) return false;
			var color1 = get.color(evt.card);
			return color1 && color2 && color1 != "none" && color2 != "none" && color1 != color2;
		},
		content: function () {
			player.draw();
		},
		ai: {
			threaten: 3,
		},
		subSkill: {
			mark: {
				onremove: true,
				/* function (player) {  
			  player.removeMark("fenyin_mark");
				 },*/
				mark: true,
				intro: {
					content: function (storage, player, skill) {
						return player.storage.fenyin_mark;
					},
				},
			},
		},
	};
	//==========手杀留赞 奋音==========//
	//==========曹纯 缮甲==========//
	lib.skill.xinshanjia = {
		group: ["xinshanjia_count", "xinshanjia_mark"],
		locked: false,
		mod: {
			aiValue: function (player, card, num) {
				if ((player.storage.xinshanjia || 0) < 3 && get.type(card) == "equip" && !get.cardtag(card, "gifts")) {
					return num / player.hp;
				}
			},
		},
		audio: "shanjia",
		trigger: {
			player: "phaseUseBegin",
		},
		// intro: {
		// 	content: "本局游戏内已失去过#张装备牌",
		// },
		frequent: true,
		sync: function (player) {
			var history = player.actionHistory;
			var num = 0;
			var mm = 3;
			for (var i = 0; i < history.length; i++) {
				for (var j = 0; j < history[i].lose.length; j++) {
					if (history[i].lose[j].parent.name == "useCard") continue;
					num += history[i].lose[j].cards2.filter(function (card) {
						return get.type(card) == "equip";
					}).length;
					mm -= history[i].lose[j].cards2.filter(function (card) {
						return get.type(card, false) == "equip";
					}).length;
				}
			}
			player.storage.xinshanjia = num;
			if (mm > 0) {
				player.storage.xinshanjia_mark = mm;
				player.markSkill("xinshanjia_mark");
			}
			if (mm <= 0) {
				player.unmarkSkill("xinshanjia_mark");
				player.removeSkill("xinshanjia_mark");
			}
			if (num >= 3) {
				player.removeSkill("xinshanjia_mark");
			}
			// if (num > 0) player.markSkill("xinshanjia");
		},
		content: function () {
			"step 0";
			player.draw(3);
			("step 1");
			lib.skill.xinshanjia.sync(player);
			var num = 3 - player.storage.xinshanjia;
			if (num > 0) {
				player.chooseToDiscard("he", true, num).ai = get.disvalue;
			}
			("step 2");
			var bool1 = true,
				bool2 = true;
			if (result.cards) {
				var cards = result.cards;
				for (var i = 0; i < result.cards.length; i++) {
					var type = get.type(result.cards[i], "trick", result.cards[i].original == "h" ? player : false);
					if (type == "basic") bool1 = false;
					if (type == "trick") bool2 = false;
				}
			}
			if (bool1) player.addTempSkill("xinshanjia_sha", "phaseUseAfter");
			if (bool2) player.addTempSkill("xinshanjia_nodis", "phaseUseAfter");
			if (bool1 && bool2) {
				player.chooseUseTarget({ name: "sha" }, "是否视为使用一张【杀】？", false);
			}
		},
		ai: {
			threaten: 3,
			noe: true,
			reverseOrder: true,
			skillTagFilter: function (player) {
				if (player.storage.xinshanjia > 2) return false;
			},
			effect: {
				target: function (card, player, target) {
					if (player.storage.xinshanjia < 3 && get.type(card) == "equip" && !get.cardtag(card, "gifts")) return [1, 3];
				},
			},
		},
		subSkill: {
			count: {
				forced: true,
				silent: true,
				popup: false,
				trigger: {
					player: "loseEnd",
				},
				filter: function (event, player) {
					return event.cards2 && event.cards2.length > 0;
				},
				content: function () {
					lib.skill.xinshanjia.sync(player);
				},
			},
			mark: {
				mark: true,
				marktext: "缮甲 弃牌",
				intro: {},
				init: function (player) {
					player.addMark("xinshanjia_mark", 3);
				},
				onremove: function (player) {
					player.unmarkSkill("xinshanjia_mark");
				},
				sub: true,
			},
			sha: {
				mark: true,
				marktext: "杀次数+1",
				charlotte: true,
				intro: { content: "使用【杀】的次数上限+1" },
				mod: {
					cardUsable: function (card, player, num) {
						if (card.name == "sha") return num + 1;
					},
				},
			},
			nodis: {
				mark: true,
				marktext: "无距离限制",
				charlotte: true,
				intro: { content: "使用牌无距离限制" },
				mod: {
					targetInRange: () => true,
				},
			},
		},
	};
	//==========曹纯 缮甲==========//
	//==========诸葛恪 傲才==========//
	lib.skill.aocai = {
		audio: 2,
		audioname: ["gz_zhugeke"],
		enable: ["chooseToUse", "chooseToRespond"],
		hiddenCard: function (player, name) {
			if (player != _status.currentPhase && get.type(name) == "basic" && lib.inpile.includes(name)) return true;
		},
		filter: function (event, player) {
			if (event.responded || player == _status.currentPhase || event.aocai) return false;
			for (var i of lib.inpile) {
				if (get.type(i) == "basic" && event.filterCard(get.autoViewAs({ name: i }, "unsure"), player, event)) return true;
			}
			return false;
		},
		delay: false,
		content: function () {
			"step 0";
			event.cards = get.cards(get.mode() != "guozhan" && player.countCards("h") == 0 ? 4 : 2);
			player.directgains(event.cards, null, "aocai");
			("step 1");
			var evt = event.getParent(2);
			evt.set("aocai", true);
			evt.goto(0);
			var next = player.lose(event.cards, ui.cardPile, "visible", "insert");
			event.next.remove(next);
			evt.after.unshift(next);
			evt.onresult = function (result) {
				evt.after.remove(next);
				evt.next.unshift(next);
			};
		},
		ai: {
			effect: {
				target(card, player, target, effect) {
					if (get.tag(card, "respondShan")) return 0.7;
					if (get.tag(card, "respondSha")) return 0.7;
				},
			},
			order: 11,
			respondShan: true,
			respondSha: true,
			result: {
				player(player) {
					if (_status.event.dying) return get.attitude(player, _status.event.dying);
					return 1;
				},
			},
		},
	};
	//==========诸葛恪 傲才==========//
	//==========公孙康 据辽==========//
	lib.skill.juliao = {
		mod: {
			globalTo: function (from, to, distance) {
				return distance + game.countGroup() - 1;
			},
		},
		forced: true,
		trigger: {
			global: ["gameStart", "die"],
		},
		content: function () {
			var cc = game.countGroup() - 1;
			player.unmarkSkill("juliao_mark");
			if (cc > 0) {
				player.storage.juliao_mark = "";
				player.addSkill("juliao_mark");
				player.markSkill("juliao_mark", "", "据辽+ " + cc);
			}
		},
		subSkill: {
			mark: { intro: {} },
		},
	};
	//==========公孙康 据辽==========//
	//==========界张飞 厉勇==========//
	lib.skill.liyong2 = {
		audio: "retishen",
		mark: true,
		intro: {
			content: "铁骑！强命！加伤！然后掉血嘞…",
		},
		trigger: { player: "useCardToPlayered" },
		forced: true,
		sourceSkill: "liyong",
		filter: function (event, player) {
			if (!event.card || event.card.name != "sha") return false;
			var evt = event.getParent();
			if (evt.liyong) return false;
			var history = player.getHistory("useCard", function (evt) {
				return evt.card.name == "sha";
			});
			var evt2 = history[history.indexOf(evt) - 1];
			return evt2 && evt2.liyong;
		},
		logTarget: "target",
		content: function () {
			var target = trigger.target;
			target.addTempSkill("fengyin");
			trigger.directHit.add(target);
			var id = target.playerid;
			var map = trigger.customArgs;
			if (!map[id]) map[id] = {};
			if (!map[id].extraDamage) map[id].extraDamage = 0;
			map[id].extraDamage++;
			trigger.getParent().liyong2 = true;
		},
		group: ["liyong3", "liyong4"],
		subSkill: {
			fengyin: {
				init: function (player, skill) {
					player.addSkillBlocker(skill);
				},
				onremove: function (player, skill) {
					player.removeSkillBlocker(skill);
				},
				charlotte: true,
				skillBlocker: function (skill, player) {
					return !lib.skill[skill].charlotte && !get.is.locked(skill, player);
				},
				mark: true,
				marktext: "被厉勇",
				intro: {
					content: function (storage, player, skill) {
						var list = player.getSkills(null, false, false).filter(function (i) {
							return lib.skill.fengyin.skillBlocker(i, player);
						});
						if (list.length) return "失效技能：" + get.translation(list);
						return "无失效技能";
					},
				},
			},
		},
	};
	//==========界张飞 厉勇==========//
	//==========谋张飞 咆哮==========//
	lib.skill.sbpaoxiao = {
		audio: 2,
		mod: {
			cardUsable: function (card) {
				if (card.name == "sha") return Infinity;
			},
			targetInRange: function (card, player, target) {
				if (card.name == "sha" && player.getEquips(1).length > 0) return true;
			},
		},
		trigger: { player: "useCard" },
		forced: true,
		filter: function (event, player) {
			if (event.card.name != "sha") return false;
			var evt = event.getParent("phaseUse");
			if (!evt || evt.player != player) return false;
			return player.hasHistory(
				"useCard",
				function (evtx) {
					return evtx != event && evtx.card.name == "sha" && evtx.getParent("phaseUse") == evt;
				},
				event
			);
		},
		content: function () {
			if (!trigger.card.storage) trigger.card.storage = {};
			trigger.card.storage.sbpaoxiao = true;
			trigger.baseDamage++;
			trigger.directHit.addArray(game.players);
			player.addTempSkill("sbpaoxiao_effect", "phaseUseAfter");
		},
		subSkill: {
			effect: {
				charlotte: true,
				trigger: { player: "useCardToPlayered" },
				forced: true,
				popup: false,
				filter: function (event, player) {
					return event.card.storage && event.card.storage.sbpaoxiao && event.target.isIn();
				},
				content: function () {
					trigger.target.addTempSkill("sbpaoxiao_fengyin");
				},
				group: "sbpaoxiao_recoil",
			},
			recoil: {
				charlotte: true,
				trigger: { source: "damageSource" },
				forced: true,
				filter: function (event, player) {
					return event.card && event.card.storage && event.card.storage.sbpaoxiao && event.player.isIn();
				},
				content: function () {
					"step 0";
					player.loseHp();
					("step 1");
					var hs = player.getCards("h", function (card) {
						return lib.filter.cardDiscardable(card, player, "sbpaoxiao_recoil");
					});
					if (hs.length > 0) player.discard(hs.randomGet());
				},
			},
			fengyin: {
				init: function (player, skill) {
					player.addSkillBlocker(skill);
				},
				onremove: function (player, skill) {
					player.removeSkillBlocker(skill);
				},
				charlotte: true,
				skillBlocker: function (skill, player) {
					return !lib.skill[skill].charlotte && !get.is.locked(skill, player);
				},
				mark: true,
				marktext: "被咆哮",
				intro: {
					content: function (storage, player, skill) {
						var list = player.getSkills(null, false, false).filter(function (i) {
							return lib.skill.fengyin.skillBlocker(i, player);
						});
						if (list.length) return "失效技能：" + get.translation(list);
						return "无失效技能";
					},
				},
			},
		},
	};
	//==========谋张飞 咆哮==========//
	//==========界马超 铁骑==========//
	lib.skill.retieji = {
		audio: 2,
		audioname: ["boss_lvbu3"],
		trigger: { player: "useCardToPlayered" },
		check: function (event, player) {
			return get.attitude(player, event.target) <= 0;
		},
		filter: function (event, player) {
			return event.card.name == "sha";
		},
		logTarget: "target",
		content: function () {
			"step 0";
			player.judge(function () {
				return 0;
			});
			if (!trigger.target.hasSkill("retieji_fengyin")) {
				trigger.target.addTempSkill("retieji_fengyin");
			}
			("step 1");
			var suit = result.suit;
			var target = trigger.target;
			var num = target.countCards("h", "shan");
			target
				.chooseToDiscard("请弃置一张" + get.translation(suit) + "牌，否则不能使用闪抵消此杀", "he", function (card) {
					return get.suit(card) == _status.event.suit;
				})
				.set("ai", function (card) {
					var num = _status.event.num;
					if (num == 0) return 0;
					if (card.name == "shan") return num > 1 ? 2 : 0;
					return 8 - get.value(card);
				})
				.set("num", num)
				.set("suit", suit);
			("step 2");
			if (!result.bool) {
				trigger.getParent().directHit.add(trigger.target);
			}
		},
		subSkill: {
			fengyin: {
				init: function (player, skill) {
					player.addSkillBlocker(skill);
				},
				onremove: function (player, skill) {
					player.removeSkillBlocker(skill);
				},
				charlotte: true,
				skillBlocker: function (skill, player) {
					return !lib.skill[skill].charlotte && !get.is.locked(skill, player);
				},
				mark: true,
				intro: {
					content: function (storage, player, skill) {
						var list = player.getSkills(null, false, false).filter(function (i) {
							return lib.skill.fengyin.skillBlocker(i, player);
						});
						if (list.length) return "失效技能：" + get.translation(list);
						return "无失效技能";
					},
				},
			},
		},
		ai: {
			ignoreSkill: true,
			skillTagFilter: function (player, tag, arg) {
				if (tag == "directHit_ai") {
					return get.attitude(player, arg.target) <= 0;
				}
				if (!arg || arg.isLink || !arg.card || arg.card.name != "sha") return false;
				if (!arg.target || get.attitude(player, arg.target) >= 0) return false;
				if (!arg.skill || !lib.skill[arg.skill] || lib.skill[arg.skill].charlotte || lib.skill[arg.skill].persevereSkill || get.is.locked(arg.skill) || !arg.target.getSkills(true, false).includes(arg.skill)) return false;
			},
			directHit_ai: true,
		},
	};
	//==========界马超 铁骑==========//    	
	//==========旧谋曹丕 行殇==========//
	lib.skill.old_sbxingshang = {
		getLimit: 9,
		getList: [
			{
				cost: 2,
				prompt: () => "令一名角色复原武将牌",
				filter: () => game.hasPlayer(target => target.isLinked() || target.isTurnedOver()),
				filterTarget: (card, player, target) => target.isLinked() || target.isTurnedOver(),
				async content(player, target) {
					if (target.isLinked()) await target.link(false);
					if (target.isTurnedOver()) await target.turnOver(false);
				},
				ai: {
					result: {
						target(player, target) {
							let res = 0;
							if (target.isLinked()) res = 0.3;
							if (target.isTurnedOver()) res += 3.5 * get.threaten(target, player);
							return res;
						},
					},
				},
			},
			{
				cost: 2,
				prompt: () => "令一名角色摸" + get.cnNumber(Math.min(5, Math.max(2, game.dead.length))) + "张牌",
				filter: () => true,
				filterTarget: true,
				async content(player, target) {
					await target.draw(Math.min(5, Math.max(2, game.dead.length)));
				},
				ai: {
					result: {
						target(player, target) {
							return Math.min(5, Math.max(2, game.dead.length));
						},
					},
				},
			},
			{
				cost: 5,
				prompt: () => "令一名体力上限小于10的角色回复1点体力，增加1点体力上限，随机恢复一个废除的装备栏",
				filter: () => game.hasPlayer(target => target.maxHp < 10),
				filterTarget: true,
				async content(player, target) {
					await target.recover();
					await target.gainMaxHp();
					let list = Array.from({ length: 13 }).map((_, i) => "equip" + parseFloat(i + 1));
					list = list.filter(i => target.hasDisabledSlot(i));
					if (list.length) await target.enableEquip(list.randomGet());
				},
				ai: {
					result: {
						target(player, target) {
							let res = 0.2;
							if (target.isHealthy()) res += 0.4;
							if (
								Array.from({ length: 5 })
									.map((_, i) => "equip" + parseFloat(i + 1))
									.some(i => target.hasDisabledSlot(i))
							)
								res += 0.3;
							return res + get.recoverEffect(target, target, target) / 16;
						},
					},
				},
			},
			{
				cost: 5,
				prompt: () => "获得一名已阵亡角色的武将牌上的所有技能，然后失去〖行殇〗〖放逐〗〖颂威〗",
				filter: () => game.dead.some(target => target.getStockSkills(true, true).some(i => get.info(i) && !get.info(i).charlotte)),
				filterTarget(card, player, target) {
					if (!target.isDead()) return false;
					return target.getStockSkills(true, true).some(i => get.info(i) && !get.info(i).charlotte);
				},
				deadTarget: true,
				async content(player, target) {
					await player.changeSkills(
						target.getStockSkills(true, true).filter(i => get.info(i) && !get.info(i).charlotte),
						["old_sbxingshang", "old_sbfangzhu", "old_sbsongwei"]
					);
				},
				ai: {
					result: {
						player(player, target) {
							return ["name", "name1", "name2"].reduce((sum, name) => {
								if (!target[name] || !lib.character[target[name]] || (name == "name1" && target.name1 == target.name)) return sum;
								return sum + get.rank(target[name], true);
							}, 0);
						},
					},
				},
			},
		],
		marktext: "颂",
		intro: {
			name: "颂",
			content: "mark",
		},
		audio: "ext:凌梦自用/audio/skill:2",
		enable: "phaseUse",
		filter(event, player) {
			return get.info("old_sbxingshang").getList.some(effect => {
				return player.countMark("old_sbxingshang") >= effect.cost && effect.filter(player);
			});
		},
		usable: 2,
		chooseButton: {
			dialog() {
				let dialog = ui.create.dialog("行殇：请选择一项", "hidden");
				const list = get.info("old_sbxingshang").getList.slice();
				dialog.add([
					list.map(effect => {
						return [effect, "移去" + effect.cost + "个“颂”标记，" + effect.prompt()];
					}),
					"textbutton",
				]);
				return dialog;
			},
			filter(button, player) {
				const effect = button.link;
				return player.countMark("old_sbxingshang") >= effect.cost && effect.filter(player);
			},
			check(button) {
				const player = get.event().player,
					effect = button.link;
				return Math.max(
					...game
						.filterPlayer(target => {
							const filterTarget = effect.filterTarget;
							if (!filterTarget) return target == player;
							if (typeof filterTarget == "function") return filterTarget(null, player, target);
							return true;
						})
						.map(target => {
							game.broadcastAll(effect => (lib.skill["old_sbxingshang_aiSkill"].ai = effect.ai), effect);
							return get.effect(target, "old_sbxingshang_aiSkill", player, player);
						})
				);
			},
			backup(links, player) {
				const effect = links[0];
				return {
					effect: effect,
					audio: "old_sbxingshang",
					filterCard: () => false,
					selectCard: -1,
					filterTarget: effect.filterTarget,
					deadTarget: effect.deadTarget,
					async content(event, trigger, player) {
						const target = event.targets[0],
							effect = lib.skill.old_sbxingshang_backup.effect;
						player.removeMark("old_sbxingshang", effect.cost);
						await effect.content(player, target);
					},
					ai: effect.ai,
				};
			},
			prompt(links, player) {
				const effect = links[0],
					str = "###行殇###";
				return str + '<div class="text center">' + "移去" + effect.cost + "个“颂”标记，" + effect.prompt() + "</div>";
			},
		},
		ai: {
			order: 6.5,
			result: {
				player(player) {
					const list = get.info("old_sbxingshang").getList.filter(effect => {
						return player.countMark("old_sbxingshang") >= effect.cost && effect.filter(player);
					});
					return Math.max(
						...list.map(effect => {
							return Math.max(
								...game
									.filterPlayer(target => {
										const filterTarget = effect.filterTarget;
										if (!filterTarget) return target == player;
										if (typeof filterTarget == "function") return filterTarget(null, player, target);
										return true;
									})
									.map(target => {
										game.broadcastAll(effect => (lib.skill["old_sbxingshang_aiSkill"].ai = effect.ai), effect);
										return get.effect(target, "old_sbxingshang_aiSkill", player, player);
									})
							);
						})
					);
				},
			},
		},
		group: "old_sbxingshang_gain",
		subSkill: {
			aiSkill: {},
			backup: {},
			gain: {
				audio: "old_sbxingshang",
				trigger: { global: ["die", "damageEnd"] },
				filter(event, player) {
					if (player.countMark("old_sbxingshang") >= get.info("old_sbxingshang").getLimit) return false;
					return event.name == "die" || !player.getHistory("custom", evt => evt.old_sbxingshang).length;
				},
				forced: true,
				locked: false,
				async content(event, trigger, player) {
					player.addMark("old_sbxingshang", Math.min(2, get.info("old_sbxingshang").getLimit - player.countMark("old_sbxingshang")));
					if (trigger.name == "damage") player.getHistory("custom").push({ old_sbxingshang: true });
				},
			},
		},
	};
	//==========旧谋曹丕 行殇==========//
	//==========旧谋曹丕 放逐==========//
	lib.skill.old_sbfangzhu = {
		getList: [
			{
				cost: 1,
				prompt: () => "令一名其他角色于手牌中只能使用基本牌直到其回合结束",
				filter: player => game.hasPlayer(target => target != player && !target.getStorage("old_sbfangzhu_ban").includes("basic")),
				filterTarget: (card, player, target) => target != player && !target.getStorage("old_sbfangzhu_ban").includes("basic"),
				async content(player, target) {
					target.addTempSkill("old_sbfangzhu_ban", { player: "phaseEnd" });
					target.markAuto("old_sbfangzhu_ban", ["basic"]);
				},
				ai: {
					result: {
						target(player, target) {
							return -(target.countCards("hs") + 2) / 3;
						},
					},
				},
			},
			{
				cost: 2,
				prompt: () => "令一名其他角色于手牌中只能使用锦囊牌直到其回合结束",
				filter: player => game.hasPlayer(target => target != player && !target.hasSkill("old_sbfangzhu_kill")),
				filterTarget: (card, player, target) => target != player && !target.getStorage("old_sbfangzhu_ban").includes("trick"),
				async content(player, target) {
					target.addTempSkill("old_sbfangzhu_ban", { player: "phaseEnd" });
					target.markAuto("old_sbfangzhu_ban", ["trick"]);
				},
				ai: {
					result: {
						target(player, target) {
							return -(target.countCards("hs") + 2) / 2;
						},
					},
				},
			},
			{
				cost: 3,
				prompt: () => "令一名其他角色于手牌中只能使用装备牌直到其回合结束",
				filter: player => get.mode() != "doudizhu" && game.hasPlayer(target => target != player && !target.getStorage("old_sbfangzhu_ban").includes("equip")),
				filterTarget: (card, player, target) => target != player && !target.getStorage("old_sbfangzhu_ban").includes("equip"),
				async content(player, target) {
					target.addTempSkill("old_sbfangzhu_ban", { player: "phaseEnd" });
					target.markAuto("old_sbfangzhu_ban", ["equip"]);
				},
				ai: {
					result: {
						target(player, target) {
							return -target.countCards("hs") - 2;
						},
					},
				},
			},
			{
				cost: 2,
				prompt: () => "令一名其他角色的非Charlotte技能失效直到其回合结束",
				filter: player => get.mode() != "doudizhu" && game.hasPlayer(target => target != player),
				filterTarget: lib.filter.notMe,
				async content(player, target) {
					target.addTempSkill("old_sbfangzhu_baiban", { player: "phaseEnd" });
				},
				ai: {
					result: {
						target(player, target) {
							return -target.getSkills(null, false).filter(i => get.info(i) && !get.info(i).charlotte).length * get.threaten(target, player);
						},
					},
				},
			},
			{
				cost: 2,
				prompt: () => "令一名其他角色不能响应除其外的角色使用的牌直到其回合结束",
				filter: player => get.mode() != "doudizhu" && game.hasPlayer(target => target != player && !target.hasSkill("old_sbfangzhu_kill")),
				filterTarget: lib.filter.notMe,
				async content(player, target) {
					target.addTempSkill("old_sbfangzhu_kill", { player: "phaseEnd" });
				},
				ai: {
					result: {
						target(player, target) {
							return -(target.countCards("hs") + 2) / target.hp;
						},
					},
				},
			},
			{
				cost: 3,
				prompt: () => "令一名其他角色将武将牌翻面",
				filter: player => get.mode() != "doudizhu" && game.hasPlayer(target => target != player),
				filterTarget: lib.filter.notMe,
				async content(player, target) {
					await target.turnOver();
				},
				ai: {
					result: {
						target(player, target) {
							return target.isTurnedOver() ? 3.5 : -3.5;
						},
					},
				},
			},
		],
		audio: "ext:凌梦自用/audio/skill:2",
		enable: "phaseUse",
		filter(event, player) {
			return get.info("old_sbfangzhu").getList.some(effect => {
				return player.countMark("old_sbxingshang") >= effect.cost && effect.filter(player);
			});
		},
		usable: 1,
		chooseButton: {
			dialog() {
				let dialog = ui.create.dialog("放逐：请选择一项", "hidden");
				const list = get.info("old_sbfangzhu").getList.slice();
				dialog.add([
					list.map(effect => {
						return [effect, "移去" + effect.cost + "个“颂”标记，" + effect.prompt()];
					}),
					"textbutton",
				]);
				return dialog;
			},
			filter(button, player) {
				const effect = button.link;
				return player.countMark("old_sbxingshang") >= effect.cost && effect.filter(player);
			},
			check(button) {
				const player = get.event().player,
					effect = button.link;
				return Math.max(
					...game
						.filterPlayer(target => {
							const filterTarget = effect.filterTarget;
							if (!filterTarget) return target == player;
							if (typeof filterTarget == "function") return filterTarget(null, player, target);
							return true;
						})
						.map(target => {
							game.broadcastAll(effect => (lib.skill["old_sbxingshang_aiSkill"].ai = effect.ai), effect);
							return get.effect(target, "old_sbxingshang_aiSkill", player, player);
						})
				);
			},
			backup(links, player) {
				const effect = links[0];
				return {
					effect: effect,
					audio: "old_sbfangzhu",
					filterCard: () => false,
					selectCard: -1,
					filterTarget: effect.filterTarget,
					async content(event, trigger, player) {
						const target = event.targets[0],
							effect = lib.skill.old_sbfangzhu_backup.effect;
						player.removeMark("old_sbxingshang", effect.cost);
						await effect.content(player, target);
					},
					ai: effect.ai,
				};
			},
			prompt(links, player) {
				const effect = links[0],
					str = "###放逐###";
				return str + '<div class="text center">' + "移去" + effect.cost + "个“颂”标记，" + effect.prompt() + "</div>";
			},
		},
		ai: {
			combo: "old_sbxingshang",
			order: 7,
			result: {
				player(player) {
					const list = get.info("old_sbfangzhu").getList.filter(effect => {
						return player.countMark("old_sbxingshang") >= effect.cost && effect.filter(player);
					});
					return Math.max(
						...list.map(effect => {
							return Math.max(
								...game
									.filterPlayer(target => {
										const filterTarget = effect.filterTarget;
										if (!filterTarget) return target == player;
										if (typeof filterTarget == "function") return filterTarget(null, player, target);
										return true;
									})
									.map(target => {
										game.broadcastAll(effect => (lib.skill["old_sbxingshang_aiSkill"].ai = effect.ai), effect);
										return get.effect(target, "old_sbxingshang_aiSkill", player, player);
									})
							);
						})
					);
				},
			},
		},
		subSkill: {
			backup: {},
			kill: {
				charlotte: true,
				mark: true,
				marktext: "放逐 不可响应",
				intro: { content: "不能响应其他角色使用的牌" },
				trigger: { global: "useCard1" },
				filter(event, player) {
					return event.player != player;
				},
				forced: true,
				popup: false,
				async content(event, trigger, player) {
					trigger.directHit.add(player);
				},
			},
			ban: {
				charlotte: true,
				onremove: true,
				mark: true,
				marktext: "放逐 限制出牌",
				intro: {
					markcount: () => 0,
					content(storage) {
						if (storage.length > 1) return "不能使用手牌";
						return "于手牌中只能使用" + get.translation(storage[0]) + "牌";
					},
				},
				mod: {
					cardEnabled(card, player) {
						const storage = player.getStorage("old_sbfangzhu_ban");
						const hs = player.getCards("h"),
							cards = [card];
						if (Array.isArray(card.cards)) cards.addArray(card.cards);
						if (cards.containsSome(...hs) && (storage.length > 1 || !storage.includes(get.type2(card)))) return false;
					},
					cardSavable(card, player) {
						const storage = player.getStorage("old_sbfangzhu_ban");
						const hs = player.getCards("h"),
							cards = [card];
						if (Array.isArray(card.cards)) cards.addArray(card.cards);
						if (cards.containsSome(...hs) && (storage.length > 1 || !storage.includes(get.type2(card)))) return false;
					},
				},
			},
			baiban: {
				init: function (player, skill) {
					player.addSkillBlocker(skill);
				},
				onremove: function (player, skill) {
					player.removeSkillBlocker(skill);
				},
				charlotte: true,
				skillBlocker: function (skill, player) {
					return !lib.skill[skill].charlotte;
				},
				marktext: "放逐 技能失效",
				mark: true,
				intro: {
					content: function (storage, player, skill) {
						var list = player.getSkills(null, false, false).filter(function (i) {
							return lib.skill.baiban.skillBlocker(i, player);
						});
						if (list.length) return "失效技能：" + get.translation(list);
						return "无失效技能";
					},
				},
			},
		},
	};
	//==========旧谋曹丕 放逐==========//

	//==========曹髦 放逐==========//
	lib.skill.mbcmfangzhu = {
		audio: 2,
		persevereSkill: true,
		inherit: "sbfangzhu",
		filter(event, player) {
			const target = player.storage.mbcmfangzhu;
			return game.hasPlayer(current => current !== player && (target ? target != current : true));
		},
		usable: 1,
		chooseButton: {
			dialog() {
				const dialog = ui.create.dialog("放逐：令一名其他角色...", "hidden");
				dialog.add([
					[
						[1, "不能使用手牌中的非锦囊牌直到其回合结束"],
						[2, "非Charlotte技能失效直到其回合结束"],
					],
					"textbutton",
				]);
				return dialog;
			},
			check(button) {
				const player = get.player();
				if (button.link === 2) {
					if (
						game.hasPlayer(target => {
							if (target.hasSkill("mbcmfangzhu_ban") || target.hasSkill("fengyin") || target.hasSkill("baiban")) return false;
							return (
								get.attitude(player, target) < 0 &&
								["name", "name1", "name2"]
									.map((sum, name) => {
										if (target[name] && (name != "name1" || target.name != target.name1)) {
											if (get.character(target[name])) return get.rank(target[name], true);
										}
										return 0;
									})
									.reduce((p, c) => {
										return p + c;
									}, 0) > 5
							);
						})
					)
						return 6;
				}
				return button.link === 1 ? 1 : 0;
			},
			backup(links, player) {
				return {
					num: links[0],
					audio: "mbcmfangzhu",
					filterCard: () => false,
					selectCard: -1,
					filterTarget(card, player, target) {
						if (target == player) return false;
						const num = lib.skill.mbcmfangzhu_backup.num,
							storage = target.getStorage("mbcmfangzhu_ban"),
							targetx = player.storage.mbcmfangzhu;
						if (target == targetx) return false;
						return num != 1 || !storage.length;
					},
					async content(event, trigger, player) {
						const target = event.target;
						const num = lib.skill.mbcmfangzhu_backup.num;
						player.storage.mbcmfangzhu = target;
						let evt = event.getParent("phaseUse", true);
						if (evt) evt.fangzhuUsed = true;
						player
							.when("phaseUseEnd")
							.filter(evtx => !evtx.fangzhuUsed)
							.then(() => {
								player.storage.mbcmfangzhu = player;
							});
						switch (num) {
							case 1:
								target.addTempSkill("mbcmfangzhu_ban", { player: "phaseEnd" });
								target.markAuto("mbcmfangzhu_ban", ["trick"]);
								lib.skill.mbcmfangzhu_ban.init(target, "mbcmfangzhu_ban");
								break;
							case 2:
								target.addTempSkill("mbcmfangzhu_baiban", { player: "phaseEnd" });
								break;
						}
					},
					ai: {
						result: {
							target(player, target) {
								switch (lib.skill.mbcmfangzhu_backup.num) {
									case 1:
										return -target.countCards("h", card => get.type(card) != "trick") - 1;
									case 2:
										return -target.getSkills(null, null, false).reduce((sum, skill) => {
											return sum + Math.max(get.skillRank(skill, "out"), get.skillRank(skill, "in"));
										}, 0);
								}
							},
						},
					},
				};
			},
			prompt(links, player) {
				const str = "###放逐###";
				switch (links[0]) {
					case 1:
						return str + "令一名其他角色不能使用手牌中的非锦囊牌直到其回合结束";
					case 2:
						return str + "令一名其他角色的非Charlotte技能失效直到其回合结束";
				}
			},
		},
		ai: {
			order: 10,
			result: {
				player(player) {
					return game.hasPlayer(current => get.attitude(player, current) < 0) ? 1 : 0;
				},
			},
		},
		subSkill: {
			backup: {},
			baiban: {
				init(player, skill) {
					player.addSkillBlocker(skill);
					player.addTip(skill, "放逐 技能失效");
				},
				onremove(player, skill) {
					player.removeSkillBlocker(skill);
					player.removeTip(skill);
				},
				inherit: "baiban",
				marktext: "放逐 技能失效",
			},
			ban: {
				init(player, skill) {
					let storage = player.getStorage(skill);
					if (storage.length) {
						player.addTip(skill, "放逐 限" + (storage.length === 1 ? get.translation(storage[0])[0] : "手牌"));
					}
				},
				onremove(player, skill) {
					player.removeTip(skill);
					delete player.storage[skill];
				},
				charlotte: true,
				mark: true,
				marktext: "放逐 限制出牌",
				intro: {
					markcount: () => 0,
					content(storage) {
						if (storage.length > 1) return "不能使用手牌";
						return "不能使用手牌中的非" + get.translation(storage[0]) + "牌";
					},
				},
				mod: {
					cardEnabled(card, player) {
						const storage = player.getStorage("mbcmfangzhu_ban");
						const hs = player.getCards("h"),
							cards = [card];
						if (Array.isArray(card.cards)) cards.addArray(card.cards);
						if (cards.containsSome(...hs) && !storage.includes(get.type2(card))) return false;
					},
					cardSavable(card, player) {
						const storage = player.getStorage("mbcmfangzhu_ban");
						const hs = player.getCards("h"),
							cards = [card];
						if (Array.isArray(card.cards)) cards.addArray(card.cards);
						if (cards.containsSome(...hs) && !storage.includes(get.type2(card))) return false;
					},
				},
			},
		},
	};
	//==========曹髦 放逐==========//
	//==========周处 乡害==========//
	lib.skill.xianghai = {
		mark: true,
		marktext: "乡害",
		intro: { name: "乡害", content: "令所有其他角色手牌上限减一" },
		audio: 2,
		group: ["xianghai_gg", "xianghai_a"],
		//global:'xianghai_g',
		trigger: {
			global: "phaseBefore",
			player: "enterGame",
		},
		forced: true,
		filter: function (event, player) {
			return event.name != "phase" || game.phaseNumber == 0;
		},
		logTarget: () => game.filterPlayer().sortBySeat(),
		content: function () {
			"step 0";
			game.countPlayer(function (current) {
				current.addSkill("xianghai_g");
			});
			game.log(player, "令所有其他角色手牌上限减一");
			game.delayx();
			player.markSkill("xianghai");
		},
		mod: {
			cardname: function (card) {
				if (get.type(card, null, false) == "equip") return "jiu";
			},
		},
		subSkill: {
			g: {
				mod: {
					maxHandcard: function (player, num) {
						return (
							num -
							game.countPlayer(function (current) {
								return current != player && current.hasSkill("xianghai");
							})
						);
					},
				},
			},

			gg: {
				mark: true,
				marktext: "乡害",
				forced: true,
				firstDo: true,
				popup: false,
				trigger: {
					global: ["gameDrawAfter", "phaseDiscardBegin"],
				},
				filter: function (event, player) {
					var target = _status.currentPhase;
					return target && target != player && target.isAlive();
				},
				content: function () {
					player.logSkill("xianghai");
				},
			},

			a: {
				trigger: {
					player: ["useCard1"],
				},
				forced: true,
				firstDo: true,
				popup: false,
				filter: function (event, player) {
					return event.card && event.card.name == "jiu" && event.cards && event.cards.length == 1 && get.type(event.cards[0]) == "equip";
				},
				content: function () {
					player.logSkill("xianghai");
				},
			},
		},
		ai: {
			threaten: 2,
		},
	};
	//==========周处 乡害==========//
	//==========谋孙策 制霸==========//
	lib.skill.sbzhiba = {
		audio: 2,
		trigger: { player: "dying" },
		filter: function (event, player) {
			if (!player.hasZhuSkill("sbzhiba")) return false;
			return player.hp <= 0;
		},
		zhuSkill: true,
		limited: true,
		mark: true,
		skillAnimation: true,
		animationColor: "wood",
		content: function () {
			"step 0";
			player.awakenSkill("sbzhiba");
			event.targets = game
				.filterPlayer(current => {
					return current.group == "wu" && current != player;
				})
				.sortBySeat(_status.currentPhase);
			var num = event.targets.length;
			if (num > 0) player.recover(num);
			player.addMark("sbjiang", 1, false);
			lib.translate["sbjiang"] = "激昂2级";
			lib.translate["sbjiang_qiben"] = "激昂2级";
			lib.translate["sbjiang_add"] = "激昂2级";
			player.addTempSkill("sbzhiba_draw");
			if (!event.targets.length) event.finish();
			("step 1");
			var target = targets.shift();
			target.damage("nosource");
			if (targets.length) event.redo();
		},
		subSkill: {
			draw: {
				trigger: { global: "dieAfter" },
				filter: function (event, player) {
					return event.getParent(3).name == "sbzhiba";
				},
				forced: true,
				charlotte: true,
				content: function () {
					player.draw(3);
				},
			},
		},
	};
	lib.translate["sbjiang"] = "激昂1级";
	//==========谋孙策 制霸==========//
	//==========谋关羽 武圣==========//
	lib.skill.sbwusheng = {
		audio: 3,
		trigger: { player: "phaseUseBegin" },
		filter: function (event, player) {
			return game.hasPlayer(target => target != player && !target.isZhu2());
		},
		direct: true,
		*content(event, map) {
			var player = map.player;
			var result = yield player
				.chooseTarget(get.prompt("sbwusheng"), "选择一名非主公的其他角色，本阶段对其使用【杀】无距离和次数限制，使用【杀】指定其为目标后摸" + (get.mode() === "identity" ? "两" : "一") + "张牌，对其使用三张【杀】后不能对其使用【杀】", (card, player, target) => {
					return target != player && !target.isZhu2();
				})
				.set("ai", target => {
					var player = _status.event.player;
					return get.effect(target, { name: "sha" }, player, player);
				});
			if (result.bool) {
				setTimeout(function () {
					game.broadcastAll(function () {
						decadeUI.animation.playSpine({ name: "SS_gyskill", speed: 1 }, { scale: 1 });
						game.playAudio("../extension/十周年UI/audio/wusheng/wushengTX.mp3");
					})
				}, 100);
				var target = result.targets[0];
				player.logSkill("sbwusheng", target);
				if (get.mode() !== "identity" || player.identity !== "nei") player.addExpose(0.25);
				player.addTempSkill("sbwusheng_effect", { player: "phaseUseAfter" });
				player.storage.sbwusheng_effect[target.playerid] = 0;
			}
		},
		group: ["sbwusheng_wusheng", "sbwusheng_mark"],
		subSkill: {
			mark: {
				marktext: "武圣",
				intro: {
					content: "已被砍$刀",
				},
				locked: true,
				direct: true,
				charlotte: true,
				firstDo: true,
				trigger: { player: "phaseUseEnd" },
				content: function () {
					"step 0";
					event.delay = false;
					event.targets = game.filterPlayer();
					event.targets.remove(player);
					event.targets.sort(lib.sort.seat);
					event.targets2 = event.targets.slice(0);
					("step 1");
					if (event.targets2.length) {
						event.targets2.shift().removeMark("sbwusheng_mark", 999, false);
						event.redo();
					}
				},
			},
			wusheng: {
				audio: "sbwusheng",
				enable: ["chooseToUse", "chooseToRespond"],
				hiddenCard: function (player, name) {
					return name == "sha" && player.countCards("hs");
				},
				filter: function (event, player) {
					return event.filterCard(get.autoViewAs({ name: "sha" }, "unsure"), player, event) || lib.inpile_nature.some(nature => event.filterCard(get.autoViewAs({ name: "sha", nature }, "unsure"), player, event));
				},
				chooseButton: {
					dialog: function (event, player) {
						var list = [];
						if (event.filterCard({ name: "sha" }, player, event)) list.push(["基本", "", "sha"]);
						for (var j of lib.inpile_nature) {
							if (event.filterCard({ name: "sha", nature: j }, player, event)) list.push(["基本", "", "sha", j]);
						}
						var dialog = ui.create.dialog("武圣", [list, "vcard"], "hidden");
						dialog.direct = true;
						return dialog;
					},
					check: function (button) {
						var player = _status.event.player;
						var card = { name: button.link[2], nature: button.link[3] };
						if (
							_status.event.getParent().type == "phase" &&
							game.hasPlayer(function (current) {
								return player.canUse(card, current) && get.effect(current, card, player, player) > 0;
							})
						) {
							switch (button.link[2]) {
								case "sha":
									if (button.link[3] == "fire") return 2.95;
									else if (button.link[3] == "thunder" || button.link[3] == "ice") return 2.92;
									else return 2.9;
							}
						}
						return 1 + Math.random();
					},
					backup: function (links, player) {
						return {
							audio: "sbwusheng",
							filterCard: true,
							check: function (card) {
								return 6 - get.value(card);
							},
							viewAs: { name: links[0][2], nature: links[0][3] },
							position: "hs",
							popname: true,
						};
					},
					prompt: function (links, player) {
						return "将一张手牌当作" + get.translation(links[0][3] || "") + "【" + get.translation(links[0][2]) + "】" + (_status.event.name == "chooseToUse" ? "使用" : "打出");
					},
				},
				ai: {
					respondSha: true,
					fireAttack: true,
					skillTagFilter: function (player, tag) {
						if (!player.countCards("hs")) return false;
					},
					order: function (item, player) {
						if (player && _status.event.type == "phase") {
							var max = 0;
							if (lib.inpile_nature.some(i => player.getUseValue({ name: "sha", nature: i }) > 0)) {
								var temp = get.order({ name: "sha" });
								if (temp > max) max = temp;
							}
							if (max > 0) max += 0.3;
							return max;
						}
						return 4;
					},
					result: { player: 1 },
				},
			},
			effect: {
				charlotte: true,
				onremove: true,
				init: function (player) {
					if (!player.storage.sbwusheng_effect) player.storage.sbwusheng_effect = {};
				},
				mod: {
					targetInRange: function (card, player, target) {
						if (card.name == "sha" && typeof player.storage.sbwusheng_effect[target.playerid] == "number") return true;
					},
					cardUsableTarget: function (card, player, target) {
						if (card.name !== "sha" || typeof player.storage.sbwusheng_effect[target.playerid] !== "number") return;
						return player.storage.sbwusheng_effect[target.playerid] < 3;
					},
					playerEnabled: function (card, player, target) {
						if (card.name != "sha" || typeof player.storage.sbwusheng_effect[target.playerid] != "number") return;
						if (player.storage.sbwusheng_effect[target.playerid] >= 3) return false;
					},
				},
				audio: "sbwusheng",
				trigger: { player: ["useCardToPlayered", "useCardAfter"] },
				filter: function (event, player) {
					if (event.card.name != "sha") return false;
					if (event.name == "useCard") return event.targets.some(target => typeof player.storage.sbwusheng_effect[target.playerid] == "number");
					return typeof player.storage.sbwusheng_effect[event.target.playerid] == "number";
				},
				direct: true,
				content: function () {
					if (trigger.name == "useCard") {
						var targets = trigger.targets.filter(target => typeof player.storage.sbwusheng_effect[target.playerid] == "number");
						targets.forEach(target => player.storage.sbwusheng_effect[target.playerid]++);
					} else {
						//player.logSkill("sbwusheng_effect", trigger.target);
						trigger.target.addMark("sbwusheng_mark", 1, false);
						player.draw(get.mode() === "identity" ? 2 : 1);
					}
				},
			},
		},
		ai: { threaten: 114514 },
	};
	lib.skill.old_sbwusheng = {
		audio: "sbwusheng",
		trigger: { player: "phaseUseBegin" },
		filter: function (event, player) {
			return game.hasPlayer(target => target != player && !target.isZhu2());
		},
		direct: true,
		*content(event, map) {
			var player = map.player;
			var result = yield player
				.chooseTarget(get.prompt("old_sbwusheng"), "选择一名非主公的其他角色，本阶段对其使用【杀】无距离和次数限制，使用【杀】指定其为目标后摸一张牌，对其使用五张【杀】后不能对其使用【杀】", (card, player, target) => {
					return target != player && !target.isZhu2();
				})
				.set("ai", target => {
					var player = _status.event.player;
					return get.effect(target, { name: "sha" }, player, player);
				});
			if (result.bool) {
				setTimeout(function () {
					game.broadcastAll(function () {
						decadeUI.animation.playSpine({ name: "SS_gyskill", speed: 1 }, { scale: 1 });
						game.playAudio("../extension/十周年UI/audio/wusheng/wushengTX.mp3");
					})
				}, 100);
				var target = result.targets[0];
				player.logSkill("old_sbwusheng", target);
				if (get.mode() !== "identity" || player.identity !== "nei") player.addExpose(0.25);
				player.addTempSkill("old_sbwusheng_effect", { player: "phaseUseAfter" });
				player.storage.old_sbwusheng_effect[target.playerid] = 0;
			}
		},
		group: ["old_sbwusheng_wusheng", "old_sbwusheng_mark"],
		subSkill: {
			mark: {
				marktext: "武圣",
				intro: {
					content: "已被砍$刀",
				},
				locked: true,
				direct: true,
				charlotte: true,
				firstDo: true,
				trigger: { player: "phaseUseEnd" },
				content: function () {
					"step 0";
					event.delay = false;
					event.targets = game.filterPlayer();
					event.targets.remove(player);
					event.targets.sort(lib.sort.seat);
					event.targets2 = event.targets.slice(0);
					("step 1");
					if (event.targets2.length) {
						event.targets2.shift().removeMark("old_sbwusheng_mark", 999, false);
						event.redo();
					}
				},
			},
			wusheng: {
				audio: "sbwusheng",
				enable: ["chooseToUse", "chooseToRespond"],
				hiddenCard: function (player, name) {
					return name == "sha" && player.countCards("hs");
				},
				filter: function (event, player) {
					return event.filterCard(get.autoViewAs({ name: "sha" }, "unsure"), player, event) || lib.inpile_nature.some(nature => event.filterCard(get.autoViewAs({ name: "sha", nature }, "unsure"), player, event));
				},
				chooseButton: {
					dialog: function (event, player) {
						var list = [];
						if (event.filterCard({ name: "sha" }, player, event)) list.push(["基本", "", "sha"]);
						for (var j of lib.inpile_nature) {
							if (event.filterCard({ name: "sha", nature: j }, player, event)) list.push(["基本", "", "sha", j]);
						}
						var dialog = ui.create.dialog("武圣", [list, "vcard"], "hidden");
						dialog.direct = true;
						return dialog;
					},
					check: function (button) {
						var player = _status.event.player;
						var card = { name: button.link[2], nature: button.link[3] };
						if (
							_status.event.getParent().type == "phase" &&
							game.hasPlayer(function (current) {
								return player.canUse(card, current) && get.effect(current, card, player, player) > 0;
							})
						) {
							switch (button.link[2]) {
								case "sha":
									if (button.link[3] == "fire") return 2.95;
									else if (button.link[3] == "thunder" || button.link[3] == "ice") return 2.92;
									else return 2.9;
							}
						}
						return 1 + Math.random();
					},
					backup: function (links, player) {
						return {
							audio: "sbwusheng",
							filterCard: true,
							check: function (card) {
								return 6 - get.value(card);
							},
							viewAs: { name: links[0][2], nature: links[0][3] },
							position: "hs",
							popname: true,
						};
					},
					prompt: function (links, player) {
						return "将一张手牌当作" + get.translation(links[0][3] || "") + "【" + get.translation(links[0][2]) + "】" + (_status.event.name == "chooseToUse" ? "使用" : "打出");
					},
				},
				ai: {
					respondSha: true,
					fireAttack: true,
					skillTagFilter: function (player, tag) {
						if (!player.countCards("hs")) return false;
					},
					order: function (item, player) {
						if (player && _status.event.type == "phase") {
							var max = 0;
							if (lib.inpile_nature.some(i => player.getUseValue({ name: "sha", nature: i }) > 0)) {
								var temp = get.order({ name: "sha" });
								if (temp > max) max = temp;
							}
							if (max > 0) max += 0.3;
							return max;
						}
						return 4;
					},
					result: { player: 1 },
				},
			},
			effect: {
				charlotte: true,
				onremove: true,
				init: function (player) {
					if (!player.storage.old_sbwusheng_effect) player.storage.old_sbwusheng_effect = {};
				},
				mod: {
					targetInRange: function (card, player, target) {
						if (card.name == "sha" && typeof player.storage.old_sbwusheng_effect[target.playerid] == "number") return true;
					},
					cardUsableTarget: function (card, player, target) {
						if (card.name !== "sha" || typeof player.storage.old_sbwusheng_effect[target.playerid] !== "number") return;
						return player.storage.old_sbwusheng_effect[target.playerid] < 5;
					},
					playerEnabled: function (card, player, target) {
						if (card.name != "sha" || typeof player.storage.old_sbwusheng_effect[target.playerid] != "number") return;
						if (player.storage.old_sbwusheng_effect[target.playerid] >= 5) return false;
					},
				},
				audio: "sbwusheng",
				trigger: { player: ["useCardToPlayered", "useCardAfter"] },
				filter: function (event, player) {
					if (event.card.name != "sha") return false;
					if (event.name == "useCard") return event.targets.some(target => typeof player.storage.old_sbwusheng_effect[target.playerid] == "number");
					return typeof player.storage.old_sbwusheng_effect[event.target.playerid] == "number";
				},
				direct: true,
				content: function () {
					if (trigger.name == "useCard") {
						var targets = trigger.targets.filter(target => typeof player.storage.old_sbwusheng_effect[target.playerid] == "number");
						targets.forEach(target => player.storage.old_sbwusheng_effect[target.playerid]++);
					} else {
						//player.logSkill("old_sbwusheng_effect", trigger.target);
						trigger.target.addMark("old_sbwusheng_mark", 1, false);
						player.draw();
					}
				},
			},
		},
		ai: { threaten: 114514 },
	};
	//==========谋关羽 武圣==========//
	//==========神刘备铁索==========//
	lib.skill._tiesuoying = {
		trigger: {
			global: "gameStart",
		},
		forced: true,
		content: function () {
			if (player.hasSkill("nzry_jieying_1") || player.hasSkill("jslbjy")) {
				player.querySelector(".chain").classList.add("chainying");
			} else {
				player.querySelector(".chain").classList.remove("chainying");
			}
		},
	};
	//==========神刘备铁索==========//
	//==========手杀霍峻 竭御==========//
	lib.skill.jieyu = {
		audio: 2,
		trigger: { player: "phaseJieshuBegin" },
		init: function (player) {
			player.storage.jieyu = 0;
		},
		mark: true,
		marktext: "竭御",
		intro: {
			markcount: function (storage) {
				return Math.max(1, 3 - storage);
			},
			content: function (storage) {
				return "下次发动〖竭御〗可获得" + Math.max(1, 3 - storage) + "张基本牌";
			},
		},
		content: function () {
			"step 0";
			player.storage.jieyuuse = true;
			event.cardList = ["sha", "shan", "tao", "jiu"];
			event.cardnum = 4;
			event.getTime = Math.max(1, 3 - player.storage.jieyu);
			event.cardGetList = [];
			("step 1");
			if (Math.max(1, 3 - player.storage.jieyu) <= 0 || event.cardList.length <= 0) event.goto(3);
			var current = event.cardList.shift();
			var card = get.discardPile(function (card) {
				return card.name == current;
			});
			if (card) {
				event.cardGetList.add(card);
			}
			("step 2");
			event.cardnum--;
			if (event.cardnum) {
				event.goto(1);
			}
			("step 3");
			if (event.cardGetList.length && event.getTime) {
				let num = Math.min(event.cardGetList.length, event.getTime);
				let shuffled = event.cardGetList.sort(() => 0.5 - Math.random());
				player.gain(shuffled.slice(0, num), "gain2");
			}
			game.updateRoundNumber();
			player.storage.jieyu = 0;
		},
		group: "jieyu_d",
		subSkill: {
			d: {
				trigger: {
					target: "useCardToTargeted",
				},
				charlotte: true,
				direct: true,
				filter: function (event, player) {
					return event.card && get.tag(event.card, "damage");
				},
				content: function () {
					if (player.storage.jieyu < 2 && player.storage.jieyuuse) {
						player.storage.jieyu++;
						player.syncStorage("jieyu");
					}
				},
			},
		},
	};
	//==========手杀霍峻 竭御==========//
	//==========刘禅 放权==========//
	lib.skill.fangquan = {
		audio: 2,
		trigger: { player: "phaseUseBefore" },
		filter(event, player) {
			return player.countCards("h") > 0 && !player.hasSkill("fangquan3");
		},
		preHidden: true,
		async cost(event, trigger, player) {
			const fang = player.countMark("fangquan2") == 0 && player.hp >= 2 && player.countCards("h") <= player.hp + 1;
			event.result = await player
				.chooseBool(get.prompt2("fangquan"))
				.set("ai", function () {
					if (!_status.event.fang) return false;
					return game.hasPlayer(function (target) {
						if (target.hasJudge("lebu") || target == player) return false;
						if (get.attitude(player, target) > 4) {
							return get.threaten(target) / Math.sqrt(target.hp + 1) / Math.sqrt(target.countCards("h") + 1) > 0;
						}
						return false;
					});
				})
				.set("fang", fang)
				.setHiddenSkill(event.name.slice(0, -5))
				.forResult();
		},
		async content(event, trigger, player) {
			trigger.cancel();
			player.addTempSkill("fangquan2");
			player.addMark("fangquan2", 1, false);
			//player.storage.fangquan=result.targets[0];
		},
		intro: {
			content: "进行一个额外回合",
		},
	};
	lib.skill.fangquan2 = {
		trigger: { player: "phaseEnd" },
		locked: true,
		log: false,
		audio: false,
		//priority:-50,
		onremove: true,
		sourceSkill: "fangquan",
		getIndex(event, player) {
			return player.countMark("fangquan2") || 1;
		},
		async cost(event, trigger, player) {
			const chooseToDiscard = player.chooseToDiscard("是否弃置一张手牌并令一名其他角色进行一个额外回合？");
			chooseToDiscard.ai = function (card) {
				return 20 - get.value(card);
			};
			if (!(await chooseToDiscard.forResultBool())) return;
			const chooseTarget = player.chooseTarget(true, "请选择进行额外回合的目标角色", lib.filter.notMe);
			chooseTarget.ai = function (target) {
				if (target.hasJudge("lebu") || get.attitude(player, target) <= 0) return -1;
				if (target.isTurnedOver()) return 0.18;
				return get.threaten(target) / Math.sqrt(target.hp + 1) / Math.sqrt(target.countCards("h") + 1);
			};
			event.result = await chooseTarget.forResult();
		},
		async content(event, trigger, player) {
			const [target] = event.targets;
			player.logSkill(player.name == "re_liushan" ? "refangquan" : "fangquan", event.targets, "fire");
			target.markSkill("fangquan");
			target.insertPhase();
			player.removeMark("fangquan2");
			target.addSkill("fangquan3");
		},
	};
	lib.skill.olfangquan = {
		audio: 2,
		audioname2: { shen_caopi: "olfangquan_shen_caopi" },
		trigger: { player: "phaseUseBefore" },
		filter: function (event, player) {
			return player.countCards("h") > 0 && !player.hasSkill("olfangquan3");
		},
		direct: true,
		intro: {
			content: "进行一个额外回合",
		},
		content: function () {
			"step 0";
			var fang = player.countMark("olfangquan2") == 0 && player.hp >= 2 && player.countCards("h") <= player.hp + 2;
			player
				.chooseBool(get.prompt2("olfangquan"))
				.set("ai", function () {
					if (!_status.event.fang) return false;
					return game.hasPlayer(function (target) {
						if (target.hasJudge("lebu") || target == player) return false;
						if (get.attitude(player, target) > 4) {
							return get.threaten(target) / Math.sqrt(target.hp + 1) / Math.sqrt(target.countCards("h") + 1) > 0;
						}
						return false;
					});
				})
				.set("fang", fang);
			("step 1");
			if (result.bool) {
				player.logSkill("olfangquan");
				trigger.cancel();
				player.addTempSkill("olfangquan2");
				player.addMark("olfangquan2", 1, false);
			}
		},
	};
	lib.skill.olfangquan2 = {
		trigger: { player: "phaseDiscardBegin" },
		forced: true,
		popup: false,
		audio: false,
		onremove: true,
		sourceSkill: "olfangquan",
		content: function () {
			"step 0";
			event.count = player.countMark(event.name);
			player.removeMark(event.name, event.count, false);
			("step 1");
			event.count--;
			player.chooseToDiscard("是否弃置一张手牌并令一名其他角色进行一个额外回合？").set("logSkill", "olfangquan").ai = function (card) {
				return 20 - get.value(card);
			};
			("step 2");
			if (result.bool) {
				player.chooseTarget(true, "请选择进行额外回合的目标角色", lib.filter.notMe).ai = function (target) {
					if (target.hasJudge("lebu")) return -1;
					if (get.attitude(player, target) > 4) {
						return get.threaten(target) / Math.sqrt(target.hp + 1) / Math.sqrt(target.countCards("h") + 1);
					}
					return -1;
				};
			} else event.finish();
			("step 3");
			var target = result.targets[0];
			player.line(target, "fire");
			target.markSkill("olfangquan");
			target.insertPhase();
			target.addSkill("olfangquan3");
			if (event.count > 0) event.goto(1);
		},
	};
	//==========刘禅 放权==========//
});