// script.js

// -----------------------------------------------------------------------------
// Part 1: Variable Declarations and Conditionals
// -----------------------------------------------------------------------------
// Declare a few variables of different data types
const userName = "Anthony";
let userAge = 27;
const isStudent = true;

// A simple conditional statement to check the user's age
if (userAge >= 18) {
    console.log(`${userName} is an adult.`);
} else {
    console.log(`${userName} is a minor.`);
}

// A more complex conditional using logical operators
if (isStudent && userAge < 30) {
    console.log(`${userName} is a young student.`);
} else {
    console.log(`${userName} is not a young student.`);
}

console.log("---------------------------------------------------------------");


// -----------------------------------------------------------------------------
// Part 2: Custom Functions
// -----------------------------------------------------------------------------
/**
 * A function that calculates the cube of a number.
 * @param {number} num The number to be squared.
 * @returns {number} The square of the number.
 */
function CubedNumber(num) {
    return num * num* num;
}

/**
 * A function that greets a person by their name.
 * @param {string} name The name of the person.
 * @returns {string} The greeting message.
 */
function greet(name) {
    return `Hello, ${name}! Welcome to the assignment.`;
}

// Call the functions and display their output on the page
const CubedResult = CubedNumber(5);
const greetingMessage = greet(userName);
document.getElementById("functionOutput").textContent = 
    `The cube of 5 is ${CubedResult}. ${greetingMessage}`;

console.log("---------------------------------------------------------------");


// -----------------------------------------------------------------------------
// Part 3: Loops
// -----------------------------------------------------------------------------
const loopOutputList = document.getElementById("loopOutput");

// Example 1: For loop to iterate from 1 to 5
console.log("For loop example:");
for (let i = 1; i <= 5; i++) {
    const listItem = document.createElement("li");
    listItem.textContent = `For loop: Count is ${i}`;
    loopOutputList.appendChild(listItem);
    console.log(`Count is ${i}`);
}

// Example 2: While loop to count down from 3
console.log("\nWhile loop example:");
let count = 3;
while (count > 0) {
    const listItem = document.createElement("li");
    listItem.textContent = `While loop: Countdown ${count}`;
    loopOutputList.appendChild(listItem);
    console.log(`Countdown ${count}`);
    count--;
}

console.log("---------------------------------------------------------------");


// -----------------------------------------------------------------------------
// Part 4: DOM Interactions
// -----------------------------------------------------------------------------
// 1. Get a reference to a DOM element by its ID
const domButton = document.getElementById("domButton");

// 2. Modify the text content of a DOM element
const domText = document.getElementById("domText");
domText.textContent = "Click the button above to see a DOM event!";

// 3. Add an event listener to the button
domButton.addEventListener("click", () => {
    // Modify the text content when the button is clicked
    domText.textContent = "The button was clicked! The DOM has been manipulated.";
    // Change the button's background color as another DOM interaction
    domButton.style.backgroundColor = "#d9534f";
    // Log a message to the console
    console.log("Button clicked and DOM updated!");
});

console.log("---------------------------------------------------------------");
