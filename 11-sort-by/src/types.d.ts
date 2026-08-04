declare module 'sort-by' {
    // Тип компаратора: принимает два объекта, возвращает число
    type Comparator<T> = (a: T, b: T) => number;

    // Тип функции-преобразователя: получает имя свойства и его значение, возвращает новое значение для сравнения
    type Mapper<T> = (property: string, value: any) => any;

    // Основная функция sortBy с перегрузками
    function sortBy<T>(...properties: string[]): Comparator<T>;
    function sortBy<T>(mapper: Mapper<T>, ...properties: string[]): Comparator<T>;

    // В библиотеке используется CommonJS-экспорт, поэтому пишем export =
    export = sortBy;
}