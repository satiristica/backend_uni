const fs = require('fs');
fs.writeFileSync('practice.txt', 'First Line\nSecond line');


const data = fs.readFileSync('practice.txt', 'utf8');
console.log(data);


fs.appendFileSync('practice.txt', '\nThird line');


const newData = fs.readFileSync('practice.txt', 'utf8');
console.log('\n');
console.log(newData);


const lines = newData.split('\n');
const nonEmptyLines = lines.filter(lines => lines.trim() !== '');
console.log('\n');
console.log(nonEmptyLines.length);


try {
    fs.readFileSync('missing.txt', 'utf8');
} catch (error) {
    console.log('\n');
    console.log('Error code: ', error.code);
}
