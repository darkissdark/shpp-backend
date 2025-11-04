/**
 * Case-insensitive substring search by name/description.
 * @param {Array<Object>} products
 * @param {string} search
 * @returns {Array<Object>}
 */
export function searchProducts(products, search) {
  if (!Array.isArray(products)) return [];
  if (!search || typeof search !== 'string') return products.slice();

  const query = search.trim().toLowerCase();
  if (!query) return products.slice();

  return products.filter((product) => {
    const name = product.getName() || '';
    const desc = product.getDescription() || '';
    return name.toLowerCase().includes(query) || desc.toLowerCase().includes(query);
  });
}
