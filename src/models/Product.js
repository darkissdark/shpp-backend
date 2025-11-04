import { DEFAULT_SIZES } from '../constants/product.js';
import { computeAverageRating } from '../utils/ratings.js';

/**
 * Constructor function for creating Product objects
 * @param {string} id - Unique product key
 * @param {string} name - Product name
 * @param {string} description - Short description
 * @param {number} price - Product price
 * @param {string} brand - Product brand
 * @param {Array<string>} sizes - Array of sizes ['XS', 'S', 'M', 'L', 'XL', 'XXL']
 * @param {string} activeSize - Currently selected size
 * @param {number} quantity - Quantity in stock
 * @param {Date} date - Creation date
 * @param {Array<Object>} reviews - Product reviews
 * @param {Array<string>} images - Image URLs
 */
export function Product(id, name, description, price, brand, sizes, activeSize, quantity, date, reviews, images) {
  this.id = id;
  this.name = name;
  this.description = description;
  this.price = price;
  this.brand = brand;
  this.sizes = Array.isArray(sizes) ? sizes.slice() : DEFAULT_SIZES.slice();
  this.activeSize = activeSize || 'M';
  this.quantity = typeof quantity === 'number' ? quantity : 0;
  this.date = date instanceof Date ? date : new Date();
  this.reviews = Array.isArray(reviews) ? reviews.slice() : [];
  this.images = Array.isArray(images) ? images.slice() : [];
}

Object.assign(Product.prototype, {
  getId() {
    return this.id;
  },
  setId(id) {
    this.id = id;
  },
  getName() {
    return this.name;
  },
  setName(name) {
    this.name = name;
  },
  getDescription() {
    return this.description;
  },
  setDescription(description) {
    this.description = description;
  },
  getPrice() {
    return this.price;
  },
  setPrice(price) {
    this.price = price;
  },
  getBrand() {
    return this.brand;
  },
  setBrand(brand) {
    this.brand = brand;
  },
  getSizes() {
    return this.sizes;
  },
  setSizes(sizes) {
    this.sizes = Array.isArray(sizes) ? sizes.slice() : [];
  },
  getActiveSize() {
    return this.activeSize;
  },
  setActiveSize(activeSize) {
    this.activeSize = activeSize;
  },
  getQuantity() {
    return this.quantity;
  },
  setQuantity(quantity) {
    if (typeof quantity === 'number' && quantity >= 0) {
      this.quantity = quantity;
    }
  },
  getDate() {
    return this.date;
  },
  setDate(date) {
    this.date = date instanceof Date ? date : this.date;
  },
  getReviews() {
    return this.reviews;
  },
  setReviews(reviews) {
    this.reviews = Array.isArray(reviews) ? reviews.slice() : [];
  },
  getImages() {
    return this.images;
  },
  setImages(images) {
    this.images = Array.isArray(images) ? images.slice() : [];
  },
});

Object.assign(Product.prototype, {
  /**
   * Find review by its ID
   * @param {string} reviewId
   * @returns {Object|undefined}
   */
  getReviewByID(reviewId) {
    return this.reviews?.find((review) => review?.id === reviewId);
  },

  /**
   * Get image by index or name
   * @param {number|string} param
   * @returns {string|undefined}
   */
  getImage(param) {
    if (!this.images?.length) return undefined;
    if (typeof param === 'number') return this.images[param];
    if (typeof param === 'string') return this.images.find((img) => img === param) ?? this.images[0];
    return this.images[0];
  },

  /**
   * Add a new size if it exists in DEFAULT_SIZES and is not already present
   * @param {string} size
   * @returns {Array<string>}
   */
  addSize(size) {
    if (!this.sizes) this.sizes = [];
    if (DEFAULT_SIZES.includes(size) && !this.sizes.includes(size)) {
      this.sizes.push(size);
    }
    return this.sizes;
  },

  /**
   * Delete size by value or index
   * @param {number|string} key
   * @returns {Array<string>}
   */
  deleteSize(key) {
    if (!this.sizes?.length) return this.sizes;
    if (typeof key === 'number') {
      if (key >= 0 && key < this.sizes.length) this.sizes.splice(key, 1);
      return this.sizes;
    }
    this.sizes = this.sizes.filter((size) => size !== key);
    return this.sizes;
  },

  /**
   * Add review to the product
   * @param {Object} review
   * @returns {Array<Object>}
   */
  addReview(review) {
    if (review && typeof review === 'object') {
      this.reviews = this.reviews || [];
      this.reviews.push(review);
    }
    return this.reviews;
  },

  /**
   * Delete review by ID
   * @param {string} reviewId
   * @returns {Array<Object>}
   */
  deleteReview(reviewId) {
    this.reviews = this.reviews?.filter((review) => review?.id !== reviewId) ?? [];
    return this.reviews;
  },

  /**
   * Calculate average rating based on review ratings
   * @returns {number}
   */
  getAverageRating() {
    if (!this.reviews?.length) return 0;
    const ratingObjects = this.reviews.map((review) => review?.rating).filter(Boolean);
    return computeAverageRating(ratingObjects);
  },
});
