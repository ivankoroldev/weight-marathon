import type { Recipe } from '../types'

interface RecipePanelProps {
  id: string
  recipe: Recipe
  isOpen: boolean
}

/** Панель завжди в DOM, щоб CSS міг плавно її розкрити; закрита — прихована від скрінрідерів. */
export function RecipePanel({ id, recipe, isOpen }: RecipePanelProps) {
  return (
    <div id={id} className="recipe" data-open={isOpen || undefined} inert={!isOpen}>
      <div className="recipe__inner">
        <div className="recipe__body">
          <h4 className="visually-hidden">Рецепт: {recipe.title}</h4>
          <ul className="recipe__ingredients">
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient}>{ingredient}</li>
            ))}
          </ul>
          {recipe.steps.map((step) => (
            <p key={step} className="recipe__step">
              {step}
            </p>
          ))}
          {recipe.incomplete && (
            <p className="recipe__warning">
              Частина рецепта обрізана на скриншоті, тут лише те, що збереглося.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
