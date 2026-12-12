import { lib, game, ui, get, _status } from "../../../noname.js";
import dzxy from "./Dzxy.js";
import { Character2 } from "./ChooseChar.js";

const perfectPairAnimation = 'guozhan/ZhuLianBiHe';
let perfectPairPlayer;
function loadPerfectPairPlayer() {
  // 素材为 Spine 3.8，使用扩展已有的多版本播放器。
  return perfectPairPlayer ||= import('./Dpixi.js').then(async ({ dpixi }) => {
    await dpixi.loadSpine(perfectPairAnimation);
    return dpixi;
  }).catch(error => {
    perfectPairPlayer = null;
    console.warn('[斗转星移] 珠联璧合动画加载失败', error);
    return null;
  });
}

/**
 * 旧内核的国战 perfectPair 直接读 lib.character[name][1]，拿未注册的武将 ID 调用会抛异常；
 * 异常从 game.check 里冒出来时，选将点击会"看起来完全没反应"（选中状态被中断在 update 之前）。
 * 扩展侧兜一层：无效 ID 直接按"不珠联璧合"处理，老版本客户端也能正常选将。
 */
function guardPerfectPair() {
  const player = lib.element.player;
  const original = player?.perfectPair;
  if (typeof original !== 'function' || original.dzGuarded) return;
  const guarded = function (...args) {
    const { name1, name2 } = this || {};
    if (typeof name1 !== 'string' || typeof name2 !== 'string' || !lib.character[name1] || !lib.character[name2]) return false;
    return original.apply(this, args);
  };
  guarded.dzGuarded = true;
  player.perfectPair = guarded;
}

// 只替换展示层：候选、选择顺序和搭配合法性仍由原 chooseButton 事件管理。
export function installGuozhanChoose() {
  if (lib.config.mode !== 'guozhan') return;
  guardPerfectPair();
  if (lib.config[`${dzxy.dz}chooseChar_guozhan`] === false) return;
  if (installGuozhanChoose.installed) return;
  installGuozhanChoose.installed = true;
  // 与六将横排对应，让原生选将/换一批生成六张候选，避免截断候选破坏搭配。
  // 仅对本次启用美化的国战生效，不写入用户保存的模式配置。
  lib.config.mode_config.guozhan.choice_num = '6';
  let page;
  const eligible = event => event?.name === 'chooseButton' && event.isMine() &&
    event.getParent('chooseCharacter')?.name === 'chooseCharacter' &&
    event.dialog?.buttons?.length && event.dialog.buttons.length <= 10 &&
    get.select(event.selectButton)[1] === 2;
  lib.hooks.checkBegin.push(event => {
    // 国战副将是否合法取决于已选主将，每次都需要重新执行筛选。
    if (eligible(event)) event.complexSelect = true;
  });
  // 排在内置自动确认前，保证用户可以检查主副将后再按确定。
  lib.hooks.checkEnd.unshift((event, state) => {
    if (!eligible(event)) {
      page?.close();
      page = null;
      return;
    }
    state.autoConfirm = state.auto_confirm = false;
    if (page?.closed || page?.event !== event || page?.dialog !== event.dialog) {
      page?.close();
      page = new GuozhanChoose(event);
    }
    page.update(state.ok);
  });
}

/**
 * 绑定点选：桌面端只监听 click，与改动前一致；
 * 触屏模式（lib.config.touchscreen）额外监听 touchend——游戏内所有控件在触屏下都用 touchend，
 * 部分手机客户端不派发 click，只监听 click 的卡片会完全没有反应。
 * 同一次点击只会处理一次（touchend 之后补发的 click 被吞掉）。
 * @param {HTMLElement} ele
 * @param {(e: Event) => void} handler
 */
function bindTap(ele, handler) {
  if (!lib.config.touchscreen) {
    ele.addEventListener('click', handler);
    return ele;
  }
  let hasStart = false;
  let startX = 0;
  let startY = 0;
  let moved = false;
  let suppressClick = false;
  let suppressTimer;
  ele.addEventListener('touchstart', e => {
    const touch = e.touches?.[0];
    hasStart = !!touch;
    if (touch) {
      startX = touch.clientX;
      startY = touch.clientY;
    }
    moved = false;
  }, { passive: true });
  ele.addEventListener('touchmove', e => {
    const touch = e.touches?.[0];
    if (!touch || !hasStart) return;
    // 候选栏横向拖动滚动不算点击。
    if (Math.abs(touch.clientX - startX) > 12 || Math.abs(touch.clientY - startY) > 12) moved = true;
  }, { passive: true });
  ele.addEventListener('touchend', e => {
    if (moved) return;
    suppressClick = true;
    clearTimeout(suppressTimer);
    suppressTimer = setTimeout(() => { suppressClick = false; }, 800);
    handler(e);
  });
  ele.addEventListener('click', e => {
    // 触屏端浏览器会在 touchend 后补发一次 click，跳过它。
    if (suppressClick) {
      suppressClick = false;
      return;
    }
    handler(e);
  });
  return ele;
}

class GuozhanChoose {
  constructor(event) {
    this.event = event;
    this.dialog = event.dialog;
    this.root = dzxy.create.bigBg(document.body, 'image/chooseCharacter/ol_bg.jpg');
    this.root.classList.add('dz-guozhan-select');
    this.flights = new Set();
    this.previousSelected = [];
    loadPerfectPairPlayer();
    // content() 里注册时国战模式可能还没打补丁，进页面时再兜一次。
    guardPerfectPair();
    // 自定义卡片不是原生 .button，不让页面的拖拽选牌处理接管它。
    for (const type of ['mousedown', 'mouseup', 'touchstart', 'touchend', 'click']) {
      this.root.addEventListener(type, e => e.stopPropagation());
    }
    this.dialog.classList.add('dz-guozhan-native');
    document.body.classList.add('dz-guozhan-choosing');
    this.row = ui.create.div('.dz-gz-candidates', this.root);
    bindTap(this.root, e => {
      if (e.target === this.root || e.target === this.row) {
        this.setPending(null);
      }
    });
    this.pair = ui.create.div('.dz-gz-pair', this.root);
    this.slots = ['主将', '副将'].map(label => {
      const slot = ui.create.div('.dz-gz-slot', this.pair);
      slot.dataset.label = label;
      return slot;
    });
    ui.create.div('.dz-gz-divider', this.pair);
    this.tip = ui.create.div('.dz-gz-tip.dz-text-shadow-ss2', '请选择你的武将', this.root);
    this.ok = ui.create.div('.dz-okBtn', this.root);
    bindTap(this.ok, () => {
      if (this.submitting || this.flights.size || this.closed) return;
      if (_status.event !== this.event || ui.selected.buttons.length !== 2) return;
      let valid = false;
      try {
        valid = game.check(this.event);
      } catch (error) {
        console.warn('[斗转星移] 国战选将校验失败，按未通过处理', error);
      }
      if (!valid) return;
      this.submitting = true;
      ui.click.ok();
      if (this.event.result?.bool || this.event.finished) this.close();
      else this.submitting = false;
    });
    this.ok.setAttribute('role', 'button');
    this.ok.setAttribute('aria-label', '确定武将');
    this.ok.tabIndex = 0;
    this.ok.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.ok.click(); }
    });
    // 自动选将、自由选将切换和事件结束都应释放遮罩。
    this.timer = setInterval(() => {
      if (_status.event !== event || event.result || event.finished || !this.dialog.isConnected || event.dialog !== this.dialog || _status.auto) this.close();
    }, 150);
  }
  makeCard(button, parent, candidate = parent === this.row) {
    const card = new Character2(button.link);
    card.setParentNode(parent);
    card.addLongPress();
    const info = lib.character[button.link];
    const group = this.getPrimaryGroup(button.link, info);
    if (candidate) {
      const dualKey = this.getDualGroupKey(button.link, info);
      if (dualKey) {
        // 双势力：显示 char_small_border 里的整张双势力框（自带主/副势力字），不套单一势力框
        card.frame.setBackgroundImage(`${dzxy.path}/image/char_small_border/chara_face_frame_${dualKey}.png`);
        card.groupEle.hide();
      } else {
        this.applyCandidateGroup(card, group);
      }
    }
    if (!candidate) {
      const isMain = parent === this.slots[0];
      card.ele.classList.add('dz-gz-preview', isMain ? 'dz-gz-preview-main' : 'dz-gz-preview-deputy');
      card.nameEle.style.removeProperty('top');
      if (isMain && group) {
        const faction = ui.create.div('.dz-gz-faction', card.ele2);
        if (['wei', 'shu', 'wu', 'qun', 'ye'].includes(group)) {
          faction.setBackgroundImage(`${dzxy.path}/image/guozhan/country_${group}.png`);
          faction.setAttribute('aria-label', get.translation(group));
        } else {
          faction.textContent = get.translation(group);
          if (group === 'jin') faction.style.color = '#c66dc6';
        }
      }
    }
    this.renderHp(card, this.charHp(button.link));
    card.ele.tabIndex = 0;
    card.ele.setAttribute('role', 'button');
    card.ele.setAttribute('aria-label', get.translation(button.link));
    const select = () => candidate ? this.chooseCandidate(button) : this.toggle(button);
    bindTap(card.ele, select);
    card.ele.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(); }
    });
    return card;
  }
  getPrimaryGroup(link, info) {
    const valid = ['wei', 'shu', 'wu', 'qun', 'ye', 'jin'];
    const raw = info?.group || info?.[1];
    if (valid.includes(raw)) return raw;
    if (Array.isArray(raw)) {
      const hit = raw.find(g => valid.includes(g));
      if (hit) return hit;
    }
    const dual = get.is.double(link, true) || info?.doubleGroup;
    if (Array.isArray(dual)) {
      const hit = dual.find(g => valid.includes(g));
      if (hit) return hit;
    }
    const head = String(raw || '').split('_')[0];
    return valid.includes(head) ? head : null;
  }
  getDualGroupKey(link, info) {
    const valid = ['wei', 'shu', 'wu', 'qun', 'ye'];
    const raw = info?.group || info?.[1];
    const dual = get.is.double(link, true) || info?.doubleGroup || (Array.isArray(raw) ? raw : null);
    if (!Array.isArray(dual) || dual.length < 2) return null;
    if (!valid.includes(dual[0]) || !valid.includes(dual[1])) return null;
    const key = `${dual[0]}_${dual[1]}`;
    return dzxy.sborder.includes(key) ? key : null;
  }
  applyCandidateGroup(card, group) {
    if (!group) return;
    // 晋和野共用紫色框，靠左上角「晋 / 野」字区分；国战没有单独的晋框素材
    const frameGroup = group === 'jin' ? 'ye' : group;
    card.frame.setBackgroundImage(`${dzxy.path}/image/char_small_border_back/chara_face_frame_gz_${frameGroup}.png`);
    card.nameEle.style.top = '18%';
    // 关键尺寸内联：扩展热重载若仍命中旧 CSS 缓存，空节点 height:auto 会塌成 0 高导致贴图不显示
    const glyph = card.groupEle;
    glyph.innerHTML = '';
    glyph.classList.add('dz-gz-country');
    glyph.show();
    Object.assign(glyph.style, {
      top: '3.5%',
      left: '3.5%',
      transform: 'none',
      width: '14%',
      height: '10.5%',
      zIndex: '3',
      aspectRatio: '1 / 1',
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'center',
      backgroundSize: 'contain',
    });
    if (group === 'jin') {
      glyph.style.backgroundImage = '';
      glyph.innerHTML = `<div style="color: #c66dc6; position: relative;">${get.translation(group)}</div>`;
    } else {
      glyph.setBackgroundImage(`${dzxy.path}/image/guozhan/country_${group}.png`);
    }
  }
  charHp(link) {
    const info = lib.character[link];
    return Math.max(0, Number.parseFloat(info?.maxHp ?? info?.[2]) || 0);
  }
  updatePerfectPairs(selected) {
    for (const { button, card } of this.cards) {
      // 使用国战原生判定，统一处理配置开关、武将前缀及君主规则。
      const partners = this.cards.filter(item => item.button !== button &&
        lib.element.player.perfectPair.call({ name1: button.link, name2: item.button.link }, true));
      const info = lib.character[button.link];
      const group = info?.group || info?.[1];
      if (!partners.length || !['wei', 'shu', 'wu', 'qun', 'ye', 'jin'].includes(group)) {
        card.gzWheels?.forEach(wheel => wheel.remove());
        card.gzWheels = null;
        continue;
      }
      if (!card.gzWheels) {
        card.gzWheels = ['left', 'right'].map(side => {
          const wheel = ui.create.div(`.dz-gz-wheel.dz-gz-wheel-${side}`, card.ele2);
          wheel.setAttribute('aria-hidden', 'true');
          return wheel;
        });
      }
      const state = partners.some(item => selected.includes(item.button)) ? 1 : 0;
      const wheelGroup = group === 'jin' ? 'ye' : group;
      const path = `${dzxy.path}/image/guozhan/gzWheel_${wheelGroup}${state}.png`;
      for (const wheel of card.gzWheels) wheel.setBackgroundImage(path);
    }
  }
  renderHp(card, hpValue) {
    const hp = hpValue / 2;
    card.hpArea.replaceChildren();
    for (let i = 0; i < Math.ceil(hp); i++) {
      const jade = ui.create.div('.dz-gz-jade', card.hpArea);
      if (i + 1 > hp) jade.classList.add('half');
    }
    card.showHp();
  }
  canSelect(button) {
    return this.dialog.buttons.includes(button) && !!lib.character[button.link] &&
      !button.classList.contains('unselectable') && lib.filter.buttonIncluded(button) &&
      this.event.filterButton.call(this.event, button, this.event.player);
  }
  setPending(button) {
    this.pending = button;
    for (const item of this.cards || []) {
      item.card.ele.classList.toggle('dz-gz-pending', item.button === button);
    }
  }
  chooseCandidate(button) {
    if (this.closed || this.submitting || this.flights.size || _status.event !== this.event) return;
    if (ui.selected.buttons.includes(button)) return this.toggle(button);
    if (ui.selected.buttons.length >= 2 || !this.canSelect(button)) return;
    // 第一次点亮卡牌上的确认入口；再次点击该卡牌才真正选择主/副将。
    if (this.pending !== button) {
      this.setPending(button);
      return;
    }
    this.toggle(button);
  }
  toggle(button) {
    if (this.closed || this.submitting || this.flights.size || _status.event !== this.event) return;
    const selected = ui.selected.buttons;
    this.pending = null;
    const index = selected.indexOf(button);
    if (index >= 0) {
      // 取消主将时同时撤下副将，避免将副将错误地当作主将继续配对。
      for (const removed of selected.splice(index)) removed.classList.remove('selected');
    } else {
      if (selected.length >= 2 || !this.canSelect(button)) return;
      selected.push(button);
      button.classList.add('selected');
    }
    // 直接同步原生按钮和选择数组，不依赖 ui.click.button 的全局拖拽/点击锁。
    delete this.event._buttonChoice;
    this.event.custom?.add?.button?.();
    // 内核/其他扩展的校验异常不能把界面卡在"点了没反应"的状态。
    let valid = false;
    try {
      valid = game.check(this.event);
    } catch (error) {
      console.warn('[斗转星移] 国战选将校验失败，按未通过处理', error);
    }
    // 落位不依赖其他扩展是否保留 checkEnd 钩子。
    this.update(valid);
  }
  fly(source, targetRect) {
    if (!source || !targetRect || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const from = source.getBoundingClientRect();
    const bounds = this.root.getBoundingClientRect();
    const scale = bounds.width / this.root.clientWidth;
    const factor = Math.min(targetRect.width / from.width, targetRect.height / from.height);
    if (!Number.isFinite(factor) || factor <= 0 || !Number.isFinite(scale) || scale <= 0) return;
    const x = (targetRect.left + (targetRect.width - from.width * factor) / 2 - from.left) / scale;
    const y = (targetRect.top + (targetRect.height - from.height * factor) / 2 - from.top) / scale;
    const clone = source.cloneNode(true);
    clone.classList.add('dz-gz-flight');
    clone.classList.remove('dz-gz-disabled', 'dz-gz-selected', 'dz-gz-pending');
    clone.removeAttribute('tabindex');
    clone.setAttribute('aria-hidden', 'true');
    Object.assign(clone.style, {
      left: `${(from.left - bounds.left) / scale}px`, top: `${(from.top - bounds.top) / scale}px`,
      width: `${from.width / scale}px`, height: `${from.height / scale}px`,
    });
    this.root.appendChild(clone);
    let animation, timeout, finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(timeout);
      clone.remove();
      this.flights.delete(animation);
    };
    try {
      // 绕过游戏/扩展对 div.animate 的兼容包装，使用浏览器动画 API。
      animation = Element.prototype.animate.call(clone, [
      { transform: 'translate(0, 0) scale(1)', opacity: 1 },
      { transform: 'translate(' + x + 'px, ' + y + 'px) scale(' + factor + ')', opacity: 0 },
      ], { duration: 320, easing: 'cubic-bezier(.22,.7,.25,1)', fill: 'forwards' });
      this.flights.add(animation);
      animation.onfinish = finish;
      animation.oncancel = finish;
      // 后台窗口或动画被暂停时也必须解除交互锁，不能卡住选将。
      timeout = setTimeout(() => { animation.cancel(); finish(); }, 650);
    } catch (error) {
      finish();
      console.warn('[斗转星移] 国战飞行动画不可用，已直接落位', error);
    }
  }
  syncCandidates() {
    const source = this.dialog.buttons || [];
    // 只有原生候选确实更换时才重建，点击空白/切换金框不参与此流程。
    if (this.candidateSource?.length === source.length && source.every((button, i) =>
      this.candidateSource[i].button === button && this.candidateSource[i].link === button.link)) return;
    const buttons = source.filter(button => typeof button.link === 'string' && lib.character[button.link]);
    // 更换过程中的空列表或未就绪数据不能抹掉已显示的六将。
    if (!buttons.length) return;
    const fragment = document.createDocumentFragment();
    let cards;
    try {
      cards = buttons.map(button => ({ button, card: this.makeCard(button, fragment, true) }));
    } catch (error) {
      console.warn('[斗转星移] 国战候选创建失败，保留原候选显示', error);
      return;
    }
    // 新卡牌全部创建成功再替换，避免换肤/素材异常留下空行。
    this.row.replaceChildren(fragment);
    this.cards = cards;
    this.candidateSource = source.map(button => ({ button, link: button.link }));
    this.setPending(null);
  }
  update(valid) {
    if (this.closed) return;
    this.valid = valid;
    this.cards ||= [];
    this.syncCandidates();
    const selected = ui.selected.buttons;
    this.updatePerfectPairs(selected);
    const oldSlots = this.slots.map(slot => slot.firstElementChild);
    const oldRects = oldSlots.map(node => node?.getBoundingClientRect());
    for (const { button, card } of this.cards) {
      const chosen = selected.includes(button);
      card.ele.classList.toggle('dz-gz-selected', chosen);
      const available = !chosen && selected.length < 2 && this.canSelect(button);
      card.ele.classList.toggle('dz-gz-disabled', chosen || !available);
      card.ele.classList.toggle('dz-gz-available', available);
      card.ele.classList.toggle('dz-gz-pending', available && this.pending === button);
      card.ele.setAttribute('aria-pressed', String(chosen));
      card.ele.dataset.order = chosen ? (selected.indexOf(button) === 0 ? '主将' : '副将') : '';
    }
    this.slots.forEach((slot, i) => {
      if (slot.button === selected[i]) return;
      slot.button = selected[i];
      slot.replaceChildren();
      slot.card = selected[i] ? this.makeCard(selected[i], slot) : null;
    });
    // 国战双将血量取主副将上限之和：1.5 + 1.5 显示 3 个勾玉，含 0.5 时用半勾玉
    if (this.slots[0].card && selected.length > 0) {
      const totalHp = selected.reduce((sum, button) => sum + this.charHp(button.link), 0);
      this.renderHp(this.slots[0].card, totalHp);
    }
    this.previousSelected.forEach((button, i) => {
      if (selected.includes(button)) return;
      const candidate = this.cards.find(item => item.button === button)?.card.ele;
      if (candidate && oldSlots[i] && oldRects[i]) {
        // 撤下的预览已脱离 DOM，暂时恢复其位置用于返回动画。
        const node = oldSlots[i];
        this.root.appendChild(node);
        const bounds = this.root.getBoundingClientRect(), scale = bounds.width / this.root.clientWidth;
        Object.assign(node.style, { position: 'absolute', left: `${(oldRects[i].left - bounds.left) / scale}px`, top: `${(oldRects[i].top - bounds.top) / scale}px`, width: `${oldRects[i].width / scale}px`, height: `${oldRects[i].height / scale}px` });
        this.fly(node, candidate.getBoundingClientRect());
        node.remove();
      }
    });
    selected.forEach((button, i) => {
      if (this.previousSelected[i] === button) return;
      const candidate = this.cards.find(item => item.button === button)?.card.ele;
      const preview = this.slots[i].firstElementChild;
      if (candidate && preview) {
        // 真实卡框立即显示；飞行动画只是视觉效果，不决定选将结果或可见性。
        this.fly(candidate, preview.getBoundingClientRect());
      }
    });
    this.previousSelected = selected.slice();
    const mainInfo = selected[0] && lib.character[selected[0].link];
    const group = selected[0] && this.getPrimaryGroup(selected[0].link, mainInfo);
    this.pair.dataset.picked = String(selected.length > 0);
    this.pair.dataset.group = group || 'unknow';
    this.setPending(this.pending && this.cards.some(item => item.button === this.pending && item.card.ele.classList.contains('dz-gz-available')) ? this.pending : null);
    this.ok.classList.toggle('dz-gray', !valid || selected.length !== 2);
    this.ok.setAttribute('aria-disabled', String(!valid || selected.length !== 2));
    this.updatePairAnimation(selected, valid);
  }
  async updatePairAnimation(selected, valid) {
    const key = valid && selected.length === 2 &&
      lib.element.player.perfectPair.call({ name1: selected[0].link, name2: selected[1].link }, true)
      ? JSON.stringify(selected.map(button => button.link)) : null;
    if (this.pairAnimationKey === key) return;
    this.pairAnimationKey = key;
    const request = this.pairAnimationRequest = {};
    if (this.pairSpine) this.pairPlayer.stopSpine(this.pairSpine);
    if (!key) return;
    try {
      const player = await loadPerfectPairPlayer();
      // 加载期间取消、换将或关闭界面，旧请求不能补播。
      if (!player || this.closed || this.pairAnimationRequest !== request) return;
      this.pairPlayer = player;
      const screen = this.root.getBoundingClientRect();
      const position = {
        // 以全屏选将层定位，动画不再跟随下方主副将预览栏。
        parent: this.root,
        x: [0, 0.5], y: [0, 0.5],
        scale: Math.min(screen.width / 1600, screen.height / 900) / (game.documentZoom || 1),
        loop: false,
        complete: spine => player.stopSpine(spine),
      };
      if (this.pairSpine) this.pairSpine.play(position);
      else this.pairSpine = player.playSpine(perfectPairAnimation, position);
    } catch (error) {
      console.warn('[斗转星移] 珠联璧合动画播放失败', error);
    }
  }
  close() {
    if (this.closed) return;
    this.closed = true;
    this.pairAnimationRequest = null;
    if (this.pairSpine) {
      this.pairPlayer.stopSpine(this.pairSpine);
      this.pairPlayer.app.stage.removeChild(this.pairSpine);
      this.pairSpine.destroy({ children: true, texture: false, baseTexture: false });
      this.pairSpine = null;
    }
    for (const animation of this.flights) animation.cancel();
    clearInterval(this.timer);
    this.root.remove();
    this.dialog.classList.remove('dz-guozhan-native');
    document.body.classList.remove('dz-guozhan-choosing');
  }
}
