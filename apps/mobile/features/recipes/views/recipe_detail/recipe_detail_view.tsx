import { useLocalSearchParams, useRouter } from "expo-router";
import { ScrollView, Screen, Spinner, YStack } from "@/components";
import { ApiError } from "@/lib/api/error";
import { events, track } from "@/lib/analytics";
import { useDeleteRecipe, useRecipe } from "../../api";
import { RecipeDetailErrorState } from "./components/recipe_detail_error_state";
import { RecipeDetailFacts } from "./components/recipe_detail_facts";
import { RecipeDetailHeader } from "./components/recipe_detail_header";
import { RecipeDetailIngredients } from "./components/recipe_detail_ingredients";
import { RecipeDetailNotes } from "./components/recipe_detail_notes";
import { RecipeDetailSteps } from "./components/recipe_detail_steps";
import { RecipeDetailTopBar } from "./components/recipe_detail_top_bar";

const LIST_ROUTE = "/recipes" as const;

export function RecipeDetailView() {
	const { id } = useLocalSearchParams<{ id: string }>();
	const router = useRouter();

	const hasId = Boolean(id);
	const recipe = useRecipe(id, { enabled: hasId });
	const remove = useDeleteRecipe({
		onSuccess: () => router.replace(LIST_ROUTE),
	});

	const goBack = () => {
		if (router.canGoBack()) {
			router.back();
			return;
		}

		router.replace(LIST_ROUTE);
	};

	const retry = () => {
		void recipe.refetch();
	};

	const data = recipe.data;

	const deleteRecipe = () => {
		if (!data) return;

		track(events.recipes.deleteButtonClicked, { recipeId: data.id });
		remove.mutate(data.id);
	};

	const isNotFound =
		!hasId || (recipe.error instanceof ApiError && recipe.error.status === 404);
	// a failed refetch keeps its cached data, so only a missing resource is an error state
	const isFailing = !hasId || (recipe.isError && data === undefined);

	return (
		<Screen>
			<RecipeDetailTopBar
				deleting={remove.isPending}
				deleteFailed={remove.isError}
				canDelete={data !== undefined}
				onBack={goBack}
				onDelete={deleteRecipe}
			/>

			{data ? (
				<ScrollView showsVerticalScrollIndicator={false}>
					<YStack px="margin" pt="space-sm" pb="space-xl" gap="space-lg">
						<RecipeDetailHeader recipe={data} />
						<RecipeDetailFacts recipe={data} />
						<RecipeDetailIngredients ingredients={data.ingredients} />
						<RecipeDetailSteps steps={data.steps} />
						<RecipeDetailNotes notes={data.notes} />
					</YStack>
				</ScrollView>
			) : isFailing ? (
				<ScrollView showsVerticalScrollIndicator={false}>
					<YStack px="margin" py="space-md">
						<RecipeDetailErrorState
							notFound={isNotFound}
							onRetry={retry}
							onBack={goBack}
						/>
					</YStack>
				</ScrollView>
			) : (
				<YStack py="space-xl" items="center">
					<Spinner size="large" />
				</YStack>
			)}
		</Screen>
	);
}
