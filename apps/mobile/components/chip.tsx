import { XStack } from "tamagui";
import { Overline } from "./typography";

const TONES = {
	sage: { bg: "primary-fixed", fg: "on-primary-fixed" },
	moss: { bg: "tertiary-fixed", fg: "on-tertiary-fixed" },
	clay: { bg: "secondary-fixed", fg: "on-secondary-fixed" },
	linen: { bg: "surface-container-high", fg: "on-surface-variant" },
} as const;

const SIZES = {
	md: { rounded: "full", px: "2.5", py: "1" },
	sm: { rounded: "sm", px: "2", py: "0.5" },
} as const;

export type ChipTone = keyof typeof TONES;

// sweep: switch instead of TONES[tone] — the object-injection lint rule can't see the union
const colorsFor = (tone: ChipTone) => {
	switch (tone) {
		case "sage":
			return TONES.sage;
		case "moss":
			return TONES.moss;
		case "clay":
			return TONES.clay;
		case "linen":
			return TONES.linen;
	}
};

const boxFor = (size: keyof typeof SIZES) =>
	size === "md" ? SIZES.md : SIZES.sm;

type ChipProps = {
	tone?: ChipTone;
	size?: keyof typeof SIZES;
	children: string;
};

export function Chip({ tone = "linen", size = "md", children }: ChipProps) {
	const colors = colorsFor(tone);
	const box = boxFor(size);

	return (
		<XStack {...box} bg={colors.bg} items="center" shrink={0}>
			<Overline color={colors.fg} numberOfLines={1}>
				{children}
			</Overline>
		</XStack>
	);
}
