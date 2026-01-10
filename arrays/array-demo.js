const arr = []
const arr1 = [1, 2, 3]
const sparseArr = [1 ,, 3]
const grid = [[1, 2], [3, 4]]

const extended = [0, ...arr1, 4, 5]

for (let i = 0; i < arr1.length; i++) {
    console.log(arr1[i])
}

for (const item of arr1) {
    console.log(item)
}

console.log(extended.join(","))