import { openURL } from "expo-linking";
import { useTranslation } from "react-i18next";
import { Body, Headline, Overline, XStack, YStack } from "@/components";
import { events, track } from "@/lib/analytics";
import type { RecipeDto } from "../../../api";
import { RECIPE_SOURCE_KEYS, sourceHost } from "../../../format";

export function RecipeDetailHeader({ recipe }: { recipe: RecipeDto }) {
	const { t } = useTranslation();
	const host = recipe.sourceUrl ? sourceHost(recipe.sourceUrl) : null;
	const hasSourceLink = Boolean(recipe.sourceUrl && host);

	const openSource = () => {
		if (!recipe.sourceUrl) return;

		track(events.recipes.sourceLinkClicked, { recipeId: recipe.id });
		openURL(recipe.sourceUrl).catch(() => {});
	};

	return (
		<YStack gap="space-xs">
			<Overline color="outline">{t(RECIPE_SOURCE_KEYS[recipe.sourceType])}</Overline>

			<Headline size="lg" color="primary">
				{recipe.title}
			</Headline>

			{recipe.description ? (
				<Body size="lg" color="on-surface-variant">
					{recipe.description}
				</Body>
			) : null}

			{hasSourceLink && (
				<XStack
					items="center"
					self="flex-start"
					py="space-xs"
					role="button"
					cursor="pointer"
					onPress={openSource}
				>
					<Body
						size="sm"
						color="primary"
						textDecorationLine="underline"
					>
						{t("recipes.detail.sourceLink", { host })}
					</Body>
				</XStack>
			)}
		</YStack>
	);
}
