/**
 * @constructor
 * @param {string} id
 * @param {string} author
 * @param {Date} [date]
 * @param {string} comment
 * @param {{service?: number, price?: number, value?: number, quality?: number}} [rating]
 */
export function Review(id, author, date, comment, rating) {
  this.id = id; // String
  this.author = author; // String
  this.date = date instanceof Date ? date : new Date(); // Date
  this.comment = comment; // String
  this.rating = rating || {}; // Object
}

Object.assign(Review.prototype, {
  getId() {
    return this.id;
  },
  getAuthor() {
    return this.author;
  },
  getDate() {
    return this.date;
  },
  getComment() {
    return this.comment;
  },
  getRating() {
    return this.rating;
  },
  setId(id) {
    this.id = id;
  },
  setAuthor(author) {
    this.author = author;
  },
  setDate(date) {
    if (date instanceof Date) {
      this.date = date;
    }
  },
  setComment(comment) {
    this.comment = comment;
  },
  setRating(rating) {
    if (rating && typeof rating === 'object') {
      this.rating = rating;
    }
  },
});
