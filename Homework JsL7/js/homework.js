let numbers1 = [1, 2, 3];
numbers1[1] = 10;

let strings = ["a", "b", "c"];
strings.push("d");

let numbers2 = [1, 2, 3, 4];
let sum = 0;
for (let i = 0; i < numbers2.length; i = i + 1) {
  sum = sum + numbers2[i];
}
console.log(sum);

let numbers3 = [1, 2, 3, 4, 5];
for (let i = 0; i < numbers3.length; i = i + 1) {
  console.log(numbers3[i]);
}

let lines = ["Hallo", "JavaScript", "Test", "Programmieren", "Code"];
for (let i = 0; i < lines.length; i = i + 1) {
  if (lines[i].length > 5) {
    console.log(lines[i]);
  }
}

let numbers4 = [3, 7, 2, 9, 5, 1, 8, 4, 6, 0];
let max = numbers4[0];
for (let i = 1; i < numbers4.length; i = i + 1) {
  if (numbers4[i] > max) {
    max = numbers4[i];
  }
}
console.log(max);

let numbers5 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for (let i = 0; i < numbers5.length; i = i + 1) {
  if (numbers5[i] % 2 === 0) {
    console.log(numbers5[i]);
  }
}
