import { useTranslation } from "react-i18next";
import { Body, Headline, Label, XStack, YStack } from "@/components";
import type { RecipeStepDto } from "../../../api";

export function RecipeDetailSteps({ steps }: { steps: RecipeStepDto[] }) {
	const { t } = useTranslation();
	const hasSteps = steps.length > 0;

	if (!hasSteps) {
		return null;
	}

	return (
		<YStack gap="space-sm">
			<YStack gap="space-xs">
				<Headline size="sm" color="on-surface">
					{t("recipes.detail.steps")}
				</Headline>
				<Body size="sm" color="on-surface-variant">
					{t("recipes.detail.stepsCount", { count: steps.length })}
				</Body>
			</YStack>

			{steps.map((step, index) => (
				<XStack
					key={step.position}
					bg="surface-container-lowest"
					rounded="xl"
					p="space-md"
					gap="space-sm"
					items="flex-start"
				>
					<YStack
						w={28}
						h={28}
						rounded="full"
						bg="primary-fixed"
						items="center"
						justify="center"
						shrink={0}
					>
						<Label size="md" color="on-primary-fixed">
							{index + 1}
						</Label>
					</YStack>

					<YStack flex={1} gap="space-xs">
						<Body size="md" color="on-surface-variant">
							{step.text}
						</Body>

						{step.durationMinutes !== null && (
							<Body size="sm" color="outline">
								{t("recipes.detail.stepDuration", {
									minutes: step.durationMinutes,
								})}
							</Body>
						)}
					</YStack>
				</XStack>
			))}
		</YStack>
	);
}
