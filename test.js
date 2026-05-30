global.window = {};
global.mockDatabase = [];
const fs = require('fs');
const script = fs.readFileSync('./proyecto_github_pages/js/supplier_inventory.js', 'utf8');
eval(script);

console.log(Object.keys(window.supplierInventory));
