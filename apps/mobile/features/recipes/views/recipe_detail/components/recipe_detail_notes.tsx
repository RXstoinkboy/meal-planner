import { useTranslation } from "react-i18next";
import { Body, Headline, YStack } from "@/components";

export function RecipeDetailNotes({ notes }: { notes: string | null }) {
	const { t } = useTranslation();
	const hasNotes = Boolean(notes);

	if (!hasNotes) {
		return null;
	}

	return (
		<YStack bg="surface-container-low" rounded="xl" p="space-md" gap="space-xs">
			<Headline size="sm" color="on-surface">
				{t("recipes.detail.notes")}
			</Headline>
			<Body size="md" color="on-surface-variant">
				{notes}
			</Body>
		</YStack>
	);
}
