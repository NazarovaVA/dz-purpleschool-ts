import sortBy = require('sort-by');

// Определим тип данных, которые будем сортировать
interface User {
    name: string;
    age: number;
    address: {
        city: string;
        zip?: number;
    };
}

// Исходный массив
const users: User[] = [
    { name: 'Alice', age: 30, address: { city: 'New York' } },
    { name: 'bob', age: 25, address: { city: 'london' } },
    { name: 'Charlie', age: 35, address: { city: 'Paris' } },
    { name: 'alice', age: 28, address: { city: 'New York' } },
];

// Сортировка по одному свойству (возраст по возрастанию)
const byAge = sortBy<User>('age');
const sortedByAge = [...users].sort(byAge);
console.log('По возрасту:', sortedByAge.map(u => `${u.name} (${u.age})`));
