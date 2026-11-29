function arraySum(arr,sum = 0){
    if(arr.length === 0) return sum;
    return arraySum(arr,sum + arr.pop()); 
}
console.log(arraySum([10,20,30]));