function combine<T, U>(obj1: T, obj2: U): T & U {
  const ketQua: T & U = {
    ...obj1,
    ...obj2
  };

  return ketQua;
}

let profile = {
  name: "An",
  age: 25
};
let address = {
  city: "Hà Nội",
  country: "Việt Nam"
};
let Sum = combine(profile, address);
console.log(Sum);
