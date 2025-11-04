import { Product } from './models/Product.js';
import { Review } from './models/Review.js';
import { searchProducts } from './utils/search.js';
import { sortProducts } from './utils/sort.js';

console.log('=== Тестування функції-конструктора Product ===\n');

// Створюємо тестові дані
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

// Створюємо продукт
const product1 = new Product(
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
  ['image1.jpg', 'image2.jpg']
);

console.log('1. Створено продукт:');
console.log('   ID:', product1.getId());
console.log('   Назва:', product1.getName());
console.log('   Ціна:', product1.getPrice());
console.log('   Розміри:', product1.getSizes());
console.log('   Активний розмір:', product1.getActiveSize());
console.log('   Кількість:', product1.getQuantity());

console.log('\n2. Тестування getReviewByID:');
const foundReview = product1.getReviewByID('rev1');
console.log('   Знайдено відгук:', foundReview?.getComment() ?? 'не знайдено');

console.log('\n3. Тестування getImage:');
console.log('   Перше зображення (без параметра):', product1.getImage());
console.log('   Зображення за індексом 1:', product1.getImage(1));
console.log('   Зображення за рядком:', product1.getImage('image2.jpg'));

console.log('\n4. Тестування addSize:');
console.log('   До додавання:', product1.getSizes());
product1.addSize('XL');
console.log('   Після додавання XL:', product1.getSizes());

console.log('\n5. Тестування deleteSize:');
console.log('   До видалення:', product1.getSizes());
product1.deleteSize('S');
console.log('   Після видалення S:', product1.getSizes());

console.log('\n6. Тестування addReview:');
const review3 = new Review('rev3', 'Петро', new Date(), 'Середнє', {
  service: 3,
  price: 3,
  value: 3,
  quality: 3,
});
console.log('   Кількість відгуків до додавання:', product1.getReviews().length);
product1.addReview(review3);
console.log('   Кількість відгуків після додавання:', product1.getReviews().length);

console.log('\n7. Тестування deleteReview:');
console.log('   Кількість відгуків до видалення:', product1.getReviews().length);
product1.deleteReview('rev2');
console.log('   Кількість відгуків після видалення rev2:', product1.getReviews().length);

console.log('\n8. Тестування getAverageRating:');
const avgRating = product1.getAverageRating();
console.log('   Середній рейтинг:', avgRating);

console.log('\n=== Тестування функції searchProducts ===\n');

const product2 = new Product(
  'prod2',
  'Футбол',
  "М'яч для футболу",
  599.99,
  'BrandY',
  ['M', 'L'],
  'M',
  5,
  new Date(),
  [],
  ['ball.jpg']
);

const product3 = new Product(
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
  ['pants.jpg']
);

const products = [product1, product2, product3];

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

console.log('1. Сортування за ID (за замовчуванням):');
const sortedById = sortProducts(products, 'id');
sortedById.forEach((p) => console.log('   -', p.getId(), '-', p.getName()));

console.log('\n2. Сортування за назвою:');
const sortedByName = sortProducts(products, 'name');
sortedByName.forEach((p) => console.log('   -', p.getName()));

console.log('\n3. Сортування за ціною:');
const sortedByPrice = sortProducts(products, 'price');
sortedByPrice.forEach((p) => console.log('   -', p.getName(), '-', p.getPrice(), 'грн'));

console.log('\n=== Всі тести завершено ===');
