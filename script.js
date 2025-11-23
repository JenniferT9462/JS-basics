let number = 5;
let string = "5";
let boolean = true;
let one = 1;

console.log("Test 1 (Loose):", number == string);
console.log("Test 2 (Strict):", number === string);
console.log("Test 3 (Loose):", one == boolean);
console.log("Test 4 (Strict):", one === boolean);

//    Expected Output & Explanation:
//Test 1: true (Loose equality == tries to coerce the string "5" to a number 5 before comparison).
//Test 2: false (Strict equality === checks both value AND type; a number is not a string).
//Test 3: true (The number 1 is loosely coerced to true).
//Test 4: false (They are different types).


function checkScope() {
  if (true) {
    var varVariable = "I am var, I leak!";
    let letVariable = "I am let, I stay here.";
    console.log("Inside block (1):", letVariable); 
  }
  
  // What happens here?
  console.log("Outside block (2):", varVariable);
  console.log("Outside block (3):", letVariable); 
}

checkScope();

//Expected Output & Explanation:
//(1) prints: "Inside block (1): I am let, I stay here."
//(2) prints: "Outside block (2): I am var, I leak!" (Because var is function-scoped, so it's accessible outside the if block).
//(3) throws an error (Because let is block-scoped, so it dies outside the curly braces {}).

function sayHello() {
  console.log("Hello!"); 
  // Notice there is no 'return' statement
}

let result = sayHello(); 

console.log("The function returned:", result);

// Expected Output & Explanation:
//The first line prints: "Hello!"
//The second line prints: "The function returned: undefined" 
//(Every JavaScript function, if it doesn't have an explicit return statement,
//  implicitly returns undefined). 
// This is vital for debugging when a variable seems empty but shouldn't be.