let array = [1, 2, 3, 4, 5, 6];

let sum = Math.floor("")

function sumOfTwo(index_1, index_2) {

    for (let x = index_1; x <= index_2; x++) {
        const element = array[x];
        // console.log(element)
        sum += element
    }

}

sumOfTwo(1, 3)

console.log(sum)

