// primitive data Types
var username: string = "Venkatesh";
var age: number = 25;
console.log(username, age);

//array
var hobbies: string[] = ["Cooking", "Sports"];
console.log(hobbies);

let id: number = 22;
console.log(id);

//tuple
let person: [string, number] = ["Venkatesh", 25];
console.log(person);

//enum
enum Color {
  Red,
  Green,
  Blue,
}
let c: Color = Color.Green;
console.log(c);

//special types

//any
let randomValue: any = 10;
randomValue = "Hello";
randomValue = true;
console.log(randomValue);   

//unknown
let input: unknown = "Hello, World!";
if (typeof input === "string") {
  console.log(input.toUpperCase()); // Safe to call toUpperCase() after type checking
} else {
  console.log("Input is not a string.");
}

//void
function multiple (num1:number, num2:number): number {
  return num1 * num2; 
}

//never
function throwError(message: string): never {
  throw new Error(message);
}

function infiniteLoop(): never {
  while (true) {
    // Infinite loop
  }
}
//object
let user: object = {
  name: "Venkatesh",
  age: 25,
};
console.log(user);

//undefined
let u: undefined = undefined;
console.log(u);

//null
let n: null = null;
console.log(n);