// Challenge 1: Student Grade Generator

const readline = require("readline");//  Imports the readline module

// Create an interface to read input from the console
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

//  Ask the user to enter student marks
rl.question("Enter student marks (0 - 100): ", function(input) {
    const marks = Number(input); // Convert input from string to number
 // Function to calculate grade
    function calculateGrade(marks) {
        // Validate input
        if (isNaN(marks) || marks < 0 || marks > 100) {
            return "Invalid marks! Please enter a number between 0 and 100.";
        }   
 // Determines grade based on ranges
        if (marks > 79) {
            return "Grade: A";
        } else if (marks >= 60) {
            return "Grade: B";
        } else if (marks >= 49) {
            return "Grade: C";
        } else if (marks >= 40) {
            return "Grade: D";
        } else {
            return "Grade: E";
        }
    }

    // Print the result
    console.log(calculateGrade(marks));

    // Closing the readline interface
     rl.close();
});
