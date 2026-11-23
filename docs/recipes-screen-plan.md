# Recipes list screen — implementation plan (m0-tasks B2)

One PR. Scope locked: the recipes list screen only. Detail (B3), form (B4) and
cold-start redirect (B5) stay in `docs/m0-tasks.md` and get their own plans.

Design source: Figma arriving separately — slots marked **[design]** below get
filled from it before implementation.

---

## Previously finished (context — no work left)

- ✅ **A1–A7, backend recipes slice** (NestJS; superseded the Adonis task list
  per `docs/migration-p0-findings.md`): `src/features/recipes/` with
  `recipes.controller.ts`, `recipes.service.ts`, `recipe.schema.ts`,
  `recipe.mapper.ts` (+ specs), analytics events
  `recipes.created/.updated/.deleted`, e2e tests. Routes live at
  `/api/v1/recipes` (`GET/POST`), `/api/v1/recipes/:id` (`GET/PATCH/DELETE`).
- ✅ **B1, mobile recipes API layer** (`features/recipes/api/`): `api.ts`
  (fetch/create/update/delete through `api` from `lib/api/client`), `queries.ts`
  (`useRecipes`, `useRecipe`, `useCreateRecipe`, `useUpdateRecipe`,
  `useDeleteRecipe` + `invalidateRecipe*`), `keys.ts` (`recipeKeys`), `dto.ts`
  (`RecipeDto`, `CreateRecipeDto`, …), `types.ts`. Commit `e62fc79`. No
  `fetch` outside the slice; query keys exported from one place.
- ✅ **Auth slice views** (`features/auth/views/auth/auth_view.tsx`,
  `views/profile/profile_view.tsx`) — the reference pattern for view files: i18n via
  `useTranslation`, `fieldErrors` for form errors, `track(events.auth.*)` at
  action sites, loading = centered `Spinner`, everything styled via
  `@/components` re-exports with Tamagui shorthands.
- ✅ **Root layout** (`app/_layout.tsx`): TamaguiProvider (light theme) +
  PersistQueryClientProvider + fonts + Sentry wrap + `hydrateAuth()`.
- ✅ **`@/components` facade seeded**: `Button, Input, Spinner, Text, YStack`
  re-exported from `tamagui`; header comment already states the facade rule.

---

## Step 0 — persist the UI conventions as a project skill

✅ Done with this plan: `.pi/skills/ui-facade/SKILL.md` now encodes the four
rules that were previously only implied by `components/index.ts`:

1. Tamagui only through the `@/components` facade (unmodified → re-export;
   anything styled/logic-bearing → component file in `components/`);
   react-native platform APIs import directly.
2. Generic reusable components live in `@/components`; slice composites stay
   in `features/<slice>/components/`.
3. Route files are thin (render slice view + `Stack.Screen` options at most).
4. Views are small; split aggressively (~150 lines / second responsibility).

Run `/reload` (or restart the session) so the skill is discovered.

---

## Step 1 — facade additions for the list screen

`components/index.ts` gains plain re-exports of the Tamagui pieces the screen
needs unmodified — provisional list until the Figma confirms:

- `XStack` (row layout for list items), `ScrollView` (if the list is short;
  `FlatList` from react-native otherwise — not a facade export).

**[design]** If the design repeats a pattern (card container, tag chip, screen
header), add it as a generic domain-free component under `components/` + one
export — not inline in the slice.

## Step 2 — slice components (`features/recipes/views/recipes_list/`)

Each file = one component, snake_case, matching `auth_view` conventions.

| File | Responsibility |
| --- | --- |
| `recipes_list_view.tsx` | The screen: `useRecipes()` → loading (centered `Spinner`, like `profile_view`) / error / empty / list. Only data wiring and state switching. |
| `recipes_empty_state.tsx` | Cold-start empty state — copy + optional CTA. **[design]** copy and CTA. CTA cannot point at `/recipes/new` yet (typed routes reject routes that don't exist) — button ships with B4; hide it until then. |
| `recipe_list_item.tsx` | One row: title, minutes, tags — **[design]** exact anatomy. Press → `/recipes/[id]` also needs B3's route, so navigation wiring lands with B3; row is static in this PR. |
| `recipe_tag_chips.tsx` *(only if design shows tag chips)* | Renders `RecipeDto.tags` as chip row. |

No pagination, no pull-to-refresh, no optimistic updates — m0 shortcuts apply
unless the design explicitly demands them.

## Step 3 — route file `app/recipes/index.tsx`

```tsx
import { Stack } from "expo-router";
import { RecipesListView } from "@/features/recipes/views/recipes_list/recipes_list_view";

export default function RecipesIndex() {
	return (
		<>
			<Stack.Screen options={{ title: t("recipes.title") }} />
			<RecipesListView />
		</>
	);
}
```

Only routing + header config. `_layout.tsx` needs no change (expo-router
mounts unlisted screens; `Stack.Screen` lives in the route file).

## Step 4 — analytics

Deferred. B2 has no mutating buttons (CTA and item-press both wait on B3/B4),
and `lib/analytics/events.ts` has no "viewed" convention. The `recipes` block
(`recipes_create_button_clicked`, …) lands with the first recipe button — B3/B4.

## Step 5 — i18n (`lib/i18n/locales/en.json`)

New `recipes` block — **[design]** copy, provisional keys:

```json
"recipes": {
	"title": "Recipes",
	"empty": { "title": "…", "description": "…" }
}
```

No hardcoded strings in components; minutes formatting per design (e.g.
`recipes.minutes`, `{{count}} min`).

## Step 6 — gates

```sh
npx turbo run type-check lint
cd apps/mobile && npx expo export --platform web
```

Both green. Typed routes double as the guard against dead links (missing
routes fail type-check, which is why CTA/press deferred to B3/B4).

---

## Acceptance

- Signed-in user sees their recipes list (title, minutes, tags per design) and
  the empty state on a fresh account.
- No view imports `tamagui` directly; facade + slice components per skill.
- `app/recipes/index.tsx` renders one component, nothing else.
- `npm run type-check && npm run lint` green in `apps/mobile`.

## Waiting on design

List-item anatomy, header + create entry point, empty-state copy/CTA, loading
skeleton vs spinner, pull-to-refresh. Figma lands next message; slots above
then get concrete values.
