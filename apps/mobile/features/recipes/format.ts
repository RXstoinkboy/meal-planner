import type { RecipeIngredientDto, RecipeSourceType } from "./api";

export const RECIPE_SOURCE_KEYS = {
	manual: "recipes.source.manual",
	link: "recipes.source.link",
	image: "recipes.source.image",
	pdf: "recipes.source.pdf",
	suggestion: "recipes.source.suggestion",
} as const satisfies Record<RecipeSourceType, string>;

const HOST_PATTERN = /^https?:\/\/([^/?#]+)/i;
const WWW_PREFIX = /^www\./;

/** Hand-rolled instead of `new URL` — Hermes' implementation is partial. */
export function sourceHost(url: string) {
	const match = HOST_PATTERN.exec(url);

	return match ? match[1].replace(WWW_PREFIX, "") : null;
}

/**
 * An unparsed quantity keeps the source wording (`rawText`); a guessed number
 * is worse than none.
 */
export function ingredientParts(ingredient: RecipeIngredientDto) {
	const { quantity, unit, name, rawText } = ingredient;
	const hasQuantity = Boolean(quantity);

	if (!hasQuantity) {
		return { name: rawText, amount: null };
	}

	return {
		name,
		amount: [quantity, unit].filter(Boolean).join(" "),
	};
}
