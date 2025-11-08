const Validator = require('./utils/validator');

console.log('=== Тестування Validator ===\n');

console.log('1. Тестування validateEmail():');
console.log('   Валідні:');
console.log('   "fi@secondpart.end":', Validator.validateEmail('fi@secondpart.end'));
console.log('   "first-part@.se=cond%p.art.end":', Validator.validateEmail('first-part@.se=cond%p.art.end'));
console.log('   "first.part@se=cond%part.r":', Validator.validateEmail('first.part@se=cond%part.r'));

console.log('\n   Невалідні:');
console.log('   "f@secondart.end":', Validator.validateEmail('f@secondart.end'));
console.log('   "first-part@.se=cond@part.end":', Validator.validateEmail('first-part@.se=cond@part.end'));
console.log('   "-firstpart@.se=cond%.enddeded":', Validator.validateEmail('-firstpart@.se=cond%.enddeded'));
console.log('   "firs_tpart@.se.en":', Validator.validateEmail('firs_tpart@.se.en'));
console.log('   "firstpart@.se.enddeded":', Validator.validateEmail('firstpart@.se.enddeded'));

console.log('\n2. Тестування validatePhone():');
console.log('   Валідні:');
console.log('   "+38 (099) 567 8901":', Validator.validatePhone('+38 (099) 567 8901'));
console.log('   "+38 099 5 6 7 8 9  01":', Validator.validatePhone('+38 099 5 6 7 8 9  01'));
console.log('   "(09-9) 567-890-1":', Validator.validatePhone('(09-9) 567-890-1'));
console.log('   "--  (099) 567 890-1":', Validator.validatePhone('--  (099) 567 890-1'));

console.log('\n   Невалідні:');
console.log('   "+38 (099) 567 8901 0":', Validator.validatePhone('+38 (099) 567 8901 0'));
console.log('   "+38 099 a0000000":', Validator.validatePhone('+38 099 a0000000'));
console.log('   "+38 (0989) 567 8901":', Validator.validatePhone('+38 (0989) 567 8901'));
console.log('   "+48 (0989) 567 8901":', Validator.validatePhone('+48 (0989) 567 8901'));

console.log('\n3. Тестування validatePassword():');
console.log('   Валідні:');
console.log('   "C00l_Pass":', Validator.validatePassword('C00l_Pass'));
console.log('   "SupperPas1":', Validator.validatePassword('SupperPas1'));

console.log('\n   Невалідні:');
console.log('   "Cool_pass":', Validator.validatePassword('Cool_pass'));
console.log('   "C00l":', Validator.validatePassword('C00l'));
