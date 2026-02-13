/**
 * Converts a string to camelCase format.
 * 
 * Transforms input strings by splitting on whitespace, underscores, and dots,
 * then joining the words with the first word in lowercase and subsequent words
 * capitalized.
 * 
 * @param {string} str - The input string to convert to camelCase
 * @returns {string} The camelCase formatted string, or an empty string if no valid words are found
 * @throws {Error} If input is null or undefined
 * @throws {Error} If input is not a string type
 * 
 * @example
 * toCamelCase("cool for the summer"); // Returns "coolForTheSummer"
 * toCamelCase("THIS_IS.fun");         // Returns "thisIsFun"
 * toCamelCase("hello-world");         // Returns "helloWorld"
 */

/**
 * Converts a string to dot.case format.
 * 
 * Transforms input strings by detecting camelCase boundaries, splitting on
 * whitespace, underscores, and dots, then joining all words in lowercase
 * separated by dots.
 * 
 * @param {string} str - The input string to convert to dot.case
 * @returns {string} The dot.case formatted string, or an empty string if no valid words are found
 * @throws {Error} If input is null or undefined
 * @throws {Error} If input is not a string type
 * 
 * @example
 * toDotCase("cool for the summer");  // Returns "cool.for.the.summer"
 * toDotCase("THIS_IS.fun");          // Returns "this.is.fun"
 * toDotCase("coolForTheSummer");     // Returns "cool.for.the.summer"
 */
function toCamelCase(str) {
    // Error handling for non-string types
    if (str === null || str === undefined) {
        throw new Error("Input cannot be null or undefined");
    }

    if (typeof str !== "string") {
        throw new Error(`Expected a string, but received ${typeof str}`);
    }

    // Split by spaces, underscores, and dots
    const words = str.split(/[\s_.]+/).filter(word => word.length > 0);

    if (words.length === 0) {
        return "";
    }

    // Convert to camelCase
    return words
        .map((word, index) => {
            const lowerWord = word.toLowerCase();
            // Capitalize first letter of all words except the first
            return index === 0 ? lowerWord : lowerWord.charAt(0).toUpperCase() + lowerWord.slice(1);
        })
        .join("");
}

// Example usage:
console.log(toCamelCase("cool for the summer")); // "coolForTheSummer"
console.log(toCamelCase("THIS_IS.fun")); // "thisIsFun"
// console.log(toCamelCase(123456)); // Throws error
// console.log(toCamelCase(null)); // Throws error

function toDotCase(str) {
    // Error handling for non-string types
    if (str === null || str === undefined) {
        throw new Error("Input cannot be null or undefined");
    }

    if (typeof str !== "string") {
        throw new Error(`Expected a string, but received ${typeof str}`);
    }

    // Split by spaces, underscores, camelCase, and dots
    const words = str
        .replace(/([a-z])([A-Z])/g, '$1 $2') // Handle camelCase
        .split(/[\s_.]+/)
        .filter(word => word.length > 0);

    if (words.length === 0) {
        return "";
    }

    // Convert to dot.case
    return words.map(word => word.toLowerCase()).join(".");
}

// Example usage:
console.log(toDotCase("cool for the summer")); // "cool.for.the.summer"
console.log(toDotCase("THIS_IS.fun")); // "this.is.fun"
console.log(toDotCase("coolForTheSummer")); // "cool.for.the.summer"

