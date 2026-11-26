
let unsort = [8, 7, 5, 2, 1]



for (let i = 0; i < unsort.length; i++) {

    for (let j = 0; j < unsort.length - i - 1; j++) {

        if (unsort[j] > unsort[j + 1]) {
            let swap = unsort[j];
            unsort[j] = unsort[j + 1];
            unsort[j + 1] = swap;
        }
    }

}


console.log(unsort)