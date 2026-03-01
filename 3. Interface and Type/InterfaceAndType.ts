//Interface
interface User{
    name:string;
    age:number;
    
}

//Type
type UserDetails={
    name:string;
    age:number;
}

const user1: User = {name:"vishnu",age:22};
const user2: UserDetails = {name:"varma",age:24};

type UserInfo = {
    name?: string;
    age:number;
}
const user3: UserInfo = {age:30}; 

type UserAddress = {
    name:string;
    age:number;
     readonly address:string;
}

const user4: UserAddress = {name:"prasad",age:22,address:"123 Main St"};

//interface
interface person  {
    name:string;


}
interface employee  extends person{
    empId: number
}
const empDetails: employee = {name:"Hari", empId:541};

//Type
type Person = {
    name: string;
};

type Employee = Person & {
    empId: number;
};

const empDetails2: Employee = {
    name: "Prasad",
    empId: 5415
};