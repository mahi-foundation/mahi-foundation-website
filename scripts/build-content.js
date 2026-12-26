const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = (p) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));
const content = read('data/content.json');
const testimonials = read('data/testimonials.json');
fs.writeFileSync(path.join(root, 'js/data.js'), '/* Generated from data/content.json by scripts/build-content.js. */\nwindow.MAHI_DATA = ' + JSON.stringify(content, null, 2) + ';\n');
fs.writeFileSync(path.join(root, 'js/testimonials-data.js'), '/* Generated from data/testimonials.json by scripts/build-content.js. */\nwindow.MAHI_TESTIMONIALS_SEED = ' + JSON.stringify(testimonials.testimonials || [], null, 2) + ';\n');
console.log('Generated website content JavaScript from CMS JSON.');
