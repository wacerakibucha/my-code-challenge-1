// Challenge 2: Speed Detector

// Import readline for user input
const readline = require("readline");

// Create readline interface
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Ask user for car speed
rl.question("Enter the speed of the car: ", function(input) {
    // Convert input to a number
    const speed = Number(input);

    // Function to check speed and calculate demerit points
    function speedDetector(speed) {
        const speedLimit = 70;   // Allowed speed
        const kmPerPoint = 5;    // For every 5 km/s above limit → 1 demerit point

        // If speed is within the limit
        if (speed <= speedLimit) {
            return "Ok";
        } else {  
            // Calculate how much the driver exceeded the speed
            let excessSpeed = speed - speedLimit;
            // Divide excess by 5 to get number of points
            let points = Math.floor(excessSpeed / kmPerPoint);

            // If points exceed 12, license is suspended
            if (points > 12) {
                return "License suspended";
            } else {
               return `Points: ${points}`;

            }
        }
    }

    // Display result
    console.log(speedDetector(speed));

    // Close readline interface
    rl.close();
});

