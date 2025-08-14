let originalArray: number[] = [1, 2, 3, 4, 5];
let reversedArray: typeof originalArray = [];

for (let i = originalArray.length - 1; i >= 0; i--) {
  reversedArray[originalArray.length - 1 - i] = originalArray[i];
}

console.log(reversedArray);
