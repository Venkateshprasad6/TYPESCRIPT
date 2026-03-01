//generic
function identity<T>(value: T): T {
  return value;
}
console.log(identity<string>("Kavi"));
console.log(identity<number>(24));

//generic interface
interface key<T> {
  key: T;
}
const myKey: key<string> = {
  key: "TKB",
};

console.log(myKey);

interface apiResponse<T> {
  data: T;
  status: number;
  error: string;
}
const response: apiResponse<{ id: number; name: string }> = {
  data: { id: 3, name: "Anu" },
  status: 200,
  error: "",
};

console.log(response);

//generic types
type userData<T> = {
    data: T;
  status: number;
  error: string;
};

 type User = {
  id: number;
  name: string;
};

const userResponse: userData<User[]> = {
  data: [
    { id: 1, name: "Kavi" },
    { id: 3, name: "Priya" }
  ],
  status: 200,
  error: "",
};


