import * as utility from './utility.js'

let n = 153;

// Sum of natural number
console.log("Sum of natural numbers = ",utility.add(n));

// Table of given number
console.log("Table");
utility.mul(n);

// Factors of a number
console.log("Factors of "+n+" are ");
utility.factor(n);

// Prime Number
utility.prime(n);

// Sum of Digits
console.log("Sum of digits: ",utility.sum(n))

// Armstrong Number
utility.arm(n);