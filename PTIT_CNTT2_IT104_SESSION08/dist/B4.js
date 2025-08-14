function combine(obj1, obj2) {
    const ketQua = Object.assign(Object.assign({}, obj1), obj2);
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
