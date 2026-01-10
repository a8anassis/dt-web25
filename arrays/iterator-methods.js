const students = ['Alice', 'Andreas', 'Bob', 'Costas']

students.forEach(function(val) {
    console.log(val)
})

students.forEach(stu => console.log(stu))

let filtered = students.filter(student => student === 'Andreas')

let mapped = students.map(student => "Student: " + student)
console.log(mapped)

const numbers = [1, 2, 3, 4, 5]
let sum = numbers.reduce((total, val) => total + val, 0)
console.log(sum)
