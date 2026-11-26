// Dessending Order to Sort
let array = [8, 2, 5, 7, 1]

for (let i = array.length - 1; i >= 0; i--) {
    for (let j = array.length - i - 1; j >= 0; j--) {
        if (array[j] > array[j - 1]) {
            let swap = array[j];
            array[j] = array[j - 1];
            array[j - 1] = swap
        }
    }
}

console.log(array)