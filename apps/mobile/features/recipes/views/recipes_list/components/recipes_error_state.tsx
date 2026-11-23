import { useTranslation } from "react-i18next";
import { Body, Button, Headline, YStack } from "@/components";

export function RecipesErrorState({ onRetry }: { onRetry: () => void }) {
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
				{t("recipes.error.title")}
			</Headline>
			<Body size="sm" color="on-surface-variant" text="center">
				{t("recipes.error.body")}
			</Body>
			<Button theme="primary" onPress={onRetry}>
				{t("recipes.error.retry")}
			</Button>
		</YStack>
	);
}
