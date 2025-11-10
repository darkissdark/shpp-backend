import { Clothes, Electronics } from './models/Product.js';
import { Review } from './models/Review.js';
import { searchProducts } from './utils/search.js';
import { sortProducts } from './utils/sort.js';

console.log('=== Тестування класів продуктів (Clothes та Electronics) ===\n');

// Prepare test data
const date1 = new Date('2024-01-15 10:00:00');
const review1 = new Review('rev1', 'Іван', new Date('2024-01-20'), 'Чудовий товар!', {
  service: 5,
  price: 4,
  value: 5,
  quality: 5,
});
const review2 = new Review('rev2', 'Марія', new Date('2024-01-25'), 'Добре, але дорого', {
  service: 4,
  price: 3,
  value: 4,
  quality: 4,
});

// Create a Clothes product
const clothes1 = new Clothes(
  'prod1',
  'Футболка класична',
  'Зручна футболка з бавовни',
  299.99,
  'BrandX',
  ['S', 'M', 'L'],
  'M',
  10,
  date1,
  [review1, review2],
  ['image1.jpg', 'image2.jpg'],
  't-shirt',
  'Бавовна',
  'Білий'
);

console.log('1. Створено одяг:');
console.log('   ID:', clothes1.getId());
console.log('   Назва:', clothes1.getName());
console.log('   Тип:', clothes1.getType());
console.log('   Матеріал:', clothes1.getMaterial());
console.log('   Колір:', clothes1.getColor());
console.log('   Ціна:', clothes1.getPrice());
console.log('   Розміри:', clothes1.getSizes());
console.log('   Активний розмір:', clothes1.getActiveSize());
console.log('   Кількість:', clothes1.getQuantity());

console.log('\n2. Повна інформація про продукт:');
console.log(clothes1.getFullInformation());

console.log('\n3. Універсальний access (getter/setter):');
console.log('   Поточний бренд:', clothes1.access('brand'));
clothes1.access('brand', 'BrandX Pro');
console.log('   Оновлений бренд:', clothes1.getBrand());

console.log('\n4. Тестування getReviewByID:');
const foundReview = clothes1.getReviewByID('rev1');
console.log('   Знайдено відгук:', foundReview?.getComment() ?? 'не знайдено');

console.log('\n5. Тестування getImage:');
console.log('   Перше зображення (без параметра):', clothes1.getImage());
console.log('   Зображення за індексом 1:', clothes1.getImage(1));
console.log('   Зображення за рядком:', clothes1.getImage('image2.jpg'));

console.log('\n6. Тестування addSize:');
console.log('   До додавання:', clothes1.getSizes());
clothes1.addSize('XL');
console.log('   Після додавання XL:', clothes1.getSizes());

console.log('\n7. Тестування deleteSize:');
console.log('   До видалення:', clothes1.getSizes());
clothes1.deleteSize('S');
console.log('   Після видалення S:', clothes1.getSizes());

console.log('\n8. Тестування addReview:');
const review3 = new Review('rev3', 'Петро', new Date(), 'Середнє', {
  service: 3,
  price: 3,
  value: 3,
  quality: 3,
});
console.log('   Кількість відгуків до додавання:', clothes1.getReviews().length);
clothes1.addReview(review3);
console.log('   Кількість відгуків після додавання:', clothes1.getReviews().length);

console.log('\n9. Тестування deleteReview:');
console.log('   Кількість відгуків до видалення:', clothes1.getReviews().length);
clothes1.deleteReview('rev2');
console.log('   Кількість відгуків після видалення rev2:', clothes1.getReviews().length);

console.log('\n10. Тестування getAverageRating:');
const avgRating = clothes1.getAverageRating();
console.log('   Середній рейтинг:', avgRating);

console.log('\n11. Тестування getPriceForQuantity:');
console.log('   Вартість за 3 одиниці:', clothes1.getPriceForQuantity(3));

console.log('\n=== Тестування класу Electronics ===\n');

const electronics1 = new Electronics(
  'prod4',
  'Пилосос TurboClean',
  'Потужний пилосос для дому',
  4999.99,
  'CleanHome',
  4,
  new Date('2024-02-10'),
  [],
  ['vacuum.jpg'],
  'vacuum',
  24,
  1800
);

console.log('1. Створено електроніку:');
console.log('   ID:', electronics1.getId());
console.log('   Назва:', electronics1.getName());
console.log('   Тип:', electronics1.getType());
console.log('   Гарантія (міс.):', electronics1.getWarranty());
console.log('   Потужність (Вт):', electronics1.getPower());
console.log('   Ціна:', electronics1.getPrice());

console.log('\n2. Оновимо гарантію через сеттер:');
electronics1.setWarranty(36);
console.log('   Нова гарантія:', electronics1.getWarranty());

console.log('\n3. Використаємо access для зміни кількості:');
console.log('   Поточна кількість:', electronics1.getQuantity());
electronics1.access('quantity', 7);
console.log('   Оновлена кількість:', electronics1.getQuantity());

console.log('\n=== Тестування функції searchProducts ===\n');

const clothes2 = new Clothes(
  'prod2',
  'Футболка спортивна',
  'Дихаюча футболка для занять спортом',
  599.99,
  'BrandY',
  ['M', 'L'],
  'M',
  5,
  new Date(),
  [],
  ['sport-shirt.jpg'],
  't-shirt',
  'Поліестер',
  'Червоний'
);

const clothes3 = new Clothes(
  'prod3',
  'Штани',
  'Зручні штани для спорту',
  799.99,
  'BrandZ',
  ['M', 'L', 'XL'],
  'L',
  8,
  new Date(),
  [],
  ['pants.jpg'],
  'pants',
  'Бавовна',
  'Чорний'
);

const products = [clothes1, clothes2, clothes3, electronics1];

console.log('1. Пошук "футб":');
const search1 = searchProducts(products, 'футб');
console.log('   Знайдено:', search1.length, 'продуктів');
search1.forEach((p) => console.log('   -', p.getName()));

console.log('\n2. Пошук "футб*" (wildcard):');
const search2 = searchProducts(products, 'футб*');
console.log('   Знайдено:', search2.length, 'продуктів');
search2.forEach((p) => console.log('   -', p.getName()));

console.log('\n3. Пошук "штани":');
const search3 = searchProducts(products, 'штани');
console.log('   Знайдено:', search3.length, 'продуктів');
search3.forEach((p) => console.log('   -', p.getName()));

console.log('\n=== Тестування функції sortProducts ===\n');

console.log('1. Сортування за ID:');
const sortedById = sortProducts(products, 'id');
sortedById.forEach((p) => console.log('   -', p.getId(), '-', p.getName()));

console.log('\n2. Сортування за назвою:');
const sortedByName = sortProducts(products, 'name');
sortedByName.forEach((p) => console.log('   -', p.getName()));

console.log('\n3. Сортування за ціною:');
const sortedByPrice = sortProducts(products, 'price');
sortedByPrice.forEach((p) => console.log('   -', p.getName(), '-', p.getPrice(), 'грн'));


console.log('\n4. Форматована вартість електроніки за 2 одиниці:', electronics1.getPriceForQuantity(2));

console.log('\n=== Всі тести завершено ===');
