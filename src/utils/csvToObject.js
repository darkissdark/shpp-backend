/**
 * Pluralizes Ukrainian words based on count
 * @param {number} count - The count to pluralize
 * @param {string[]} forms - Array of three forms: [one, few, many]
 * @returns {string} - Formatted string with count and correct form
 */
function pluralizeUkrainian(count, [one, few, many]) {
  let plural = many;
  const mod10 = count % 10;
  const mod100 = count % 100;

  if (mod10 === 1 && mod100 !== 11) plural = one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) plural = few;

  return `${count} ${plural}`;
}

/**
 * Parses CSV data and returns a function that replaces city names in text
 * with detailed information about the cities (rank and population)
 * 
 * Processes CSV data by:
 * - Filtering empty rows and comments (lines starting with #)
 * - Parsing CSV fields (x, y, name, population)
 * - Removing duplicates by city name
 * - Sorting by population (descending)
 * - Taking top 10 cities
 * - Creating a lookup object with population and rank
 * 
 * @param {string} data - CSV data as string
 * @returns {Function} - Function that takes text and replaces city names with detailed info
 * @example
 * const csvData = "10,20,Kyiv,2800000\n...";
 * const replaceCities = csvToObject(csvData);
 * const result = replaceCities("Kyiv is a beautiful city");
 * // Returns: "Kyiv (1 місце в ТОП-10 найбільших міст України, населення: 2800000 людей) is a beautiful city"
 */
export function csvToObject(data) {
  const csvInput = data
    .split('\n')
    .filter((row) => row.trim() !== '' && !row.startsWith('#'))
    .map((row) => {
      const fields = row.split(',').filter((field) => field.trim() !== '');
      return {
        x: fields[0],
        y: fields[1],
        name: fields[2],
        population: fields[3],
      };
    })
    .reduce((acc, item) => {
      if (!acc.some((city) => city.name === item.name)) {
        acc.push(item);
      }
      return acc;
    }, [])
    .sort((a, b) => b.population - a.population)
    .slice(0, 10)
    .reduce((acc, item, index) => {
      acc[item.name] = { population: +item.population, rank: 1 + index };
      return acc;
    }, {});

  return function (text) {
    let result = text;
    for (const cityName in csvInput) {
      const { population, rank } = csvInput[cityName];
      const additionalText = `${cityName} (${rank} місце в ТОП-10 найбільших міст України, населення: ${pluralizeUkrainian(
        population,
        ['людина', 'людини', 'людей']
      )})`;
      result = result.replace(cityName, additionalText);
    }
    return result;
  };
}

