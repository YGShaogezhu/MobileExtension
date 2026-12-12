import { lib, game, ui, get, ai, _status } from "../../../noname.js";
import { MainFrame, MainFrameTopBtn, Character } from "./Banchar.js";
import { DBtn, DEle } from "./baseEle.js";
import dzxy from "./Dzxy.js";
import { Props } from "./public.js";
import { ScreenAdapter } from "./ScreenAdapter.js";
import { chooseSkinAfterSelect } from "./SkinChoose.js";
import { chooseGroupAfterSelect } from "./ChooseGroup.js";
/**武将2 */
export class Character2 extends DBtn {
  constructor(ID,flag) {
    super(ui.create.div('.wujiang-char-base-back'));
    this.initEle(ID,flag);
  }
  hasFramex = false;
  hasHp = false;
  initEle(ID,flag) {
    this.ID = ID;
    this.name = get.translation(this.ID);
    let char = flag === true ? lib._cust_character[this.ID]:dzxy.character[this.ID];
    // 换将需要 加了一层 小头像武将的没做处理
    this.ele2 = ui.create.div('.wujiang-char-base-back2', this.ele);
    this.framey = ui.create.div('.wujiang-char-framey', this.ele2);//选
    this.framex = ui.create.div('.wujiang-char-framex', this.ele2);//选
    this.frame = ui.create.div('.wujiang-char-frame', this.ele2);
    this.groupEle = ui.create.div('.wujiang-char-group.hidden', this.ele2);
    this.charImg = ui.create.div('.wujiang-char-img', this.ele2);

    this.isSkin = false;
    if (!game.hasExtension('千幻聆音')||flag===true) {
      this.charImg.setBackground(ID, 'character');
    }
    else {
      let skin = lib.config.qhly_skinset.skin[ID];
      if (skin && !dzxy.getCF('chooseCharNoSkin')) {
        this.charImg.setBackground(ID, 'character');
        this.isSkin = true;
      } else {
        this.charImg.qhly_origin_setBackground?.(ID, 'character')
      }
    }
    // 开启武将露头：只作用于斗转自己的武将界面（局内归十周年UI，选将与设置列表归千幻）
    // 不提前用 isOriginCharArt 拦截：卡面实际显示原画时才替换，显示真实皮肤图时 applyCharLoutouImage 会自己跳过
    if (typeof this.ID === 'string' && this.ID.length > 0 && dzxy.getCF('charLoutou')) {
      dzxy.applyCharLoutouImage(this.charImg, this.ID);
    }
    // this.charImg.qhly_origin_setBackground?.(this.ID, 'character') || this.charImg.setBackground(this.ID, 'character');
	if (flag===true){
    this.nameEle = ui.create.div('.wujiang-char-name', dzxy.stripNamePrefix(lib._cust_translate[this.name]), this.ele2);
		
	}else{
    this.nameEle = ui.create.div('.wujiang-char-name', dzxy.charNameRep(this.name), this.ele2);
	    
	}
    this.change = ui.create.div('.dz_change_chr_free', this.ele2);//选
    if (!this.hasFramex) this.hideFramex();
    if (!this.hasFramey) this.hideFramey();
    this.hideChange();

    let double = get.is.double(this.ID, true);
    let group;
    if (double) group = `${double[0]}_${double[1]}`;
    else {
      group = char?.[1] != undefined ? char[1] : 'unknow';
	  if (flag===true){
	      group = char.group
	  }
    }
    // 与武将页一致：仅指定展示素材，不修改选将时的实际势力。
    if (this.ID === 'mb_simazhao') {
      this.frame.setBackgroundImage(`${dzxy.path}/image/char_small_border/chara_face_frame_wei_jin.png`);
    }
    else if (dzxy.sborder.includes(group)) {
      this.frame.setBackgroundImage(`${dzxy.path}/image/char_small_border/chara_face_frame_${group}.png`);
    }
    else {
      if (group == 'jin') {
        this.frame.setBackgroundImage(`${dzxy.path}/image/char_small_border_back/chara_face_frame_gz_ye.png`);
        this.groupEle.innerHTML = `<div style="color: #c66dc6;position: relative;">${get.translation(group)}</div>`
      }
      else {
        let groupList = double || [group];
        this.groupEle.innerHTML = `
        <div style="position: relative;">${get.translation(groupList[0])}</div>
        <div class="${groupList.length > 1 ? '' : 'hidden'}" style="margin: -6px 0;position: relative;left: 9%;transform:rotate(-26deg)">\\</div>
        <div class="${groupList.length > 1 ? '' : 'hidden'}" style="position: relative;">${get.translation(groupList[1])}</div>
        `;
      }
      this.groupEle.show();
    }
    if (double) this.nameEle.style.top = '30%';

    let hp = char?.[2] != undefined ? char[2] : '';
    if (hp === '' && char && typeof char == 'object' && char.hp != undefined) {
      let hpStr = String(char.hp);
      if (!hpStr.includes('/')) {
        hpStr += '/' + String(char.maxHp != undefined ? char.maxHp : char.hp) + '/' + String(char.hujia || 0);
      }
      hp = hpStr;
    }
    hp = String(hp).split('/');
    while (hp.length < 3) {
      hp.push('0');
    }
    let hpCur = Math.max(0, parseInt(hp[0]) || 0);
    let hpMax = parseInt(hp[1]) > 0 ? parseInt(hp[1]) : hpCur;
    let hujia = Math.max(0, parseInt(hp[2]) || 0);
    this.hpArea = ui.create.div('.wujiang-char-hpArea', this.ele2);
    if (this.ID == null) {
      //未选择武将的空占位卡不显示勾玉与血量
    }
    else if (hpMax > 0 && hpMax <= 4 && hujia <= 0) {
      //1-4血量用勾玉显示，不满上限的空血用灰勾玉显示
      this.hpImg = [];
      for (let i = 0; i < hpMax; i++) {
        let gouyu = ui.create.div('.wujiang-char-hpImg', this.hpArea);
        if (i < hpCur) gouyu.dataset.color = 'green';
        this.hpImg.push(gouyu);
      }
    }
    else {
      this.hpImg = ui.create.div('.wujiang-char-hpImg', this.hpArea);
      this.hpImg.dataset.color = 'green';
      let showSlash = hp[1] != '0' || hpMax > 4;
      this.hpText = ui.create.div('.wujiang-char-hpText', this.hpArea);
      this.hpText.innerHTML = `
      <div class="${showSlash ? '' : 'not-display'}" style="position: relative;">${showSlash ? hpMax : hp[1]}</div>
      <div class="${showSlash ? '' : 'not-display'}" style="margin: -6px 0;position: relative;left: 9%;transform:rotate(-26deg)">\\</div>
      <div style="position: relative;">${hp[0]}</div>
    `
      this.hpHujia = ui.create.div('.wujiang-char-hpHujia', hp[2], this.hpArea);
      if (hp[2] == '0') this.hpHujia.hide();
    }
    if (!this.hasHp) this.hideHp();

    this.self = ui.create.div('.wujiang-char-table_self', this.ele2);
    this.recommend = ui.create.div('.wujiang-char-recommend', this.ele2);
    if (!this.hasSelf) this.hideSelf();
    if (!this.hasRecommend) this.hideRecommend();

  }
  /**隐匿 */
  unknow() {
    this.ele2.classList.add('char-unknow');
  }
  hideChange() {
    this.change.hide();
  }
  showChange(func) {
    this.change.show();
    if (typeof func == 'function') this.change.addEventListener('click', func);
  }
  hideFramex() {
    this.hasFramex = false;
    this.framex.hide();
  }
  showframex() {
    this.hasFramex = true;
    this.framex.show();
  }
  hideFramey() {
    this.hasFramey = false;
    this.framey.hide();
  }
  showframey() {
    this.hasFramey = true;
    this.framey.show();
  }
  hideHp() {
    this.hasHp = false;
    this.hpArea.hide();
  }
  showHp() {
    this.hasHp = true;
    this.hpArea.show();
  }
  showSelf() {
    this.hasSelf = true;
    this.self.show();
  }
  hideSelf() {
    this.hasSelf = false;
    this.self.hide();
  }
  showRecommend() {
    this.hasRecommend = true;
    this.recommend.show();
  }
  hideRecommend() {
    this.hasRecommend = false;
    this.recommend.hide();
  }
  addLongPress() {
    dzxy.addLongPress(this.ele, () => {
      let page = lib.config[`${dzxy.dz}charInfoPage`];
      if (page == 'qianhuan' && game.qhly_open) game.qhly_open(this.ID, 'skill');
      else dzxy.openCharInfoPage(this.ID, this.charImg);
    });
  }
  addTouchWhitening() {
    if (!this.whiteMask) this.whiteMask = ui.create.div('.white-mask', this.ele);
    this.ele.addEventListener('touchstart', () => {
      if (this.ele.classList.contains('dz_selected')) return;
      this.whiteMask.classList.add('anim')
      setTimeout(() => {
        this.whiteMask.classList.remove('anim')
      }, 600);
    });
  }
}
/**
 * 主公
 * 未知武将未处理
 */
export class GameZhu extends DEle {
  constructor() {
    super(ui.create.div('.dz_game_chr_info_bg'));
    this.skillInfo = ui.create.div('.dz_game_chr_skill_info', this.ele);
  }
  zhuList = [];
  add(ID) {
    this.zhuList.push(ID);
    let len = this.zhuList.length;
    if (len > 1) {
      this.ele.style.width = '555px';
      this.skillInfo.style.width = 'calc(100% - 240px)';
    }
    this[`frameAdj${len}`] = ui.create.div('.dz_game_chr_bk_adj', this.ele);
    this[`zhu${len}`] = new Character2(ID);
    this[`zhu${len}`].showHp();
    this[`zhu${len}`].setParentNode(this['frameAdj' + len]);
    this[`zhu${len}`].ele.style.top = '-10%';
    if (dzxy.character[ID]?.hasHiddenSkill) this[`zhu${len}`].unknow();
  }
  showSkill() {
    let innerSkill = '';
    this.zhuList.forEach(zhu => {
      if (dzxy.character[zhu]?.hasHiddenSkill) return;
      let skill = dzxy.getSkill(zhu);
      skill[0].forEach(i => {
        innerSkill += `<p><span style="color:#e1ed2e;">${get.translation(i)}: </span><span>${get.translation(i + '_info')}</span></p>`;
      });
      skill[1].forEach(i => {
        innerSkill += `<p><span style="color:#e1ed2e;">※${get.translation(i)}: </span><span>${get.translation(i + '_info')}</span></p>`;
      });
    });
    this.skillInfo.innerHTML = innerSkill;
  }
}
/**
 * 选将框内容居中：放得下就整体居中，放不下保持从头排（否则左侧会被裁掉且滚不回去）
 * 全部用行内样式，不依赖具体版本的 CSS 是否带上对应规则
 * @param {HTMLElement} listx .dz_game_sel_chr_listx
 */
export function centerSelList(listx) {
  if (!listx) return;
  let content = listx.querySelector('.sle_content');
  if (!content) return;
  //用「宽度=内容宽 + 左右 auto 外边距」来居中：不受 justify-content / 绝对定位装饰影响，
  //内容比横条宽时 auto 外边距自动变 0，仍然从左开始、可以横向滚动
  content.style.minWidth = '0';
  content.style.width = 'max-content';
  content.style.margin = '0 auto';
}
//步骤代码（step 0/1…）是 new Function 编译的，作用域里没有模块变量，统一挂到 dzxy 上用
dzxy.centerSelList = centerSelList;

/**
 * 让横条内容「放得下就整体居中，放不下就从头排、可横向滚动」
 * 本体的 div 默认是 position:absolute + display:inline-block，
 * 对绝对定位元素 margin:0 auto 不会生效，所以这里改用 flex 的 justify-content；
 * IScroll 只改 transform，不会覆盖 justify-content，两者可以共存。
 * @param {HTMLElement} listx .dz_game_sel_chr_listx
 */
export function centerSelListFit(listx) {
  if (!listx) return;
  const contx = listx.querySelector('.dz_game_sel_chr_list') || listx;
  const content = contx.querySelector('.sle_content');
  if (!content) return;
  //宽度交给横条本身，居中交给 justify-content
  content.style.transition = 'none';
  content.style.width = '100%';
  content.style.minWidth = '100%';
  content.style.margin = '0';
  const apply = () => {
    if (!content.isConnected) return;
    //先按「从头排」量一次内容宽度
    content.style.justifyContent = 'flex-start';
    let need = 0;
    for (const child of content.children) {
      const cs = getComputedStyle(child);
      if (cs.display === 'none') continue;
      need += child.offsetWidth + (parseFloat(cs.marginLeft) || 0) + (parseFloat(cs.marginRight) || 0);
    }
    const avail = content.clientWidth || contx.clientWidth || 0;
    //放得下才居中；放不下保持从头排，否则左侧会被裁掉且滚不回去
    content.style.justifyContent = need && need <= avail + 1 ? 'center' : 'flex-start';
  };
  apply();
  setTimeout(apply, 20);
  setTimeout(apply, 220);
  setTimeout(apply, 500);
}
dzxy.centerSelListFit = centerSelListFit;

/**选将框容器 */
export class SelChrFrame extends DEle {
  constructor(str) {
    super(ui.create.div('.dz_game_sel_chr_listx'));
    this.contx = ui.create.div('.dz_game_sel_chr_list', this.ele);
    this.cont = ui.create.div('.sle_content', this.contx);
    this.cont.addEventListener('click', (e) => {
      e.stopPropagation();
    });
    dzxy.scroll_lr(this.contx, 70);
    this.IScroll = new IScroll(this.contx, {
      scrollX: true,
      scrollY: false,
      bounceSoft: 1,
    });
    //this.IScroll.refresh();
    this.header = ui.create.div('.list_header.dz-text-shadow-ss', str || '', this.ele);
  }
  /**居中当前内容 */
  center() {
    centerSelList(this.ele);
  }
  /**延迟居中：等卡片图/字体完成布局后再量一次 */
  autoCenter() {
    setTimeout(() => this.center(), 20);
    setTimeout(() => this.center(), 220);
  }
}


/**
 * 选将功能的实现
 */
export class ChooseChar {
  /**当前选择的武将 */
  selectedList = [];
  selectedList_ui = [];
  skillTipEle;
  /**删除技能提示 */
  deleteSkillTip() {
    this.skillTipEle?.remove();
    delete this.skillTipEle;
  }
  /**创建确定按钮 */
  createOK(parentNode) {
    let okBtn = dzxy.create.ok(parentNode, () => {
      this.createOK_click();
    });
    if (this.requireNum == 1) okBtn.hide();
    okBtn.classList.add('dz-gray');
    okBtn.style.position = 'absolute';
    okBtn.style.top = ' calc(44% + 223px)';
    okBtn.style.right = '4%';
    return okBtn;
  }
  /**确定按钮的点击函数*/
  async createOK_click() {
    if (this._submitting) return;
    this._submitting = true;
    let chars = this.selectedList.slice();
    let ids = chars.map(char => char.ID);
    //选将后、进对局前：先选皮肤，再选势力
    try {
      await chooseSkinAfterSelect(ids);
    } catch (e) { }
    try {
      await chooseGroupAfterSelect(ids);
    } catch (e) { }
    let UIsel = [];
    chars.forEach(char => {
      UIsel.add({ link: char.ID });
    });
    this.submitChoice(UIsel);
    this.addRecentChar(chars);
    this.clearPage();
  }
  /**
   * 提交选将结果
   * 皮肤选择是异步的，等待期间确认条可能已经变了，所以这里先点确认，
   * 没生效再直接结算当前事件，避免选完武将后卡在选将不开始
   * @param {Array} UIsel 选中的按钮
   */
  submitChoice(UIsel) {
    ui.selected.buttons.addArray(UIsel);
    game.check();
    let event = _status.event;
    let tryOk = () => {
      if (!event || event.result || _status.event !== event) return;
      try {
        ui.click.ok();
      } catch (e) { }
    };
    try {
      if (ui.confirm && ui.confirm.firstChild) ui.click.control.call(ui.confirm.firstChild);
    } catch (e) { }
    tryOk();
    //再兜一次：确认条隐藏或拖拽状态导致上面那步没生效时，确保事件一定结算
    setTimeout(tryOk, 100);
  }
  /**清除整个页面 */
  clearPage() {
    this.closeVersionPicker();
    this.isfree = false;
    this._submitting = false;
    this.bigBg.remove();
    delete this.bigBg;
    if (this.subBg) {
      this.subBg.remove();
      delete this.subBg;
    }
    if (this.skillTipBody) {
      this.skillTipBody.remove();
      delete this.skillTipBody;
    }
  }
  /**获取换将时剩余武将 */
  getRepChar() {
    if (this.allRepChar == undefined) {
      // this.allRepChar = Object.keys(lib.character).filter(c => !lib.character[c][4] || !lib.character[c][4].includes('unseen'));
      this.allRepChar = Object.keys(lib.character).filter(c => {
        return !lib.filter.characterDisabled(c);
      });
    }
    let list = this.allRepChar.slice();
    let currentChars = this.bigBg.querySelectorAll('.wujiang-char-base-back');
    let list2 = [];
    for (let i of currentChars) {
      if (i.source && i.source.ID) list2.add(i.source.ID);
    }
    if (list.length > list2.length) list.removeArray(list2);
    return list;
  }
  /**主函数 */
  openPage(dialog, requireNum) {
    dialog.classList.add('dialog-hide');
    this.dialog = dialog;
    this._submitting = false;
    /**需要选择的武将数量 */
    this.requireNum = requireNum;
    /**页面主背景 */
    this.bigBg = dzxy.create.bigBg(document.body, 'image/chooseCharacter/ol_bg.jpg', () => {
      this.deleteSkillTip();
    });
    this.bigBg.addEventListener('touchmove', (e) => {
      e.stopPropagation();
    });
    this.bigBg.style.zIndex = '8';
    ScreenAdapter.add({
      node: this.bigBg,
      callback: (node, scale) => {
        node.style.zoom = scale;
      }
    });
    /**选多个武将 进入游戏的确定按钮 */
    this.okBtn = this.createOK(this.bigBg);
    if (game.me == game.zhu) {
      this.createZhuPage();
    } else {
      this.createNoZhuPage();
    }
  }
  /**主公的页面 */
  createZhuPage() {
    let selChrFrame = new SelChrFrame('主公武将');
    selChrFrame.ele.style.bottom = 'calc(50% + 24px)';
    selChrFrame.setParentNode(this.bigBg);

    let selChrFrame2 = new SelChrFrame('可选武将');
    selChrFrame2.ele.style.top = '50%';
    selChrFrame2.setParentNode(this.bigBg);

    this.dialog.buttons.forEach(i => {
      const isZhu = dzxy.character[i.link][4]?.includes('zhu');
      const ch = new Character2(i.link);
      ch.showHp();
      ch.showframex();
      ch.addTouchWhitening();
      ch.addLongPress();
      if (isZhu) {
        ch.setParentNode(selChrFrame.cont);
      } else {
        ch.setParentNode(selChrFrame2.cont);
        this.setCharChange(ch);
      }
      ch.setClick(event => this.selectChar(ch, event));
    });
    this.createIdentityTip();
    this.okBtn.style.top = 'calc(50% + 223px)';
    setTimeout(() => {
      selChrFrame.IScroll.refresh();
      selChrFrame2.IScroll.refresh();
    }, 10);
    selChrFrame.autoCenter();
    selChrFrame2.autoCenter();
  }
  /**为武将加换将 */
  setCharChange(ch) {
    ch.showChange(evt => {
      evt.stopPropagation();
      dzxy.playAudio('audio/base/huan.mp3');
      this.deleteSkillTip();
      ch.ele2.remove();
      delete ch.ele2;
      ch.ele.classList.remove('dz_selected');
      if (this.selectedList.includes(ch)) this.selectedList.remove(ch);
      ch.initEle(this.getRepChar().randomGet());
      this.checkOK();
    });
  }
  /**非主公的页面 */
  createNoZhuPage() {
    this.zhuArea = new GameZhu();
    if (game.zhu.name1) this.zhuArea.add(game.zhu.name1);
    if (game.zhu.name2) this.zhuArea.add(game.zhu.name2);
    this.zhuArea.showSkill();
    this.zhuArea.setParentNode(this.bigBg);

    let selChrFrame = new SelChrFrame('可选武将');
    selChrFrame.ele.style.top = '44%';
    selChrFrame.setParentNode(this.bigBg);

    this.dialog.buttons.forEach(i => {
      let ch = new Character2(i.link);
      ch.showHp();
      ch.showframex();
      ch.addLongPress();
      ch.addTouchWhitening();
      ch.setParentNode(selChrFrame.cont);
      this.setCharChange(ch);
      ch.setClick(event => this.selectChar(ch, event));
    });
    this.createIdentityTip();
    this.createMap();
    this.identityTip.style.bottom = '6%';
    setTimeout(() => {
      selChrFrame.IScroll.refresh();
    }, 10);
    selChrFrame.autoCenter();
  }
  /**调整确定按钮的亮灭 */
  checkOK() {
    if (this.selectedList.length == this.requireNum && this.requireNum != 1) {
      this.okBtn.classList.remove('dz-gray');
      if (this.okBtn2) this.okBtn2.classList.remove('dz-gray');
    }
    else {
      this.okBtn.classList.add('dz-gray');
      if (this.okBtn2) this.okBtn2.classList.add('dz-gray');
    }
  }
  /**身份提示 */
  createIdentityTip() {
    this.identityTip = ui.create.div('.dz_sel_identity_tip.dz-wcenter.dz-text-shadow-ss2', this.bigBg);
    let innerTip = `
    <span>你的身份是</span>
      <div class='dz_sel_identitys'>
        <div class='dz_sel_identity'>主公</div>
      </div>
    <span>，请选择你的<span class="dz-free-select-entry">武将</span></span>
    `;
    this.identityTip.innerHTML = innerTip;
    this.bindFreeSelectEntry();
    let identitys = this.bigBg.querySelector('.dz_sel_identitys');
    identitys.addEventListener('click', (e) => {
      identitys.classList.add('active');
    });

    let first = identitys.firstElementChild;
    first.innerHTML = get.translation(game.me.identity + '2');
    first.setAttribute('data-identity', game.me.identity);

    let setting = this.dialog.querySelectorAll('.add-setting'), td;
    //选身份
    if (setting[1]) td = setting[1].querySelectorAll('.tdnode');
    if (td && td[0] && td[0].link == 'random') for (let i of td) {
      let idHD = ui.create.div('.dz_sel_identity.hd', get.translation(i.link + '2'), identitys);
      idHD.addEventListener('click', (e) => {
        e.stopPropagation();
        first.innerHTML = get.translation(i.link + '2');
        first.setAttribute('data-identity', i.link);
        identitys.classList.remove('active');
        this.bigBg.remove();

        let event = new Event(lib.config.touchscreen ? 'touchend' : 'click');
        i.dispatchEvent(event);
      });
    }
  }
  /**右上角地图 */
  createMap() {
    let mapbg = ui.create.div('.dz_little_map_bg.dz-identity-map', this.bigBg);
    mapbg.textArea = ui.create.div('.dz_little_map_ID_cont.dz-wcenter', mapbg);
    mapbg.textEle = ui.create.div('.dz_sel_identity', `我(${get.translation(game.me.identity + '2')})`, mapbg.textArea);
    mapbg.textEle.setAttribute('data-identity', game.me.identity);

    mapbg.figs = ui.create.div('.dz_little_map_figs', mapbg);
    mapbg.figs.addEventListener('click', (evt) => {
      evt.stopPropagation();
      if (game.me == game.zhu) {
        dzxy.create.bottomBarTip('主公身份不可选座位', this.bigBg);
        return;
      }
      mapbg.figs.classList.toggle('active');
    });
    mapbg.fig = ui.create.div('.map_fig', mapbg.figs);
    mapbg.fig.text = ui.create.div('.dz_text.dz-text-shadow-ss2', mapbg.fig);
    this.fillMapFig(mapbg.fig, game.me);

    // 选座位
    let setting = this.dialog.querySelectorAll('.add-setting'), td;
    td = setting[3]?.querySelectorAll('.tdnode');
    if (td && td[0] && typeof td[0].link == 'number') {
      for (let i of td) {
        let figHD = ui.create.div('.map_fig.hd', mapbg.figs);
        figHD.addEventListener('click', (evt) => {
          evt.stopPropagation();
          mapbg.fig.text.innerHTML = i.link + 1;
          mapbg.figs.classList.remove('active');
          let event = new Event(lib.config.touchscreen ? 'touchend' : 'click');
          i.dispatchEvent(event);
          mapbg.other?.remove();
          this.createMap_other();
        });
        figHD.text = ui.create.div('.dz_text.dz-text-shadow-ss2', String(i.link + 1), figHD);
      }
    }
    this.mapbg = mapbg;
    this.createMap_other();
    return mapbg;
  }
  createMap_other() {
    let other = ui.create.div('.dz_little_map_figs_other', this.mapbg);
    this.mapbg.other = other;
    let players = game.players.slice().remove(game.me);
    const identityMap = this.mapbg.classList.contains('dz-identity-map');
    // 从自己的下家起排序，再反向绘制：左侧上家，右侧下家。
    if (identityMap) {
      players.sort((a, b) => get.distance(game.me, a, 'absolute') - get.distance(game.me, b, 'absolute'));
    }
    let middle = (players.length - 1) / 2;
    let odd = players.length % 2 == 0 ? false : true;

    for (let i = players.length - 1; i >= 0; i--) {
      let top = 0;
      let outside = 0;
      let figs = ui.create.div('.dz_little_map_figs', other);
      switch (players.length) {
        case 1:
          break;
        case 2:
          break;
        case 3:
          if (i == 0 || i == players.length - 1) { top = 25; outside = 13; }
          break;
        case 4:
          if (i == 0 || i == players.length - 1) { top = 25; outside = 5; }
          break;
        case 5:
          if (i == 0 || i == players.length - 1) { top = 25; outside = 0; }
          break;
        case 6:
          if (i == 0 || i == players.length - 1) { top = 25; outside = 0; }
          break;
        default:
          if (i == 0 || i == players.length - 1) { top = 22; outside = 0; }
          else if (i == 1 || i == players.length - 2) { top = 7; outside = 0; }
          break;
      }
      figs.style.top = `${identityMap ? Math.round(top * 0.85) : top}px`;
      if (i < middle) figs.style.left = `${outside}px`;
      else figs.style.left = `${-outside}px`;

      figs.fig = ui.create.div('.map_fig', figs);
      figs.fig.text = figs.text = ui.create.div('.dz_text.dz-text-shadow-ss2', figs.fig);
      this.fillMapFig(figs.fig, players[i]);
      figs.player = players[i];
    }
    return other;
  }
  /**座次图单张牌：身份已知时按身份换牌面，主公额外标注“主” */
  fillMapFig(fig, player) {
    if (player == game.zhu || player == game.me || player.identityShown || _status.identityShown) {
      if (['zhu', 'zhong', 'fan', 'nei'].includes(player.identity)) {
        fig.setAttribute('data-identity', player.identity);
      }
    }
    else {
      fig.classList.add('dz-gray');
    }
    const distance = get.distance(game.zhu, player, 'absolute') + 1;
    if (player == game.zhu) {
      fig.text.classList.add('dz-lord');
      fig.text.innerHTML = `主<br>${distance}`;
    }
    else {
      fig.text.innerHTML = String(distance);
    }
  }
  /**主界面的技能偏移 */
  tipoffset1 = [90, 50];
  /**点将界面的技能偏移 */
  tipoffset2 = [30, 30];
  /**技能提示 */
  createSkillTip(char, event) {
    if (!this.skillTipBody) {
      this.skillTipBody = dzxy.create.bigBg(document.body);
      this.skillTipBody.style.pointerEvents = 'none';
      this.skillTipBody.style.zIndex = 16;
    }
    //版本弹窗的技能提示置于遮罩之上，普通选将仍沿用原层级。
    this.skillTipBody.style.zIndex = this.versionPicker ? 32 : 16;
    let skills = dzxy.getSkill(char.ID);
    let innerSkill = '';
    skills[0].forEach(i => {
      innerSkill += `<p><span style="color:#59e806;">${get.translation(i)}: </span><span>${get.translation(i + '_info')}</span></p>`;
    });
    skills[1].forEach(i => {
      innerSkill += `<p><span style="color:#59e806;">※${get.translation(i)}: </span><span>${get.translation(i + '_info')}</span></p>`;
    });
    let tipoffset = this.versionPicker || this.isfree ? this.tipoffset2 : this.tipoffset1;
    this.skillTipEle = dzxy.create.skillTip(innerSkill, event, this.skillTipBody, {
      t: tipoffset[0],
      b: tipoffset[1],
    });
    if (this.versionPicker) {
      //按卡牌位置固定在上方，不再根据点击落在屏幕哪一半决定上下。
      const tip = this.skillTipEle;
      const frame = tip.frame;
      //本体对 div 默认设置了 0.5 秒过渡，定位前关闭，避免从旧位置滑入。
      tip.style.transition = 'none';
      frame.style.transition = 'none';
      const bounds = tip.getBoundingClientRect();
      const card = char.ele.getBoundingClientRect();
      const scale = bounds.width / tip.clientWidth || 1;
      const cardTop = (card.top - bounds.top) / scale;
      frame.style.boxSizing = 'border-box';
      frame.style.width = 'max-content';
      frame.style.maxWidth = `${Math.max(50, Math.min(380, tip.clientWidth - 16))}px`;
      frame.style.maxHeight = `${Math.max(50, Math.min(220, cardTop - 16))}px`;
      frame.style.right = 'auto';
      frame.style.bottom = 'auto';
      frame.style.left = '0px';
      const width = frame.offsetWidth;
      const center = (card.left + card.width / 2 - bounds.left) / scale;
      frame.style.left = `${Math.max(8, Math.min(center - width / 2, tip.clientWidth - width - 8))}px`;
      frame.style.top = `${Math.max(8, cardTop - frame.offsetHeight - 8)}px`;
    }
  }
  /**选中武将 */
  selectChar(char, event, versionChosen = false) {
    event.stopPropagation();
    if (this._submitting) return;
    if (!versionChosen && lib.config.mode === 'identity' && !_status.connectMode) {
      const versions = this.getCharacterVersions(char.ID);
      if (versions.length > 1) {
        this.openVersionPicker(char, versions);
        return;
      }
    }
    this.deleteSkillTip();
    if (!char.ele.classList.contains('dz_selected')) {
      char.ele.classList.add('dz_selected');
      char.isSkin ? dzxy.randomSkillAudio(char.ID, false) : dzxy.randomSkillAudio(char.ID, true);
      this.selectedList.push(char);
      this.createSkillTip(char, event);
    }
    else {
      if (this.requireNum == 1) {
        if (this._submitting) return;
        this._submitting = true;
        //选将后、进对局前：先选皮肤，再选势力
        (async () => {
          try {
            await chooseSkinAfterSelect([char.ID]);
          } catch (e) { }
          try {
            await chooseGroupAfterSelect([char.ID]);
          } catch (e) { }
          this.submitChoice([{ link: char.ID }]);
          this.addRecentChar([char]);
          this.clearPage();
        })();
      }
      else {
        char.ele.classList.remove('dz_selected');
        this.selectedList.remove(char);
      }
    }
    if (this.selectedList.length > this.requireNum) {
      this.selectedList[0].ele.classList.remove('dz_selected');
      if (this.subBg) {
        this.subBg.querySelectorAll('.dz_selected').forEach(c => {
          if (c.source?.ID === this.selectedList[0].ID) {
            c.classList.remove('dz_selected');
          }
        });
      }
      this.selectedList.shift();
    }
    this.checkOK();
  }
  captureCharacterVersions() {
    this.characterVersionGroups ??= {};
    for (const [source, versions] of Object.entries(lib.characterReplace || {})) {
      this.characterVersionGroups[source] = [...new Set([
        ...(this.characterVersionGroups[source] || []), ...versions,
      ])];
    }
  }
  getVersionPack(id) {
    return Object.keys(lib.characterPack || {}).find(pack =>
      !pack.startsWith('mode_') && lib.characterPack[pack]?.[id]);
  }
  getVersionCharacter(id) {
    return lib.character[id] || lib.characterPack?.[this.getVersionPack(id)]?.[id];
  }
  isVersionBanned(id) {
    return !!(lib.config.banned?.includes(id) || lib.config[`${lib.config.mode}_banned`]?.includes(id) ||
      (!lib.character[id] && this.getVersionCharacter(id)));
  }
  /**允许解除手动禁将或开启已载入的包，不绕过隐藏、AI、双将及模式限制。 */
  canOpenCharacterVersion(id) {
    const character = this.getVersionCharacter(id);
    if (!character || character.group === 'shen' || character[1] === 'shen' ||
      character.isUnseen || character.isAiForbidden || lib.config.forbidai?.includes(id)) return false;
    //未开启的包仍保留在 characterPack 中，但不在 character 中；不能直接交给
    //characterDisabled2 判断，否则会被当作不存在。保留其隐藏/特殊角色限制。
    const tags = character[4] || [];
    if (character.isMinskin || character.isBoss || character.isHiddenBoss ||
      ['unseen', 'forbidai', 'minskin', 'boss', 'hiddenboss'].some(tag => tags.includes(tag))) return false;
    if (lib.character[id] && lib.filter.characterDisabled2(id)) return false;
    if (lib.characterFilter[id] && !lib.characterFilter[id](get.mode())) return false;
    if (get.config('double_character') && lib.config.forbiddouble?.includes(id)) return false;
    return true;
  }
  enableCharacterVersion(id) {
    if (_status.connectMode || lib.config.mode !== 'identity' || !this.canOpenCharacterVersion(id)) return false;
    const pack = this.getVersionPack(id);
    const character = this.getVersionCharacter(id);
    //只把点击的版本补入本局；包内其他武将仍保留各自的禁用设置。
    lib.character[id] = character;
    const saveConfig = (key, value) => (dzxy.originSaveConfig || game.saveConfig).call(game, key, value);
    if (pack && !lib.config.characters.includes(pack)) {
      saveConfig('characters', [...lib.config.characters, pack]);
    }
    //创建新列表保护其他模式，再让当前模式与运行时共用同一份禁将状态。
    const modeKey = `${lib.config.mode}_banned`;
    const banned = [...new Set([...(lib.config.banned || []), ...(lib.config[modeKey] || [])])].filter(name => name !== id);
    saveConfig(modeKey, banned);
    lib.config.banned = lib.config[modeKey];
    const planIndex = lib.config[`${dzxy.dz}modePlan`]?.[lib.config.mode];
    const planKey = `plan${planIndex}`;
    const plan = lib.config[`${dzxy.dz}${planKey}`];
    //方案4的列表是“仅点将可用”，并非普通禁将名单。
    if (plan && Number(planIndex) !== 4 && Array.isArray(plan.banList)) {
      const updated = { ...plan, banList: plan.banList.filter(name => name !== id) };
      if (pack && Array.isArray(plan.pack)) updated.pack = [...new Set([...plan.pack, pack])];
      lib.config[`${dzxy.dz}${planKey}`] = updated;
      dzxy.saveCF(planKey, updated);
    }
    //补回本局被过滤掉的版本，后续选择和 sourceCharacter 查询才能立即识别。
    for (const [source, versions] of Object.entries(this.characterVersionGroups || {})) {
      if (source === id || versions.includes(id)) {
        const current = lib.characterReplace[source] || (lib.characterReplace[source] = []);
        if (!current.includes(id)) current.push(id);
      }
    }
    delete this.allRepChar;
    return !lib.filter.characterDisabled(id) && !lib.filter.characterDisabled2(id);
  }
  /**从任意版本反查同名武将；使用原始姓名，不受隐藏前缀设置影响。 */
  getCharacterVersions(id) {
    const isGod = member => {
      const character = this.getVersionCharacter(member);
      const group = character?.group ?? character?.[1];
      return group === 'shen' || (Array.isArray(group) && group.includes('shen'));
    };
    //神将保持原来的选将流程，不加入普通武将的同名版本选择。
    if (isGod(id)) return [id];
    const family = new Set([id]);
    const names = new Set();
    const available = new Set(Object.keys(lib.character));
    for (const [pack, characters] of Object.entries(lib.characterPack || {})) {
      if (!pack.startsWith('mode_')) Object.keys(characters).forEach(member => available.add(member));
    }
    this.captureCharacterVersions();
    const groups = Object.entries(this.characterVersionGroups);
    let size;
    do {
      size = family.size;
      for (const member of family) {
        const name = get.rawName(member, true);
        if (name) names.add(name);
      }
      for (const [source, versions] of groups) {
        if (family.has(source) || versions.some(member => family.has(member))) {
          if (!isGod(source)) family.add(source);
          versions.forEach(member => {
            if (!isGod(member)) family.add(member);
          });
        }
      }
      for (const member of available) {
        if (!isGod(member) && names.has(get.rawName(member, true))) family.add(member);
      }
    } while (family.size !== size);
    const occupied = new Set();
    for (const player of [...(game.players || []), ...(game.dead || [])]) {
      for (const name of [player.name, player.name1, player.name2]) {
        if (name) occupied.add(name);
      }
    }
    for (const char of this.selectedList) {
      if (char.ID !== id) occupied.add(char.ID);
    }
    return [...family].filter(member => member === id || (
      this.getVersionCharacter(member) && !occupied.has(member) &&
      (this.isVersionBanned(member) ? this.canOpenCharacterVersion(member) :
        !lib.filter.characterDisabled(member) && !lib.filter.characterDisabled2(member))
    ));
  }
  closeVersionPicker(animated = false) {
    const overlay = this.versionPicker;
    if (overlay) {
      this.deleteSkillTip();
      if (this.skillTipBody) this.skillTipBody.style.zIndex = 16;
    }
    if (animated && this.versionClosing) return this.versionClosing;
    if (animated && overlay && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const elements = [...overlay.querySelector('.dz-version-cards').children];
      const sourceRect = overlay._dzSource?.isConnected ? overlay._dzSource.getBoundingClientRect() : overlay._dzSourceRect;
      if (elements.length && elements[0].animate && sourceRect?.width) {
        //展开途中也可收回：从当前绘制状态接续，不先跳到展开终点。
        const starts = elements.map(element => getComputedStyle(element).transform);
        const background = getComputedStyle(overlay).backgroundColor;
        this.versionAnimations?.forEach(animation => animation.cancel());
        overlay.classList.remove('dz-version-opening');
        overlay.classList.add('dz-version-closing');
        const targets = elements.map(element => element.getBoundingClientRect());
        const animations = elements.map((element, index) => {
          const target = targets[index];
          const zoom = target.width / element.offsetWidth || 1;
          const x = (sourceRect.left + sourceRect.width / 2 - target.left - target.width / 2) / zoom;
          const y = (sourceRect.top + sourceRect.height / 2 - target.top - target.height / 2) / zoom;
          const transform = `translate(${x}px, ${y}px) scale(${sourceRect.width / target.width})`;
          return element.animate([
            { transform: starts[index], opacity: 1 },
            { transform, opacity: 1, offset: .85 },
            { transform, opacity: 0 },
          ], { duration: 500, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'forwards' });
        });
        animations.push(overlay.animate([
          { backgroundColor: background },
          { backgroundColor: 'rgba(0, 0, 0, 0)' },
        ], { duration: 500, fill: 'forwards' }));
        this.versionAnimations = animations;
        this.versionClosing = Promise.all(animations.map(animation => animation.finished)).then(() => {
          if (this.versionPicker !== overlay) return false;
          this.closeVersionPicker();
          return true;
        }).catch(() => false);
        return this.versionClosing;
      }
    }
    this.versionAnimations?.forEach(animation => animation.cancel());
    delete this.versionAnimations;
    delete this.versionClosing;
    this.versionPicker?.remove();
    delete this.versionPicker;
    return Promise.resolve(true);
  }
  /**从点击的卡牌位置叠起，再向中央展开；坐标换算兼容选将页的 zoom。 */
  animateVersionPicker(overlay, cards, sourceRect) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const elements = [...cards.children];
    if (!elements.length || !elements[0].animate) return;
    overlay.classList.add('dz-version-opening');
    const animations = [];
    animations.push(overlay.animate([
      { backgroundColor: 'rgba(0, 0, 0, 0)' },
      { backgroundColor: 'rgba(0, 0, 0, .72)' },
    ], { duration: 180, fill: 'backwards' }));
    //先读取所有终点，避免前一张的动画影响后续卡牌的测量。
    const targets = elements.map(element => element.getBoundingClientRect());
    elements.forEach((element, index) => {
      const target = targets[index];
      const zoom = target.width / element.offsetWidth || 1;
      const stackOffset = (index - (elements.length - 1) / 2) * 5;
      const x = (sourceRect.left + sourceRect.width / 2 - target.left - target.width / 2) / zoom + stackOffset;
      const y = (sourceRect.top + sourceRect.height / 2 - target.top - target.height / 2) / zoom;
      const scale = sourceRect.width / target.width || 1;
      animations.push(element.animate([
        { transform: `translate(${x}px, ${y}px) scale(${scale})` },
        { transform: 'translate(0, 0) scale(1)' },
      ], {
        duration: 780,
        easing: 'cubic-bezier(.32, .08, .24, 1)',
        fill: 'backwards',
      }));
    });
    this.versionAnimations = animations;
    Promise.all(animations.map(animation => animation.finished)).then(() => {
      if (this.versionPicker !== overlay || this.versionClosing) return;
      overlay.classList.remove('dz-version-opening');
      delete this.versionAnimations;
    }).catch(() => { /*关闭弹窗会主动取消动画。*/ });
  }
  /**同名版本在遮罩上居中排列，点击空白处返回。 */
  openVersionPicker(char, versions) {
    this.closeVersionPicker();
    this.deleteSkillTip();
    const sourceRect = char.ele.getBoundingClientRect();
    const overlay = ui.create.div('.dz-version-picker', this.isfree ? this.subBg : this.bigBg);
    this.versionPicker = overlay;
    overlay._dzSource = char.ele;
    overlay._dzSourceRect = sourceRect;
    overlay.addEventListener('click', event => {
      event.stopPropagation();
      this.closeVersionPicker(true);
    });
    const panel = ui.create.div('.dz-version-panel', overlay);
    panel.addEventListener('click', event => event.stopPropagation());
    const cards = ui.create.div('.dz-version-cards', panel);
    let selectedVersion;
    for (const id of versions) {
      const card = new Character2(id);
      card.showHp();
      card.addLongPress();
      card.setParentNode(cards);
      if (this.isVersionBanned(id)) {
        cards.classList.add('dz-version-has-locked');
        card.ele.classList.add('dz-version-locked');
        const mark = ui.create.div('.dz-version-not-open', card.ele);
        const enable = document.createElement('button');
        enable.className = 'dz-version-enable';
        enable.type = 'button';
        enable.textContent = '开启';
        enable.setAttribute('aria-label', `开启${get.translation(id)}`);
        card.ele.appendChild(enable);
        enable.addEventListener('click', event => {
          event.stopPropagation();
          if (this._submitting || this.versionClosing || enable.disabled) return;
          enable.disabled = true;
          if (!this.enableCharacterVersion(id)) {
            enable.disabled = false;
            return;
          }
          card.ele.classList.remove('dz-version-locked');
          mark.remove();
          enable.remove();
        });
      }
      card.setClick(async event => {
        event.stopPropagation();
        if (this._submitting || this.versionClosing || this.isVersionBanned(id)) return;
        //第一次仅在展开界面内选中，第二次点击同一版本才确认。
        if (selectedVersion !== card) {
          selectedVersion?.ele.classList.remove('dz_selected');
          selectedVersion = card;
          card.ele.classList.add('dz_selected');
          dzxy.randomSkillAudio(id, !card.isSkin);
          this.deleteSkillTip();
          this.createSkillTip(card, event);
          return;
        }
        const closed = await this.closeVersionPicker(true);
        if (!closed || this._submitting || !char.ele.isConnected) return;
        if (id === char.ID && this.requireNum > 1 && this.selectedList.includes(char)) {
          this.selectChar(char, event, true);
          return;
        }
        const replacement = char instanceof Character2 ? new Character2(id) : new Character(id);
        if (replacement instanceof Character2) {
          replacement.showHp();
          replacement.showframex();
          replacement.addLongPress();
          replacement.addTouchWhitening();
          if (char.change.style.display !== 'none') this.setCharChange(replacement);
        } else {
          replacement.capt = char.capt;
        }
        replacement.setClick(evt => this.selectChar(replacement, evt));
        char.ele.replaceWith(replacement.ele);
        this.selectedList = this.selectedList.filter(selected => selected !== char);
        this.selectChar(replacement, event, true);
        if (this.requireNum === 1) this.createOK_click();
      });
    }
    this.animateVersionPicker(overlay, cards, sourceRect);
  }
  /**进去自由选将界面时对已选武将的处理 */
  handleSelected1() {
    /**备份主界面的选将 */
    this.backCharList = this.selectedList;
    this.selectedList = [];
  }
  /**退出自由选将界面时对已选武将的处理 */
  handleSelected2() {
    while (this.selectedList.length > 0) {
      this.selectedList.shift().ele.classList.remove('dz_selected');
    }
    this.subBg.querySelectorAll('.dz_selected').forEach(c => {
      c.classList.remove('dz_selected');
    });
    this.selectedList = this.backCharList;
  }
  canFreeSelect() {
    return true;
  }
  /**把原自由选将入口绑定到底部提示语的“武将”。 */
  bindFreeSelectEntry() {
    const entry = this.identityTip.querySelector('.dz-free-select-entry');
    if (!entry || !this.canFreeSelect()) return;
    entry.setAttribute('role', 'button');
    entry.setAttribute('tabindex', '0');
    entry.setAttribute('title', '自由选将');
    entry.addEventListener('click', event => {
      event.stopPropagation();
      this.openFreeSelect();
    });
    entry.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      event.stopPropagation();
      this.openFreeSelect();
    });
  }
  /**原自由选将界面 */
  openFreeSelect() {
    if (!this.canFreeSelect() || this._submitting || this.isfree || this.versionClosing) return;
      this.isfree = true;
      this.handleSelected1();
      this.checkOK();
      this.deleteSkillTip();
      //背景
      if (this.subBg) {
        this.subBg.show();
        return;
      }
      this.subBg = dzxy.create.bigBg(document.body, 'image/chooseCharacter/ol_bg.jpg', () => this.deleteSkillTip());
      this.subBg.addEventListener('touchmove', (e) => {
        e.stopPropagation();
      });
      ScreenAdapter.add({
        node: this.subBg,
        scale: 1,
        callback: (node, scale) => {
          node.style.zoom = scale;
        }
      });
      this.okBtn2 = this.createOK(this.subBg);
      //返回
      dzxy.create.back(this.subBg, () => {
        this.isfree = false;
        this.handleSelected2();
        this.checkOK();
        this.subBg.hide();
      });

      let frame = new MainFrame();
      frame.clearCont = () => {
        frame.mainCont.innerHTML = '';
      };
      frame.ele.style.transform = 'translate(-50%, -50%)';
      frame.ele.style.width = '910px';
      frame.ele.style.height = '408px';
      frame.main.style.height = '335px';
      frame.setParentNode(this.subBg);

      frame.top.classList.add('dz-free-select-header');
      let This = this;
      function packClick(packBtn, keywords = []) {
        frame.clearCont();
        frame.mainCont.scrollTop = 0;
        frame.main.scrollTop = 0;
        packBtn.active();
        for (let i of packBtn.charList) {
          if (keywords.length && !keywords.some(keyword =>
            String(get.translation(i)).includes(keyword) || String(i).includes(keyword))) continue;
          //最近列表可能包含已卸载的武将。
          if (!lib.character[i]) continue;
          let char = new Character(i);
          char.notban();
          This.selectedList.forEach(c => {
            if (c.ID == char.ID) char.ele.classList.add('dz_selected');
          });
          char.setParentNode(frame.mainCont);
          char.setClick((event) => {
            This.selectChar(char, event);
          });
        }
      }
      //遍历开启的武将包
      let allCharList = [];
      for (let pack of lib.config.characters) {
        if (!dzxy.charPack[pack]) continue;
        let packallchar = Object.keys(dzxy.charPack[pack]);
        let packBtn = new MainFrameTopBtn(pack, dzxy.translate[pack + '_character_config']);
        frame.topAddBtn(packBtn);
        packBtn.charList = packallchar.filter(i => {
          // if (dzxy.character[i] && dzxy.character[i][4] && dzxy.character[i][4].includes('unseen')) return false;
          // return !lib.config.banned.includes(i);
          if (!lib.character[i] || lib.filter.characterDisabled2(i) || lib.config.banned.includes(i)) return false;
          return true;
        });
        allCharList.addArray(packBtn.charList);
        packBtn.charList2 = packallchar.slice();
        packBtn.setClick(() => {
          packClick(packBtn);
        });
        packBtn.setText();
      }
      //全部汇总当前开启分包中可选的武将，搜索也使用这份列表。
      const allPackBtn = new MainFrameTopBtn('all', '全部');
      frame.topAddBtn(allPackBtn, 0);
      allPackBtn.charList = allCharList;
      allPackBtn.charList2 = allCharList;
      allPackBtn.setText();
      allPackBtn.setClick(() => packClick(allPackBtn));
      const searchBtn = document.createElement('button');
      searchBtn.type = 'button';
      searchBtn.className = 'dz-free-select-search';
      searchBtn.setAttribute('aria-label', '搜索武将');
      searchBtn.title = '搜索武将';
      frame.top.appendChild(searchBtn);
      searchBtn.addEventListener('click', () => {
        dzxy.create.input(This.subBg, function () {
          const keywords = this.input.value.trim().split(/\s+/).filter(Boolean);
          this.remove();
          packClick(allPackBtn, keywords);
        }, '请输入武将名进行搜索，多个之间用空格隔开', '');
      });
      //最近
      (function () {
        let packBtn = new MainFrameTopBtn('recent', '最近');
        frame.topAddBtn(packBtn, 0);
        packBtn.charList = lib.config[`${dzxy.dz}RecentChseChar`]['charList'];
        packBtn.setText();
        packBtn.setClick(() => {
          packClick(packBtn);
        });
        packClick(packBtn);
      })();
  }
  /**
   * 增加到最近
   * @param {Array} list 武将数组 [{ID:xxx}]
   */
  addRecentChar(list) {
    let listx = list.slice().reverse();
    for (let i of listx) {
      let charID;
      if (typeof i == "string") charID = i;
      else if (typeof i == "object" && typeof i.ID == "string") charID = i.ID;
      if (!dzxy.character[charID]) continue;
      let data = lib.config[`${dzxy.dz}RecentChseChar`];
      data.recentCharList.unshift(charID);
      data.charList.remove(charID);
      let freqNum = Number(lib.config[`${dzxy.dz}recentCharFreq`]);
      while (data.recentCharList.length > freqNum) data.recentCharList.pop();

      let charNum = {};
      for (let j of data.recentCharList) {
        if (charNum[j] == undefined) charNum[j] = 0;
        charNum[j]++;
      }
      let index;
      for (index = 0; index < data.charList.length; index++) {
        let cID = data.charList[index];
        if (!charNum[cID] || (charNum[cID] && charNum[cID] <= charNum[charID])) {
          break;
        }
      }
      data.charList.splice(index, 0, charID);
      if (data.charList.length > data.maxNum) data.charList = data.charList.slice(0, data.maxNum);
      dzxy.saveCF('RecentChseChar', data);
    }
  }
  /**初始化自由选将的最近页面 */
  static initRecentChseChar() {
    dzxy.initCF('RecentChseChar', {
      maxNum: 50,
      charList: [],
      recentCharList: [],
    });
  }
}
export class ChooseChar_doudizhu extends ChooseChar {
  //斗地主只在底部提示行动顺序，不再创建右上角身份和座次图。
  createMap() { }
  createIdentityTip() {
    this.identityTip = ui.create.div('.dz_sel_identity_tip.dz-doudizhu-tip.dz-wcenter.dz-text-shadow-ss2', this.bigBg);
    this.identityTip.innerHTML = `
      <span>你是</span>
      <span class="dz_sel_identity dz-doudizhu-order"></span>
      <span>行动，请选择你的<span class="dz-free-select-entry">武将</span></span>
    `;
    this.updateActionOrderTip();
    this.bindFreeSelectEntry();
    this.bindActionOrderSelection();
  }
  bindActionOrderSelection() {
    if (_status.mode !== 'normal' || _status.connectMode) return;
    const settings = this.dialog.querySelectorAll('.add-setting');
    if (!settings[1]?.querySelector('.tdnode') || !settings[3]?.querySelector('.tdnode')) return;
    const order = this.identityTip.querySelector('.dz-doudizhu-order');
    order.setAttribute('role', 'button');
    order.setAttribute('tabindex', '0');
    order.setAttribute('aria-expanded', 'false');
    const menu = document.createElement('span');
    menu.className = 'dz-doudizhu-order-menu';
    order.after(menu);
    menu.hidden = true;
    const toggle = () => {
      if (this._submitting) return;
      menu.hidden = !menu.hidden;
      order.setAttribute('aria-expanded', String(!menu.hidden));
    };
    order.addEventListener('click', event => { event.stopPropagation(); toggle(); });
    order.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      toggle();
    });
    for (let position = 1; position <= 3; position++) {
      const option = document.createElement('button');
      option.className = 'dz_sel_identity';
      option.textContent = `第${get.cnNumber(position, true)}个`;
      option.addEventListener('click', event => {
        event.stopPropagation();
        menu.hidden = true;
        order.setAttribute('aria-expanded', 'false');
        this.chooseActionOrder(position);
      });
      menu.appendChild(option);
    }
    this.bigBg.addEventListener('click', () => {
      menu.hidden = true;
      order.setAttribute('aria-expanded', 'false');
    });
  }
  chooseActionOrder(position) {
    if (_status.mode !== 'normal' || _status.connectMode || this._submitting || _status.dragged || _status.justdragged) return;
    if (get.distance(game.zhu, game.me, 'absolute') + 1 === position) return;
    const settings = this.dialog.querySelectorAll('.add-setting');
    const landlord = game.me === game.zhu;
    let node;
    if ((position === 1) !== landlord) {
      //第一位是地主，后两位是农民；身份变化交给原流程重新分配候选。
      node = [...(settings[1]?.querySelectorAll('.tdnode') || [])].find(item => item.link === (position === 1 ? 'zhu' : 'fan'));
      if (!node) return;
      this.pendingActionOrder = position;
      this.clearPage();
      this.selectedList = [];
    } else {
      node = [...(settings[3]?.querySelectorAll('.tdnode') || [])].find(item => item.link === position - 1);
      if (!node) return;
    }
    node.dispatchEvent(new Event(lib.config.touchscreen ? 'touchend' : 'click'));
    this.updateActionOrderTip();
  }
  updateActionOrderTip() {
    const order = this.identityTip?.querySelector('.dz-doudizhu-order');
    if (!order || !game.zhu || !game.me) return;
    const position = get.distance(game.zhu, game.me, 'absolute') + 1;
    order.textContent = `第${get.cnNumber(position, true)}个`;
    order.dataset.role = game.me === game.zhu ? 'landlord' : 'farmer';
  }
  openPage(dialog, requireNum) {
    dialog.classList.add('dialog-hide');
    this.dialog = dialog;
    this._submitting = false;
    /**需要选择的武将数量 */
    this.requireNum = requireNum;
    /**页面主背景 */
    this.bigBg = dzxy.create.bigBg(document.body, 'image/chooseCharacter/ol_bg.jpg', () => {
      this.deleteSkillTip();
    });
    this.bigBg.addEventListener('touchmove', (e) => {
      e.stopPropagation();
    });
    this.bigBg.style.zIndex = '8';
    ScreenAdapter.add({
      node: this.bigBg,
      callback: (node, scale) => {
        node.style.zoom = scale;
      }
    });
    /**选多个武将 进入游戏的确定按钮 */
    this.okBtn = this.createOK(this.bigBg);
    this.createNoZhuPage();
    this.zhuArea.ele.hide();
    const pending = this.pendingActionOrder;
    delete this.pendingActionOrder;
    if (pending) this.chooseActionOrder(pending);
    //候选整体居中：3 个候选（或地主 5 个）都不再贴左
    let selListx = this.bigBg.querySelector('.dz_game_sel_chr_listx');
    if (selListx) {
      centerSelList(selListx);
      setTimeout(() => centerSelList(selListx), 220);
    }
  }
  updateLayout() {
    let num = get.distance(game.zhu, game.me, "absolute");
    let map = {
      0: 'zhu1',
      1: 'nong2',
      2: 'nong3',
    }
    let strNum = String(num);
    if (map[strNum]) ui.arena.dataset.layoutDoudizhu = map[strNum];
    this.updateActionOrderTip();
  }
}
export class ChooseChar_doudizhu_huanle extends ChooseChar_doudizhu {
  canFreeSelect() {
    return false;
  }
  openPage(...args) {
    super.openPage(...args);
    this.createRemainHJK();
  }
  /**为武将加换将 */
  setCharChange(ch) {
    ch.showChange(evt => {
      evt.stopPropagation();
      let hjk = Props.getCount('huanjiangka');
      if (hjk <= 0) {
        dzxy.create.bottomBarTip('换将卡不足', this.bigBg);
        return;
      }
      dzxy.playAudio('audio/base/huan.mp3');
      this.deleteSkillTip();
      ch.ele2.remove();
      delete ch.ele2;
      ch.ele.classList.remove('dz_selected');
      if (this.selectedList.includes(ch)) this.selectedList.remove(ch);
      ch.initEle(this.getRepChar().randomGet());
      Props.changeCount('huanjiangka', -1);
      this.updataRemainHJK();
      dzxy.create.bottomBarTip('使用道具换将卡成功', this.bigBg);
      this.checkOK();
    });
  }
  createRemainHJK() {
    this.remain_hjk = ui.create.div('.remain_huanjiangka', this.bigBg);
    this.updataRemainHJK();
  }
  updataRemainHJK() {
    let hjk = Props.getCount('huanjiangka');
    let hld = Props.getCount('huanledou');
    this.remain_hjk.innerHTML = `<p>当前换将卡<span style="font-weight: bolder;color: #d1e7e7;">${hjk}</span></p>
    <p>当前欢乐豆<span style="font-weight: bolder;color: #d1e7e7;">${hld}</span></p>
    `;
  }
}
/**对决 */
export class ChooseChar_versus extends ChooseChar {
  openPage(dialog, requireNum) {
    dialog.classList.add('dialog-hide');
    this.dialog = dialog;
    this.requireNum = requireNum;
    this.selectedList = new Array(this.requireNum).fill(0);
    this.bigBg = dzxy.create.bigBg(document.body, 'image/chooseCharacter/ol_bg.jpg', () => {
      this.deleteSkillTip();
    });
    this.bigBg.addEventListener('touchmove', (e) => {
      e.stopPropagation();
    });
    this.bigBg.style.zIndex = '8';
    this.bigBg.classList.add('dz-versus-select');
    this.bigBg.classList.toggle('has-reserve', !!_status.replacetwo);
    this.initCharNum = get.config('two_assign') ? 2 : 1;
    this.recommend = false;
    ScreenAdapter.add({
      node: this.bigBg,
      callback: (node, scale) => {
        node.style.zoom = scale;
        requestAnimationFrame(() => {
          if (this.bigBg === node && node.isConnected) this.updateLayout();
        });
      }
    });
    this.okBtn = this.createOK(this.bigBg);
    this.okBtn.hide();
    // 创建第一行可选武将
    let selChrFrame = this.createSelChrFrame('可选武将', '40%');
    this.selChrFrame = selChrFrame;

    this.addCharactersToFrame(selChrFrame, 1);

    // 创建第二行替补武将
    let selChrFrame2 = this.createSelChrFrame('替补武将', 'calc(40% + 150px)');
    this.selChrFrame2 = selChrFrame2;

    this.addCharactersToFrame(selChrFrame2, 2);
    //非替补模式
    if (!_status.replacetwo) {
      selChrFrame.ele.style.top = '53%';
      selChrFrame2.ele.hide();
    }
    this.createIdentityTip();
    this.createMap();
    this.createShowChar();
    this.updateLayout();
  }

  updateLayout() {
    if (!this.bigBg || !this.selChrFrame) return;
    const width = this.bigBg.clientWidth;
    const height = this.bigBg.clientHeight;
    const count = this.selChrFrame.charList.length || 1;
    this.bigBg.style.setProperty('--versus-card-size', `${Math.max(88, Math.min(106, (width * .96 - 24) / count - 10))}px`);
    this.bigBg.style.setProperty('--versus-preview-scale', _status.replacetwo ? '.95' : String(Math.max(1.05, Math.min(1.35, height / 500))));
    for (const frame of [this.selChrFrame, this.selChrFrame2]) {
      if (frame) frame.IScroll.refresh();
    }
  }

  createSelChrFrame(title, topPosition) {
    let selChrFrame = new SelChrFrame(title);
    selChrFrame.ele.style.top = topPosition;
    selChrFrame.ele.style.height = '120px';
    selChrFrame.cont.style.justifyContent = 'center';
    selChrFrame.setParentNode(this.bigBg);
    selChrFrame.charList = [];
    return selChrFrame;
  }
  addCharactersToFrame(selChrFrame, row) {
    let btns = this.dialog.buttons.slice();
    for (let i = 0; i < btns.length; i++) {
      let ch = new Character(btns[i].link);
      ch.row = row;
      ch.index = i;
      ch.setParentNode(selChrFrame.cont);
      selChrFrame.charList.push(ch);
      ch.showFrame();
      ch.setClick((event) => {
        this.selectChar(ch, event);
      });
    }
  }

  //显示上面的两个武将
  createShowChar() {
    this.showArea = ui.create.div('.tt-show-char-area', this.bigBg);
    //替补
    if (!_status.replacetwo) {
      this.showArea.style.top = '11%';
      this.showArea.style.transform = 'translateX(-50%) scale(1.1)';
    }
    /**自己武将 */
    this.showChar1 = new Character2();
    this.showChar1.showSelf();
    this.showChar1.showframex();
    this.showChar1.showHp();
    this.showChar1.ele.style.position = 'relative'
    this.showChar1.setParentNode(this.showArea);
    this.showChar1.setClick(() => {
      if (this.showChar1.ele.classList.contains('dz_selected')) {
        let UIsel = [];
        this.selectedList.forEach(char => {
          UIsel.add({ link: char.ID });
        });
        //替补选4个1和3才是初始武将
        if (this.requireNum == 4) {
          let t = UIsel[1];
          UIsel[1] = UIsel[2];
          UIsel[2] = t;
        }
        // 自动确认可能被触摸/拖拽状态拦住；保存当前选将事件，避免误提交后续事件。
        const choiceEvent = _status.event;
        if (choiceEvent?.name !== 'chooseButton') return;
        ui.selected.buttons.length = 0;
        ui.selected.buttons.addArray(UIsel);
        game.check();
        if (_status.event === choiceEvent && !choiceEvent.result?.bool) {
          ui.click.ok();
        }
        // 只有引擎收到选将结果后才移除美化界面。
        if (!choiceEvent.result?.bool) return;
        this.addRecentChar(this.selectedList);
        this.clearPage();
      }
    })
    //代替队友选将 
    if (get.config("two_assign")) {
      this.initCharNum = 2;
      let ch = this.selChrFrame.charList.randomGet();
      this.selectedList[1] = ch;
      ch.showSelfSel('other');
      ch.sel = true;
      this.selChrFrame2.charList[ch.index].notDisplay();
      /**队友武将 */
      this.showChar2 = new Character2(ch.ID);
      this.showChar2.showframex();
      this.showChar2.showHp();
      this.showChar2.ele.style.position = 'relative'
      this.showChar2.showRecommend();
      this.showChar2.recommend.addEventListener('click', () => {
        this.recommend = !this.recommend;
        this.showChar2.recommend.classList.toggle('active');
      });
      this.showChar2.setParentNode(this.showArea);
      // 队友已有默认选将；挂在外层，推荐换将或交换武将时无需重建标记。
      const determined = ui.create.div('.wujiang-char-determined', this.showChar2.ele);
      determined.setAttribute('role', 'img');
      determined.setAttribute('aria-label', '已确认');
    }
    this.repCharNum = this.requireNum - this.initCharNum;
  }
  /** 推荐确定后，在按钮左侧的小框中显示该武将的小头。 */
  updateRecommendPortrait() {
    const char = this.selectedList[1];
    const button = this.showChar2?.recommend;
    if (!char?.ID || !button) return;
    // 每次创建独立节点，避免旧小头的异步加载覆盖新推荐。
    button.querySelector('.wujiang-recommend-portrait')?.remove();
    const portrait = ui.create.div('.wujiang-recommend-portrait', button);
    portrait.setAttribute('role', 'img');
    portrait.setAttribute('aria-label', get.translation(char.ID));
    if (char.charPic?.style.backgroundImage) {
      portrait.style.backgroundImage = char.charPic.style.backgroundImage;
    } else {
      portrait.setBackground(char.ID, 'character');
    }
    if (game.hasExtension('十周年UI')) {
      import('../../十周年UI/src/ui/smallHead.js')
        .then(({ applySmallHead }) => applySmallHead({ name: char.ID, name1: char.ID }, portrait))
        .catch(() => {});
    }
  }
  /**初始武将个数 */
  initCharNum = 1;
  /**替补武将个数 */
  repCharNum;
  tipoffset1 = [30, 30];
  /**选择武将 */
  selectChar(char, event) {
    event.stopPropagation();
    this.deleteSkillTip();
    if (!char.row) {
      super.selectChar(char, event);
      return;
    }
    //第一行的武将
    if (char.row == 1) {
      let find = this.selectedList.slice(this.initCharNum).find(i => i && i.ID == char.ID);
      if (find) {
        dzxy.create.bottomBarTip('该武将已被选中', this.bigBg);
        return;
      }
      if (!this.recommend) this.createSkillTip(char, event);
      dzxy.randomSkillAudio(char.ID, true);
      //推荐
      if (this.recommend) {
        if (char.sel) {
          if (char != this.selectedList[1]) this.swapChar();
          else {
            this.showChar2.recommend.classList.remove('active');
            this.updateRecommendPortrait();
          }
          this.recommend = false;
          return;
        }
        this.showChar2.ele2.remove();
        this.showChar2.initEle(char.ID);
        this.recommend = false;
        this.showChar2.recommend.addEventListener('click', () => {
          this.recommend = !this.recommend;
          this.showChar2.recommend.classList.toggle('active');
        });
        if (this.selectedList[1]) {
          this.selectedList[1].hideSelfSel();
          this.selectedList[1].sel = false;
          this.selChrFrame2.charList[this.selectedList[1].index].display();
        }
        this.selectedList[1] = char;
        this.updateRecommendPortrait();
        char.showSelfSel('other');
        char.sel = true;
      }
      else {//自己的
        if (char.sel) return;
        if (this.selectedList[0]) {
          this.selectedList[0].hideSelfSel();
          this.selectedList[0].sel = false;
          this.selChrFrame2.charList[this.selectedList[0].index].display();
        }
        this.showChar1.ele2.remove();
        this.showChar1.initEle(char.ID);
        this.selectedList[0] = char;
        char.showSelfSel('self');
        char.sel = true;
      }
      this.selChrFrame2.charList[char.index].notDisplay();
    }
    else if (char.row == 2) {//第二行的武将
      //帮选只能第一行
      if (this.recommend) {
        this.recommend = false;
        this.showChar2.recommend.classList.remove('active');
      }
      //被选状态就取消
      if (char.sel) {
        let index = this.selectedList.findIndex(i => i && i.ID == char.ID);
        this.selectedList[index].hideSelfSel();
        this.selectedList[index].sel = false;
        this.selectedList[index] = 0;
      }
      else {//找到替补部分的空位删除，补新选的在后面
        dzxy.randomSkillAudio(char.ID, true);
        let delIndex = this.initCharNum;
        for (let i = delIndex; i < this.selectedList.length; i++) {
          if (this.selectedList[i] == 0) { delIndex = i; break; }
        }
        if (this.selectedList[delIndex]) {
          this.selectedList[delIndex].hideSelfSel();
          this.selectedList[delIndex].sel = false;
        }
        this.selectedList.splice(delIndex, 1);
        this.selectedList.push(char);
        char.showSelfSel();
        char.sel = true;
      }
    }
    //检测确定
    let ok = this.selectedList.every(i => i && i.ID);
    if (ok) this.showChar1.ele.classList.add('dz_selected');
    else this.showChar1.ele.classList.remove('dz_selected');
  }
  swapChar() {
    if (!get.config("two_assign")) return;
    [this.selectedList[0], this.selectedList[1]] = [this.selectedList[1], this.selectedList[0]];
    this.selectedList[0].showSelfSel('self');
    this.selectedList[1].showSelfSel('other');
    this.showChar1.ele2.remove();
    this.showChar1.initEle(this.selectedList[0].ID);
    this.showChar2.ele2.remove();
    this.showChar2.initEle(this.selectedList[1].ID);
    this.updateRecommendPortrait();
    this.showChar2.recommend.addEventListener('click', () => {
      this.recommend = !this.recommend;
      this.showChar2.recommend.classList.toggle('active');
    });
  }
  createIdentityTip() {
    this.identityTip = ui.create.div('.dz_sel_identity_tip.dz-wcenter.dz-text-shadow-ss2', this.bigBg);
    if (!_status.replacetwo) {
      this.identityTip.style.bottom = '10%';
    }
    let innerTip = `
    <span>你是</span>
      <div class='dz_sel_identitys'>
        <div class='dz_sel_identity'>第一个</div>
      </div>
    <span>行动，请选择你的<span class="dz-free-select-entry">武将</span></span>
    `;
    this.identityTip.innerHTML = innerTip;
    this.bindFreeSelectEntry();
    let identitys = this.bigBg.querySelector('.dz_sel_identitys');
    identitys.addEventListener('click', (e) => {
      identitys.classList.add('active');
    });

    let first = identitys.firstElementChild, cur = _status.firstAct;
    this.pos = 1;
    while (cur != game.me) {
      cur = cur.next;
      this.pos++;
    }

    first.innerHTML = `第${get.cnNumber(Number(this.pos), true)}个`
    first.setAttribute('data-identity', 'zhu');

    let setting = this.dialog.querySelectorAll('.add-setting'), td;
    //选身份
    if (setting[1]) td = setting[1].querySelectorAll('.tdnode');
    if (td && td[0] && typeof td[0].link == 'number') for (let i of td) {
      let cnNum = get.cnNumber(Number(i.link + 1), true);
      let idHD = ui.create.div('.dz_sel_identity.hd', cnNum, identitys);
      idHD.addEventListener('click', (e) => {
        e.stopPropagation();
        this.pos = Number(i.link + 1);
        first.innerHTML = `第${cnNum}个`
        first.setAttribute('data-identity', 'zhu');
        identitys.classList.remove('active');
        // this.bigBg.remove();
        let event = new Event(lib.config.touchscreen ? 'touchend' : 'click');
        i.dispatchEvent(event);
        this.mapbg.remove();
        this.createMap();
      });
    }
  }
  createMap() {
    let mapbg = ui.create.div('.dz_little_map_bg', this.bigBg);
    mapbg.textArea = ui.create.div('.dz_little_map_ID_cont.dz-wcenter', mapbg);
    const dragon = game.me.side === _status.firstAct.side;
    const seat = get.distance(_status.firstAct, game.me, 'absolute') + 1;
    mapbg.textEle = ui.create.div('.dz_sel_identity', `我（${seat}号位）`, mapbg.textArea);
    mapbg.textEle.dataset.team = dragon ? 'dragon' : 'tiger';

    mapbg.figs = ui.create.div('.dz_little_map_figs', mapbg);
    mapbg.fig = ui.create.div('.map_fig', mapbg.figs);
    mapbg.fig.dataset.team = dragon ? 'dragon' : 'tiger';
    mapbg.fig.text = ui.create.div('.dz_text.dz-text-shadow-ss2', mapbg.fig);
    mapbg.fig.text.innerHTML = `${dragon ? '龙' : '虎'}<br>${seat}`;
    this.mapbg = mapbg;
    this.createMap_other();
    return mapbg;
  }
  createMap_other() {
    super.createMap_other();
    let seatTexts = this.mapbg.other.querySelectorAll('.dz_little_map_figs')
    for (let i of seatTexts) {
      const dragon = i.player.side === _status.firstAct.side;
      i.fig.classList.remove('dz-gray');
      i.fig.removeAttribute('data-identity');
      i.fig.dataset.team = dragon ? 'dragon' : 'tiger';
      i.text.classList.remove('dz-lord');
      i.text.innerHTML = `${dragon ? '龙' : '虎'}<br>${get.distance(_status.firstAct, i.player, "absolute") + 1}`;
    }
  }
}
