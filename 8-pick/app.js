"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user = {
    name: "Vasiliy",
    age: 8,
    skills: ['typescript', 'javascript']
};
function pickObjectKeys(obj, keys) {
    const newObj = {};
    for (const [key, value] of Object.entries(obj)) {
        if (keys.includes(key)) {
            newObj[key] = value;
        }
    }
    return newObj;
}
const res = pickObjectKeys(user, ['age', 'skills']);
console.log(res);
/*
{
  age: 8,
  skills: ['typescript', 'javascript']
}
*/
//# sourceMappingURL=app.js.map