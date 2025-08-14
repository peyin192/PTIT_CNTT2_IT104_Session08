let Flatten = <T>(arr: T[][]): T[] => {
  let result: T[] = [];
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr[i].length; j++) {
      result.push(arr[i][j]);
    }
  }
  return result;
};

let numbers1 = [[1, 2], [3, 4], [5, 6]];
let fruits = [['táo', 'chuối'], ['roi'], ['chà đá', 'táo']];
console.log(Flatten(numbers1));
console.log(Flatten(fruits)); 
