/*
=====================================
  JS BASICS CHALLENGE: IF/ELSE
=====================================
*/

// --- EXAMPLE 1: Basic If/Else ---

const requiredAge = 18;
let candidateAge = 25; // Try changing this value!

console.log(`Checking age: ${candidateAge}`);

if (candidateAge >= requiredAge) {
    console.log("Status: Access Granted. You are of legal age.");
} else {
    // We calculate how much more time is needed right here
    let yearsRemaining = requiredAge - candidateAge;
    console.log(`Status: Access Denied. Come back in ${yearsRemaining} year(s).`);
}

// --- EXAMPLE 2: Multiple Conditions (if/else if/else) ---

let currentTemp = 15; // Degrees Celsius
console.log(`\nCurrent temperature: ${currentTemp}°C`);

if (currentTemp > 30) {
    console.log("It's a scorcher! Stay inside.");
} else if (currentTemp >= 15) {
    console.log("Perfect weather for a walk.");
} else {
    console.log("Better wear a coat, it's chilly.");
}


/*
=====================================
  CHALLENGES (YOUR TURN!)
=====================================
*/

// TODO 1: Check for Pass/Fail
// 1. Declare a variable named 'score' and set it to 75.
// 2. Write an 'if/else' statement that checks if the score is 70 or greater.
// 3. If true, log "Congratulations! You passed."
// 4. If false, log "You need to retake the test."
// Write your code below:


// TODO 2: Logical AND (&&) Check
// 1. Declare a variable 'isLoggedIn' and set it to 'true'.
// 2. Declare a variable 'hasPermission' and set it to 'false'.
// 3. Write an 'if' statement that only runs if BOTH 'isLoggedIn' AND 'hasPermission' are true.
// 4. If true, log "Welcome to the Admin Dashboard."
// 5. If false, log "Access denied: check login status or permissions."
// Write your code below:


// TODO 3: Switch Statement (Bonus/Optional)
// 1. Declare a variable 'dayOfWeek' and set it to the number 3 (representing Wednesday).
// 2. Use a 'switch' statement to log the name of the day:
//    - If 1, log "Sunday"
//    - If 5, log "Friday"
//    - For any other number, log "It's a regular weekday."
// Write your code below:

