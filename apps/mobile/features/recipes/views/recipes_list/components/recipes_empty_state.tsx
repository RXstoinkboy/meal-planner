import { useTranslation } from "react-i18next";
import { Body, Headline, YStack } from "@/components";

export function RecipesEmptyState() {
	const { t } = useTranslation();

	return (
		<YStack
			bg="surface-container-lowest"
			rounded="xl"
			borderWidth={1}
			borderColor="outline-variant"
			p="space-lg"
			items="center"
			gap="space-sm"
		>
			<Headline size="md" color="primary">
				{t("recipes.empty.title")}
			</Headline>
			<Body size="sm" color="on-surface-variant" text="center">
				{t("recipes.empty.body")}
			</Body>
		</YStack>
	);
}
