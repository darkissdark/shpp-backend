import { computeAverageRating } from '../utils/ratings.js';

/**
 * Abstract product constructor.
 * Does not allow direct instantiation.
 * Provides shared properties and methods for descendants.
 * @constructor
 */
export function AbstractProduct(
  id,
  name,
  description,
  price,
  brand,
  quantity,
  date,
  reviews,
  images
) {
  if (new.target === AbstractProduct) {
    throw new TypeError('Cannot instantiate AbstractProduct directly');
  }

  this.id = id;
  this.name = name;
  this.description = description;
  this.price = typeof price === 'number' ? price : 0;
  this.brand = brand;
  this.quantity = typeof quantity === 'number' && quantity >= 0 ? quantity : 0;
  this.date = date instanceof Date ? date : new Date();
  this.reviews = Array.isArray(reviews) ? reviews.slice() : [];
  this.images = Array.isArray(images) ? images.slice() : [];
}

Object.assign(AbstractProduct.prototype, {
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
    if (typeof price === 'number' && Number.isFinite(price) && price >= 0) {
      this.price = price;
    }
  },
  getBrand() {
    return this.brand;
  },
  setBrand(brand) {
    this.brand = brand;
  },
  getQuantity() {
    return this.quantity;
  },
  setQuantity(quantity) {
    if (typeof quantity === 'number' && Number.isFinite(quantity) && quantity >= 0) {
      this.quantity = quantity;
    }
  },
  getDate() {
    return this.date;
  },
  setDate(date) {
    if (date instanceof Date) {
      this.date = date;
    }
  },
  getReviews() {
    return Array.isArray(this.reviews) ? this.reviews.slice() : [];
  },
  setReviews(reviews) {
    this.reviews = Array.isArray(reviews) ? reviews.slice() : [];
  },
  getImages() {
    return Array.isArray(this.images) ? this.images.slice() : [];
  },
  setImages(images) {
    this.images = Array.isArray(images) ? images.slice() : [];
  },
  /**
   * Universal getter/setter for any property.
   * @param {string} property
   * @param {*} [value]
   * @returns {*}
   */
  access(property, value) {
    if (typeof property !== 'string' || !property) return undefined;
    if (arguments.length === 1) {
      return this[property];
    }
    this[property] = value;
    return this[property];
  },
  /**
   * Returns a string with all product information.
   * @returns {string}
   */
  getFullInformation() {
    const entries = [];
    for (const key of Object.keys(this)) {
      const value = this[key];
      if (typeof value === 'function') continue;
      if (value instanceof Date) {
        entries.push(`${key}: ${value.toISOString()}`);
        continue;
      }
      if (Array.isArray(value)) {
        entries.push(`${key}: ${JSON.stringify(value)}`);
        continue;
      }
      if (value && typeof value === 'object') {
        entries.push(`${key}: ${JSON.stringify(value)}`);
        continue;
      }
      entries.push(`${key}: ${value}`);
    }
    return entries.join('\n');
  },
  /**
   * Returns formatted price for the provided quantity.
   * @param {number} quantity
   * @returns {string}
   */
  getPriceForQuantity(quantity) {
    const amount = typeof quantity === 'number' && Number.isFinite(quantity) ? quantity : 0;
    const total = Math.max(0, amount) * this.price;
    return `$${total.toFixed(2)}`;
  },
  /**
   * Finds a review by its identifier.
   * @param {string} reviewId
   * @returns {Object|undefined}
   */
  getReviewByID(reviewId) {
    return this.reviews?.find((review) => review?.id === reviewId);
  },
  /**
   * Returns an image by index or by name.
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
   * Adds a review.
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
   * Removes a review by identifier.
   * @param {string} reviewId
   * @returns {Array<Object>}
   */
  deleteReview(reviewId) {
    this.reviews = this.reviews?.filter((review) => review?.id !== reviewId) ?? [];
    return this.reviews;
  },
  /**
   * Calculates the average rating for the product.
   * @returns {number}
   */
  getAverageRating() {
    if (!this.reviews?.length) return 0;
    const ratingObjects = this.reviews
      .map((review) => review?.rating)
      .filter((rating) => rating && typeof rating === 'object');
    return computeAverageRating(ratingObjects);
  },
});


