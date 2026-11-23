import { useTranslation } from "react-i18next";
import { Body, Button, Headline, YStack } from "@/components";

type RecipeDetailErrorStateProps = {
	notFound: boolean;
	onRetry: () => void;
	onBack: () => void;
};

export function RecipeDetailErrorState({
	notFound,
	onRetry,
	onBack,
}: RecipeDetailErrorStateProps) {
	const { t } = useTranslation();
	const titleKey = notFound
		? "recipes.detail.notFound.title"
		: "recipes.detail.error.title";
	const bodyKey = notFound
		? "recipes.detail.notFound.body"
		: "recipes.detail.error.body";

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
				{t(titleKey)}
			</Headline>
			<Body size="sm" color="on-surface-variant" text="center">
				{t(bodyKey)}
			</Body>

			{!notFound && (
				<Button theme="primary" onPress={onRetry}>
					{t("recipes.detail.error.retry")}
				</Button>
			)}

			<Button onPress={onBack}>{t("recipes.detail.back")}</Button>
		</YStack>
	);
}
