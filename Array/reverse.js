let array = [1, 2, 3, 4, 5, 6];
let reverse = []

// for (let i = array.length - 1; i >= 0; i--) {
//     const element = array[i];
//     reverse.push(element)
// }

// console.log(reverse)



for (let i = array.length - 1; i >= 0; i--) {
    const element = array[i];
    reverse.push(element)
}

console.log(reverse)