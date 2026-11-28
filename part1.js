function calcEven(num){
    if(num === 0 || num === 1 || num % 2 !== 0) return false;
    return true;
}
console.log(calcEven(12));