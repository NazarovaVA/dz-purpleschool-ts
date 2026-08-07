enum Gender {
	Male = 'male',
	Female = 'female'
}

enum EyeColor {
	Green = 'Green',
	Red = 'Red',
	Hazel = 'Hazel',
	Amber = 'Amber',
	Blue = 'Blue',
	Brown = 'Brown',
	Violet = 'Violet',
	Gray = 'Gray'
}

enum ColorHair {
	Green = 'Green',
	Red = 'Red',
	Blue = 'Blue',
	Brown = 'Brown',
	White = 'White',
	Blonde = 'Blonde',
	Purple = 'Purple',
	Black = 'Black'
}

enum TypeHair {
	Curly = 'Curly',
	Straight = 'Straight',
	Wavy = 'Wavy',
	Kinky = 'Kinky'
}

enum Currency {
	GBP = 'GBP',
	USD = 'USD',
	EUR = 'EUR',
	CAD = 'CAD',
	NZD = 'NZD',
	PKR = 'PKR',
	CNY = 'CNY'
}

enum Coin {
	Bitcoin = 'Bitcoin'
}

enum CardType {
	DinersClubInternational = 'Diners Club International',
	JCB = 'JCB',
	Discover = 'Discover',
	Mastercard = 'Mastercard',
	AmericanExpress = 'American Express',
	UnionPay = 'UnionPay',
	Visa = 'Visa'
}

enum Role {
	Admin = 'admin',
	Moderator = 'moderator',
	User = 'user'
}

enum BloodGroup {
	Ominus = 'O-',
	Bplus = 'B+',
	ABplus = 'AB+',
	ABminus = 'AB-',
	Aminus = 'A-',
	Bminus = 'B-',
	Oplus = 'O+',
	Aplus = 'A+'
}

interface Coordinates {
	lat: number;
	lng: number;
}

interface Address {
	address: string;
	city: string;
	coordinates: Coordinates;
	country: string;
	postalCode: string;
	state: string;
	stateCode: string;
}

interface Company extends Address {
	department: string;
	name: string;
	title: string;
}

interface Bank {
	cardExpire: string;
	cardNumber: string;
	cardType: CardType;
	currency: Currency;
	iban: string;
}

interface Hair {
	color: ColorHair;
	type: TypeHair;
}

interface Crypto {
	coin: Coin;
	network: string;
	wallet: string;
}

interface User {
	address: Address;
	age: number;
	bank: Bank;
	birthDate: string;
	bloodGroup: BloodGroup;
	company: Company;
	crypto: Crypto;
	ein: string;
	email: string;
	eyeColor: EyeColor;
	firstName: string;
	gender: Gender;
	hair: Hair;
	height: number;
	id: number;
	image: string;
	ip: string;
	lastName: string;
	macAddress: string;
	maidenName: string;
	password: string;
	phone: string;
	role: Role;
	ssn: string;
	university: string;
	userAgent: string;
	username: string;
	weight: number;
}

async function getUsers(): Promise<unknown> {
  try {
    const res = await fetch('https://dummyjson.com/users');
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    return res.json();
  } catch (error) {
    // сужение типа
    if (error instanceof Error) {
      console.error('Failed to fetch users:', error.message);
    } else {
      console.error('An unknown error occurred');
    }
    return null; // или вернуть пустой объект/массив
  }
}

async function loadUsers(): Promise<void> {
  try {
    // 1. Получаем необработанный ответ (тип unknown)
    const raw = await getUsers();

    // 2. Проверяем, что ответ — это объект и содержит поле `users`
    if (raw && typeof raw === 'object' && 'users' in raw) {
      // 3. Безопасное приведение к ожидаемой структуре
      const data = raw as { users: User[] };
      
      // 4. Выводим массив пользователей в консоль
      console.log(data.users);
    } else {
      // 5. Если структура не соответствует ожидаемой — логируем предупреждение
      console.warn('Неожиданный формат ответа:', raw);
    }
  } catch (error) {
    // 6. Обработка ошибок с сужением типа unknown
    if (error instanceof Error) {
      console.error('Ошибка загрузки пользователей:', error.message);
    } else {
      console.error('Произошла неизвестная ошибка при загрузке пользователей');
    }
  }
}

loadUsers();