import type { ReactNode } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { YStack } from "tamagui";

const SCREEN_STYLE = { flex: 1 } as const;

export function Screen({ children }: { children: ReactNode }) {
	return (
		<SafeAreaView edges={["top"]} style={SCREEN_STYLE}>
			<YStack flex={1} bg="surface">
				{children}
			</YStack>
		</SafeAreaView>
	);
}
