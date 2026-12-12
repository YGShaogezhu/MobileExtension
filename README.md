## 武将品质 / 星级

`star.js` 里三件事分开填，id 写进去即生效：

- 品质（`precontent` 时写入 `lib.rank.rarity`，千幻的角标读它）
  - `EPIC` → “史诗”
  - `RARE` → “精品”
  - `COMMON` → “普通”
  - 不在三个数组里的武将保持游戏本体原有品质
- 星级：`FIVE_STAR` 里的武将 5 星，**其余一律 4 星**，所以只填五星的那几个。若“史诗”就等于 5 星，把 `FIVE_STAR` 里的 `...EPIC` 注释放开即可，不用重复填。

## 如何继续对齐手杀

- 改已有武将信息 → `CHARACTER_OVERRIDES`
- **新建武将** → `CHARACTER_CREATES` + `SKILL_CREATES` + `TRANSLATE_OVERRIDES`，并在 `packs.js` 对应 list 写上 id
- 改显示名/描述 → `TRANSLATE_OVERRIDES`
- 改已有技能判定 → `skills.js` 增加 `patchXxx()` 并在 `applySkillPatches` 里调用
