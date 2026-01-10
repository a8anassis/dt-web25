const s = "Coding"
const s1 = 'Digital'
const fullName = `This is a ${s} and ${s1}`

console.log(fullName)

const substr = s1.substring(0, 5)
console.log(substr)

const aSlice = s.slice(4, 6)
const anotherSlice = s.slice(-2)
console.log(aSlice)
console.log(anotherSlice)


for (const letter of s) {
    console.log(letter)
}

for (let i = 0; i < s.length; i++) {
    console.log(s[i])
}

const finalStr = s + s1

let firstname = "Alice"
if (firstname.trim() === "Alice") {
    console.log("EQUALS")
} else {
    console.log("NOT EQULAS")
}