const PRODUCTS = [
  {
    id: 'cement-m500',
    name: 'Цемент М500 (25 кг)',
    cat: 'mix',
    catName: 'Будівельні суміші',
    brand: 'Івано-Франківськцемент',
    code: '10452',
    price: 185,
    oldPrice: 215,
    badge: 'Хіт',
    rating: 4.9,
    inStock: true,
    imgs: ['https://images.pexels.com/photos/29817952/pexels-photo-29817952.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/29519165/pexels-photo-29519165.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/38561968/pexels-photo-38561968.jpeg?auto=compress&cs=tinysrgb&w=600'],
    specs: { 'Вага': '25 кг', 'Марка міцності': 'М500', 'Виробник': 'Івано-Франківськцемент', 'Призначення': 'Фундаменти, стяжки, мурування' },
    desc: 'Високоміцний портландцемент М500 для відповідальних бетонних та залізобетонних робіт, зведення фундаментів і влаштування міцної підлоги.',
    reviews: [
      { author: 'Олександр', rating: 5, text: 'Свіжий цемент, без грудок, доставили за 3 години.' },
      { author: 'Іван', rating: 5, text: 'Брав 40 мішків на стяжку — якість відмінна.' }
    ]
  },
  {
    id: 'shpaklivka-knauf',
    name: 'Шпаклівка фінішна Knauf (20 кг)',
    cat: 'mix',
    catName: 'Будівельні суміші',
    brand: 'Knauf',
    code: '10814',
    price: 340,
    oldPrice: null,
    badge: '',
    rating: 4.8,
    inStock: true,
    imgs: ['https://images.pexels.com/photos/5767932/pexels-photo-5767932.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/29519165/pexels-photo-29519165.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/5691692/pexels-photo-5691692.jpeg?auto=compress&cs=tinysrgb&w=600'],
    specs: { 'Вага': '20 кг', 'Основа': 'Гіпсова', 'Товщина шару': '0,5–3 мм', 'Призначення': 'Фінішне вирівнювання стін і стель' },
    desc: 'Пластична фінішна шпаклівка для внутрішніх робіт. Легко наноситься, не дає усадки та створює ідеально гладку поверхню під фарбування.',
    reviews: [
      { author: 'Дмитро', rating: 5, text: 'Дуже пластична, легко шліфується після висихання.' },
      { author: 'Олена', rating: 4, text: 'Замовляли для ремонту спальні, витрата мінімальна.' }
    ]
  },
  {
    id: 'tile-glue-cm11',
    name: 'Клей для плитки Ceresit СМ11 (25 кг)',
    cat: 'mix',
    catName: 'Будівельні суміші',
    brand: 'Ceresit',
    code: '10945',
    price: 260,
    oldPrice: 305,
    badge: '-15%',
    rating: 4.9,
    inStock: true,
    imgs: ['https://images.pexels.com/photos/18861859/pexels-photo-18861859.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/29817952/pexels-photo-29817952.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/29519165/pexels-photo-29519165.jpeg?auto=compress&cs=tinysrgb&w=600'],
    specs: { 'Вага': '25 кг', 'Витрата': '2–4,5 кг/м²', 'Водостійкість': 'Так', 'Час коригування': 'До 20 хв' },
    desc: 'Суха клейова суміш для облицювання керамічною плиткою всередині та зовні будівель. Забезпечує високу адгезію та запобігає сповзанню плитки.',
    reviews: [
      { author: 'Юрій', rating: 5, text: 'Класичний перевірений клей, тримає плитку намертво.' }
    ]
  },
  {
    id: 'plaster-mp75',
    name: 'Штукатурка гіпсова MP-75 (30 кг)',
    cat: 'mix',
    catName: 'Будівельні суміші',
    brand: 'Knauf',
    code: '10988',
    price: 395,
    oldPrice: null,
    badge: 'Новинка',
    rating: 4.7,
    inStock: true,
    imgs: ['https://images.pexels.com/photos/29519165/pexels-photo-29519165.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/5767932/pexels-photo-5767932.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/29817952/pexels-photo-29817952.jpeg?auto=compress&cs=tinysrgb&w=600'],
    specs: { 'Вага': '30 кг', 'Основа': 'Гіпсова', 'Витрата': '10 кг/м² при 10 мм', 'Нанесення': 'Машинне та ручне' },
    desc: 'Універсальна гіпсова штукатурка для вирівнювання стін із цегли, бетону та газоблоку. Дозволяє отримати гладку поверхню без додаткового шпаклювання.',
    reviews: [
      { author: 'Андрій', rating: 5, text: 'Працювати з нею одне задоволення, не тріскається.' }
    ]
  },
  {
    id: 'drill-pro-18v',
    name: 'Шуруповерт Pro 18V Li-Ion',
    cat: 'tools',
    catName: 'Електроінструмент',
    brand: 'Dnipro-M',
    code: '20319',
    price: 2450,
    oldPrice: 2890,
    badge: 'Хіт',
    rating: 4.9,
    inStock: true,
    imgs: ['https://images.pexels.com/photos/3877525/pexels-photo-3877525.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/33812295/pexels-photo-33812295.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/3926797/pexels-photo-3926797.jpeg?auto=compress&cs=tinysrgb&w=600'],
    specs: { 'Напруга': '18 В (Li-Ion)', 'Крутний момент': '45 Нм', 'Швидкості': '2 (0–450 / 0–1600 об/хв)', 'Комплектація': '2 АКБ, зарядне, кейс' },
    desc: 'Надійний акумуляторний шуруповерт із безщітковим двигуном та LED-підсвіткою. Підходить для монтажу гіпсокартону, меблів та свердління металу.',
    reviews: [
      { author: 'Сергій', rating: 5, text: 'Зручно лежить у руці, заряду вистачає на весь день.' }
    ]
  },
  {
    id: 'perforator-1100w',
    name: 'Перфоратор SDS-Plus 1100W',
    cat: 'tools',
    catName: 'Електроінструмент',
    brand: 'Bosch',
    code: '20540',
    price: 3290,
    oldPrice: null,
    badge: 'Новинка',
    rating: 4.8,
    inStock: true,
    imgs: ['https://images.pexels.com/photos/11581130/pexels-photo-11581130.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/16280528/pexels-photo-16280528.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/33812295/pexels-photo-33812295.jpeg?auto=compress&cs=tinysrgb&w=600'],
    specs: { 'Потужність': '1100 Вт', 'Сила удару': '3,2 Дж', 'Патрон': 'SDS-Plus', 'Режими': '3 (свердління, удар, довбання)' },
    desc: 'Потужний трирежимний перфоратор для буріння армованого бетону, цегли та демонтажних робіт. Оснащений антивібраційною рукояткою.',
    reviews: [
      { author: 'Віталій', rating: 5, text: 'Бетонну стіну проходить як масло.' }
    ]
  },
  {
    id: 'grinder-125mm',
    name: 'Болгарка (КШМ) 125 мм 950W',
    cat: 'tools',
    catName: 'Електроінструмент',
    brand: 'Dnipro-M',
    code: '20712',
    price: 1590,
    oldPrice: 1850,
    badge: '-14%',
    rating: 4.7,
    inStock: true,
    imgs: ['https://images.pexels.com/photos/15628889/pexels-photo-15628889.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/28628545/pexels-photo-28628545.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/33812295/pexels-photo-33812295.jpeg?auto=compress&cs=tinysrgb&w=600'],
    specs: { 'Потужність': '950 Вт', 'Діаметр диска': '125 мм', 'Оберти': '11000 об/хв', 'Плавний пуск': 'Так' },
    desc: 'Компактна кутова шліфувальна машина з захистом від пилу та регулюванням обертів. Ідеальна для різання металу, плитки та шліфування.',
    reviews: [
      { author: 'Роман', rating: 5, text: 'Легка, зручно працювати однією рукою.' }
    ]
  },
  {
    id: 'paint-interior-10l',
    name: 'Фарба інтер’єрна матова 10л',
    cat: 'paint',
    catName: 'Фарби та оздоблення',
    brand: 'Sniezka',
    code: '30105',
    price: 890,
    oldPrice: 990,
    badge: 'Хіт',
    rating: 4.8,
    inStock: true,
    imgs: ['https://images.pexels.com/photos/2293819/pexels-photo-2293819.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/5583090/pexels-photo-5583090.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/6474490/pexels-photo-6474490.jpeg?auto=compress&cs=tinysrgb&w=600'],
    specs: { 'Об’єм': '10 л', 'Колір': 'Білий матовий', 'Витрата': '1 л на 8–10 м²', 'Час висихання': '2 години' },
    desc: 'Акрилова інтер’єрна фарба без різкого запаху з високою покривною здатністю. Стійка до вологого протирання, підходить для житлових кімнат.',
    reviews: [
      { author: 'Марина', rating: 5, text: 'Перекрила старий колір у два шари без розводів.' }
    ]
  },
  {
    id: 'primer-10l',
    name: 'Ґрунтовка глибокого проникнення 10л',
    cat: 'paint',
    catName: 'Фарби та оздоблення',
    brand: 'Ceresit',
    code: '30244',
    price: 310,
    oldPrice: null,
    badge: '',
    rating: 4.9,
    inStock: true,
    imgs: ['https://images.pexels.com/photos/5691692/pexels-photo-5691692.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/6474490/pexels-photo-6474490.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/5583090/pexels-photo-5583090.jpeg?auto=compress&cs=tinysrgb&w=600'],
    specs: { 'Об’єм': '10 л', 'Витрата': '0,1–0,2 л/м²', 'Висихання': '4 години', 'Призначення': 'Зміцнення мінеральних основ' },
    desc: 'Готова до застосування акрилова ґрунтовка CT17 для зміцнення пористих поверхонь, зменшення водопоглинання та покращення адгезії.',
    reviews: [
      { author: 'Петро', rating: 5, text: 'Гарно вбирається, стіна не пилить після висихання.' }
    ]
  },
  {
    id: 'screws-wood-500',
    name: 'Саморізи по дереву 3.5×35 (500 шт)',
    cat: 'fast',
    catName: 'Кріплення',
    brand: 'Моноліт',
    code: '40211',
    price: 120,
    oldPrice: null,
    badge: '',
    rating: 4.6,
    inStock: true,
    imgs: ['https://images.pexels.com/photos/3926797/pexels-photo-3926797.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/5691658/pexels-photo-5691658.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/3877525/pexels-photo-3877525.jpeg?auto=compress&cs=tinysrgb&w=600'],
    specs: { 'Розмір': '3,5 × 35 мм', 'Кількість': '500 шт', 'Покриття': 'Фосфатовані', 'Шліц': 'PH2' },
    desc: 'Загартовані саморізи з рідким кроком різьби для кріплення гіпсокартону та дерев’яних конструкцій. Гострий наконечник для швидкого монтажу.',
    reviews: [
      { author: 'Максим', rating: 5, text: 'Шліци не злизуються, рівні, браку немає.' }
    ]
  },
  {
    id: 'dowels-6x40',
    name: 'Дюбель швидкого монтажу 6×40 (100 шт)',
    cat: 'fast',
    catName: 'Кріплення',
    brand: 'Моноліт',
    code: '40305',
    price: 95,
    oldPrice: 115,
    badge: '-17%',
    rating: 4.8,
    inStock: true,
    imgs: ['https://images.pexels.com/photos/5691653/pexels-photo-5691653.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/5691658/pexels-photo-5691658.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/3926797/pexels-photo-3926797.jpeg?auto=compress&cs=tinysrgb&w=600'],
    specs: { 'Розмір': '6 × 40 мм', 'Кількість': '100 шт', 'Матеріал': 'Поліпропілен + оцинкована сталь', 'Основа': 'Бетон, цегла' },
    desc: 'Комплект дюбелів із ударним шурупом для швидкого кріплення профілів, плінтусів та легких конструкцій до бетонних і цегляних стін.',
    reviews: [
      { author: 'Олег', rating: 5, text: 'Тримають надійно, пластик не кришиться.' }
    ]
  },
  {
    id: 'mineral-wool-100',
    name: 'Мінеральна вата 100 мм (10 м²)',
    cat: 'insulation',
    catName: 'Утеплення та ГКЛ',
    brand: 'Knauf',
    code: '50110',
    price: 1150,
    oldPrice: 1320,
    badge: '-13%',
    rating: 4.9,
    inStock: true,
    imgs: ['https://images.pexels.com/photos/38561968/pexels-photo-38561968.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/6124242/pexels-photo-6124242.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/29301863/pexels-photo-29301863.jpeg?auto=compress&cs=tinysrgb&w=1200'],
    specs: { 'Товщина': '100 мм', 'Площа в рулоні': '10 м²', 'Теплопровідність': '0,040 Вт/м·К', 'Горючість': 'НГ (негорюча)' },
    desc: 'Екологічний тепло- та звукоізоляційний матеріал для утеплення перекриттів, мансардних дахів та каркасних перегородок.',
    reviews: [
      { author: 'Микола', rating: 5, text: 'Не колеться, добре відновлює форму після розпакування.' }
    ]
  }
];
