// Доменні типи марафону. Завдання етапу 0: опиши всі сутності без `any`.
// Підказка: id — string, дати — рядок ISO 'YYYY-MM-DD'.

/** Страва з харчовою цінністю на одну порцію. Приклад, з якого варто почати. */
export interface Dish {
  id: string
  name: string
  kcal: number
  protein: number // білки, г
  fat: number // жири, г
  carbs: number // вуглеводи, г
}

// TODO: тип прийому їжі як union: 'breakfast' | 'lunch' | 'dinner' | 'snack'
// export type MealType = ...

// TODO: Meal — прийом їжі в конкретний день: тип прийому + страви
// export interface Meal { ... }

// TODO: MarathonDay — номер дня (1..N) і список прийомів їжі
// export interface MarathonDay { ... }

// TODO: Marathon — назва, опис, тривалість у днях, дні
// export interface Marathon { ... }

// TODO: User — id, ім'я, email, роль ('user' | 'admin')
// export interface User { ... }

// TODO: DailyLog — дата, вага, талія, самопочуття 1–5, нотатка,
//       які прийоми їжі дотримано (підказка: Record<MealType, boolean>)
// export interface DailyLog { ... }
