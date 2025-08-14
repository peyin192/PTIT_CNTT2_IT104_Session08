let findElement = <T>(arr: T[], value: T): T | undefined => {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === value) {
      return arr[i];
    }
  }
  return undefined;
};

let number = [10, 20, 30, 40];
let strings = ["apple", "banana", "orange"];
console.log(findElement(number, 20));
console.log(findElement(number, 50));
console.log(findElement(strings, "banana"));
console.log(findElement(strings, "grape"));
