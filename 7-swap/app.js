"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const obj = {
    a: 1,
    b: 2
};
function swapKeysAndValues(obj) {
    const newObj = {};
    for (const [key, value] of Object.entries(obj)) {
        newObj[value] = key;
    }
    return newObj;
}
const res = swapKeysAndValues(obj);
console.log(res);
/*
{
  1: 'a',
  2: 'b'
}
*/ 
//# sourceMappingURL=app.js.map