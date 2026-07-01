/* Given a number n, determine whether it is a prime number or not. A prime number is a
number greater than 1 that has no positive divisors other than 1 and itself. */

let n: number = 14;
let i: number;
let j: number = 0;
for (i = 1; i <= n; i++) {
    if (n % i == 0) {
        j++;
        if (j >= 3) {
            console.log(n + " is not a prime number.");
            break;
        }
    }
}
if (j < 2) {
    console.log(n + " is not a prime number.");
}  
else if (j == 2) {
    console.log(n + " is a prime number.");
}
 

