import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { Body, Button, Display, Headline, Spinner, YStack } from "@/components";
import { events, track } from "@/lib/analytics";
import { useLogout, useProfile } from "@/features/auth/api";

export function ProfileView() {
	const { t } = useTranslation();
	const router = useRouter();
	const profile = useProfile();
	const logout = useLogout();

	if (profile.isLoading) {
		return (
			<YStack grow={1} justify="center" items="center">
				<Spinner size="large" />
			</YStack>
		);
	}

	const user = profile.data;

	return (
		<YStack grow={1} justify="center" items="center" gap="4" p="5" bg="surface">
			<Display>{user?.initials ?? "…"}</Display>
			<Headline size="md">{user?.fullName ?? user?.email}</Headline>
			<Body size="sm" color="on-surface-variant">
				{user?.email}
			</Body>

			<Button
				theme="primary"
				onPress={() => {
					track(events.auth.recipesButtonClicked);
					router.push("/recipes");
				}}
			>
				{t("recipes.navLabel")}
			</Button>

			<Button
				theme="error"
				onPress={() => {
					track(events.auth.logoutButtonClicked);
					logout.mutate();
				}}
				disabled={logout.isPending}
			>
				{t("auth.logout")}
			</Button>
		</YStack>
	);
}
