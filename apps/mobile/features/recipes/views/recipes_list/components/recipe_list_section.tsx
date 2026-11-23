import { useTranslation } from "react-i18next";
import { Body, Headline, XStack, YStack } from "@/components";
import type { RecipeDto } from "../../../api";
import { RecipeCard } from "./recipe_card";

export function RecipeListSection({ recipes }: { recipes: RecipeDto[] }) {
	const { t } = useTranslation();

	return (
		<YStack gap="space-md">
			<XStack justify="space-between" items="baseline" gap="space-sm">
				<Headline size="sm" color="primary">
					{t("recipes.catalogue")}
				</Headline>
				<Body size="sm" color="on-surface-variant">
					{t("recipes.sort")}
				</Body>
			</XStack>

			<YStack gap="space-md">
				{recipes.map((recipe) => (
					<RecipeCard key={recipe.id} recipe={recipe} />
				))}
			</YStack>
		</YStack>
	);
}
