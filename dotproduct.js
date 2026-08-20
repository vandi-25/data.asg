function dotProduct(v1, v2, n) {
    let ps = 0;
    for (let i = 0; i < n; i++) {
        ps += v1[i] * v2[i];
    }
    return ps;
}

function checkOrthogonalPairs(n) {
    for (let k = 0; k < n; k++) {
        let dim = Number(prompt("Enter the number of components for pair " + (k + 1)));

        let v1 = [];
        let v2 = [];

        for (let i = 0; i < dim; i++) {
            v1.push(Number(prompt("Enter component " + (i + 1) + " of vector 1 (pair " + (k + 1) + ")")));
        }
        for (let i = 0; i < dim; i++) {
            v2.push(Number(prompt("Enter component " + (i + 1) + " of vector 2 (pair " + (k + 1) + ")")));
        }

        if (dotProduct(v1, v2, dim) === 0) {
            console.log("Pair " + (k + 1) + ": the vectors ARE orthogonal");
        } else {
            console.log("Pair " + (k + 1) + ": the vectors are NOT orthogonal");
        }
    }
}

let n = Number(prompt("Enter the number of pairs of vectors"));
checkOrthogonalPairs(n);