/**
 * Sort products ascending by a rule (price, name, id).
 * @param {Array<Object>} products
 * @param {'price'|'name'|'id'} sortRule
 * @returns {Array<Object>}
 */
export function sortProducts(products, sortRule) {
  if (!Array.isArray(products)) return [];
  const rule = (sortRule || 'id').toLowerCase();
  const getter = (product) => {
    if (!product) return undefined;
    if (product[rule] !== undefined) return product[rule];
    const methodName = 'get' + rule.charAt(0).toUpperCase() + rule.slice(1);
    if (typeof product[methodName] === 'function') return product[methodName]();
    return undefined;
  };
  const copy = products.slice();
  copy.sort((a, b) => {
    let va = getter(a);
    let vb = getter(b);
    if (rule === 'price') {
      va = parseFloat(va);
      vb = parseFloat(vb);
    }
    if (va === undefined && vb === undefined) return 0;
    if (va === undefined) return 1;
    if (vb === undefined) return -1;
    if (typeof va === 'string' && typeof vb === 'string') {
      return va.localeCompare(vb);
    }
    if (va < vb) return -1;
    if (va > vb) return 1;
    return 0;
  });
  return copy;
}
