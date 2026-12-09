
export function groupBy<T, K>(
  items: T[],
  getKey: (item: T) => K,
): Record<string, T[]> {
  const groups: Record<string, T[]> = {};

  for (const item of items) {
    const key = String(getKey(item));

    if (!groups[key]) {
      groups[key] = [];
    }

    groups[key].push(item);
  }

  return groups;
}



// interface Student {
//   name: string;
//   grade: string;
//   age: number;
// }

// const students: Student[] = [
//   { name: "ahmad", grade: "one", age: 7 },
//   { name: "sarah", grade: "two", age: 8 },
//   { name: "mohammed", grade: "one", age: 7 },
//   { name: "fatima", grade: "three", age: 9 },
//   { name: "ali", grade: "two", age: 8 },
// ];

// const groupedByGrade = groupBy(students, (student) => student.grade);

// console.log(groupedByGrade);