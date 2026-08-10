const { isPrime } = require("./primeUtils");

function processNumbers(numbers) {
    const primeNumbers = numbers.filter(isPrime);

    primeNumbers.sort((first, second) => second - first);

    return {
        processedCount: numbers.length,
        sortedPrimes: primeNumbers
    };
}

module.exports = {
    processNumbers
};