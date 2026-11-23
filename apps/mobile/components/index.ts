// Single export point for all UI components. Views must never import Tamagui
// (or any other UI library) directly — always `import { X } from "@/components"`.
export { Button, Input, ScrollView, Spinner, Text, XStack, YStack } from "tamagui";
export { Chip } from "./chip";
export { Screen } from "./screen";
export { Body, Display, Headline, Label, Overline } from "./typography";
