let partialUpdate = (obj, updates) => {
    return Object.assign(Object.assign({}, obj), updates);
};
const result1 = partialUpdate({ name: 'Alice',
    age: 30,
    'nghề nghiệp': 'Nhà phát triển'
}, { age: 31
});
console.log(result1);
const results2 = partialUpdate({ name: 'Alice', age: 30, job: 'Developer' }, { name: 'Bob', job: 'Designer' });
console.log(results2);
