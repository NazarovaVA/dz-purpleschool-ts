"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let a = { a: 5, b: '' };
let b = { a: 10, c: true };
function difference(a, b) {
    const res = {};
    for (const key of Object.keys(a)) {
        if (!(key in b)) {
            const k = key;
            res[k] = a[k];
        }
    }
    return res;
}
let v0 = difference(a, b);
console.log(v0);
//# sourceMappingURL=app.js.map