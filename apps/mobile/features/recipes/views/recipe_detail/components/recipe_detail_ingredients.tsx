import { useTranslation } from "react-i18next";
import { Body, Chip, Headline, Label, XStack, YStack } from "@/components";
import type { RecipeIngredientDto } from "../../../api";
import { ingredientParts } from "../../../format";

export function RecipeDetailIngredients({
	ingredients,
}: {
	ingredients: RecipeIngredientDto[];
}) {
	const { t } = useTranslation();
	const hasIngredients = ingredients.length > 0;

	if (!hasIngredients) {
		return null;
	}

	return (
		<YStack
			bg="surface-container-lowest"
			rounded="xl"
			boxShadow="sm"
			p="space-md"
			gap="space-sm"
		>
			<Headline size="sm" color="on-surface">
				{t("recipes.detail.ingredients")}
			</Headline>

			{ingredients.map((ingredient) => {
				const { name, amount } = ingredientParts(ingredient);

				return (
					<XStack
						key={ingredient.position}
						items="center"
						gap="space-sm"
						py="space-xs"
					>
						<Body size="md" flex={1} color="on-surface">
							{name}
						</Body>

						{ingredient.optional && (
							<Chip size="sm" tone="linen">
								{t("recipes.detail.optional")}
							</Chip>
						)}

						{amount && (
							<Label size="md" color="primary" shrink={0}>
								{amount}
							</Label>
						)}
					</XStack>
				);
			})}
		</YStack>
	);
}
