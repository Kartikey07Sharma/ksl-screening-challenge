# KSL Screening Challenge

A JavaScript command-line utility that:

- Accepts a list of integers as input
- Identifies prime numbers from the list
- Sorts the prime numbers in descending order
- Displays the sorted prime numbers along with the total number of elements processed
- Validates user input and handles invalid entries gracefully


# Assumption

The challenge statement contains a minor ambiguity ("filter out all prime numbers" versus "sort the remaining prime numbers").

This solution assumes that the intended behavior is to:

1. Identify and retain prime numbers from the input list.
2. Remove all non-prime numbers.
3. Sort the remaining prime numbers in descending order.
4. Display the sorted prime numbers along with the total number of elements processed.


## Tech Stack

- JavaScript
- Node.js

## Project Structure

```text
ksl-screening-challenge
│
├── README.md
├── package.json
│
└── src
    ├── index.js
    ├── primeUtils.js
    └── processor.js
```

## Installation

Clone the repository:

```bash
git clone https://github.com/Kartikey07Sharma/ksl-screening-challenge.git
```

Move into the project directory:

```bash
cd ksl-screening-challenge
```

Install dependencies:

```bash
npm install
```

## Run

Provide integers as command-line arguments:

```bash
node src/index.js 11 4 23 8 17 10 2 15
```

## Example

### Input

```bash
node src/index.js 11 4 23 8 17 10 2 15
```

### Output

```text
Results
------------------------
Total Elements Processed: 8
Sorted Prime Numbers:
23, 17, 11, 2
```

## Input Validation

### No Input

```bash
node src/index.js
```

Output:

```text
Error: Please provide at least one integer.
Example: node src/index.js 11 4 23 8 17
```

### Invalid Input

```bash
node src/index.js 11 abc 23
```

Output:

```text
Error: "abc" is not a valid integer.
```

### Decimal Input

```bash
node src/index.js 11 5.5 23
```

Output:

```text
Error: "5.5" is not a valid integer.
```

## File Overview

### primeUtils.js

Contains the logic for checking whether a number is prime.

#### Main Function

```javascript
isPrime(number)
```

#### Logic

1. Numbers less than 2 are not prime.
2. 2 is prime.
3. Even numbers greater than 2 are not prime.
4. Check divisibility only up to the square root of the number.
5. If any divisor is found, return `false`.
6. Otherwise, return `true`.

#### Time Complexity

```text
O(√n)
```

---

### processor.js

Processes the input list of integers.

#### Main Function

```javascript
processNumbers(numbers)
```

#### Logic

1. Filters all prime numbers using the `isPrime()` utility function.
2. Sorts the prime numbers in descending order.
3. Returns:
   - Total number of elements processed.
   - Sorted list of prime numbers.

#### Example

Input:

```javascript
[11, 4, 23, 8, 17]
```

Output:

```javascript
{
    processedCount: 5,
    sortedPrimes: [23, 17, 11]
}
```

---

### index.js

Acts as the entry point of the application.

#### Responsibilities

- Reads user input from the command line.
- Validates input values.
- Calls the processing logic.
- Displays formatted output.

#### Example

```bash
node src/index.js 11 4 23 8 17
```

Output:

```text
Results
------------------------
Total Elements Processed: 5
Sorted Prime Numbers:
23, 17, 11
```

## Application Flow

```text
User Input
     ↓
index.js
     ↓
processNumbers()
     ↓
processor.js
     ↓
isPrime()
     ↓
primeUtils.js
     ↓
Return Results
     ↓
Display Output
```

## Design Highlights

- Modular and reusable code structure
- Efficient prime number detection using O(√n) approach
- Command-line input support
- Input validation and error handling
- Clean separation of responsibilities across files
- Easy to maintain and extend

## Complexity Analysis

| Operation | Complexity |
|------------|------------|
| Prime Check | O(√n) |
| Filtering | O(n√m) |
| Sorting | O(p log p) |

Where:

- `n` = total number of input elements
- `m` = largest number in the input
- `p` = number of prime numbers found

## Author

Kartikey Sharma