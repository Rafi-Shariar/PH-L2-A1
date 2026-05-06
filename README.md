# Problem Solving: Filtering and Reversing in TypeScript

## Introduction
In this post, we will explore how to handle data manipulation in TypeScript. 
We'll specifically look at how to filter even numbers and why type safety 
matters when using union types.

---

## Body Paragraphs

### Filtering Even Numbers
To filter numbers, we should use the `.filter()` method instead of `.map()`. 
The `.filter()` method creates a new array with all elements that pass 
the test implemented by the provided function.
```typescript
const filterEvenNumbers = (input: number[]): number[] => {
    return input.filter((num) => num % 2 === 0);
};