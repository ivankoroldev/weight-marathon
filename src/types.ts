// Доменні типи марафону.

export type MealType = 'breakfast' | 'snack' | 'lunch' | 'dinner'

export type Unit = 'г' | 'мл' | 'шт' | 'скибка' | 'банка'

/** Кількість продукту. `max` — для діапазону, наприклад 150–200 г. */
export interface Amount {
  value: number
  max?: number
  unit: Unit
}

/** Один рядок меню: продукт або страва з кількістю. */
export interface MenuItem {
  name: string
  amount?: Amount
  /** Уточнення: спосіб приготування, заміна. */
  note?: string
  /** Посилання на рецепт із `Recipe.id`. */
  recipeId?: string
}

export interface Meal {
  type: MealType
  items: MenuItem[]
  /** Примітка до всього прийому їжі, наприклад «щось одне на вибір». */
  note?: string
  /** true — прийому їжі в оригіналі немає (обрізаний), ми склали його за зразком сусідніх днів. */
  added?: boolean
}

export interface MarathonDay {
  /** Номер дня, починаючи з 1. */
  number: number
  /** Порожній масив — меню на цей день немає. */
  meals: Meal[]
  /** true — дня немає в оригіналі, меню складене за зразком сусідніх днів. */
  added?: boolean
}

export interface Marathon {
  id: string
  title: string
  /** Тривалість у днях. */
  durationDays: number
  days: MarathonDay[]
}

export interface Recipe {
  id: string
  title: string
  ingredients: string[]
  steps: string[]
  /** Що дописано, бо в джерелі рецепт обрізаний. Немає — рецепт повністю з оригіналу. */
  supplement?: string
}

/** Страва з харчовою цінністю на одну порцію. Знадобиться для підрахунку калорій. */
export interface Dish {
  id: string
  name: string
  kcal: number
  protein: number // білки, г
  fat: number // жири, г
  carbs: number // вуглеводи, г
}

// TODO (етап 0): User — id, ім'я, email, роль ('user' | 'admin')
// export interface User { ... }

// TODO (етап 0): DailyLog — дата, вага, талія, самопочуття 1–5, нотатка,
//       які прийоми їжі дотримано (підказка: Record<MealType, boolean> не підійде,
//       бо перекусів два — подумай, як позначати прийом їжі за індексом)
// export interface DailyLog { ... }

/** Прогрес людини в марафоні. Зараз лежить у data/progress.json, далі — на бекенді. */
export interface Progress {
  /** 'YYYY-MM-DD' або null, якщо дату старту ще не вибрано */
  startDate: string | null
  /** Номери виконаних днів марафону */
  doneDays: number[]
  /** Коли сервер востаннє зберіг прогрес (ISO), null якщо ще ні разу */
  updatedAt: string | null
}
