console.log("first");

// type annotations================================================
let firstName: string;
let num: number;
let isAdmin: boolean;

let age: number = 30;

// In normally, we shouldn't use 'any' type
let something = undefined;
let something2 = null;
// if type any is used, it can be assigned to any type same as javaScript
something = [];
something = { name: "John" };
// and use null and undefined is unusual

// type inference================================================
let lastName = "Doe"; // inferred as string as same as let lastName: string = "Doe";
let isLoggedIn = false; // inferred as boolean as same as let isLoggedIn: boolean = false;
let score = 100; // inferred as number as same as let score: number = 100;
let date = new Date(); // inferred as Date as same as let date: Date = new Date();
// lastName = 200; // Error: Type 'number' is not assignable to type 'string'

// we should use type annotations or type inference?
// if the type can be inferred, we don't need to use type annotations
// but if the type cannot be inferred, we should use type annotations
// for example, if a variable is declared but not initialized, we should use type annotations
let title: string; // we should use type annotations here
// title = 100; // Error: Type 'number' is not assignable to type 'string'
title = "Hello World"; // OK
// but if variable is object or array, we should use type annotations
let person: { name: string; age: number };
person = { name: "John", age: 30 };

// any vs. unknown================================================
let anyType: any;
let unknownType: unknown;

anyType = 100;
anyType = "Hello";
anyType = true;

unknownType = 100;
unknownType = "Hello";
unknownType = true;

let num2: number;
num2 = anyType; // OK
// num2 = unknownType; // Error: Type 'unknown' is not assignable to type 'number'.
unknownType = num2; // OK

// we can assign any type to any type
// but we cannot assign unknown type to other types without type assertion or type narrowing
// anyType.push("20"); // OK but may cause runtime error
// unknownType.push("20"); // Error: Object is of type 'unknown'.
// So, unknown is safer than any
// we should check type of unknown type before using it
if (typeof unknownType === "string") {
  unknownType.toUpperCase(); // OK
} else if (Array.isArray(unknownType)) {
  unknownType.push("20"); // OK
}

// example of unknown type in catch clause
try {
  throw 200;
} catch (error) {
  // error is unknown type
  // So, we should check type of error before using it
  if (error instanceof Error) {
    console.log(error.message); // OK
  } else if (typeof error === "string") {
    console.log(error.toUpperCase()); // OK
  } else if (Array.isArray(error)) {
    console.log(error.join(", ")); // OK
  } else if (typeof error === "number") {
    console.log(error.toFixed(2)); // OK
  }
}

// union type================================================
let unionType: string | number;
let lastName2: string | null | undefined;
unionType = 100; // OK
unionType = "Hello"; // OK
// unionType = true; // Error: Type 'boolean' is not assignable to type 'string | number'.

// we can't use methods of string or number directly
// unionType.toUpperCase(); // Error: Property 'toUpperCase' does not exist on type 'string | number'.
// unionType.toFixed(2); // Error: Property 'toFixed' does not exist on type 'string | number'.
// So, we should check type of union type before using it
// if (typeof unionType === "string") {
//   unionType.toUpperCase(); // OK
// } else if (typeof unionType === "number") {
//   unionType.toFixed(2); // OK
// }

// type Alias================================================
// we can use type alias to define a custom type
type ID = string | number;
let userId: ID;
userId = 100;
userId = "100";
// userId = true; // Error: Type 'boolean' is not assignable to type 'ID'.

// Literal types================================================
let literalType: "admin" | "user" | "guest";
literalType = "admin";
literalType = "user";
literalType = "guest";
// literalType = "superadmin"; // Error: Type '"superadmin"' is not assignable to type '"admin" | "user" | "guest"'.
// we can use literal types with union types
type Status = "active" | "inactive" | 0 | 1;
let userStatus: Status;
userStatus = "active";
userStatus = 0;
// userStatus = "pending"; // Error: Type '"pending"' is not assignable to type 'Status'.
// userStatus = 2; // Error: Type '2' is not assignable to type 'Status'.

// numConst is a literal type
const numConst = 30;
// numConst = 40; // Error: Cannot assign to 'numConst' because it is a constant.

// enum================================================
enum Role {
  Admin = "admin",
  User = "user",
  Guest = "guest",
}
let userRole: Role;
userRole = Role.Admin;
userRole = Role.User;
userRole = Role.Guest;
// userRole = "superadmin"; // Error: Type '"superadmin"' is not assignable to type 'Role'.

enum HttpStatusCode {
  OK = 200,
  BadRequest = 400,
  Unauthorized = 401,
  Forbidden = 403,
  NotFound = 404,
  InternalServerError = 500,
  UnprocessableEntity = 422,
}
console.log(HttpStatusCode.OK); // 200
console.log(HttpStatusCode.BadRequest); // 400

enum httpMessage {
  OK = "OK",
  BadRequest = "Bad Request",
  Unauthorized = "Unauthorized",
  Forbidden = "Forbidden",
  NotFound = "Not Found",
  InternalServerError = "Internal Server Error",
  UnprocessableEntity = "Unprocessable Entity",
}

// hard coded
// res.status(422).json({ message: "Unprocessable Entity" });
// using enum
//res.status(HttpStatusCode.UnprocessableEntity).json({ message: httpMessage.UnprocessableEntity });

// Array types================================================
// we must use type annotations or type inference for array types
let numbers: number[] = [1, 2, 3];
let strings: string[] = ["a", "b", "c"];
let booleans: boolean[] = [true, false, true];
let dates: Date[] = [new Date(), new Date()];
// can use with type alias
type Person = { name: string; age: number };
let people: Person[] = [
  { name: "John", age: 30 },
  { name: "Jane", age: 25 },
];

// Tuple types================================================
// tuple is an array with fixed number of elements and fixed types
let tuple: [string, number, boolean];
tuple = ["John", 30, true];
// tuple = [30, "John", true]; // Error: Type 'number' is not assignable to type 'string'.

// Tuple in ReactJs such as useState
// const [count, setCount] = useState(0);
// count is number type and setCount is function type which takes number type argument and returns void

// type never================================================
// if we found never type, it means that something is wrong
// for example, if we have a union type and we check all possible types but still have else clause, it means that something is wrong
// because all possible types are already checked
// so, the else clause will never be executed and its type is never
// we can use never type to catch such errors
let u: any = true;
let alpha: string | number | boolean = u;
if (typeof alpha === "string") {
  alpha; // alpha is string type here
} else if (typeof alpha === "number") {
  alpha; // alpha is number type here
} else if (typeof alpha === "boolean") {
  alpha; // alpha is boolean type here
} else {
  alpha; // alpha is never type here
}

function test(): never {
  throw new Error();
}
// const te = test(); // te is never type

// type assertion================================================
let temp: unknown = 20;
// temp.toString(); // Error: Object is of type 'unknown'.
// we should use type assertion to tell the compiler that we know the type of temp
(temp as number).toFixed(2); // OK
// or
// (temp as string).toUpperCase(); // OK but may cause runtime error
// but if you declare temp as number, you assesrt as string, it will cause runtime error
// so, we should be careful when using type assertion
// we can use type assertion to convert unknown type to any type

// if p tag
const el = document.getElementById("root") as HTMLParagraphElement;
el.innerText = "Hello World";

// in react, we can use type assertion to tell the compiler that we know the type of ref
// function input() {
//   const inputEl = useRef();

//   handleClick = () => {
//     inputEl.current as HTMLInputElement;
//   };

//   return <input ref={inputEl} />;
// }

// example axios with typescript
// we can't know the type of response data
// so, we should use type assertion to tell the compiler that we know the type of response data
// interface Post {
//   userId: number;
//   id: number;
//   title: string;
//   body: string;
// }
// const response = await axios.get('http://jsonplaceholder.typicode.com/posts/1') as { data: Post };

// assertion with const================================================
const arr = [1, 4] as const; // arr is readonly [1, 4]
// arr.push(5); // Error: Property 'push' does not exist on type 'readonly [1, 4]'.
// arr[0] = 2; // Error: Cannot assign to '0' because it is a read-only property.

// non-null assertion operator================================================
// we can use non-null assertion operator to tell the compiler that we know the value is not null or undefined
const el2 = document.getElementById("root");
el2!.innerHTML = "Hello World!";
// but if the value is null or undefined, it will cause runtime error
// so, we should be careful when using non-null assertion operator

// DOM types================================================
// we should use DOM types to tell the compiler that we know the type of DOM element
const button = document.querySelector("button") as HTMLButtonElement;
button.addEventListener("click", () => {
  console.log("Button clicked");
});

// if we are not sure that the element exists, we should check it first
const button2 = document.querySelector("button");
if (button2) {
  button2.addEventListener("click", () => {
    console.log("Button clicked2");
  });
} else {
  console.log("Button not found");
}

// Object type and interface================================================
// type is used to define a custom type
// interface is used to define a custom type for object
// we can use type alias or interface to define the type of object
// but interface is more powerful than type alias
// because interface can be extended and implemented
// and interface can be merged

// this is not good
// if we must to add some properties, we must to add to all variables
// let user: { name: string; age: number; role: "admin" | "user" | "guest" };
// let user2: { name: string; age: number; role: "admin" | "user" | "guest" };
// let user3: { name: string; age: number; role: "admin" | "user" | "guest" };

// this is good
// if we must to add some properties, we only need to add to the type alias
type User = {
  name: string;
  age: number;
  role: "admin" | "user" | "guest";
};
// or we can use interface
type Address = {
  street: string;
  city: string;
  country: string;
};
interface IUser {
  name: string;
  age: number;
  role: "admin" | "user" | "guest";
  // we can nested object
  address?: Address; // optional property
}
let user: User;
let user2: IUser;
// let user3: User;

// Readonly properties================================================
interface Product {
  readonly id: number;
  name: string;
  price: number;
  description: string;
}
let product: Product = {
  id: 1,
  name: "Product 1",
  price: 100,
  description: "This is product 1",
};
// product.id = 2; // Error: Cannot assign to 'id' because it is a read-only property.
product.name = "Product 2"; // OK

// Index signatures================================================
// we can use index signatures to define a custom type for object with dynamic properties
interface ErrorContainer {
  [key: string]: string;
}
let errorBag: ErrorContainer = {
  email: "Not a valid email!",
  username: "Must start with a capital letter!",
  //   password: 12345, // Error: Type 'number' is not assignable to type 'string'.
};
errorBag.name = "Name is required"; // OK

// Intersection types================================================
// we can use intersection types to combine multiple types into one
interface Draggable {
  drag: () => void;
}
interface Resizable {
  resize: () => void;
}
type UIElement = Draggable & Resizable;
let textBox: UIElement = {
  drag: () => {
    console.log("Dragging");
  },
  resize: () => {
    console.log("Resizing");
  },
};

type Common = {
  action: any;
};
type CreateMode = {
  mode: "create";
};
type EditMode = {
  mode: "edit";
  id: number;
};
type Props = Common & (CreateMode | EditMode);

// Built-in Object utility types================================================
// we can use built-in object utility types to manipulate object types
let now: Date;
let stringArr: Array<string>;
let promise: Promise<string>;
let error: Error;
let object: Object;
let fn: Function;
const map = new Map<string, number | string>();
map.set("name", "Jim");
map.set("age", 30);
console.log((map.get("name") as string).toUpperCase()); // JIM
console.log((map.get("age") as number).toFixed(2)); // 30.00

// extending interface================================================
interface Animal {
  name: string;
  age: number;
}
interface Dog extends Animal {
  breed: string;
}
let dog: Dog = {
  name: "Buddy",
  age: 3,
  breed: "Golden Retriever",
};

// interface can declare multiple times, and it will be merged
// but type alias cannot
interface Cat {
  name: string;
  age: number;
}
interface Cat {
  breed: string;
}
let cat: Cat = {
  name: "Kitty",
  age: 2,
  breed: "Persian",
};

// Excess Property Checks================================================
// when we assign an object literal to a variable, TypeScript performs excess property checks
// to ensure that the object literal only contains properties that are defined in the target type
type UserParamTest = {
  id: number;
};
function test01(u: UserParamTest): void {
  console.log(u);
}
// test01(); // Error: Argument of type '{}' is not assignable to parameter of type 'UserParamTest'. Property 'id' is missing in type '{}'.
// test01({ id: 1, name: "John" }); // Error: Object literal may only specify known properties, and 'name' does not exist in type 'UserParamTest'.
test01({ id: 1 }); // OK
const u1 = { id: 1, name: "John" };
test01(u1); // OK
// because u1 is not an object literal, so excess property checks are not performed

// Function types================================================
// function declaration
function add(a: number, b: number): number {
  return a + b;
}
// function expression
const add2 = function (a: number, b: number): number {
  return a + b;
};
// arrow function
const add3 = (a: number, b: number): number => {
  return a + b;
};
// void return type
function logMessage(message: string): void {
  console.log(message);
}

// Anonymous function================================================
const arrNumber: number[] = [1, 2, 3];
// it know that num is number type
// so, we don't need to use type annotations
arrNumber.forEach((num) => {
  console.log(num);
});
type UserObject = { name: string; age: number };
const arrUser: UserObject[] = [];
arrUser.map((user) => {
  return user.age;
});

// Optional and Default Parameters================================================
function logMessage2(message: string, userId?: string): void {
  const time = new Date().toLocaleTimeString();
  console.log(time, message, userId || "Not signed in");
}
logMessage2("Page loaded");
logMessage2("User signed in", "abc123");
function logMessage3(message: string, userId: string = "Not signed in"): void {
  const time = new Date().toLocaleTimeString();
  console.log(time, message, userId);
}
logMessage3("Page loaded");
logMessage3("User signed in", "abc123");

// Rest Parameters and Arguments================================================
function logMessages(...messages: string[]): void {
  messages.forEach((message) => {
    console.log(message);
  });
}
logMessages("Page loaded", "User signed in", "Error occurred");
// we can use rest parameters with normal parameters
function logMessages2(userId: string, ...messages: string[]): void {
  const time = new Date().toLocaleTimeString();
  messages.forEach((message) => {
    console.log(time, message, userId);
  });
}
logMessages2("abc123", "Page loaded", "User signed in", "Error occurred");

// Parameters with destructuring================================================
interface UserProfile {
  name: string;
  age: number;
  isAdmin: boolean;
}
function printUserProfile({ name, age, isAdmin }: UserProfile): void {
  console.log(name, age, isAdmin);
}

// function type expressions================================================
type AddFn = (a: number, b: number) => number;
let add4: AddFn = (a, b) => a + b;

// function overloads================================================
// we can use function overloads to define multiple signatures for a function
function add5(a: number, b: number): number;
function add5(a: string, b: string): string;
function add5(a: number, b: string): string;
function add5(a: string, b: number): string;
function add5(a: number | string, b: number | string): number | string {
  if (typeof a === "number" && typeof b === "number") {
    return a + b;
  } else {
    return a.toString() + b.toString();
  }
}

const d1 = createDate(1000000000000); // Sun Sep 09 2001 08:46:40 GMT+0700 (Indochina Time) {}
const d2 = createDate(1, 2, 2025); // Sat Feb 01 2025 00:00:00 GMT+0700 (Indochina Time) {}

function createDate(ms: number): Date;
function createDate(day: number, month: number, year: number): Date;
function createDate(dayOrMs: number, month?: number, year?: number): Date {
  if (month !== undefined && year !== undefined) {
    return new Date(year, month - 1, dayOrMs);
  } else {
    return new Date(dayOrMs);
  }
}
console.log(d1);
console.log(d2);

// function with return Promise================================================
function fetchData(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (url) {
        resolve("Data fetched successfully");
      } else {
        reject("Failed to fetch data");
      }
    }, 1000);
  });
}

async function fetchDataAsync(url: string): Promise<string> {
  if (!url) {
    throw new Error("URL is required");
  }
  return "Data fetched successfully";
}

// type guards================================================
// we can use type guards to narrow down the type of a variable
// typeof type guard
function padLeft(value: string, padding: string | number) {
  if (typeof padding === "number") {
    return Array(padding + 1).join(" ") + value;
  } else {
    return padding + value;
  }
}
// truthiness narrowing
function printAll(strs: string | string[] | null) {
  if (strs) {
    if (Array.isArray(strs)) {
      strs.forEach((s) => console.log(s));
    } else {
      console.log(strs);
    }
  }
}
// equality narrowing
function example(x: string | number, y: string | boolean) {
  if (x === y) {
    x; // x is string here
    y; // y is string here
  } else {
    x; // x is string | number here
    y; // y is string | boolean here
  }
}
// the 'in' operator narrowing
interface Fish {
  swim: () => void;
}
interface Bird {
  fly: () => void;
}
function move(animal: Fish | Bird) {
  if ("swim" in animal) {
    return animal.swim();
  } else {
    return animal.fly();
  }
}
// instanceof narrowing
function logValue(x: Date | string) {
  if (x instanceof Date) {
    console.log(x.toISOString());
  } else {
    console.log(x);
  }
}

// discriminated unions================================================
interface Square {
  kind: "square";
  size: number;
}
interface Rectangle {
  kind: "rectangle";
  width: number;
  height: number;
}
interface Circle {
  kind: "circle";
  radius: number;
}
type Shape = Square | Rectangle | Circle;
function getArea(shape: Shape): number {
  switch (shape.kind) {
    case "square":
      return shape.size * shape.size;
    case "rectangle":
      return shape.width * shape.height;
    case "circle":
      return Math.PI * shape.radius * shape.radius;
  }
}

// type predicates================================================
// we can use type predicates to define a custom type guard
interface ICat {
  name: string;
  meow: () => void;
}
interface IDog {
  name: string;
  bark: () => void;
}
function isCat(animal: ICat | IDog): animal is ICat {
  return (animal as ICat).meow !== undefined;
}

// Generic types================================================
// we can use generic types to define a custom type that can work with multiple types
function identity<T>(arg: T): T {
  return arg;
}
let output1 = identity<string>("Hello");
let output2 = identity<number>(100);

function mergeArrays<T>(arr1: T[], arr2: T[]): T[] {
  return arr1.concat(arr2);
}
let mergedArray = mergeArrays<number>([1, 2, 3], [4, 5, 6]);
// let mergedArray2 = mergeArrays<number>([1, 2, 3], ["4", "5", "6"]); // Error: Argument of type 'string' is not assignable to parameter of type 'number'.

interface IKeyValuePair<K, V> {
  key: K;
  value: V;
}
let kvp: IKeyValuePair<string, number> = { key: "age", value: 30 };

// Generic constraints================================================
interface ILength {
  length: number;
}
function loggingIdentity<T extends ILength>(arg: T): T {
  console.log(arg.length);
  return arg;
}
loggingIdentity("Hello");
loggingIdentity([1, 2, 3]);
// loggingIdentity(100); // Error: Argument of type 'number' is not assignable to parameter of type 'ILength'.

// generic with keyof================================================
function getProperty<T, K extends keyof T>(obj: T, key: K) {
  return obj[key];
}
let personObj = { name: "John", age: 30 };
let personName = getProperty(personObj, "name");
// let personGender = getProperty(personObj, "gender"); // Error: Argument of type '"gender"' is not assignable to parameter of type '"name" | "age"'.

import type { Request, Response, NextFunction } from "express";
function getRequestProperty(req: Request, key: keyof Request) {
  return req[key];
}
let reqUrl = getRequestProperty({} as Request, "url");
// let reqInvalid = getRequestProperty({} as Request, "invalid"); // Error: Argument of type '"invalid"' is not assignable to parameter of type 'keyof Request'.

function middleWare(
  req: Request<null, { message: string }, { email: string }>,
  res: Response,
  next: NextFunction
) {
  const body = req.body;
  res.status(200).json({ message: "Success" });
}
