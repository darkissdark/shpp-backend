import { AbstractProduct } from './AbstractProduct.js';

/**
 * Electronics constructor.
 * @constructor
 */
export function Electronics(
  id,
  name,
  description,
  price,
  brand,
  quantity,
  date,
  reviews,
  images,
  type,
  warranty,
  power
) {
  AbstractProduct.call(this, id, name, description, price, brand, quantity, date, reviews, images);

  this.type = type || 'electronics';
  this.warranty = typeof warranty === 'number' && warranty >= 0 ? warranty : 0;
  this.power = typeof power === 'number' && power >= 0 ? power : 0;
}

Electronics.prototype = Object.create(AbstractProduct.prototype);
Electronics.prototype.constructor = Electronics;

Object.assign(Electronics.prototype, {
  getType() {
    return this.type;
  },
  setType(type) {
    this.type = type;
  },
  getWarranty() {
    return this.warranty;
  },
  setWarranty(warranty) {
    if (typeof warranty === 'number' && warranty >= 0) {
      this.warranty = warranty;
    }
  },
  getPower() {
    return this.power;
  },
  setPower(power) {
    if (typeof power === 'number' && power >= 0) {
      this.power = power;
    }
  },
});


