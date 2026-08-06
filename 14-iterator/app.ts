interface IObj {
    id: number;
    date: string;
    title: string;
}

enum Param {
    id = 'id',
    date = 'date'
}

enum Direction {
    up = 'up',
    down = 'down'
}

class Obj implements IObj {
    constructor(public id: number, public date: string, public title: string) {}
}

class ObjList {
    private objects: Obj[] = [];

    public addObject(obj: IObj): void {
        this.objects.push(obj);
    }

    public getObjects(): Obj[] {
        return this.objects;
    }

    public count(): number {
        return this.objects.length;
    }

    // Единственный метод для получения итератора
    public getIterator(param: Param, dir: Direction): IIterator<Obj> {
        let baseComparator: (a: Obj, b: Obj) => number;
        if (param === Param.id) {
            baseComparator = (a, b) => a.id - b.id;
        } else { // date
            baseComparator = (a, b) => {
                const timeA = new Date(a.date).getTime();
                const timeB = new Date(b.date).getTime();
                return timeA - timeB;
            };
        }

        // Если направление down, инвертируем
        const comparator = dir === Direction.up ? baseComparator : (a: Obj, b: Obj) => -baseComparator(a, b);
        return new ObjIterator(this, comparator);
    }
}

// Интерфейс итератора
interface IIterator<T> {
    current(): T | undefined;
    next(): T | undefined;
    prev(): T | undefined;
    index(): number;
}

// Единый класс итератора
class ObjIterator implements IIterator<Obj> {
    private sortedObjects: Obj[];
    private position: number = 0;

    constructor(objList: ObjList, comparator: (a: Obj, b: Obj) => number) {
        this.sortedObjects = [...objList.getObjects()];
        this.sortedObjects.sort(comparator);
    }

    current(): Obj | undefined {
        if (this.position < 0 || this.position >= this.sortedObjects.length) return undefined;
        return this.sortedObjects[this.position];
    }

    next(): Obj | undefined {
        if (this.position + 1 >= this.sortedObjects.length) return undefined;
        this.position++;
        return this.sortedObjects[this.position];
    }

    prev(): Obj | undefined {
        if (this.position - 1 < 0) return undefined;
        this.position--;
        return this.sortedObjects[this.position];
    }

    index(): number {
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