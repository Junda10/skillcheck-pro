# SkillCheck Pro - Solutions Reference

This file contains the correct solutions for all coding questions in the system.

> **⚠️ For Reference Only**: These solutions are for testing and validation purposes.

---

## Question 1: Filter and Sort Users

### Problem
Write a function `processUsers(users)` that:
1. Filters users where `isActive` is true
2. Sorts by age in ascending order
3. Returns array of strings in format: `'Name (Age)'`

### Solution

```javascript
function processUsers(users) {
  return users
    .filter(u => u.isActive)
    .sort((a, b) => a.age - b.age)
    .map(u => `${u.name} (${u.age})`);
}
```

### Explanation
- **`.filter(u => u.isActive)`**: Keeps only users where `isActive` is `true`
- **`.sort((a, b) => a.age - b.age)`**: Sorts by age ascending (youngest first)
- **`.map(u => \`${u.name} (${u.age})\`)`**: Formats each user as "Name (Age)"

### Test Cases
```javascript
// Test 1: Standard case
processUsers([
  { name: "Alice", age: 30, isActive: true },
  { name: "Bob", age: 22, isActive: false },
  { name: "Charlie", age: 25, isActive: true }
]);
// Expected: ["Charlie (25)", "Alice (30)"]

// Test 2: Empty array
processUsers([]);
// Expected: []

// Test 3: No active users
processUsers([{ name: "Dave", age: 40, isActive: false }]);
// Expected: []
```

---

## Question 2: Find Maximum Value

### Problem
Write a function `findMax(numbers)` that returns the highest number in an array.

### Solution (Method 1 - Using Math.max)

```javascript
function findMax(numbers) {
  return Math.max(...numbers);
}
```

### Solution (Method 2 - Using reduce)

```javascript
function findMax(numbers) {
  return numbers.reduce((max, num) => num > max ? num : max);
}
```

### Solution (Method 3 - Using sort)

```javascript
function findMax(numbers) {
  return numbers.sort((a, b) => b - a)[0];
}
```

### Explanation (Method 1 - Recommended)
- **`Math.max(...numbers)`**: The spread operator `...` expands the array into individual arguments
- `Math.max()` then returns the largest value
- This is the most concise and performant solution

### Test Cases
```javascript
// Test 1: Mixed positive numbers
findMax([1, 10, 5, 20]);
// Expected: 20

// Test 2: Negative numbers
findMax([-5, -2, -10]);
// Expected: -2

// Test 3: Single element
findMax([100]);
// Expected: 100
```

---

## How to Use These Solutions

### For Testing
1. Copy the solution code
2. Paste into the Monaco Editor
3. Click "Run Tests"
4. All test cases should pass (green check marks)

### For Learning
- Study the solutions to understand different approaches
- Try implementing variations
- Experiment with edge cases

### Alternative Approaches

#### Question 1 - Verbose Version
```javascript
function processUsers(users) {
  // Step 1: Filter active users
  const activeUsers = users.filter(function(user) {
    return user.isActive === true;
  });
  
  // Step 2: Sort by age
  const sortedUsers = activeUsers.sort(function(a, b) {
    return a.age - b.age;
  });
  
  // Step 3: Format output
  const formattedUsers = sortedUsers.map(function(user) {
    return user.name + ' (' + user.age + ')';
  });
  
  return formattedUsers;
}
```

#### Question 2 - Loop Version
```javascript
function findMax(numbers) {
  let max = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
      max = numbers[i];
    }
  }
  return max;
}
```

---

## Performance Comparison

### Question 1
- **Method used**: Chaining array methods
- **Time Complexity**: O(n log n) due to sorting
- **Space Complexity**: O(n) for new arrays

### Question 2
- **Math.max()**: O(n) - Best for most cases
- **reduce()**: O(n) - Good for learning
- **sort()**: O(n log n) - Overkill for this problem
- **Loop**: O(n) - Most explicit, good for beginners

---

**Note**: The solutions provided are optimized for readability and modern JavaScript practices. There may be other valid approaches!
