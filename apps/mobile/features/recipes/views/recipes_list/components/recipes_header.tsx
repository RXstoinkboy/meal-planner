import { useTranslation } from "react-i18next";
import { Body, Headline, Label, XStack, YStack } from "@/components";

export function RecipesHeader({ count }: { count?: number }) {
	const { t } = useTranslation();

	return (
		<YStack gap="space-xs">
			<XStack justify="space-between" items="flex-start" gap="space-sm">
				<YStack gap="space-xs" shrink={1}>
					<Label size="md" color="secondary" textTransform="uppercase">
						{t("recipes.eyebrow")}
					</Label>
					<Headline size="lg" color="primary">
						{t("recipes.title")}
					</Headline>
				</YStack>

				{count !== undefined && (
					<XStack
						bg="primary-fixed"
						rounded="full"
						px="3"
						py="1.5"
						items="center"
						shrink={0}
					>
						<Label size="md" color="on-primary-fixed">
							{t("recipes.count", { count })}
						</Label>
					</XStack>
				)}
			</XStack>

			<Body size="sm" color="on-surface-variant">
				{t("recipes.subtitle")}
			</Body>
		</YStack>
	);
}
