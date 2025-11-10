import { DEFAULT_SIZES } from '../constants/product.js';
import { AbstractProduct } from './AbstractProduct.js';

/**
 * Clothes constructor.
 * Stores properties specific to apparel.
 * @constructor
 */
export function Clothes(
  id,
  name,
  description,
  price,
  brand,
  sizes,
  activeSize,
  quantity,
  date,
  reviews,
  images,
  type,
  material,
  color
) {
  AbstractProduct.call(this, id, name, description, price, brand, quantity, date, reviews, images);

  this.type = type || 'clothes';
  this.material = material || '';
  this.color = color || '';
  this.sizes = Array.isArray(sizes) && sizes.length ? sizes.slice() : DEFAULT_SIZES.slice();
  this.activeSize = activeSize || this.sizes[0] || 'M';
}

Clothes.prototype = Object.create(AbstractProduct.prototype);
Clothes.prototype.constructor = Clothes;

Object.assign(Clothes.prototype, {
  getType() {
    return this.type;
  },
  setType(type) {
    this.type = type;
  },
  getMaterial() {
    return this.material;
  },
  setMaterial(material) {
    this.material = material;
  },
  getColor() {
    return this.color;
  },
  setColor(color) {
    this.color = color;
  },
  getSizes() {
    return Array.isArray(this.sizes) ? this.sizes.slice() : [];
  },
  setSizes(sizes) {
    if (Array.isArray(sizes)) {
      this.sizes = sizes.slice();
      if (!this.sizes.includes(this.activeSize)) {
        this.activeSize = this.sizes[0] || null;
      }
    }
  },
  getActiveSize() {
    return this.activeSize;
  },
  setActiveSize(activeSize) {
    if (this.sizes?.includes(activeSize)) {
      this.activeSize = activeSize;
    }
  },
  addSize(size) {
    if (!this.sizes) this.sizes = [];
    if (DEFAULT_SIZES.includes(size) && !this.sizes.includes(size)) {
      this.sizes.push(size);
    }
    return this.sizes;
  },
  deleteSize(key) {
    if (!this.sizes?.length) return this.sizes;
    if (typeof key === 'number') {
      if (key >= 0 && key < this.sizes.length) {
        this.sizes.splice(key, 1);
      }
      return this.sizes;
    }
    this.sizes = this.sizes.filter((size) => size !== key);
    if (!this.sizes.includes(this.activeSize)) {
      this.activeSize = this.sizes[0] || null;
    }
    return this.sizes;
  },
});


