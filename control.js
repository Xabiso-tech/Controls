// write a conditional statement that checks if someone's favorite color is red and if it is not red, mention that they are a being a couch potato. Make sure to check if their favorite color is black too. Make sure to check if the person's favorite color is not undefined.
let personA = "white";

if (personA == "red") {
    console.log("personA's favorite color is red");
} else if (personA == "black") {
    console.log("personA's favorite color is black");
} else if (personA == undefined) {
    console.log("Haibo this person doesn't have a favorite color");
} else {
    console.log("your favorite color is " + personA + " and you are a couch potato");
}

// personA = "white";
switch  (personA) {    //key //cannot check for range of values; personA >= 12 // personA == "white" and personA !== undefined
    case "red":
        console.log("personA's favorite color is red");
        break;
    case "black":
        console.log("personA's favorite color is black");
        break;
    case undefined:
        console.log("Haibo this person doesn't have a favorite color");
        break;
    default: //else statement
        console.log("your favorite color is " + personA + " and you are a couch potato");
}

switch (true) {    
    case personA == "red" && personA !== undefined || personA == "green" && personA == "red":
        console.log("personA's favorite color is red");
        break;
    case personA == "black" && personA !== undefined:
        console.log("personA's favorite color is black");
        break;
    case personA == undefined:
        console.log("Haibo this person doesn't have a favorite color");
        break;
    default: //else statement
        console.log("your favorite color is " + personA + " and you are a couch potato");
}


personA = "white";
console.log(personA=="red"? "their color is red" : "their color is not red"); //ternary operator; condition ? true : false
 
console.log(personA=="red" //condition
    ?
     "their color is red"  // true
     : 
     "their color is not red" // false
    );

//my for loop
let fruits = ["apple", "strawberry", "pear"]
//start //condition // increment/ decrement
for (let m = 0; m <= 10; m++) {
    console.log(m);
}


// let fruits = ["apple", "strawberry", "pear"]
for (let m = 0; m<= fruits.length ; m++) {
console.log(fruits[m]);
}

// Create a for loop that prints out the vegetables in a numbered order.
//vegetables: ["lettuce", "tomato", "avocado", "carrot"]
let vegetables = ["lettuce", "tomato", "avocado", "carrot"]

// for loop 
// start // condition //
// m = 0, 4
// check if there is a carrot or avocado in your list
for (let m = 0; m < vegetables.length ; m++) {
    if (vegetables [m] == "carrot" || vegetables [m] == "avocado" ) 
 console.log("There is " + vegetables[m] + " in my list")
}

for (let k of vegetables) {
    console.log(k);``
}