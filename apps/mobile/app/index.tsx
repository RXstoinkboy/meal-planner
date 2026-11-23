import { useSelector } from "@legendapp/state/react";
import { auth$ } from "@/state/auth";
import { AuthView } from "@/features/auth/views/auth/auth_view";
import { ProfileView } from "@/features/auth/views/profile/profile_view";

export default function Index() {
	const user = useSelector(auth$.user);

	return user ? <ProfileView /> : <AuthView />;
}
