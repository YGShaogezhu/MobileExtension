import { lib, game, ui, get, ai, _status } from "../../../noname.js";
import { DBtn } from "./baseEle.js";
import { Predzxy } from "./Predzxy.js";
class Dzxy extends Predzxy {
	/**扩展路径 */
	path = 'extension/斗转星移/';
	/**config用的简写 */
	dz = 'extension_斗转星移_';
	/**小边框 */
	sborder = [];
	/**大边框 */
	bborder = [];
	/**小头像 */
	xiaotouxiang = [];
	/**武将包数组 */
	allPackList;
	/**武将 */
	character = {
	};
	/**武将包 */
	charPack = {};
	/**翻译 */
	translate = {};
	/**存放其他扩展的变量 */
	extVar = {
		hok: {},
	};
	/**
	 * 隐藏的武将名前缀（与十周年UI characterNamePrefix.js 的 HIDDEN_PREFIXES 一致）
	 * 只藏「手杀」「新杀」「旧」这类版本标记；
	 * 「界」「谋」「神」「势」「族」「SP」等系列前缀照常显示，不在这里
	 */
	hiddenNamePrefixes = ['新杀', '手杀', 'OL', 'TW', '旧'];
	/**是否隐藏武将名前缀 */
	isHideNamePrefix() {
		let value = dzxy.getCF('hideCharNamePrefix');
		//配置还没写入时按开启处理
		return value == undefined ? true : Boolean(value);
	}
	/**
	 * 剥掉武将名的版本前缀
	 * @param {string} name 已翻译的武将名
	 * @returns {string} 处理后的名称
	 */
	stripNamePrefix(name) {
		if (typeof name != 'string' || !name || !dzxy.isHideNamePrefix()) return name;
		let result = name;
		//「手杀界徐盛」剥掉「手杀」后要留下「界徐盛」，所以循环剥
		for (let count = 0; count < 6; count++) {
			let prefix = dzxy.hiddenNamePrefixes.find(i => result.length > i.length && result.startsWith(i));
			if (!prefix) break;
			result = result.slice(prefix.length);
		}
		return result || name;
	}
	/**
	 * 取用于界面显示的武将名（可隐藏版本前缀）
	 * @param {string} id 武将id
	 * @returns {string} 武将名
	 */
	getCharName(id) {
		return dzxy.stripNamePrefix(get.translation(id));
	}
	/**初始化整合数据 */
	async initData() {
		//储存武将相关设置
		//删除的皮肤
		dzxy.initCF('deletedSkin', {});
		//确保武将框加载
		let p = new Promise((res) => {
			game.getFileList(`extension/斗转星移/image/char_small_border`, (folders, files) => {
				for (let i of files) {
					this.sborder.add(i.slice(17, -4));
				}
				res();
			});
		});
		await p;
		game.getFileList(`extension/斗转星移/image/char_big_border`, (folders, files) => {
			for (let i of files) {
				this.bborder.add(i.slice(0, -4));
			}
		});
		game.getFileList('extension/斗转星移/image/char', (folders, files) => {
			for (let i of files) {
				this.xiaotouxiang.push(i.slice(0, -4));
			}
		}, () => { });
		lib.arenaReady.push(() => {
			this.ensureData();
			this.deleteDySkin();
		});
	}
	/**
	 * 组装武将/武将包数据。
	 * 启动页阶段 lib.arenaReady 还没触发，所以武将/皮肤页面打开前要先调一次。
	 * @returns {boolean} 数据是否可用
	 */
	ensureData() {
		if (!lib.characterPack) return Object.keys(this.charPack).length > 0;
		const packs = Object.keys(lib.characterPack);
		if (!packs.length) return Object.keys(this.charPack).length > 0;
		if (this._dataInited && this.allPackList) return true;
		this.allPackList = lib.config.all.characters.slice().addArray(packs);
		for (let i in lib.characterPack) {
			Object.assign(this.character, lib.characterPack[i]);
		}
		Object.assign(this.charPack, { 'all': this.character });
		Object.assign(this.charPack, lib.characterPack);
		Object.assign(this.translate, { 'all': '全部', 'all_character_config': '全部' });
		Object.assign(this.translate, lib.translate);
		this._dataInited = true;
		return Object.keys(this.charPack).length > 0;
	}
	/**屏蔽十周年UIdynamicSkin里动态皮肤代码*/
	deleteDySkin(char, skin) {
		if (!window.decadeUI || !decadeUI.dynamicSkin) return;
		if (char != undefined && skin != undefined) {
			if (decadeUI.dynamicSkin[char] && decadeUI.dynamicSkin[char][skin]) delete decadeUI.dynamicSkin[char][skin];
			return;
		}
		for (let i in lib.config[`${dzxy.dz}deletedSkin`]) {
			if (decadeUI.dynamicSkin[i]) {
				for (let j of lib.config[`${dzxy.dz}deletedSkin`][i]) {
					if (decadeUI.dynamicSkin[i][j]) delete decadeUI.dynamicSkin[i][j];
				}
			}
		}
	}
	importCSS() {
		lib.init.css(`${lib.assetURL}${this.path}css`, "banChar");
		lib.init.css(`${lib.assetURL}${this.path}css`, "chooseChar");
		lib.init.css(`${lib.assetURL}${this.path}css`, "other");
		lib.init.css(`${lib.assetURL}${this.path}css`, "public");
		lib.init.css(`${lib.assetURL}${this.path}css`, "Dsplash");
		lib.init.css(`${lib.assetURL}${this.path}css`, "layout_22");
		lib.init.css(`${lib.assetURL}${this.path}css`, "jiesuan");
		lib.init.css(`${lib.assetURL}${this.path}css`, "mvp");
	}
	importJS() {
		lib.init.js(`${lib.assetURL}${dzxy.path}plugin`, "iscroll");
	}
	/**初始化config */
	initCF(key, value) {
		if (lib.config[`${this.dz}${key}`] == undefined) game.saveExtensionConfig('斗转星移', key, value);
	}
	/**保存config */
	saveCF(key, value) {
		if (value == undefined) game.saveExtensionConfig('斗转星移', key, lib.config[`${this.dz}${key}`]);
		else game.saveExtensionConfig('斗转星移', key, value);
	}
	/**获取config */
	getCF(key) {
		return lib.config[`${dzxy.dz}${key}`];
	}
	/**获取势力颜色 */
	getGroupColor(group) {
		let groupColor = {
			wei: 'RGBA(46,88,148,0.5)',
			shu: 'RGBA(133,1,1,0.5)',
			wu: 'RGBA(94,140,49,0.5)',
			qun: 'RGBA(210,206,133,0.5)',
			shen: 'RGBA(248,213,104,0.5)',
			jin: 'RGBA(147,112,219,0.5)',
			key: 'RGBA(255,192,203,0.5)',
			western: 'RGBA(147,112,219,0.5)',
			default: 'RGBA(237,224,61,0.5)',//默认颜色，未定义势力的颜色
			close: 'RGBA(0,0,0,0.5)',//关闭势力颜色划分的颜色
		};
		let color = groupColor['default'];
		if (groupColor[group]) color = groupColor[group];
		return color;
	}
	getSkill(charID) {
		let charInfo = get.character(charID);
		let skill = charInfo[3].slice(), skill2 = [], skill3 = [];
		for (let i of skill) {
			let info = get.info(i);
			if (!info || !info.derivation) continue;
			typeof info.derivation == 'string' ? skill2.add(info.derivation) : skill2.addArray(info.derivation);
		}
		skill3 = skill.slice().addArray(skill2);
		return [skill, skill2, skill3];//0原技能1衍生技能2全部技能
	}
	/**
	 * 尝试播放语音
	 * @param {*} path 
	 */
	tryPlayAudio(path) {
		return new Promise((res) => {
			game.playAudio({
				path: path,
				onPlay: () => {
					res(true)
				},
				onError: () => {
					res(false);
				}
			})
		});
	}
	/**
	 * 
	 * 从原技能再到衍生技能，随机播放武将台词，播放失败则继续尝试下一个
	 * @param {string} ID 武将id
	 */
	async randomSkillAudio(ID, origin, skin = ID) {
		// let skills = this.getSkill(ID);
		// game.trySkillAudio(skills[2].randomGet(), ID, true);
		let skills = this.getSkill(ID).slice(0, 2);
		let skill;
		let br = false;
		//先尝试原技能，再到衍生技
		for (let i = 0; i < skills.length; i++) {
			while (skills[i].length) {
				skill = skills[i].randomGet();
				let audioList = get.Audio.skill({ skill, player: skin }).audioList;
				br = await this.randomSkillAudio2(audioList, ID, origin);
				if (br) break;
				skills[i].remove(skill);
			}
			if (br) break;
		}
	}
	async randomSkillAudio2(audioList, ID, origin) {
		let br = false;
		while (audioList.length) {
			let { promise, resolve } = Promise.withResolvers();
			let random = audioList.randomGet();
			let file = random.file;
			game[origin && game.hasExtension('千幻聆音') ? 'qhly_originPlayAudio' : 'playAudio']({
				path: file,
				onPlay: () => {
					br = true;
					resolve();
				},
				onError: () => {
					br = false;
					audioList.remove(random);
					resolve();
				}
			});
			await promise;
			if (br) return br;
		}
		return br;
	}
	randomSkillAudio3(ID) {
		let skills = this.getSkill(ID);
		game.trySkillAudio(skills[2].randomGet(), ID, true);
	}
	/**
	 * 
	 * @param {HTMLDivElement} Ele 要添加事件的元素
	 * @param {number} len 滑动距离
	 */
	scroll_lr(Ele, len) {
		let step = len / 10;
		let scr = function (event, len2) {
			let startL = Ele.scrollLeft;
			if (event.deltaY < 0) {
				Ele.scrollLeft = startL - step;
			} else {
				Ele.scrollLeft = startL + step;
			}
			let change = Math.abs(Ele.scrollLeft - startL);
			if (change == 0) return;
			if (change < len2) {
				len2 -= change;
				requestAnimationFrame(() => scr(event, len2));
			}
		}
		Ele.addEventListener('wheel', (event) => {
			event.preventDefault();
			requestAnimationFrame(() => scr(event, len));
		});
	}
	isModeBeautified() {
		return lib.config[`${dzxy.dz}chooseChar_${lib.config.mode}`];
	}
	/**
	 * 武将名替换 来自千幻
	 * @param {string} str 武将名
	 */
	charNameRep(str) {
		if (typeof str != 'string') return '';
		str = dzxy.stripNamePrefix(str);
		var regex = /(<([^>]+)>)/ig;
		str = str.replace(regex, "");
		str = str.toUpperCase();
		var str2 = '';
		var nobreak = false;
		var chars = [...str];
		for (var i = 0; i < chars.length; i++) {
			if (chars[i] == '`') {
				nobreak = !nobreak; continue;
			}
			str2 += chars[i];
			if (nobreak) continue;
			if (chars[i] == 'S' && chars[i + 1] == 'P') continue;
			if (chars[i] == 'T' && chars[i + 1] == 'W') continue;
			if (chars[i] == 'O' && chars[i + 1] == 'L') continue;
			if (/[0-9]/.test(chars[i]) && /[0-9]/.test(chars[i + 1])) continue;
			if (i < chars.length - 1) {
				str2 += '<br>';
			}
		}
		return str2;
	}
	addLongPress(ele, func) {
		var time;
		ele.addEventListener('touchstart', (evt) => {
			time = setTimeout(func, 500);
		});
		ele.addEventListener('touchend', (evt) => {
			clearTimeout(time);
		});
		ele.addEventListener('touchmove', (evt) => {
			clearTimeout(time);
		});
		ele.onmousedown = function (e) {
			if (e.button == 2) {
				func();
			}
		}
	}
	openCharInfoPage(charID, charImg, flag) {
		let bg = dzxy.create.bigBg(document.body, 'image/banChar/bg_ss.png');
		dzxy.create.back(bg, () => {
			bg.remove();
		});
		let frame = dzxy.create.setFrame(bg);
		let skillsBox = ui.create.div('.kdiv.left', frame.cont);
		let innerSkill = '';

		if (flag === true) {
			let yansSkills = []

			let skills = lib._cust_character[charID].skills;
			skills.forEach(skill => {
				let info = lib._cust_translate[skill + '_info'] ||""
				const replacedText = info.replace(
					/<noname-poptip poptip = (\w+)><\/noname-poptip>/g,
					(match, key) => {
						// 直接通过key从映射表取值，无匹配则返回原标签（避免替换失败）
						if (key == "rule_chihengji") {
							//拥有此标签的技能不会被其他技能无效。
							return "持恒技"
						}
						yansSkills.push(key)
						return `〖${lib._cust_translate[key]}〗` || match;
					}
				);
				innerSkill += `<p><span style="font-size:18px;font-family:shousha;color:#e1ed2e;text-shadow: none;">${lib._cust_translate[skill]}: </span><span style="font-size:18px;font-family:shousha;color:#dcf3de;text-shadow: none;">${replacedText}</span></p>`

			})
			yansSkills.forEach(skillKey => {
				let info = lib._cust_translate[skillKey + '_info'] ||""
				const replacedText = info.replace(
					/<noname-poptip poptip = (\w+)><\/noname-poptip>/g,
					(match, key) => {
						// 直接通过key从映射表取值，无匹配则返回原标签（避免替换失败）
						if (key == "rule_chihengji") {
							//拥有此标签的技能不会被其他技能无效。
							return "持恒技"
						}
						return `〖${lib._cust_translate[key]}〗` || match;
					}
				);
				console.log("skillKey", lib._cust_translate[skillKey + '_info'])
				innerSkill += `<p><span style="font-size:18px;font-family:shousha;color:#e1ed2e;text-shadow: none;">${lib._cust_translate[skillKey]}: </span><span style="font-size:18px;font-family:shousha;color:#dcf3de;text-shadow: none;">${replacedText}</span></p>`


			})
		} else {
			let skills = dzxy.getSkill(charID);
			skills[0].forEach(i => {
				innerSkill += `<p><span style="font-size:18px;font-family:shousha;color:#e1ed2e;text-shadow: none;">${get.translation(i)}: </span><span style="font-size:18px;font-family:shousha;color:#dcf3de;text-shadow: none;">${get.translation(i + '_info')}</span></p>`;
			});
			skills[1].forEach(i => {
				innerSkill += `<p><span style="font-size:18px;font-family:shousha;color:#e1ed2e;text-shadow: none;">※${get.translation(i)}: </span><span style="font-size:18px;font-family:shousha;color:#dcf3de;text-shadow: none;">${get.translation(i + '_info')}</span></p>`;
			});
		}

		skillsBox.innerHTML = innerSkill;
	}
	playAudio(ext, path) {
		let audio = document.createElement('audio');
		let ext2, path2;
		if (arguments.length == 1) { ext2 = '斗转星移'; path2 = ext; }
		else { ext2 = ext; path2 = path }
		audio.src = `${lib.assetURL}extension/${ext2}/${path2}`;
		audio.autoplay = true;
		audio.volume = lib.config.volumn_audio / 8;
		audio.onended = (event) => audio.remove();
		audio.onerror = (event) => {
			audio.remove();
		};
	}
	delay(time) {
		return new Promise(resolve => setTimeout(resolve, time != undefined ? time : 10));
	};
	getDate(date) {
		switch (date) {
			case 'nyr':
				let now = new Date();
				let year = now.getFullYear();
				let month = now.getMonth() + 1;
				let day = now.getDate();
				return { year: year, month: month, day: day }
		}
	}
	/**防抖 */
	debounce(func, delay) {
		let timer = null;
		return function (...args) {
			if (timer) {
				clearTimeout(timer);
			}
			timer = setTimeout(() => {
				func.apply(this, args);
				timer = null;
			}, delay);
		};
	}
	/**节流 */
	throttle(func, delay) {
		let lastTime = 0;
		return function (...args) {
			const now = Date.now();
			if (now - lastTime >= delay) {
				func.apply(this, args);
				lastTime = now;
			}
		};
	}
	/**
	 * 删除此扩展配置
	 * dzxy.deleteDzxyConfig()
	 */
	deleteDzxyConfig() {
		let config = lib.config;
		for (let i in config) {
			if (!i.startsWith('extension_斗转星移')) continue;
			game.saveConfig(i, undefined)
		}
	}
	/**
	 * 打印此扩展配置
	 * dzxy.logConfig()
	 */
	logConfig() {
		let config = lib.config;
		let o = {}
		for (let i in config) {
			if (!i.startsWith('extension_斗转星移')) continue;
			o[i] = config[i]
		}
		console.log('dzxy-config--------------', o);
	}
	/**
	 * 序列帧动画
	 * @param {*} node div节点
	 * @param {*} imgList 帧图片数组
	 * @param {number} time 时长(毫秒)
	 * @param {number} delay 延迟(毫秒)
	 * @returns 
	 */
	async frameAnim(node, imgList, time, delay) {
		if (delay != undefined) await dzxy.delay(delay)
		let frameTime = time / imgList.length;
		for (let i of imgList) {
			node.style.backgroundImage = `url(${i})`;
			await dzxy.delay(frameTime)
		}
		return node;
	}
	/**
	 * 图片预加载
	 */
	preloadImages() {
		game.getFileList('extension/斗转星移/image/frameAnim', (folders, files) => {
			let div = ui.create.div('.hidden', ui.create.div('.hidden', document.body))
			let url = ''
			for (let i of files) {
				url += `url("${dzxy.path}image/frameAnim/${i}"),`
			}
			div.style.backgroundImage = url.slice(0, -1);
		}, () => { });
	}
	/**
	 * 判断图片是否存在
	 * @param {*} url 
	 */
	checkImageExists(url) {
		return new Promise((resolve) => {
			let img = new Image();
			img.onload = () => resolve(true);
			img.onerror = () => resolve(false);
			img.src = url;
		});
	}
	isLocked_back = false;
	lock_back() {
		this.isLocked_back = true;
		setTimeout(() => {
			this.isLocked_back = false;
		}, 10);
	}
	/** 武将界面露头图缓存 { 武将ID: {path,loutou} | null } */
	charLoutouCache = {};
	/** 十周年UI露头图目录下的文件列表 { 目录名: string[] } */
	charLoutouFiles;
	/**
	 * 武将界面露头图的目录优先级
	 * 优先跟随十周年UI的露头样式，其余按手杀(ssloutou)、十周年(dcloutou)顺序
	 * @returns {string[]}
	 */
	getCharLoutouDirs() {
		let dirMap = { shizhounian: 'dcloutou', shousha: 'ssloutou' };
		let dirs = [];
		let uiStyle = lib.config['extension_十周年UI_outcropSkin'];
		if (dirMap[uiStyle]) dirs.push(dirMap[uiStyle]);
		for (let i of ['ssloutou', 'dcloutou']) {
			if (!dirs.includes(i)) dirs.push(i);
		}
		return dirs;
	}
	/**
	 * 读取十周年UI露头图目录的文件列表，只读一次
	 * @returns {Promise<Record<string, string[]>>}
	 */
	async loadCharLoutouFiles() {
		if (this.charLoutouFiles) return this.charLoutouFiles;
		let dirs = this.getCharLoutouDirs();
		let files = {};
		await Promise.all(dirs.map(dir => new Promise(res => {
			game.getFileList(`extension/十周年UI/image/character/${dir}`, (folders, list) => {
				files[dir] = list || [];
				res();
			}, () => {
				files[dir] = [];
				res();
			});
		})));
		this.charLoutouFiles = files;
		return files;
	}
	/**
	 * 获取武将露头图的查找名
	 * img属性 > trashBin中的character引用 > 国战共用原画名 > 武将ID
	 * 只跟随这名武将实际显示的立绘，不跨同名版本取图
	 * @param {string} ID 武将ID
	 * @returns {string[]}
	 */
	getCharLoutouNames(ID) {
		// 选将页的空占位卡没有武将 ID，不参与素材查找。
		if (typeof ID !== 'string' || ID.length === 0) return [];
		let names = [];
		let explicitArt = false;
		let parseName = ref => {
			if (typeof ref != 'string') return null;
			if (ref.startsWith('character:')) return ref.slice(10);
			let match = ref.match(/image\/character\/([^/]+)\.(jpg|jpeg|png|webp|gif)$/i);
			return match ? match[1] : null;
		};
		let char = lib.character?.[ID] || this.character[ID];
		if (char?.img) {
			let name = parseName(char.img);
			if (name) {
				names.push(name);
				explicitArt = true;
			}
		}
		if (Array.isArray(char?.trashBin)) {
			for (let item of char.trashBin) {
				if (typeof item != 'string') continue;
				let name = parseName(item.startsWith('img:') ? item.slice(4) : item);
				if (name) {
					explicitArt = true;
					if (!names.includes(name)) names.push(name);
				}
			}
		}
		//显式指定了立绘（img/trashBin）时，露头就只按那张立绘找，找不到宁可不用，
		//也不能再用国战名或武将ID兜底，否则会出现立绘是界夏侯惇、露头是夏侯惇这种错位。
		if (explicitArt) return names;
		//未配置独立国战原画的武将共用去掉 gz_ 前缀的素材（如 gz_liubei -> liubei）。
		let hasGuozhanSkin = char?.hasSkinInGuozhan || char?.trashBin?.includes('gzskin') || char?.[4]?.includes('gzskin');
		if (ID.startsWith('gz_') && char && !hasGuozhanSkin) {
			let name = ID.startsWith('gz_shibing') ? ID.slice(3, 11) : ID.slice(3);
			if (!names.includes(name)) names.push(name);
		}
		//露头图必须和这张卡实际显示的立绘对应，查找名到此为止。
		//不能再用 lib.characterReplace 的同名版本兜底：族/经典/OL 等有自己原画的武将
		//会被换成同组另一版的脸（族荀彧显示成荀彧、经典孙权显示成标孙权）。
		//没有同名露头素材时返回 null，由调用方回退到武将自己的原画。
		if (!names.includes(ID)) names.push(ID);
		return names;
	}
	/**
	 * 武将卡实际显示的立绘名，规则与本体 setBackground 一致：
	 * img/trashBin 显式引用 > 国战共用原画名 > 武将ID。
	 * 武将界面用它取基础立绘，保证和露头图始终是同一张。
	 * @param {string} ID 武将ID
	 * @returns {string}
	 */
	getCharArtName(ID) {
		return this.getCharLoutouNames(ID)[0] || ID;
	}
	/**
	 * 查找武将界面的露头图
	 * @param {string} ID 武将ID
	 * @returns {Promise<{path: string, loutou: string} | null>}
	 */
	async getCharLoutouImage(ID) {
		if (typeof ID !== 'string' || ID.length === 0) return null;
		if (Object.prototype.hasOwnProperty.call(this.charLoutouCache, ID)) return this.charLoutouCache[ID];
		let files = await this.loadCharLoutouFiles();
		let names = this.getCharLoutouNames(ID);
		let result = null;
		for (let dir of this.getCharLoutouDirs()) {
			let list = files[dir] || [];
			let name = names.find(i => list.includes(`${i}.jpg`));
			if (!name) {
				//有的环境目录列表可能读不全，退化为逐个文件探测
				for (let i of names) {
					if (await this.checkImageExists(`${lib.assetURL}extension/十周年UI/image/character/${dir}/${i}.jpg`)) {
						name = i;
						break;
					}
				}
			}
			if (!name) continue;
			result = {
				path: `extension/十周年UI/image/character/${dir}/${name}.jpg`,
				loutou: dir == 'dcloutou' ? 'shizhounian' : 'shousha',
			};
			break;
		}
		this.charLoutouCache[ID] = result;
		return result;
	}
	/**
	 * 判断武将卡当前显示的是不是原画/经典形象
	 * 露头只替换原画：装了真实皮肤（千幻皮肤或本体换肤）的卡不动
	 * @param {string} ID 武将ID
	 * @returns {boolean}
	 */
	isOriginCharArt(ID) {
		let skinName = v => Array.isArray(v) ? v[0] : v;
		let isOrigin = name => !name || String(name).includes('经典形象');
		let qhlyValue = lib.config.qhly_skinset?.skin?.[ID];
		let skinValue = lib.config.skin?.[ID];
		//本体换肤记录的是 [皮肤名, 图片路径]，路径指回 image/character 的也算原画
		let skinPathIsOrigin = Array.isArray(skinValue) && String(skinValue[1] || '').includes('image/character/');
		return isOrigin(skinName(qhlyValue)) && (isOrigin(skinName(skinValue)) || skinPathIsOrigin);
	}
	/**
	 * 去掉同名双形态/变身形态的从属形态（如狂志吞天2/3、倚星折月2），只保留基础皮。
	 * 这些形态靠对局条件触发，不能在选皮肤时直接选。
	 * @param {string} ID 武将ID
	 * @param {string[]} list 皮肤文件名数组
	 * @returns {string[]}
	 */
	filterTwinFormSkins(ID, list) {
		if (!Array.isArray(list)) return list;
		let dyn = null;
		try {
			let realName = game.qhly_getRealName ? game.qhly_getRealName(ID) : ID;
			dyn = window.decadeUI && decadeUI.dynamicSkin && (decadeUI.dynamicSkin[ID] || decadeUI.dynamicSkin[realName]);
		} catch (e) { }
		if (!dyn) return list;
		let bases = {};
		for (let file of list) bases[String(file).replace(/\.[^.]+$/, "")] = true;
		return list.filter(file => {
			let key = String(file).replace(/\.[^.]+$/, "");
			let match = /^(.*?)(\d+)$/.exec(key);
			if (!match || !match[1] || !bases[match[1]]) return true;
			return !(dyn[match[1]] && dyn[key]);
		});
	}
	/**
	 * 把十周年UI的露头图应用到武将卡
	 * @param {HTMLDivElement} node 武将图节点
	 * @param {string} ID 武将ID
	 * @returns {Promise<boolean>}
	 */
	async applyCharLoutouImage(node, ID) {
		if (!node || typeof ID !== 'string' || ID.length === 0) return false;
		let loutou = await this.getCharLoutouImage(ID);
		if (!loutou || !node) return false;
		let apply = () => {
			if (!node.style) return;
			let cur = node.style.backgroundImage || '';
			//只覆盖空图/本体原画/经典形象，真实皮肤一律不动
			if (!cur || cur.includes('image/character/') || cur.includes('经典形象')) {
				node.setBackgroundImage(loutou.path);
			}
			node.dataset.loutou = loutou.loutou;
		};
		apply();
		//千幻/十周年可能在之后异步补图，稍后再确认一次
		setTimeout(apply, 300);
		return true;
	}

}
export default window.dzxy = new Dzxy();
//避免短时间提示多条
let showTip = dzxy.debounce(() => {
	dzxy.create.bottomBarTip('斗转星移扩展已将禁将功能覆盖，请关闭该扩展的禁将功能或使用其禁将功能', document.body, 2000);
}, 300);
//修改保存配置
dzxy.originSaveConfig = game.saveConfig;
game.saveConfig = function (key, value, local, callback) {
	// if (key == 'forbidai_user') {//因为这个本体每次打开都会改，所以不提示
	// }
	if (key == 'characters') {
		if (lib.config[`${dzxy.dz}autoOpenPack`]) showTip();
	}
	else if (key.slice(-7) == '_banned') {
		if (lib.config.all.mode.includes(key.slice(0, -7)) && lib.config[`${dzxy.dz}autoOpenPack`]) showTip();
	}
	dzxy.originSaveConfig.apply(this, [key, value, local, callback])
}

//王者荣耀
// import('../../王者荣耀/assets/data/audioIndex.js').then((module) => {
// Object.assign(dzxy.extVar.hok, module);
// });
