import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Body, Button, XStack, YStack } from "@/components";

const ARM_TIMEOUT_MS = 3000;

type RecipeDetailTopBarProps = {
	deleting: boolean;
	deleteFailed: boolean;
	canDelete: boolean;
	onBack: () => void;
	onDelete: () => void;
};

export function RecipeDetailTopBar({
	deleting,
	deleteFailed,
	canDelete,
	onBack,
	onDelete,
}: RecipeDetailTopBarProps) {
	const { t } = useTranslation();
	const [isArmed, setIsArmed] = useState(false);

	// armed expires, so a stray tap minutes later cannot delete
	useEffect(() => {
		if (!isArmed) return;

		const timer = setTimeout(() => setIsArmed(false), ARM_TIMEOUT_MS);

		return () => clearTimeout(timer);
	}, [isArmed]);

	// two-step confirm: Alert.alert is a no-op on web, a dialog is too much for one action
	const pressDelete = () => {
		if (!isArmed) {
			setIsArmed(true);
			return;
		}

		setIsArmed(false);
		onDelete();
	};

	const deleteLabel = isArmed
		? t("recipes.detail.deleteConfirm")
		: t("recipes.detail.delete");
	const deleteBackground = isArmed ? "error-container" : "surface-container";
	const deleteColor = isArmed ? "on-error-container" : "error";

	return (
		<YStack px="margin" py="space-sm" gap="space-sm" bg="surface">
			<XStack justify="space-between" items="center" gap="space-sm">
				<XStack
					w={40}
					h={40}
					rounded="full"
					bg="surface-container"
					items="center"
					justify="center"
					role="button"
					aria-label={t("recipes.detail.back")}
					cursor="pointer"
					onPress={onBack}
				>
					<Body size="lg" color="on-surface-variant">
						←
					</Body>
				</XStack>

				{canDelete && (
					<Button
						disabled={deleting}
						bg={deleteBackground}
						color={deleteColor}
						rounded="full"
						onPress={pressDelete}
					>
						{deleteLabel}
					</Button>
				)}
			</XStack>

			{deleteFailed && (
				<Body size="sm" color="error">
					{t("recipes.detail.deleteFailed")}
				</Body>
			)}
		</YStack>
	);
}
