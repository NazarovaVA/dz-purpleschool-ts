"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Param;
(function (Param) {
    Param["id"] = "id";
    Param["date"] = "date";
})(Param || (Param = {}));
var Direction;
(function (Direction) {
    Direction["up"] = "up";
    Direction["down"] = "down";
})(Direction || (Direction = {}));
class Obj {
    id;
    date;
    title;
    constructor(id, date, title) {
        this.id = id;
        this.date = date;
        this.title = title;
    }
}
class ObjList {
    objects = [];
    addObject(obj) {
        this.objects.push(obj);
    }
    getObjects() {
        return this.objects;
    }
    count() {
        return this.objects.length;
    }
    // Единственный метод для получения итератора
    getIterator(param, dir) {
        let baseComparator;
        if (param === Param.id) {
            baseComparator = (a, b) => a.id - b.id;
        }
        else { // date
            baseComparator = (a, b) => {
                const timeA = new Date(a.date).getTime();
                const timeB = new Date(b.date).getTime();
                return timeA - timeB;
            };
        }
        // Если направление down, инвертируем
        const comparator = dir === Direction.up ? baseComparator : (a, b) => -baseComparator(a, b);
        return new ObjIterator(this, comparator);
    }
}
// Единый класс итератора
class ObjIterator {
    sortedObjects;
    position = 0;
    constructor(objList, comparator) {
        this.sortedObjects = [...objList.getObjects()];
        this.sortedObjects.sort(comparator);
    }
    current() {
        if (this.position < 0 || this.position >= this.sortedObjects.length)
            return undefined;
        return this.sortedObjects[this.position];
    }
    next() {
        if (this.position + 1 >= this.sortedObjects.length)
            return undefined;
        this.position++;
        return this.sortedObjects[this.position];
    }
    prev() {
        if (this.position - 1 < 0)
            return undefined;
        this.position--;
        return this.sortedObjects[this.position];
    }
    index() {
        return this.position;
    }
}
const objList = new ObjList();
objList.addObject(new Obj(1, '11-11-2011', 'uwhsjsdskd'));
objList.addObject(new Obj(2, '11-11-2011', 'gxakdbafsag'));
objList.addObject(new Obj(2, '11-12-2011', '129uhsjkasa'));
objList.addObject(new Obj(3, '07-23-2021', 'dfghjkslkxjs'));
const iterator1 = objList.getIterator(Param.id, Direction.up);
console.log(iterator1.current());
console.log(iterator1.next());
console.log(iterator1.next());
console.log(iterator1.next());
console.log(iterator1.prev());
console.log(iterator1.index());
const iterator2 = objList.getIterator(Param.id, Direction.down);
console.log(iterator2.current());
console.log(iterator2.next());
console.log(iterator2.next());
console.log(iterator2.next());
console.log(iterator2.prev());
console.log(iterator2.index());
const iterator3 = objList.getIterator(Param.date, Direction.up);
console.log(iterator3.current());
console.log(iterator3.next());
console.log(iterator3.next());
console.log(iterator3.next());
console.log(iterator3.prev());
console.log(iterator3.index());
const iterator4 = objList.getIterator(Param.date, Direction.down);
console.log(iterator4.current());
console.log(iterator4.next());
console.log(iterator4.next());
console.log(iterator4.next());
console.log(iterator4.prev());
console.log(iterator4.index());
//# sourceMappingURL=app.js.map