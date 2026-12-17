import { useState } from 'react'
import type { Meal, MenuItem } from '../types'
import { formatAmount, mealLabel } from '../lib/format'
import { findRecipe } from '../mocks/recipes'
import { RecipePanel } from './RecipePanel'

export function MealBlock({ meal }: { meal: Meal }) {
  const isSnack = meal.type === 'snack'

  return (
    <section className="meal" data-snack={isSnack || undefined}>
      <h3 className="meal__title">{mealLabel(meal.type)}</h3>
      {meal.note && <p className="meal__note">{meal.note}</p>}
      {meal.added && (
        <p className="added-note">
          В оригіналі запис обрізаний, тут варіант за зразком сусідніх днів.
        </p>
      )}

      {meal.items.length > 0 && (
        <ul className="meal__items">
          {meal.items.map((item, index) => (
            <MenuRow key={`${item.name}-${index}`} item={item} />
          ))}
        </ul>
      )}
    </section>
  )
}

function MenuRow({ item }: { item: MenuItem }) {
  const [isRecipeOpen, setIsRecipeOpen] = useState(false)
  const recipe = item.recipeId ? findRecipe(item.recipeId) : undefined
  const panelId = `recipe-${item.recipeId}-${item.name}`

  return (
    <li className="menu-row">
      <div className="menu-row__line">
        <span className="menu-row__name">{item.name}</span>
        {item.amount && (
          <>
            <span className="menu-row__leader" aria-hidden="true" />
            <span className="menu-row__amount">{formatAmount(item.amount)}</span>
          </>
        )}
      </div>

      {item.note && <p className="menu-row__note">{item.note}</p>}

      {recipe && (
        <>
          <button
            type="button"
            className="menu-row__recipe-toggle"
            aria-expanded={isRecipeOpen}
            aria-controls={panelId}
            onClick={() => setIsRecipeOpen((open) => !open)}
          >
            {isRecipeOpen ? 'Сховати рецепт' : 'Рецепт'}
          </button>
          <RecipePanel id={panelId} recipe={recipe} isOpen={isRecipeOpen} />
        </>
      )}
    </li>
  )
}
