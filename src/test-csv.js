import { csvToObject } from './utils/csvToObject.js';

console.log('=== Testing csvToObject function ===\n');

// Sample CSV data with Ukrainian cities
const csvData = `# Ukrainian cities CSV
10.5,20.3,Kyiv,2800000
49.8,24.0,Lviv,721000
47.9,35.0,Dnipro,976000
46.5,30.7,Odesa,1010000
48.0,37.8,Donetsk,929000
50.4,30.5,Kharkiv,1441000
49.2,28.5,Vinnytsia,372000
48.5,32.3,Zaporizhzhia,750000
49.6,34.6,Poltava,283000
48.3,38.0,Luhansk,399000
50.9,34.8,Sumy,265000
48.4,35.0,Kryvyi Rih,612000
# End of data`;

console.log('1. Creating city replacement function from CSV data...');
const replaceCities = csvToObject(csvData);

console.log('\n2. Testing text replacement:');
const testText1 = 'Kyiv is the capital of Ukraine.';
console.log('   Original:', testText1);
console.log('   Replaced:', replaceCities(testText1));

const testText2 = 'Lviv and Odesa are beautiful cities.';
console.log('\n   Original:', testText2);
console.log('   Replaced:', replaceCities(testText2));

const testText3 = 'Kharkiv is a major industrial center.';
console.log('\n   Original:', testText3);
console.log('   Replaced:', replaceCities(testText3));

console.log('\n3. Testing with text containing multiple cities:');
const testText4 = 'The largest cities in Ukraine are Kyiv, Kharkiv, and Odesa.';
console.log('   Original:', testText4);
console.log('   Replaced:', replaceCities(testText4));

console.log('\n=== All tests completed ===');

