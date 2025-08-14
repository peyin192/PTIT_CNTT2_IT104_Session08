let partialUpdate = <T>(obj: T, updates: Partial<T>): T => {
  return { ...obj, ...updates };
};

const result1 = partialUpdate(
  { name: 'Alice', 
    age: 30, 
    'nghề nghiệp': 'Nhà phát triển' 
  },
  { age: 31 
  }
);
console.log(result1); 
const results2 = partialUpdate(
  { name: 'Alice', age: 30, job: 'Developer' },
  { name: 'Bob', job: 'Designer' }
);
console.log(results2); 

