let name: string = "ABC"; // name is always a string
let age: number = 25;     // age is always a number

function greet(user: string): string { // user param is string, returns string
    return "Hello, " + user;
}

console.log(greet(name));
