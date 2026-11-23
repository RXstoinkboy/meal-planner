import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Body, Headline, Input, Button, Spinner, YStack } from "@/components";
import { fieldErrors } from "@/lib/api/error";
import { events, track } from "@/lib/analytics";
import { useLogin, useSignup, type AuthForm } from "@/features/auth/api";

export function AuthView() {
	const { t } = useTranslation();
	const [mode, setMode] = useState<"login" | "signup">("login");
	const [form, setForm] = useState<AuthForm>({
		fullName: "",
		email: "",
		password: "",
		passwordConfirmation: "",
	});

	const login = useLogin();
	const signup = useSignup();
	const mutation = mode === "login" ? login : signup;
	const errors = fieldErrors(mutation.error);

	return (
		<YStack grow={1} justify="center" p="5" gap="4" bg="surface">
			<Headline size="lg">{t("app.name")}</Headline>

			{mode === "signup" && (
				<Input
					placeholder={t("auth.fullName")}
					value={form.fullName}
					onChangeText={(v) => setForm({ ...form, fullName: v })}
					autoCapitalize="words"
				/>
			)}
			<Input
				placeholder={t("auth.email")}
				value={form.email}
				onChangeText={(v) => setForm({ ...form, email: v })}
				autoCapitalize="none"
				keyboardType="email-address"
				textContentType="emailAddress"
			/>
			<Input
				placeholder={t("auth.password")}
				value={form.password}
				onChangeText={(v) => setForm({ ...form, password: v })}
				secureTextEntry
			/>
			{mode === "signup" && (
				<Input
					placeholder={t("auth.confirmPassword")}
					value={form.passwordConfirmation}
					onChangeText={(v) => setForm({ ...form, passwordConfirmation: v })}
					secureTextEntry
				/>
			)}

			{mutation.isError && Object.keys(errors).length === 0 && (
				<Body size="sm" color="error">
					{String(mutation.error?.message ?? t("auth.requestFailed"))}
				</Body>
			)}
			{Object.entries(errors).map(([field, message]) => (
				<Body key={field} size="sm" color="error">
					{message}
				</Body>
			))}

			<Button
				transition="quick"
				scale="press:0.98"
				onPress={() => {
					track(
						mode === "login"
							? events.auth.loginButtonClicked
							: events.auth.signupButtonClicked,
					);
					mutation.mutate(form);
				}}
				disabled={mutation.isPending}
			>
				{mutation.isPending ? (
					<Spinner />
				) : mode === "login" ? (
					t("auth.login")
				) : (
					t("auth.signup")
				)}
			</Button>
			<Button
				variant="quiet"
				onPress={() => setMode(mode === "login" ? "signup" : "login")}
			>
				{mode === "login"
					? t("auth.noAccountSignup")
					: t("auth.haveAccountLogin")}
			</Button>
		</YStack>
	);
}
