//import { apiKey } from "./util.js";

//import apiKey from "./util.js";

//import {apiKey , abc as content } from "./util.js";

//import * as utils from "./util.js";

//console.log(apiKey);

//console.log(utils.default);

//console.log(content);

let userMessage = "Hello world" ;

console.log(userMessage);

//OPERATORS 

console.log(10 === 10); // boolean value checking 

// Function and parameters

function createGreeting(userName, message = "Hello") {
    //console.log(userName);
    //console.log(message);

    return "Hi , I'm " + userName + " . " + message;
}

const greating1 = createGreeting("Eman");
console.log(greating1);

const greating2 = createGreeting("Carl" , "How are you?")
console.log(greating2);

//Arrow functions

export default (userName,message) => {
    console.log("Hello");
    return userName + message ;
    
}

// Revisiting objects & classes


const user = {
    name : "Max",
    age : 34,  // -> making objects
    greet() {
        console.log("Hello");
        console.log(this.age);
    }       ///// Function inside object is called method !
};

console.log(user.name);
user.greet();

class User {
    constructor(name,age) {
        this.name = name;
        this.age = age;
    }

    greet() {
        console.log("Hello");
    }
}

const user1 = new User("Manuel",50);

console.log(user1);

//Arrays and array methods like map()

const hobbies = ["Sports", "Cooking","Reading"];

console.log(hobbies[0]); // Sport

hobbies.push("Working"); //ading new item
console.log(hobbies);

const index = hobbies.findIndex((item) => {
    return item === "Sports";
});

console.log(index);

//const addedHobbies = hobbies.map((item) =>  item + "!" );

console.log(addedHobbies);

const addedHobbies = hobbies.map((item) => ({text : item}));
console.log(addedHobbies);

// Destructuring 

const [firstName, lastName] = ["Max", "Schwarzmuller"]; // destructuring an array

console.log(firstName);
console.log(lastName);

const {name:userName,age} = { // destructuring an object
    name : "Max",
    age : 34
};

console.log(userName);
console.log(age);

// Spread operator

const newHobbies = ["Reading"];

const mergedHobbies = [...hobbies,...newHobbies];
console.log(mergedHobbies);

//spread operator in objects
const extendedUser = {
    isAdmin : true,
    ...user
};

console.log(extendedUser);

// Control structure 

const password = prompt("Your password : ");

if (password === "Hello") {
    console.log("Hello works.");
} else if (password === "hello"){
    console.log("hello works");
} else {
    console.log("Access not granted.");
}

const family = ["Mom", "Dad", "Kid"];

// for loop 

for (const member of family) {
    console.log(member);

}

// Functions as values in other functions

function handleTimeout(){
    console.log("Timed out !");
}

const handleTimeout2 = () => {
    console.log("Timed out ... again!");

};

setTimeout(handleTimeout,2000);
setTimeout(handleTimeout2,3000);
setTimeout(()=>{
    console.log("More timing out...");
    
},4000);

function greeter(greetFn) {
    greetFn();
}
greeter(()=> console.log("Hi"));

// Define functions inside of functions

function init(){
    function greet (){
        console.log("Hi");
    }
    greet();
}

init();