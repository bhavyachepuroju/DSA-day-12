let visits = [10, 20, 30, 40, 50, 60, 70]
//k=3

function update(visits, k) {
    let maxSum = 0;
    for (i = 0; i <= visits.length - k; i++) {
        let currentSum = 0;
        for (j = i; j < i + k; j++) {
            currentSum += visits[j];
        }
        if (currentSum > maxSum) {
            maxSum = currentSum;
        }
    }
    return maxSum;
}
console.log(update(visits, 3))