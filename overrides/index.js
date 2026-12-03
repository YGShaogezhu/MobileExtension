import { applyCharacterCreates, applyCharacterOverrides } from "./characters.js";
import { applyTranslateOverrides } from "./translates.js";
import { applySkillPatches, applySkillCreates } from "./skills.js";

/**
 * 统一入口：翻译 → 武将覆盖 → 技能补丁
 * 新建武将/技能由 extension 在 rebuild 前单独调用
 */
export function applyOverrides() {
	const translates = applyTranslateOverrides();
	const characters = applyCharacterOverrides();
	const skills = applySkillPatches();

	console.log(`[手杀武将] 已应用覆盖：武将 ${characters}，翻译 ${translates}，技能 ${skills}`);
}

export { applyCharacterCreates, CHARACTER_CREATES, CHARACTER_OVERRIDES } from "./characters.js";
export { applySkillCreates, SKILL_CREATES } from "./skills.js";
export { TRANSLATE_OVERRIDES } from "./translates.js";
