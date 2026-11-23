import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import {
	Body,
	Chip,
	Display,
	Headline,
	Overline,
	XStack,
	YStack,
} from "@/components";
import { events, track } from "@/lib/analytics";
import type { RecipeDto } from "../../../api";
import { RECIPE_SOURCE_KEYS } from "../../../format";

const TAG_TONES = ["moss", "clay", "sage"] as const;

export function RecipeCard({ recipe }: { recipe: RecipeDto }) {
	const { t } = useTranslation();
	const router = useRouter();

	const tags = recipe.tags.slice(0, 2);
	const tools = recipe.tools.slice(0, 1);
	const meta = [
		recipe.cuisine,
		t("recipes.servings", { count: recipe.servings }),
	].filter((label): label is string => Boolean(label));
	const initial = recipe.title.trim().charAt(0).toUpperCase() || "?";
	const minutes = recipe.minutes;

	const openRecipe = () => {
		track(events.recipes.cardClicked, { recipeId: recipe.id });
		router.push({
			pathname: "/recipes/[id]",
			params: { id: String(recipe.id) },
		});
	};

	return (
		<YStack
			bg="surface-container-lowest"
			rounded="xl"
			borderWidth={1}
			borderColor="outline-variant"
			boxShadow="sm hover:md"
			overflow="hidden"
			transition="quick"
			cursor="pointer"
			role="button"
			aria-label={t("recipes.card.open", { title: recipe.title })}
			onPress={openRecipe}
		>
			<YStack
				h={150}
				bg="surface-container"
				justify="center"
				items="center"
				position="relative"
			>
				<Display color="outline">{initial}</Display>

				{(tags.length > 0 || tools.length > 0) && (
					<XStack
						position="absolute"
						t="3"
						l="3"
						r="3"
						gap="space-xs"
						flexWrap="wrap"
					>
						{tags.map((tag, index) => (
							<Chip
								key={`tag-${tag}`}
								tone={TAG_TONES[index % TAG_TONES.length]}
							>
								{tag}
							</Chip>
						))}
						{tools.map((tool) => (
							<Chip key={`tool-${tool}`} tone="linen">
								{tool}
							</Chip>
						))}
					</XStack>
				)}

				{minutes != null && (
					<XStack
						position="absolute"
						b="3"
						l="3"
						bg="surface-dim"
						rounded="full"
						px="2.5"
						py="1"
					>
						<Overline color="on-surface">
							{t("recipes.minutes", { minutes })}
						</Overline>
					</XStack>
				)}
			</YStack>

			<YStack p="space-md" gap="space-xs">
				<Body size="sm" color="outline">
					{t(RECIPE_SOURCE_KEYS[recipe.sourceType])}
				</Body>
				<Headline size="sm" numberOfLines={2}>
					{recipe.title}
				</Headline>
				{recipe.description ? (
					<Body size="sm" color="on-surface-variant" numberOfLines={2}>
						{recipe.description}
					</Body>
				) : null}
				{meta.length > 0 && (
					<XStack gap="space-xs" flexWrap="wrap" mt="space-sm">
						{meta.map((label) => (
							<Chip key={`meta-${label}`} tone="linen" size="sm">
								{label}
							</Chip>
						))}
					</XStack>
				)}
			</YStack>
		</YStack>
	);
}
