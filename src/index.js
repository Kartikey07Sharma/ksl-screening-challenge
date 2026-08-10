const { processNumbers } = require("./processor");

function getInputNumbers() {
    const inputValues = process.argv.slice(2);

    if (inputValues.length === 0) {
        console.log("Error: Please provide at least one integer.");
        console.log("Example: node src/index.js 11 4 23 8 17");
        process.exit(1);
    }

    const numbers = [];

    for (const value of inputValues) {
        const number = Number(value);

        if (!Number.isInteger(number)) {
            console.log(`Error: "${value}" is not a valid integer.`);
            process.exit(1);
        }

        numbers.push(number);
    }

    return numbers;
}

function displayResults(result) {
    console.log("\nResults");
    console.log("------------------------");
    console.log(`Total Elements Processed: ${result.processedCount}`);

    if (result.sortedPrimes.length === 0) {
        console.log("Sorted Prime Numbers: No prime numbers found.");
    } else {
        console.log("Sorted Prime Numbers:");
        console.log(result.sortedPrimes.join(", "));
    }
}

function main() {
    const numbers = getInputNumbers();

    const result = processNumbers(numbers);

    displayResults(result);
}

main();