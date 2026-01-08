export const questions = [
    {
        id: 1,
        title: "Filter and Sort Users",
        description: "Write a function `processUsers(users)` that takes an array of user objects.\n\nRequirements:\n1. **Filter**: Keep only users where `isActive` is true.\n2. **Sort**: Sort the remaining users by `age` in ascending order.\n3. **Map**: Return an array of strings in the format: `'Name (Age)'`.",
        hints: [
            "Use array methods: filter(), sort(), and map()",
            "For sorting: compare ages using (a, b) => a.age - b.age",
            "Use template literals for string formatting: `${name} (${age})`"
        ],
        sampleInput: [
            { name: "Alice", age: 30, isActive: true },
            { name: "Bob", age: 22, isActive: false },
            { name: "Charlie", age: 25, isActive: true }
        ],
        sampleOutput: ["Charlie (25)", "Alice (30)"],
        initialCode: "function processUsers(users) {\n  // Your code here\n}",
        testCases: [
            {
                input: [[
                    { name: "Alice", age: 30, isActive: true },
                    { name: "Bob", age: 22, isActive: false },
                    { name: "Charlie", age: 25, isActive: true }
                ]],
                expected: ["Charlie (25)", "Alice (30)"],
                description: "Standard case: filter inactive and sort by age"
            },
            {
                input: [[]],
                expected: [],
                description: "Empty array should return empty array"
            },
            {
                input: [[{ name: "Dave", age: 40, isActive: false }]],
                expected: [],
                description: "No active users should return empty array"
            }
        ],
        functionName: "processUsers"
    },
    {
        id: 2,
        title: "Find Maximum Value",
        description: "Write a function `findMax(numbers)` that returns the highest number in an array.\n\nYour function should handle positive numbers, negative numbers, and single-element arrays.",
        hints: [
            "Consider using Math.max() with the spread operator",
            "Alternative: Use reduce() to compare values",
            "Remember: Math.max(...array) spreads array elements as arguments"
        ],
        sampleInput: [1, 10, 5, 20],
        sampleOutput: 20,
        initialCode: "function findMax(numbers) {\n  // Your code here\n}",
        testCases: [
            {
                input: [[1, 10, 5, 20]],
                expected: 20,
                description: "Mixed positive numbers"
            },
            {
                input: [[-5, -2, -10]],
                expected: -2,
                description: "Negative numbers"
            },
            {
                input: [[100]],
                expected: 100,
                description: "Single element array"
            }
        ],
        functionName: "findMax"
    }
];
