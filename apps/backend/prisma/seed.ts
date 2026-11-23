import 'dotenv/config'

import { PasswordHasher } from '@nestjs/authentication'
import { PrismaPg } from '@prisma/adapter-pg'

import { PrismaClient, type RecipeSourceType } from '../src/generated/prisma/client'

const DEMO_EMAIL = process.env.SEED_USER_EMAIL ?? 'demo@kes.app'
const DEMO_PASSWORD = process.env.SEED_USER_PASSWORD ?? 'KesDemo12345!'
const DEMO_FULL_NAME = process.env.SEED_USER_NAME ?? 'Kasia Kowalska'

type IngredientSeed = [
  rawText: string,
  name: string,
  quantity: number | null,
  unit: string | null,
  category: string,
  optional?: boolean,
]

type RecipeSeed = {
  title: string
  description: string
  servings: number
  prepMinutes: number
  cookMinutes: number
  cuisine: string
  tags: string[]
  tools?: string[]
  sourceType: RecipeSourceType
  sourceUrl?: string
  ingredients: IngredientSeed[]
  steps: string[]
}

const RECIPES: RecipeSeed[] = [
  {
    title: 'Kremowe curry z ciecierzycą i szpinakiem',
    description:
      'Aromatyczne mleczko kokosowe, chrupiąca ciecierzyca i świeży szpinak. Doskonałe źródło roślinnego żelaza.',
    servings: 4,
    prepMinutes: 10,
    cookMinutes: 15,
    cuisine: 'azjatycka',
    tags: ['Wege', 'Żelazo', 'Obiad'],
    sourceType: 'link',
    sourceUrl: 'https://www.kwestiasmaku.com/przepis/curry-z-ciecierzyca',
    ingredients: [
      ['1 puszka ciecierzycy (400 g)', 'ciecierzyca', 1, 'puszka', 'strączki'],
      ['250 ml mleka kokosowego', 'mleko kokosowe', 250, 'ml', 'nabiał'],
      ['2 garście szpinaku', 'szpinak', 2, 'garść', 'warzywa'],
      ['1 cebula', 'cebula', 1, 'sztuka', 'warzywa'],
      ['2 ząbki czosnku', 'czosnek', 2, 'ząbek', 'warzywa'],
      ['200 ml passaty pomidorowej', 'passata pomidorowa', 200, 'ml', 'pantry'],
      ['1 łyżka curry w proszku', 'curry', 1, 'łyżka', 'przyprawy'],
      ['1 limonka', 'limonka', 1, 'sztuka', 'owoce'],
      ['1 łyżka oliwy', 'oliwa z oliwek', 1, 'łyżka', 'tłuszcze'],
      ['200 g ryżu basmati', 'ryż basmati', 200, 'g', 'zboża'],
    ],
    steps: [
      'Ugotuj ryż basmati według instrukcji na opakowaniu.',
      'Podsmaż cebulę i czosnek na oliwie, aż zmiękną.',
      'Dodaj curry, passatę i mleko kokosowe, gotuj 5 minut.',
      'Wsyp odsączoną ciecierzycę i szpinak, gotuj kolejne 5 minut.',
      'Dopraw sokiem z limonki i podawaj z ryżem.',
    ],
  },
  {
    title: 'Placuszki twarogowe z borówkami i chia',
    description:
      'Puszyste i sycące śniadanie bez dodatku białego cukru. Świetnie smakują również na zimno.',
    servings: 2,
    prepMinutes: 5,
    cookMinutes: 10,
    cuisine: 'polska',
    tags: ['Śniadanie', 'Wysokobiałkowe', 'Szybkie'],
    sourceType: 'manual',
    ingredients: [
      ['250 g twarogu półtłustego', 'twaróg', 250, 'g', 'nabiał'],
      ['2 jajka', 'jajka', 2, 'sztuka', 'nabiał'],
      ['3 łyżki mąki orkiszowej', 'mąka orkiszowa', 3, 'łyżka', 'zboża'],
      ['1 łyżeczka proszku do pieczenia', 'proszek do pieczenia', 1, 'łyżeczka', 'pantry'],
      ['150 g borówek amerykańskich', 'borówki', 150, 'g', 'owoce'],
      ['2 łyżki nasion chia', 'nasiona chia', 2, 'łyżka', 'pantry'],
      ['1 łyżka miodu', 'miód', 1, 'łyżka', 'pantry', true],
      ['1 łyżka oleju kokosowego', 'olej kokosowy', 1, 'łyżka', 'tłuszcze'],
    ],
    steps: [
      'Połącz twaróg, jajka, mąkę i proszek do pieczenia.',
      'Rozgrzej patelnię z olejem kokosowym.',
      'Smaż placuszki po 2 minuty z każdej strony.',
      'Podawaj z borówkami, chia i odrobiną miodu.',
    ],
  },
  {
    title: 'Zupa krem z pieczonych pomidorów i soczewicy',
    description:
      'Karmelizowane w piekarniku pomidory z dodatkiem czerwonej soczewicy. Gęsta, sycąca i aksamitna bez grama śmietany.',
    servings: 6,
    prepMinutes: 10,
    cookMinutes: 20,
    cuisine: 'śródziemnomorska',
    tags: ['Niski IG', 'Wege', 'Zupa', 'Kolacja'],
    tools: ['Thermomix'],
    sourceType: 'image',
    ingredients: [
      ['1 kg pomidorów', 'pomidory', 1000, 'g', 'warzywa'],
      ['150 g czerwonej soczewicy', 'czerwona soczewica', 150, 'g', 'strączki'],
      ['1 cebula', 'cebula', 1, 'sztuka', 'warzywa'],
      ['3 ząbki czosnku', 'czosnek', 3, 'ząbek', 'warzywa'],
      ['750 ml bulionu warzywnego', 'bulion warzywny', 750, 'ml', 'pantry'],
      ['2 łyżki oliwy', 'oliwa z oliwek', 2, 'łyżka', 'tłuszcze'],
      ['1 garść świeżej bazylii', 'bazylia', 1, 'garść', 'przyprawy'],
      ['2 łyżki pestek dyni', 'pestki dyni', 2, 'łyżka', 'orzechy'],
    ],
    steps: [
      'Przekrój pomidory, skrop oliwą i piecz 20 minut w 200°C.',
      'W garnku podsmaż cebulę i czosnek, dodaj soczewicę i bulion.',
      'Gotuj 15 minut, aż soczewica zmięknie.',
      'Dodaj upieczone pomidory i zmiksuj na krem.',
      'Podawaj z bazylią i pestkami dyni.',
    ],
  },
  {
    title: 'Makaron pełnoziarnisty z suszonymi pomidorami',
    description:
      'Błyskawiczny obiad w niecałe 20 minut. Idealny z dodatkiem prażonych orzechów włoskich.',
    servings: 3,
    prepMinutes: 5,
    cookMinutes: 13,
    cuisine: 'włoska',
    tags: ['Wege', 'Szybkie', 'Obiad'],
    sourceType: 'link',
    sourceUrl: 'https://aniagotuje.pl/przepis/makaron-z-suszonymi-pomidorami',
    ingredients: [
      ['300 g makaronu pełnoziarnistego', 'makaron pełnoziarnisty', 300, 'g', 'zboża'],
      ['100 g suszonych pomidorów', 'suszone pomidory', 100, 'g', 'pantry'],
      ['2 garście szpinaku', 'szpinak', 2, 'garść', 'warzywa'],
      ['2 ząbki czosnku', 'czosnek', 2, 'ząbek', 'warzywa'],
      ['30 g orzechów włoskich', 'orzechy włoskie', 30, 'g', 'orzechy'],
      ['2 łyżki oliwy', 'oliwa z oliwek', 2, 'łyżka', 'tłuszcze'],
      ['30 g parmezanu', 'parmezan', 30, 'g', 'nabiał', true],
    ],
    steps: [
      'Ugotuj makaron al dente.',
      'Podsmaż czosnek i suszone pomidory na oliwie.',
      'Dodaj szpinak i chwilę smaż, aż zwiędnie.',
      'Połącz z makaronem, posyp orzechami i parmezanem.',
    ],
  },
  {
    title: 'Sałatka z quinoa, awokado i granatem',
    description:
      'Lekka, kolorowa sałatka bogata w żelazo i zdrowe tłuszcze. Idealna na lunch do pracy.',
    servings: 2,
    prepMinutes: 15,
    cookMinutes: 15,
    cuisine: 'śródziemnomorska',
    tags: ['Wegańskie', 'Żelazo', 'Lekkie'],
    sourceType: 'manual',
    ingredients: [
      ['100 g quinoa', 'quinoa', 100, 'g', 'zboża'],
      ['1 awokado', 'awokado', 1, 'sztuka', 'owoce'],
      ['1 granat', 'granat', 1, 'sztuka', 'owoce'],
      ['2 garście rukoli', 'rukola', 2, 'garść', 'warzywa'],
      ['1 ogórek', 'ogórek', 1, 'sztuka', 'warzywa'],
      ['1 łyżka posiekanej mięty', 'mięta', 1, 'łyżka', 'przyprawy'],
      ['2 łyżki oliwy', 'oliwa z oliwek', 2, 'łyżka', 'tłuszcze'],
      ['1 cytryna', 'cytryna', 1, 'sztuka', 'owoce'],
    ],
    steps: [
      'Ugotuj quinoa według instrukcji i ostudź.',
      'Pokrój awokado, ogórek i wyłuskaj granat.',
      'Wymieszaj wszystkie składniki z rukolą i miętą.',
      'Skrop oliwą i sokiem z cytryny.',
    ],
  },
  {
    title: 'Łosoś pieczony z batatami i brokułem',
    description:
      'Jednoblachowe danie bogate w białko i kwasy omega-3. Minimalny wysiłek, maksymalny smak.',
    servings: 2,
    prepMinutes: 10,
    cookMinutes: 25,
    cuisine: 'skandynawska',
    tags: ['Wysokobiałkowe', 'Niski IG', 'Obiad'],
    sourceType: 'pdf',
    ingredients: [
      ['2 filety z łososia', 'łosoś', 2, 'sztuka', 'ryby'],
      ['2 bataty', 'batat', 2, 'sztuka', 'warzywa'],
      ['1 brokuł', 'brokuł', 1, 'sztuka', 'warzywa'],
      ['1 cytryna', 'cytryna', 1, 'sztuka', 'owoce'],
      ['2 ząbki czosnku', 'czosnek', 2, 'ząbek', 'warzywa'],
      ['2 łyżki oliwy', 'oliwa z oliwek', 2, 'łyżka', 'tłuszcze'],
      ['1 pęczek koperku', 'koperek', 1, 'pęczek', 'przyprawy'],
    ],
    steps: [
      'Pokrój bataty i brokuł, wymieszaj z oliwą i czosnkiem.',
      'Piecz warzywa 15 minut w 200°C.',
      'Dołóż łososia i piecz kolejne 12 minut.',
      'Podawaj z cytryną i koperkiem.',
    ],
  },
  {
    title: 'Owsianka z jabłkiem, cynamonem i orzechami',
    description:
      'Rozgrzewające śniadanie na chłodny poranek. Błonnik z owsa i jabłka utrzymuje sytość na długo.',
    servings: 1,
    prepMinutes: 5,
    cookMinutes: 5,
    cuisine: 'polska',
    tags: ['Śniadanie', 'Błonnik', 'Szybkie'],
    sourceType: 'manual',
    ingredients: [
      ['60 g płatków owsianych', 'płatki owsiane', 60, 'g', 'zboża'],
      ['250 ml mleka', 'mleko', 250, 'ml', 'nabiał'],
      ['1 jabłko', 'jabłko', 1, 'sztuka', 'owoce'],
      ['1 łyżeczka cynamonu', 'cynamon', 1, 'łyżeczka', 'przyprawy'],
      ['15 g orzechów włoskich', 'orzechy włoskie', 15, 'g', 'orzechy'],
      ['1 łyżeczka miodu', 'miód', 1, 'łyżeczka', 'pantry', true],
    ],
    steps: [
      'Zagotuj mleko z płatkami i cynamonem.',
      'Gotuj 4 minuty, mieszając.',
      'Dodaj starte jabłko i orzechy.',
      'Osłodź miodem, jeśli lubisz.',
    ],
  },
  {
    title: 'Krem z dyni z imbirem i pestkami',
    description:
      'Aksamitna zupa z pieczonej dyni z rozgrzewającym imbirem. Prosta, wegańska i pełna witamin.',
    servings: 4,
    prepMinutes: 10,
    cookMinutes: 25,
    cuisine: 'polska',
    tags: ['Wegańskie', 'Niski IG', 'Zupa'],
    sourceType: 'image',
    ingredients: [
      ['800 g dyni', 'dynia', 800, 'g', 'warzywa'],
      ['2 marchewki', 'marchew', 2, 'sztuka', 'warzywa'],
      ['1 cebula', 'cebula', 1, 'sztuka', 'warzywa'],
      ['2 cm imbiru', 'imbir', 2, 'cm', 'przyprawy'],
      ['750 ml bulionu warzywnego', 'bulion warzywny', 750, 'ml', 'pantry'],
      ['100 ml mleka kokosowego', 'mleko kokosowe', 100, 'ml', 'nabiał'],
      ['2 łyżki pestek dyni', 'pestki dyni', 2, 'łyżka', 'orzechy'],
    ],
    steps: [
      'Pokrój dynię i marchew, podsmaż z cebulą i imbirem.',
      'Zalej bulionem i gotuj 20 minut.',
      'Zmiksuj na gładki krem.',
      'Dodaj mleko kokosowe i podawaj z pestkami.',
    ],
  },
  {
    title: 'Kurczak w sosie kurkowym z kaszą gryczaną',
    description:
      'Klasyka polskiej kuchni w lżejszej odsłonie. Kremowy sos kurkowy i chrupiąca kasza gryczana.',
    servings: 4,
    prepMinutes: 15,
    cookMinutes: 25,
    cuisine: 'polska',
    tags: ['Wysokobiałkowe', 'Obiad'],
    sourceType: 'manual',
    ingredients: [
      ['600 g piersi z kurczaka', 'pierś z kurczaka', 600, 'g', 'mięso'],
      ['300 g kurek', 'kurki', 300, 'g', 'warzywa'],
      ['1 cebula', 'cebula', 1, 'sztuka', 'warzywa'],
      ['200 ml śmietanki 18%', 'śmietanka', 200, 'ml', 'nabiał'],
      ['200 g kaszy gryczanej', 'kasza gryczana', 200, 'g', 'zboża'],
      ['1 łyżka masła', 'masło', 1, 'łyżka', 'tłuszcze'],
      ['1 pęczek natki pietruszki', 'natka pietruszki', 1, 'pęczek', 'przyprawy'],
    ],
    steps: [
      'Ugotuj kaszę gryczaną według instrukcji.',
      'Podsmaż kurczaka na maśle i odłóż na bok.',
      'Na tej samej patelni podsmaż cebulę i kurki.',
      'Dodaj śmietankę i kurczaka, gotuj 5 minut.',
      'Podawaj z kaszą i natką pietruszki.',
    ],
  },
  {
    title: 'Naleśniki gryczane z twarogiem i szpinakiem',
    description:
      'Bezglutenowe naleśniki z pikantnym farszem twarogowo-szpinakowym. Dobrze smakują odgrzane.',
    servings: 3,
    prepMinutes: 15,
    cookMinutes: 15,
    cuisine: 'polska',
    tags: ['Bezglutenowe', 'Wege', 'Śniadanie'],
    sourceType: 'manual',
    ingredients: [
      ['150 g mąki gryczanej', 'mąka gryczana', 150, 'g', 'zboża'],
      ['2 jajka', 'jajka', 2, 'sztuka', 'nabiał'],
      ['250 ml mleka', 'mleko', 250, 'ml', 'nabiał'],
      ['200 g twarogu', 'twaróg', 200, 'g', 'nabiał'],
      ['2 garście szpinaku', 'szpinak', 2, 'garść', 'warzywa'],
      ['1 ząbek czosnku', 'czosnek', 1, 'ząbek', 'warzywa'],
      ['1 łyżka oleju', 'olej rzepakowy', 1, 'łyżka', 'tłuszcze'],
    ],
    steps: [
      'Zmiksuj mąkę, jajka i mleko na gładkie ciasto.',
      'Usmaż cienkie naleśniki na rozgrzanej patelni.',
      'Podsmaż szpinak z czosnkiem i wymieszaj z twarogiem.',
      'Nadziewaj naleśniki i złóż w trójkąty.',
    ],
  },
  {
    title: 'Risotto z grzybami i parmezanem',
    description:
      'Kremowe risotto z leśnymi grzybami. Cierpliwe mieszanie wynagradza aksamitną konsystencją.',
    servings: 4,
    prepMinutes: 10,
    cookMinutes: 30,
    cuisine: 'włoska',
    tags: ['Wege', 'Obiad'],
    sourceType: 'link',
    sourceUrl: 'https://www.jadlonomia.com/przepisy/risotto-z-grzybami',
    ingredients: [
      ['300 g ryżu arborio', 'ryż arborio', 300, 'g', 'zboża'],
      ['300 g grzybów leśnych', 'grzyby leśne', 300, 'g', 'warzywa'],
      ['1 cebula', 'cebula', 1, 'sztuka', 'warzywa'],
      ['100 ml białego wina', 'białe wino', 100, 'ml', 'pantry'],
      ['1 l bulionu warzywnego', 'bulion warzywny', 1000, 'ml', 'pantry'],
      ['50 g parmezanu', 'parmezan', 50, 'g', 'nabiał'],
      ['2 łyżki masła', 'masło', 2, 'łyżka', 'tłuszcze'],
    ],
    steps: [
      'Podsmaż grzyby na maśle i odłóż.',
      'Zeszklij cebulę, dodaj ryż i smaż minutę.',
      'Wlej wino, a gdy odparuje, dolewaj bulion po chochli.',
      'Mieszaj 18 minut, aż ryż będzie kremowy.',
      'Wmieszaj grzyby, masło i parmezan.',
    ],
  },
  {
    title: 'Tacos z czarną fasolą i mango',
    description:
      'Szybkie tacos z dymną fasolą, słodkim mango i kolendrą. Wegańska kolacja w 25 minut.',
    servings: 4,
    prepMinutes: 15,
    cookMinutes: 10,
    cuisine: 'meksykańska',
    tags: ['Wegańskie', 'Żelazo', 'Szybkie'],
    sourceType: 'manual',
    ingredients: [
      ['8 tortilli kukurydzianych', 'tortille kukurydziane', 8, 'sztuka', 'zboża'],
      ['1 puszka czarnej fasoli (400 g)', 'czarna fasola', 1, 'puszka', 'strączki'],
      ['1 mango', 'mango', 1, 'sztuka', 'owoce'],
      ['1 czerwona cebula', 'czerwona cebula', 1, 'sztuka', 'warzywa'],
      ['1 pęczek kolendry', 'kolendra', 1, 'pęczek', 'przyprawy'],
      ['1 limonka', 'limonka', 1, 'sztuka', 'owoce'],
      ['1 papryczka chili', 'chili', 1, 'sztuka', 'warzywa', true],
    ],
    steps: [
      'Podsmaż fasolę z przyprawami przez 5 minut.',
      'Pokrój mango i cebulę, posiekaj kolendrę.',
      'Podgrzej tortille na suchej patelni.',
      'Napełnij tortille fasolą i salsą z mango.',
      'Skrop sokiem z limonki.',
    ],
  },
  {
    title: 'Pieczone warzywa korzeniowe z halloumi',
    description: 'Karmelizowane warzywa i słone halloumi. Prosty obiad z jednej blachy.',
    servings: 2,
    prepMinutes: 10,
    cookMinutes: 30,
    cuisine: 'śródziemnomorska',
    tags: ['Wege', 'Niski IG', 'Obiad'],
    sourceType: 'pdf',
    ingredients: [
      ['2 marchewki', 'marchew', 2, 'sztuka', 'warzywa'],
      ['1 burak', 'burak', 1, 'sztuka', 'warzywa'],
      ['1 batat', 'batat', 1, 'sztuka', 'warzywa'],
      ['200 g halloumi', 'halloumi', 200, 'g', 'nabiał'],
      ['2 łyżki oliwy', 'oliwa z oliwek', 2, 'łyżka', 'tłuszcze'],
      ['2 gałązki tymianku', 'tymianek', 2, 'gałązka', 'przyprawy'],
      ['2 ząbki czosnku', 'czosnek', 2, 'ząbek', 'warzywa'],
    ],
    steps: [
      'Pokrój warzywa w słupki i wymieszaj z oliwą.',
      'Piecz 25 minut w 200°C.',
      'Dodaj halloumi i czosnek, piecz 5 minut.',
      'Posyp tymiankiem i podawaj.',
    ],
  },
  {
    title: 'Zupa pomidorowa z ryżem',
    description:
      'Domowa klasyka z dojrzałych pomidorów. Prosta, tania i zawsze smakuje jak u babci.',
    servings: 6,
    prepMinutes: 10,
    cookMinutes: 25,
    cuisine: 'polska',
    tags: ['Klasyka', 'Zupa', 'Obiad'],
    sourceType: 'manual',
    ingredients: [
      ['1 kg pomidorów', 'pomidory', 1000, 'g', 'warzywa'],
      ['2 marchewki', 'marchew', 2, 'sztuka', 'warzywa'],
      ['1 pietruszka', 'pietruszka', 1, 'sztuka', 'warzywa'],
      ['1 cebula', 'cebula', 1, 'sztuka', 'warzywa'],
      ['100 g ryżu', 'ryż', 100, 'g', 'zboża'],
      ['1 l bulionu warzywnego', 'bulion warzywny', 1000, 'ml', 'pantry'],
      ['100 ml śmietanki', 'śmietanka', 100, 'ml', 'nabiał'],
      ['1 pęczek koperku', 'koperek', 1, 'pęczek', 'przyprawy'],
    ],
    steps: [
      'Ugotuj marchew, pietruszkę i cebulę w bulionie.',
      'Dodaj pomidory i gotuj 15 minut.',
      'Zmiksuj zupę i dodaj ugotowany ryż.',
      'Zahartuj śmietankę i dopraw do smaku.',
      'Podawaj z koperkiem.',
    ],
  },
  {
    title: 'Gulasz wołowy z papryką',
    description:
      'Wolno gotowany gulasz z miękką wołowiną i słodką papryką. Idealny na niedzielny obiad.',
    servings: 4,
    prepMinutes: 20,
    cookMinutes: 90,
    cuisine: 'węgierska',
    tags: ['Wysokobiałkowe', 'Obiad'],
    sourceType: 'manual',
    ingredients: [
      ['700 g łopatki wołowej', 'łopatka wołowa', 700, 'g', 'mięso'],
      ['2 papryki', 'papryka', 2, 'sztuka', 'warzywa'],
      ['2 cebule', 'cebula', 2, 'sztuka', 'warzywa'],
      ['2 łyżki koncentratu pomidorowego', 'koncentrat pomidorowy', 2, 'łyżka', 'pantry'],
      ['1 łyżka papryki słodkiej', 'papryka słodka', 1, 'łyżka', 'przyprawy'],
      ['500 ml bulionu', 'bulion', 500, 'ml', 'pantry'],
      ['4 ziemniaki', 'ziemniaki', 4, 'sztuka', 'warzywa'],
    ],
    steps: [
      'Obsmaż mięso na rozgrzanym oleju.',
      'Dodaj cebulę i paprykę, smaż 5 minut.',
      'Wmieszaj koncentrat i paprykę, zalej bulionem.',
      'Gotuj pod przykryciem 70 minut.',
      'Podawaj z ugotowanymi ziemniakami.',
    ],
  },
  {
    title: 'Hummus z pieczonej papryki z pitą',
    description: 'Kremowy hummus z dymną papryką. Idealna przekąska lub lekka kolacja.',
    servings: 4,
    prepMinutes: 10,
    cookMinutes: 25,
    cuisine: 'bliskowschodnia',
    tags: ['Wegańskie', 'Żelazo', 'Przekąska'],
    sourceType: 'link',
    sourceUrl: 'https://wegannerd.pl/hummus-z-pieczonej-papryki',
    ingredients: [
      ['1 puszka ciecierzycy (400 g)', 'ciecierzyca', 1, 'puszka', 'strączki'],
      ['1 czerwona papryka', 'papryka', 1, 'sztuka', 'warzywa'],
      ['2 łyżki tahini', 'tahini', 2, 'łyżka', 'pantry'],
      ['2 ząbki czosnku', 'czosnek', 2, 'ząbek', 'warzywa'],
      ['1 cytryna', 'cytryna', 1, 'sztuka', 'owoce'],
      ['2 łyżki oliwy', 'oliwa z oliwek', 2, 'łyżka', 'tłuszcze'],
      ['4 pity', 'pita', 4, 'sztuka', 'zboża'],
    ],
    steps: [
      'Upiecz paprykę w 200°C przez 20 minut.',
      'Obierz paprykę i zmiksuj z ciecierzycą, tahini i czosnkiem.',
      'Dopraw sokiem z cytryny i oliwą.',
      'Podawaj z podgrzaną pitą.',
    ],
  },
  {
    title: 'Omlet z pomidorami i szczypiorkiem',
    description: 'Błyskawiczne śniadanie w 10 minut. Wysokobiałkowe i naprawdę sycące.',
    servings: 1,
    prepMinutes: 3,
    cookMinutes: 7,
    cuisine: 'polska',
    tags: ['Śniadanie', 'Szybkie', 'Wysokobiałkowe'],
    sourceType: 'manual',
    ingredients: [
      ['3 jajka', 'jajka', 3, 'sztuka', 'nabiał'],
      ['6 pomidorków koktajlowych', 'pomidorki koktajlowe', 6, 'sztuka', 'warzywa'],
      ['1 łyżka posiekanego szczypiorku', 'szczypiorek', 1, 'łyżka', 'przyprawy'],
      ['1 łyżeczka masła', 'masło', 1, 'łyżeczka', 'tłuszcze'],
      ['1 szczypta soli', 'sól', null, null, 'przyprawy'],
    ],
    steps: [
      'Roztrzep jajka z solą.',
      'Roztop masło na patelni i wlej jajka.',
      'Dodaj przekrojone pomidorki.',
      'Złóż omlet i posyp szczypiorkiem.',
    ],
  },
  {
    title: 'Pieczarki faszerowane kaszą i ziołami',
    description: 'Sycące pieczarki z farszem z pęczaku i ziół. Wegetariański obiad bez mięsa.',
    servings: 3,
    prepMinutes: 15,
    cookMinutes: 25,
    cuisine: 'polska',
    tags: ['Wege', 'Obiad', 'Niski IG'],
    sourceType: 'image',
    ingredients: [
      ['9 dużych pieczarek', 'pieczarki', 9, 'sztuka', 'warzywa'],
      ['100 g kaszy pęczak', 'kasza pęczak', 100, 'g', 'zboża'],
      ['1 cebula', 'cebula', 1, 'sztuka', 'warzywa'],
      ['1 pęczek natki pietruszki', 'natka pietruszki', 1, 'pęczek', 'przyprawy'],
      ['2 gałązki tymianku', 'tymianek', 2, 'gałązka', 'przyprawy'],
      ['2 łyżki oliwy', 'oliwa z oliwek', 2, 'łyżka', 'tłuszcze'],
      ['30 g parmezanu', 'parmezan', 30, 'g', 'nabiał', true],
    ],
    steps: [
      'Ugotuj pęczak i ostudź.',
      'Podsmaż cebulę i posiekane nóżki pieczarek.',
      'Wymieszaj z kaszą, ziołami i parmezanem.',
      'Nadziewaj kapelusze i piecz 20 minut w 190°C.',
    ],
  },
  {
    title: 'Smoothie bowl z malinami i nasionami chia',
    description: 'Gęste smoothie bowl pełne błonnika i antyoksydantów. Kolorowy start dnia.',
    servings: 1,
    prepMinutes: 5,
    cookMinutes: 0,
    cuisine: 'skandynawska',
    tags: ['Śniadanie', 'Błonnik', 'Szybkie'],
    sourceType: 'manual',
    ingredients: [
      ['150 g malin', 'maliny', 150, 'g', 'owoce'],
      ['1 banan', 'banan', 1, 'sztuka', 'owoce'],
      ['150 g jogurtu greckiego', 'jogurt grecki', 150, 'g', 'nabiał'],
      ['1 łyżka nasion chia', 'nasiona chia', 1, 'łyżka', 'pantry'],
      ['20 g migdałów', 'migdały', 20, 'g', 'orzechy'],
      ['1 łyżeczka miodu', 'miód', 1, 'łyżeczka', 'pantry', true],
    ],
    steps: [
      'Zmiksuj maliny, banana i jogurt.',
      'Przelej do miski.',
      'Posyp chia i posiekanymi migdałami.',
      'Skrop miodem.',
    ],
  },
  {
    title: 'Pieczone polędwiczki z jabłkiem i cebulą',
    description:
      'Soczysta wieprzowina z owocową nutą. Danie, które wygląda elegancko, a robi się samo.',
    servings: 4,
    prepMinutes: 15,
    cookMinutes: 35,
    cuisine: 'polska',
    tags: ['Wysokobiałkowe', 'Obiad'],
    sourceType: 'pdf',
    ingredients: [
      ['600 g polędwiczek wieprzowych', 'polędwiczki wieprzowe', 600, 'g', 'mięso'],
      ['2 jabłka', 'jabłko', 2, 'sztuka', 'owoce'],
      ['2 cebule', 'cebula', 2, 'sztuka', 'warzywa'],
      ['2 łyżki masła', 'masło', 2, 'łyżka', 'tłuszcze'],
      ['1 łyżeczka majeranku', 'majeranek', 1, 'łyżeczka', 'przyprawy'],
      ['200 ml bulionu', 'bulion', 200, 'ml', 'pantry'],
    ],
    steps: [
      'Obsmaż polędwiczki na maśle i przełóż do naczynia.',
      'Podsmaż cebulę i jabłka.',
      'Dodaj bulion i majeranek.',
      'Piecz całość 30 minut w 180°C.',
    ],
  },
  {
    title: 'Zapiekanka makaronowa z brokułem i serem',
    description: 'Rodzinna zapiekanka z chrupiącym serem. Prosta, tania i zawsze znika z blachy.',
    servings: 4,
    prepMinutes: 15,
    cookMinutes: 25,
    cuisine: 'włoska',
    tags: ['Wege', 'Obiad', 'Rodzinne'],
    sourceType: 'manual',
    ingredients: [
      ['400 g makaronu penne', 'makaron penne', 400, 'g', 'zboża'],
      ['1 brokuł', 'brokuł', 1, 'sztuka', 'warzywa'],
      ['200 ml śmietany 18%', 'śmietana', 200, 'ml', 'nabiał'],
      ['150 g sera żółtego', 'ser żółty', 150, 'g', 'nabiał'],
      ['2 ząbki czosnku', 'czosnek', 2, 'ząbek', 'warzywa'],
      ['1 łyżka masła', 'masło', 1, 'łyżka', 'tłuszcze'],
    ],
    steps: [
      'Ugotuj makaron i brokuł.',
      'Podsmaż czosnek na maśle, dodaj śmietanę.',
      'Wymieszaj makaron, brokuł i sos.',
      'Posyp serem i piecz 20 minut w 190°C.',
    ],
  },
  {
    title: 'Curry z dynią i ciecierzycą',
    description:
      'Rozgrzewające curry z kremową dynią. Wegańskie, sycące i pełne roślinnego żelaza.',
    servings: 4,
    prepMinutes: 10,
    cookMinutes: 25,
    cuisine: 'azjatycka',
    tags: ['Wegańskie', 'Żelazo', 'Obiad'],
    sourceType: 'link',
    sourceUrl: 'https://www.kuchnialidla.pl/curry-z-dynia',
    ingredients: [
      ['600 g dyni', 'dynia', 600, 'g', 'warzywa'],
      ['1 puszka ciecierzycy (400 g)', 'ciecierzyca', 1, 'puszka', 'strączki'],
      ['250 ml mleka kokosowego', 'mleko kokosowe', 250, 'ml', 'nabiał'],
      ['1 cebula', 'cebula', 1, 'sztuka', 'warzywa'],
      ['2 ząbki czosnku', 'czosnek', 2, 'ząbek', 'warzywa'],
      ['1 łyżka curry', 'curry', 1, 'łyżka', 'przyprawy'],
      ['2 garście szpinaku', 'szpinak', 2, 'garść', 'warzywa'],
      ['200 g ryżu', 'ryż', 200, 'g', 'zboża'],
    ],
    steps: [
      'Podsmaż cebulę, czosnek i curry.',
      'Dodaj dynię i mleko kokosowe, gotuj 15 minut.',
      'Wrzuć ciecierzycę i szpinak, gotuj 5 minut.',
      'Podawaj z ugotowanym ryżem.',
    ],
  },
  {
    title: 'Sałatka nicejska z tuńczykiem',
    description: 'Klarowna klasyka z tuńczykiem, jajkiem i oliwkami. Lekki, ale konkretny posiłek.',
    servings: 2,
    prepMinutes: 15,
    cookMinutes: 10,
    cuisine: 'francuska',
    tags: ['Wysokobiałkowe', 'Szybkie', 'Lekkie'],
    sourceType: 'manual',
    ingredients: [
      ['1 puszka tuńczyka (150 g)', 'tuńczyk', 1, 'puszka', 'ryby'],
      ['2 jajka', 'jajka', 2, 'sztuka', 'nabiał'],
      ['150 g fasolki szparagowej', 'fasolka szparagowa', 150, 'g', 'warzywa'],
      ['150 g pomidorków koktajlowych', 'pomidorki koktajlowe', 150, 'g', 'warzywa'],
      ['50 g oliwek', 'oliwki', 50, 'g', 'pantry'],
      ['1 główka sałaty', 'sałata', 1, 'główka', 'warzywa'],
      ['2 łyżki oliwy', 'oliwa z oliwek', 2, 'łyżka', 'tłuszcze'],
      ['1 cytryna', 'cytryna', 1, 'sztuka', 'owoce'],
    ],
    steps: [
      'Ugotuj jajka na twardo i fasolkę.',
      'Porwij sałatę, pokrój pomidorki i jajka.',
      'Dodaj tuńczyka i oliwki.',
      'Skrop oliwą i sokiem z cytryny.',
    ],
  },
  {
    title: 'Brownie z ciecierzycy i daktyli',
    description: 'Bezglutenowe brownie bez cukru. Ciemne kakao i daktyle dają intensywny smak.',
    servings: 8,
    prepMinutes: 15,
    cookMinutes: 25,
    cuisine: 'amerykańska',
    tags: ['Deser', 'Wegańskie', 'Bezglutenowe'],
    sourceType: 'suggestion',
    ingredients: [
      ['1 puszka ciecierzycy (400 g)', 'ciecierzyca', 1, 'puszka', 'strączki'],
      ['150 g daktyli', 'daktyle', 150, 'g', 'owoce'],
      ['3 łyżki kakao', 'kakao', 3, 'łyżka', 'pantry'],
      ['2 łyżki masła orzechowego', 'masło orzechowe', 2, 'łyżka', 'orzechy'],
      ['2 łyżki syropu klonowego', 'syrop klonowy', 2, 'łyżka', 'pantry'],
      ['1 łyżeczka proszku do pieczenia', 'proszek do pieczenia', 1, 'łyżeczka', 'pantry'],
      ['30 g orzechów włoskich', 'orzechy włoskie', 30, 'g', 'orzechy'],
    ],
    steps: [
      'Namocz daktyle w ciepłej wodzie przez 10 minut.',
      'Zmiksuj ciecierzycę, daktyle, kakao, masło orzechowe i syrop.',
      'Wmieszaj proszek do pieczenia i orzechy.',
      'Piecz 25 minut w 180°C i ostudź przed krojeniem.',
    ],
  },
]

async function main() {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Refusing to seed the production database')
  }

  const connectionString = process.env.DATABASE_URL

  if (!connectionString) {
    throw new Error('DATABASE_URL is required to seed')
  }

  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString }),
  })

  try {
    const passwordHash = await new PasswordHasher().hash(DEMO_PASSWORD)

    const user = await prisma.user.upsert({
      where: { email: DEMO_EMAIL },
      update: { fullName: DEMO_FULL_NAME, passwordHash },
      create: { email: DEMO_EMAIL, fullName: DEMO_FULL_NAME, passwordHash },
    })

    // Re-seeding replaces the demo collection; children cascade.
    await prisma.recipe.deleteMany({ where: { userId: user.id } })

    for (const recipe of RECIPES) {
      await prisma.recipe.create({
        data: {
          userId: user.id,
          title: recipe.title,
          description: recipe.description,
          servings: recipe.servings,
          prepMinutes: recipe.prepMinutes,
          cookMinutes: recipe.cookMinutes,
          cuisine: recipe.cuisine,
          tags: recipe.tags,
          tools: recipe.tools ?? [],
          sourceType: recipe.sourceType,
          sourceUrl: recipe.sourceUrl ?? null,
          ingredients: {
            create: recipe.ingredients.map(
              ([rawText, name, quantity, unit, category, optional], index) => ({
                rawText,
                name,
                quantity: quantity === null ? null : String(quantity),
                unit,
                category,
                optional: optional ?? false,
                position: index + 1,
              })
            ),
          },
          steps: {
            create: recipe.steps.map((text, index) => ({
              text,
              durationMinutes: null,
              position: index + 1,
            })),
          },
        },
      })
    }

    process.stdout.write(
      `Seeded ${RECIPES.length} recipes for ${DEMO_EMAIL} (password: ${DEMO_PASSWORD})\n`
    )
  } finally {
    await prisma.$disconnect()
  }
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
