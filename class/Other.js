import { lib, game, ui, get, ai, _status } from "../../../noname.js";
import { DEle } from "./baseEle.js";
export class Other {
  static longPressSkillTip() {
    let time, tipNode;
    let createTip = (evt) => {
      if (!evt.target.classList.contains('skillitem') && !evt.target.parentNode?.classList.contains('skillitem')) return;
      if (!evt.target.closest('.skill-control')) return;
      let skill = evt.target.dataset.id || evt.target.parentNode?.dataset.id;
      if (!skill) return;
      let innerSkill = '';
      innerSkill += `<p><span style="color:#59e806;">${get.translation(skill, 'skill')}: </span><span>${get.skillInfoTranslation(skill, game.me)}</span></p>`;
      let info = get.info(skill), exSkills = [];
      if (info && info.derivation) {
        typeof info.derivation == 'string' ? exSkills.add(info.derivation) : exSkills.addArray(info.derivation);
      }
      for (let i of exSkills) {
        innerSkill += `<p><span style="color:#59e806;">※${get.translation(i, 'skill')}: </span><span>${get.translation(i, 'info')}</span></p>`;
      }
      tipNode = dzxy.create.skillTip(innerSkill, evt, document.body);
      tipNode.classList.remove('dz-bigBg-skill');
    }
    document.body.addEventListener('touchstart', (evt) => {
      time = setTimeout(() => {
        createTip(evt);
      }, 500);
    });
    document.body.addEventListener('touchend', (evt) => {
      clearTimeout(time);
    });
    document.body.addEventListener('touchmove', (evt) => {
      clearTimeout(time);
    });
    document.body.addEventListener('mousedown', (evt) => {
      time = setTimeout(() => {
        createTip(evt);
      }, 500);
    });
    document.body.addEventListener('mouseup', (evt) => {
      clearTimeout(time);
    });
    document.body.addEventListener('mouseleave', (evt) => {
      clearTimeout(time);
    });
  }
}
Other.longPressSkillTip();
export class Timebar extends DEle {
  constructor(text, runtime, delaytime, callback) {
    super(ui.create.div('.dz_timebar_area'));
    this.reset(text, runtime, delaytime, callback);
  }
  reset(text, runtime, delaytime, callback) {
    this.ele.innerHTML = '';
    if (typeof runtime != "number") runtime = 50000;
    if (typeof delaytime != "number") delaytime = 0;
    this.text = ui.create.div('.dz-text-shadow-ss.dz_timebar_text', text, this.ele);
    this.timebar2 = ui.create.div('.dz_sel_timebar_bg2', this.ele);
    this.timebar = ui.create.div('.timebar_bg', this.timebar2);
    this.timebar.style.animationDuration = runtime + 'ms';
    this.timebar.style.animationDelay = delaytime + 'ms';
    if (typeof callback == "function") {
      // 等后面需要的话再写 还要清除
      // this.timer=setTimeout(callback, runtime + delaytime);
    }
  }
}