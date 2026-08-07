"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
async function getUsers() {
    try {
        const res = await fetch('https://dummyjson.com/users');
        return res.json();
    }
    catch (error) {
        throw new Error("Oooopppppssss....");
    }
}
var Gender;
(function (Gender) {
    Gender["Male"] = "male";
    Gender["Female"] = "female";
})(Gender || (Gender = {}));
var EyeColor;
(function (EyeColor) {
    EyeColor["Green"] = "Green";
    EyeColor["Red"] = "Red";
    EyeColor["Hazel"] = "Hazel";
    EyeColor["Amber"] = "Amber";
    EyeColor["Blue"] = "Blue";
    EyeColor["Brown"] = "Brown";
    EyeColor["Violet"] = "Violet";
    EyeColor["Gray"] = "Gray";
})(EyeColor || (EyeColor = {}));
var ColorHair;
(function (ColorHair) {
    ColorHair["Green"] = "Green";
    ColorHair["Red"] = "Red";
    ColorHair["Hazel"] = "Hazel";
    ColorHair["Amber"] = "Amber";
    ColorHair["Blue"] = "Blue";
    ColorHair["Brown"] = "Brown";
    ColorHair["Violet"] = "Violet";
    ColorHair["Gray"] = "Gray";
    ColorHair["White"] = "White";
    ColorHair["Blonde"] = "Blonde";
    ColorHair["Purple"] = "Purple";
    ColorHair["Black"] = "Black";
})(ColorHair || (ColorHair = {}));
var TypeHair;
(function (TypeHair) {
    TypeHair["Curly"] = "Curly";
    TypeHair["Straight"] = "Straight";
    TypeHair["Wavy"] = "Wavy";
    TypeHair["Kinky"] = "Kinky";
})(TypeHair || (TypeHair = {}));
var Currency;
(function (Currency) {
    Currency["GBP"] = "GBP";
    Currency["USD"] = "USD";
    Currency["EUR"] = "EUR";
    Currency["CAD"] = "CAD";
    Currency["NZD"] = "NZD";
    Currency["PKR"] = "PKR";
    Currency["CNY"] = "CNY";
})(Currency || (Currency = {}));
var Coin;
(function (Coin) {
    Coin["Bitcoin"] = "Bitcoin";
})(Coin || (Coin = {}));
var CardType;
(function (CardType) {
    CardType["DinersClubInternational"] = "Diners Club International";
    CardType["JCB"] = "JCB";
    CardType["Discover"] = "Discover";
    CardType["Mastercard"] = "Mastercard";
    CardType["AmericanExpress"] = "American Express";
    CardType["UnionPay"] = "UnionPay";
    CardType["Visa"] = "Visa";
})(CardType || (CardType = {}));
var Role;
(function (Role) {
    Role["Admin"] = "admin";
    Role["Moderator"] = "moderator";
    Role["User"] = "user";
})(Role || (Role = {}));
var BloodGroup;
(function (BloodGroup) {
    BloodGroup["Ominus"] = "O-";
    BloodGroup["Bplus"] = "B+";
    BloodGroup["ABplus"] = "AB+";
    BloodGroup["ABminus"] = "AB-";
    BloodGroup["Aminus"] = "A-";
    BloodGroup["Bminus"] = "B-";
    BloodGroup["Oplus"] = "O+";
    BloodGroup["Aplus"] = "A+";
})(BloodGroup || (BloodGroup = {}));
async function loadUsers() {
    const data = Object(await getUsers()).users;
    console.log(data);
}
loadUsers();
//# sourceMappingURL=app.js.map