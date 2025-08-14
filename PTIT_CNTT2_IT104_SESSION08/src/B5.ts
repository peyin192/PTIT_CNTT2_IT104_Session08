function findIndex<T>(arr: T[]): T | undefined {
  for (let i = 0; i < arr.length; i++) {
    let index = arr[i];

    if (typeof index==="number"&& index%2===0) {
      return index;
    }
  }

  return undefined;
}
let arr = [1, 2, 3, 4,5];
let result =  findIndex(arr);
console.log(result); 

let arrEven = [1, 3, 5, 7];
let result2 =  findIndex(arrEven);
console.log(result2); 

let arrString = ["a", "b", "c"];
let result3=  findIndex(arrString);
console.log(result3); 
