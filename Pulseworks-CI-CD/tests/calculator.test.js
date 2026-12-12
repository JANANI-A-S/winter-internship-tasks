const add = require('../src/calculator');

test('should add two numbers correctly', () => {
    expect(add(2, 3)).toBe(5);
});

test('should add negative numbers correctly', () => {
    expect(add(-2, -3)).toBe(-5);
});

test('should add zero correctly', () => {
    expect(add(5, 0)).toBe(5);
});