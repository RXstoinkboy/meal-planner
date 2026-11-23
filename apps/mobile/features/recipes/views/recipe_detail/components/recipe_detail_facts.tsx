import { useTranslation } from "react-i18next";
import { Chip, Headline, Label, Overline, XStack, YStack } from "@/components";
import type { RecipeDto } from "../../../api";

const TAG_TONES = ["moss", "clay", "sage"] as const;

type Fact = { key: "total" | "prep" | "cook" | "servings" | "cuisine"; value: string };

export function RecipeDetailFacts({ recipe }: { recipe: RecipeDto }) {
	const { t } = useTranslation();

	const minuteFacts: Fact[] = [
		{ key: "total", minutes: recipe.minutes },
		{ key: "prep", minutes: recipe.prepMinutes },
		{ key: "cook", minutes: recipe.cookMinutes },
	].flatMap(({ key, minutes }) =>
		minutes === null
			? []
			: [{ key, value: t("recipes.minutes", { minutes }) } as Fact],
	);

	const facts: Fact[] = [
		...minuteFacts,
		{ key: "servings", value: t("recipes.servings", { count: recipe.servings }) },
		...(recipe.cuisine ? [{ key: "cuisine", value: recipe.cuisine } as Fact] : []),
	];

	const hasTags = recipe.tags.length > 0;
	const hasTools = recipe.tools.length > 0;

	return (
		<YStack gap="space-md">
			<YStack
				bg="surface-container-lowest"
				rounded="xl"
				boxShadow="sm"
				p="space-md"
				gap="space-md"
			>
				<Headline size="sm" color="on-surface">
					{t("recipes.detail.facts.title")}
				</Headline>

				<XStack gap="space-xs" flexWrap="wrap">
					{facts.map((fact) => (
						<YStack
							key={fact.key}
							bg="surface-container-low"
							rounded="lg"
							p="space-xs"
							items="center"
							gap="space-xs"
							minW={80}
							flex={1}
						>
							<Overline color="outline">
								{t(`recipes.detail.facts.${fact.key}`)}
							</Overline>
							<Headline size="sm" color="on-surface">
								{fact.value}
							</Headline>
						</YStack>
					))}
				</XStack>

				{hasTags && (
					<XStack gap="space-xs" flexWrap="wrap">
						{recipe.tags.map((tag, index) => (
							<Chip key={tag} tone={TAG_TONES[index % TAG_TONES.length]}>
								{tag}
							</Chip>
						))}
					</XStack>
				)}
			</YStack>

			{hasTools && (
				<YStack gap="space-xs">
					<Label size="md" color="outline" textTransform="uppercase">
						{t("recipes.detail.equipment")}
					</Label>
					<XStack gap="space-xs" flexWrap="wrap">
						{recipe.tools.map((tool) => (
							<Chip key={tool} tone="linen">
								{tool}
							</Chip>
						))}
					</XStack>
				</YStack>
			)}
		</YStack>
	);
}
