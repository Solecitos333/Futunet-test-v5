global.window = {};
global.document = {};
global.mockDatabase = [];

const fs = require('fs');
const code = fs.readFileSync('proyecto_github_pages/js/supplier_inventory.js', 'utf8');
eval(code);

const { register, getMergedCatalog } = window.supplierInventory;

const mockData = {
  cecomsa: [
    { title: 'Laptop Lenovo ThinkPad', category: 'Laptop', price: '100', img: 'http://a.com/1.jpg', gallery: ['http://a.com/2.jpg'] },
    { title: 'Invalid Product' }
  ]
};

register('cecomsa', mockData.cecomsa);
const catalog = getMergedCatalog();

if (catalog.length !== 1 || catalog[0].title !== 'Laptop Lenovo ThinkPad') {
  console.error("Test failed: Catalog length or item title is incorrect");
  console.error(catalog);
  process.exit(1);
} else {
  console.log("Test passed!");
}
