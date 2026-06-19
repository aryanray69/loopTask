// Sum Of Natural Numbers
function sumOfNaturalNumbers(n){
    let sum = 0;
    for(let i = 1; i <= n; i++){
    sum = sum + i;
}
return sum;
}

// Table 
function table(n){
    for(let i = 1; i<=10; i++){
        let tablee = n * i;
        console.log(n+" * "+i+" = ",tablee);
    }
}

// Factors of Number
function factorOfNumber(n){
    for(let i = 1; i<=n; i++){
        if( n%i == 0){
            console.log(i);
        }
    }
}

// Checking Prime
function primeCheck(n){
    if(n <= 1){
        console.log("The given number "+n+" is not a prime number");
        return;
    }
    for(let i =2; i<n;i++){
        if(n%i == 0){
            console.log("The given number "+n+" is not a prime number");
            return;
        }
    }
    console.log("The given number "+n+" is a prime number");
}

// Sum of Digits
function sumDigits(n){
    let sum = 0;

    while(n>0){
        let lastDigit = n % 10;
        sum = sum+lastDigit;
        n = Math.floor(n/10); 
    }

    return sum;
}

// Checking Armstrong Number
function armstrongNumber(n){
    let real = n;
    let sum = 0;

    while(n>0){
        let digit = n % 10;
        sum += digit ** 3;
        n = Math.floor(n/10);
    }
    if(sum == real){
        console.log(real + " is an Armstrong Number");
    }else{
        console.log(real + " is not an Armstrong Number");
    }
}

export{
    sumOfNaturalNumbers as add,
    table as mul,
    factorOfNumber as factor,
    primeCheck as prime,
    sumDigits as sum,
    armstrongNumber as arm
}