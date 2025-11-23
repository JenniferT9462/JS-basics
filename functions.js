/*
=====================================
  JS BASICS CHALLENGE: FUNCTIONS
=====================================
*/

// --- EXAMPLE 1: Simple Function Declaration ---

// A function that performs an action (logging a message)
function greetUser() {
    console.log("Hello! Welcome to the JavaScript functions tutorial.");
}

// Call the function to execute the code inside it
greetUser();


// --- EXAMPLE 2: Function with Arguments and Return Value ---

// A function that accepts input (arguments) and calculates a result
function calculateArea(width, height) {
    // Input validation (Good Practice!)
    if (width <= 0 || height <= 0) {
        return "Error: Both width and height must be positive numbers.";
    }
    
    // Calculate the area
    const area = width * height;
    
    // Return the result
    return area;
}

// Call the function and store the returned value in a variable
const wallArea = calculateArea(5, 8);
const floorArea = calculateArea(10, 12);

console.log("-------------------------------------");
console.log(`The area of the wall is: ${wallArea} sq units`);
console.log(`The area of the floor is: ${floorArea} sq units`);


/*
=====================================
  CHALLENGES (YOUR TURN!)
=====================================
*/

// TODO 1: Create a Simple Function
// 1. Define a function named 'sayGoodbye'.
// 2. Inside the function, use console.log to output the message: "Goodbye! See you next time."
// 3. Call the 'sayGoodbye' function below its definition.
// Write your code below:


// TODO 2: Function with One Argument
// 1. Define a function named 'farewell' that accepts one argument: 'name'.
// 2. Inside the function, log a message that uses the name, e.g., "Farewell, [name]!"
// 3. Call 'farewell' twice, passing two different names.
// Write your code below:


// TODO 3: Function with Return Value and Multiple Arguments
// 1. Define a function named 'getTaxedPrice' that accepts two arguments: 'price' and 'taxRate' (as a decimal, e.g., 0.10).
// 2. Inside the function, calculate the final price using the formula: Final Price = price * (1 + taxRate).
// 3. Return the calculated Final Price.
// 4. Call the function with a price of 50 and a tax rate of 0.05 (5%), and store the result in a variable named 'finalCost'.
// 5. Log 'finalCost' to the console.
// Write your code below: