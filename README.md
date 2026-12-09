1.0—重新调整手杀武将分包，按照三国杀移动版的分包模式修改
1.0.1—修复分包选将显示原武将
1.0.2—修复重开一直更新禁将
1.0.3—新增 overrides：武将数据 / 技能描述 / 技能逻辑覆盖（界孟获、方遒≥4）
1.1—同步修改手杀武将势力技能翻译
1.1.1—overrides 拆分为 characters / translates / skills
1.1.2—示例：友徐庶〖启诲〗改为手杀版锁定技
1.1.3—支持新建武将 CHARACTER_CREATES / SKILL_CREATES（示例：势赵云）
1.2-重置rank.js文件，负责武将星级和武将品级

## 目录

```
手杀武将/
├── packs.js                 # 分包归属
├── star.js                  # 武将品质 / 星级（写进 lib.rank.rarity）
├── extension.js             # 新建武将 → 重建分包 → applyOverrides()
└── overrides/
    ├── index.js             # 统一入口
    ├── characters.js        # 新建 / 覆盖武将
    ├── translates.js        # 武将名 / 技能描述
    └── skills.js            # 新建技能 / 技能逻辑补丁
```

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

## 新建武将步骤（示例势赵云）

1. `characters.js` → `CHARACTER_CREATES.pot_zhaoyun = { sex, group, hp, skills }`
2. `skills.js` → `SKILL_CREATES.potwuyi` / `potcuifeng`
3. `translates.js` → 武将名、前缀、技能名与 `_info`
4. `packs.js` → 把 id 写进兵势对应分组 list
5. 可选：放立绘 `image/character/pot_zhaoyun.jpg`（或扩展目录下同路径约定）

## 同步到 GitHub

本目录同时是 git 工作副本：远端 `https://github.com/YGShaogezhu/MobileExtension`，分支 `手杀武将`。

- 改完文件双击 `上传到GitHub.bat`：自动暂存、按时间戳提交并推送。
- 推送需要 Watt Toolkit / Steam++ 处于开启状态（本机 `github.com` 走本地加速）。
- 手动等价命令：`git add -A` → `git commit -m "说明"` → `git push origin 手杀武将`。
