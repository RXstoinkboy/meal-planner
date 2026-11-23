import { styled, Text } from "tamagui";

// Type scale from tamagui.config: weight is baked into each font family,
// so these set no fontWeight.
export const Display = styled(Text, {
	fontFamily: "display",
	fontSize: "display-hero-mobile md:display-hero",
	lineHeight: "display-hero-mobile md:display-hero",
	letterSpacing: "display-hero-mobile md:display-hero",
});

export const Headline = styled(Text, {
	fontFamily: "heading",
	variants: {
		size: {
			lg: {
				fontSize: "headline-lg",
				lineHeight: "headline-lg",
				letterSpacing: "headline-lg",
			},
			md: {
				fontSize: "headline-md",
				lineHeight: "headline-md",
				letterSpacing: "headline-md",
			},
			sm: {
				fontSize: "headline-sm",
				lineHeight: "headline-sm",
				letterSpacing: "headline-sm",
			},
		},
	},
	defaultVariants: { size: "lg" },
});

export const Body = styled(Text, {
	fontFamily: "body",
	variants: {
		size: {
			lg: {
				fontSize: "body-lg",
				lineHeight: "body-lg",
				letterSpacing: "body-lg",
			},
			md: {
				fontSize: "body-md",
				lineHeight: "body-md",
				letterSpacing: "body-md",
			},
			sm: {
				fontSize: "body-sm",
				lineHeight: "body-sm",
				letterSpacing: "body-sm",
			},
		},
	},
	defaultVariants: { size: "md" },
});

export const Label = styled(Text, {
	fontFamily: "label",
	variants: {
		size: {
			lg: {
				fontSize: "label-lg",
				lineHeight: "label-lg",
				letterSpacing: "label-lg",
			},
			md: {
				fontSize: "label-md",
				lineHeight: "label-md",
				letterSpacing: "label-md",
			},
		},
	},
	defaultVariants: { size: "md" },
});

// label-sm: a separate family because its weight (700) is a different font file.
export const Overline = styled(Text, {
	fontFamily: "overline",
	fontSize: "label-sm",
	lineHeight: "label-sm",
	letterSpacing: "label-sm",
});
