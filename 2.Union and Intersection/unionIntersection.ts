//union 
let union: string | number | boolean;
union = "Hello";
console.log(union);
union = 42;
console.log(union); 
union = true; 

//intersection
let details:{name:string} & {age:number} ={
    name:"Venkatesh",
    age:25,
}

let personDetails: { name: string, age: number  }= {
    name:"Venkatesh",
    age:25,
}

//array of union types
let mixedArray: (string | number)[] = ["Hello", 42, "World", 100];
console.log(mixedArray);

//intersection of arrays
type person = {name:string, age:number};
type employee = {salary: number};
type employeeDetails = person & employee;
let emp : employeeDetails ={
    name:"Venkatesh",
    age:25,
    salary:50000,
}