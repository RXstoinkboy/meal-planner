import { ScrollView, Screen, Spinner, YStack } from "@/components";
import { useRecipes } from "../../api";
import { RecipeListSection } from "./components/recipe_list_section";
import { RecipesEmptyState } from "./components/recipes_empty_state";
import { RecipesErrorState } from "./components/recipes_error_state";
import { RecipesHeader } from "./components/recipes_header";

export function RecipesListView() {
	const recipes = useRecipes();
	const items = recipes.data ?? [];

	const retry = () => {
		void recipes.refetch();
	};

	return (
		<Screen>
			<ScrollView showsVerticalScrollIndicator={false}>
				<YStack px="margin" pt="space-md" pb="space-xl" gap="space-lg">
					<RecipesHeader
						count={recipes.data === undefined ? undefined : items.length}
					/>

					{recipes.isLoading ? (
						<YStack py="space-xl" items="center">
							<Spinner size="large" />
						</YStack>
					) : recipes.isError ? (
						<RecipesErrorState onRetry={retry} />
					) : items.length === 0 ? (
						<RecipesEmptyState />
					) : (
						<RecipeListSection recipes={items} />
					)}
				</YStack>
			</ScrollView>
		</Screen>
	);
}
