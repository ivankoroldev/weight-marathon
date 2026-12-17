import type { Amount, Marathon, MarathonDay, Meal, MenuItem, Unit } from '../types'

// Меню перенесене зі скриншотів у pdf/ (сама папка в репозиторій не потрапляє).
// Помічники нижче лише скорочують запис, щоб 28 днів читалися як меню.

const g = (value: number, max?: number): Amount => ({ value, max, unit: 'г' })
const ml = (value: number): Amount => ({ value, unit: 'мл' })
const pcs = (value: number, unit: Unit = 'шт'): Amount => ({ value, unit })

const item = (name: string, amount?: Amount, extra?: Omit<MenuItem, 'name' | 'amount'>) => ({
  name,
  amount,
  ...extra,
})

const breakfast = (...items: MenuItem[]): Meal => ({ type: 'breakfast', items })
const snack = (...items: MenuItem[]): Meal => ({ type: 'snack', items })
const lunch = (...items: MenuItem[]): Meal => ({ type: 'lunch', items })
const dinner = (...items: MenuItem[]): Meal => ({ type: 'dinner', items })

const withNote = (meal: Meal, note: string): Meal => ({ ...meal, note })

// Те, чого немає в оригіналі (обрізане або відсутнє), складене за зразком сусідніх днів.
const added = (meal: Meal): Meal => ({ ...meal, added: true })

const oneSweet = (): Meal =>
  withNote(
    snack(
      item('Чорний шоколад', g(30), { note: 'какао від 60%' }),
      item('Мармелад', g(40)),
      item('Білий пломбір', g(50), { note: 'без шоколаду, у стаканчику' }),
    ),
    'Щось одне на вибір, не все разом',
  )

const sandwiches = (note: string): Meal => snack(item('Бутерброди', pcs(2), { note }))

const days: Omit<MarathonDay, 'number'>[] = [
  // Тиждень 1
  {
    meals: [
      breakfast(
        item('Яйця', pcs(2), { note: 'на сухій сковорідці, варені або омлетом' }),
        item('Твердий сир', g(30)),
        item('Горіхи', g(15)),
      ),
      snack(item('Кефір або несолодкий йогурт', ml(150))),
      lunch(item('Гречка', g(150)), item('Куряче філе', g(200)), item('Овочевий салат', g(200))),
      snack(item('Твердий сир', g(30)), item('Горіхи', g(15))),
      dinner(item('Куряче філе', g(150)), item('Овочевий салат', g(150))),
    ],
  },
  {
    meals: [
      breakfast(
        item('Вівсяні пластівці', g(100), { note: 'вага сухих, варити на воді' }),
        item('Твердий сир', g(30)),
      ),
      snack(item('Зелене яблуко'), item('Апельсин')),
      lunch(item('Булгур', g(130)), item('Риба', g(200)), item('Овочевий салат', g(150, 200))),
      snack(item('Зелене яблуко')),
      dinner(item('Варений кальмар або хек', g(150)), item('Овочевий салат', g(150))),
    ],
  },
  {
    meals: [
      breakfast(item('Вівсянка', g(130)), item('Овочевий салат', g(100)), item('Горіхи', g(25))),
      snack(item('Варене яйце', pcs(1)), item('Огірок')),
      lunch(item('Гречка', g(150)), item('Овочевий салат', g(150)), item('Риба', g(150))),
      snack(item('Грейпфрут', pcs(1))),
      dinner(item('Риба', g(150)), item('Овочевий салат', g(200))),
    ],
  },
  {
    meals: [
      breakfast(item('Яйця', pcs(2)), item('Овочі', g(150))),
      snack(item('Зелене яблуко'), item('Горіхи', g(30))),
      lunch(item('Гречка', g(150)), item('Курка', g(150)), item('Салат', g(150))),
      snack(item('Апельсин')),
      dinner(item('Куряче філе', g(150)), item('Овочевий салат', g(200))),
    ],
  },
  {
    meals: [
      breakfast(item('Кисломолочний сир', g(150)), item('Горіхи', g(30)), item('Зелене яблуко')),
      snack(item('Яйце', pcs(1)), item('Огірок')),
      lunch(item('Рис', g(150)), item('Риба', g(200)), item('Салат', g(150))),
      snack(item('Грейпфрут')),
      dinner(item('Тунець у власному соку'), item('Овочевий салат', g(150))),
    ],
  },
  {
    meals: [
      breakfast(item('Яйця', pcs(2)), item('Салат', g(150))),
      snack(item('Шоколад', g(25)), item('Горіхи', g(20)), item('Фрукт')),
      lunch(item('Тушковані овочі', g(200)), item('Куряче філе', g(100))),
      snack(item('Яйце'), item('Листя салату'), item('Фрукт')),
      dinner(item('Тунець у власному соку'), item('Огірок')),
    ],
  },
  {
    meals: [
      breakfast(item('Вівсянка', g(100)), item('Ягоди або фрукти', g(50)), item('Горіхи', g(20))),
      snack(item('Твердий сир', g(30)), item('Кефір або йогурт', ml(100))),
      lunch(item('Булгур', g(150)), item('Куряче філе', g(150)), item('Овочевий салат', g(150))),
      snack(item('Яблука', pcs(2))),
      dinner(item('Кисломолочний сир', g(150)), item('Кефір або йогурт', ml(100))),
    ],
  },

  // Тиждень 2
  {
    meals: [
      breakfast(item('Булгур', g(40)), item('Овочі', g(150)), item('Зелень')),
      snack(item('Кисломолочний сир', g(100)), item('Горіхи', g(25))),
      lunch(item('Овочевий суп'), item('Філе', g(150)), item('Чорний хліб', pcs(1, 'скибка'))),
      snack(item('Фрукт')),
      dinner(item('Яйце'), item('Фета', g(50)), item('Овочі', g(150))),
    ],
  },
  {
    meals: [
      breakfast(item('Кисломолочний сир', g(150)), item('Ягоди', g(100)), item('Горіхи', g(15))),
      snack(item('Фета', g(40)), item('Помідор', g(100)), item('Чорний хліб', pcs(1, 'скибка'))),
      lunch(item('Гречка', g(40)), item('Яловича печінка', g(150)), item('Салат', g(150))),
      snack(item('Яйце'), item('Огірок')),
      dinner(item('Яловича печінка', g(150)), item('Овочі', g(150))),
    ],
  },
  {
    meals: [
      breakfast(
        item('Вівсянка', g(40)),
        item('Ягоди', g(100)),
        item('Фрукт'),
        item('Горіхи', g(20)),
      ),
      withNote(
        snack(item('Чорний шоколад', g(30), { note: 'какао від 60%' }), item('Мармелад', g(40))),
        'Щось одне на вибір',
      ),
      lunch(item('Салат з апельсином', undefined, { recipeId: 'orange-salad' })),
      snack(item('Фрукт')),
      dinner(item('Кисломолочний сир', g(150))),
    ],
  },
  {
    meals: [
      breakfast(item('Яйця', pcs(2)), item('Овочі', g(150))),
      snack(item('Фрукт або ягоди', g(150))),
      lunch(item('Суп із броколі'), item('Риба', g(120)), item('Овочі', g(120))),
      snack(item('Кефір або йогурт', ml(100))),
      dinner(item('Риба', g(150)), item('Овочі', g(150))),
    ],
  },
  {
    meals: [
      breakfast(
        item('Вівсяний млинець', undefined, {
          note: '30 г пластівців замочити у воді, додати яйце й підсмажити',
        }),
        item('Фрукт'),
      ),
      snack(item('Твердий сир', g(30)), item('Горіхи', g(20))),
      lunch(item('Рис', g(120)), item('Риба', g(150)), item('Овочі', g(150))),
      snack(item('Йогурт або кефір', ml(100))),
      dinner(item('Сирна запіканка', undefined, { recipeId: 'curd-casserole' })),
    ],
  },
  {
    meals: [
      breakfast(
        item('Сирна запіканка', g(150), { recipeId: 'curd-casserole' }),
        item('Ягоди або фрукт', g(100)),
      ),
      snack(item('Шоколад', g(30), { note: 'какао від 60%' }), item('Фрукт')),
      lunch(item('Овочевий суп', g(200)), item('Куряче філе', g(150))),
      snack(item('Кисломолочний сир', g(100)), item('Кефір або йогурт', ml(100))),
      dinner(item('Салат з апельсином', undefined, { recipeId: 'orange-salad' })),
    ],
  },
  {
    meals: [
      breakfast(
        item('Вівсянка', g(40)),
        item('Ягоди', g(100)),
        item('Горіхи', g(30)),
        item('Твердий сир', g(30)),
      ),
      snack(item('Кефір або йогурт', ml(100))),
      lunch(item('Рис', g(100)), item('Риба', g(150)), item('Овочевий салат', g(150))),
      snack(item('Яйце'), item('Овочевий салат', g(100))),
      dinner(item('ПП-шаурма', pcs(2), { recipeId: 'pp-shawarma' })),
    ],
  },

  // Тиждень 3
  {
    meals: [
      breakfast(item('Вівсяний млинець'), item('Сир', g(40))),
      snack(item('ПП-шаурма', undefined, { recipeId: 'pp-shawarma' })),
      lunch(item('Гречка', g(100)), item('М’ясо', g(150)), item('Овочі', g(200))),
      snack(item('ПП-шаурма', undefined, { recipeId: 'pp-shawarma' }), item('Горіхи', g(25))),
      dinner(item('Тунець консервований'), item('Овочі', g(150))),
    ],
  },
  {
    meals: [
      breakfast(item('Кисломолочний сир', g(150)), item('Ягоди', g(100))),
      withNote(
        snack(
          item('Фета', g(40)),
          item('Помідор', g(100)),
          item('Чорний хліб', pcs(2, 'скибка')),
          item('Авокадо', pcs(0.5)),
        ),
        'Вийде 2 бутерброди',
      ),
      lunch(item('Гречка', g(40)), item('Риба', g(150)), item('Овочі', g(150))),
      snack(item('Ягоди або фрукт', g(150))),
      dinner(item('Омлет із 3 яєчних білків'), item('Овочі', g(150))),
    ],
  },
  {
    meals: [
      breakfast(item('Яйця', pcs(2)), item('Овочі', g(150))),
      oneSweet(),
      lunch(item('Тушковані овочі', g(150)), item('Риба', g(200))),
      snack(item('Зелені яблука', pcs(2)), item('Горіхи', g(20))),
      dinner(item('Салат з фетою і куркою', g(250), { recipeId: 'feta-chicken-salad' })),
    ],
  },
  {
    meals: [
      breakfast(
        item('Вівсянка', g(40)),
        item('Фрукт або ягоди', g(150)),
        item('Твердий сир', g(30)),
      ),
      snack(item('Яйце'), item('Огірок')),
      lunch(
        item('Окрошка', ml(500), {
          recipeId: 'okroshka',
          note: 'це дві невеликі глибокі миски',
        }),
      ),
      sandwiches('Фета, авокадо, помідор'),
      dinner(item('Риба', g(150)), item('Овочі', g(150))),
    ],
  },
  // День 19 у скриншотах відсутній: складений за зразком днів 15–20
  {
    added: true,
    meals: [
      breakfast(item('Яйця', pcs(2)), item('Твердий сир', g(30)), item('Овочі', g(150))),
      snack(item('Кефір або йогурт', ml(150))),
      lunch(item('Булгур', g(40)), item('Куряче філе', g(150)), item('Овочевий салат', g(150))),
      snack(item('Зелене яблуко'), item('Горіхи', g(20))),
      dinner(item('Риба', g(150)), item('Тушковані овочі', g(150))),
    ],
  },
  {
    meals: [
      breakfast(
        item('Кисломолочний сир', g(150)),
        item('Банан'),
        item('Ягоди', g(150), { note: 'за бажанням' }),
      ),
      oneSweet(),
      lunch(item('Овочевий суп', g(200)), item('Куряче філе', g(150))),
      snack(item('Яйце'), item('Огірок')),
      added(dinner(item('Риба', g(150)), item('Овочі', g(150)))),
    ],
  },
  {
    meals: [
      breakfast(item('Яйця', pcs(2)), item('Сир', g(30)), item('Овочі', g(150))),
      snack(item('Бутерброди', pcs(2))),
      lunch(
        item('Салат з апельсином', undefined, { recipeId: 'orange-salad', note: 'уся порція' }),
      ),
      snack(item('Фрукти', pcs(2))),
      withNote(dinner(item('Йогурт або кефір', g(300))), 'Розвантажувальний вечір: і все'),
    ],
  },

  // Тиждень 4
  {
    meals: [
      breakfast(item('Вівсянка', g(50)), item('Твердий сир')),
      snack(item('Ягоди', g(300))),
      lunch(item('Гречка', g(50)), item('Куряче стегно без шкіри', g(100)), item('Овочі', g(150))),
      snack(item('Чорний шоколад', g(30))),
      dinner(item('Куряче філе', g(150)), item('Тушковані овочі', g(150))),
    ],
  },
  {
    meals: [
      breakfast(item('Кисломолочний сир', g(150)), item('Банан'), item('Горіхи', g(30))),
      snack(item('Зелені яблука', pcs(2))),
      lunch(item('Рис', g(40)), item('Риба', g(150)), item('Овочі', g(150))),
      snack(item('Кефір', ml(200))),
      dinner(item('Риба', g(150)), item('Овочі', g(150))),
    ],
  },
  {
    meals: [
      breakfast(item('Яйця', pcs(2)), item('Овочі', g(150))),
      sandwiches('Фета, кружальця помідора, авокадо, чорний хліб'),
      lunch(item('Овочевий суп', g(200)), item('Куряча грудка', g(150))),
      snack(item('Фрукти', pcs(2), { note: 'або 300 г ягід' })),
      dinner(item('Тунець', pcs(1, 'банка')), item('Огірки', pcs(2))),
    ],
  },
  {
    meals: [
      breakfast(
        item('Сирна запіканка', g(150), { recipeId: 'curd-casserole' }),
        item('Горіхи', g(30)),
      ),
      snack(item('Зелені яблука', pcs(2))),
      lunch(item('Булгур', g(80)), item('Куряча грудка', g(150)), item('Овочі', g(150))),
      snack(item('Сирна запіканка', g(100), { recipeId: 'curd-casserole' }), item('Горіхи', g(20))),
      dinner(item('Кефір або йогурт', g(300))),
    ],
  },
  {
    meals: [
      breakfast(item('Вівсяні пластівці', g(50)), item('Твердий сир')),
      snack(item('Фрукти', pcs(2), { note: 'або 300 г ягід' })),
      lunch(item('Рис', g(40)), item('Риба', g(150)), item('Овочі', g(150))),
      snack(item('Кефір або йогурт', ml(150))),
      dinner(item('Омлет із 3 білків'), item('Овочі', g(100))),
    ],
  },
  {
    meals: [
      breakfast(
        item('Кисломолочний сир', g(150)),
        item('Банан'),
        item('Ягоди', g(200), { note: 'за бажанням' }),
      ),
      oneSweet(),
      lunch(item('Гречка', g(50)), item('Курячі ніжки', g(200)), item('Овочі', g(150))),
      snack(item('Яйце'), item('Огірок', undefined, { note: 'або омлет із 2 білків' })),
      added(dinner(item('Кисломолочний сир', g(150)), item('Кефір або йогурт', ml(100)))),
    ],
  },
  {
    meals: [
      breakfast(
        item('Яйце', pcs(1)),
        item('Сир', g(30)),
        item('Фета', g(60)),
        item('Помідор'),
        item('Чорний хліб', pcs(1, 'скибка')),
      ),
      snack(item('ПП-шаурма', pcs(1), { recipeId: 'pp-shawarma' })),
      lunch(item('Тушковані овочі', g(200)), item('Філе', g(200))),
      snack(item('Фрукти', pcs(2), { note: 'або 300 г ягід' })),
      dinner(item('ПП-шаурма', pcs(1), { recipeId: 'pp-shawarma' })),
    ],
  },
]

export const marathon: Marathon = {
  id: 'marathon-28',
  title: 'Марафон схуднення',
  durationDays: days.length,
  days: days.map((day, index) => ({ ...day, number: index + 1 })),
}
