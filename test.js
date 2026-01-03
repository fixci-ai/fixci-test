// Intentional test failure for FixCI
console.log('Starting tests...');

// This will cause a ReferenceError
const result = undefinedVariable + 10;

console.log('This should not print');
