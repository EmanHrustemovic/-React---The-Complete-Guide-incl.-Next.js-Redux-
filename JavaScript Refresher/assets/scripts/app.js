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