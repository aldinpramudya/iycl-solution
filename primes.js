function Primes(num){
    if (num <= 1) return console.log(num + "\nFalse");
    for (let i = 2; i <= Math.sqrt(num); i++){
        if(num % i === 0) {
            return console.log(num + "\nFalse");
        }
    }
    return console.log(num + "\nTrue");
};

Primes(6);