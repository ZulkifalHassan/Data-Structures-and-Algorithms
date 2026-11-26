let array = [1, 2, 7, 8, 5, 6, 12, 8, 9, 1, 9, 2, 8, 4, 3, 12];
let unique = []

for (let i = 0; i < array.length; i++) {
    let duplicate = false;
    let element = array[i];
    for (let j = 0; j < unique.length; j++) {
        if (element == unique[j]) {
            duplicate = true;
        }
    }
    if (!duplicate) {
        unique.push(element)
    }
}

// console.log(unique)



// 


let arrayN = [1, 2, 3, 3, 2, 5, 6, 6, 7, 8]
let dublicateN = [];

for (let i = 0; i < arrayN.length; i++) {
    const element = arrayN[i];
    let dublicate = false

    for (let j = 0; j < dublicateN.length; j++) {
        let ele = dublicateN[j]
        if (element == ele) {
            dublicate = true;
        }
    }
    if (!dublicate) {
        dublicateN.push(element)
    }

}

console.log(dublicateN,"dublicateN")