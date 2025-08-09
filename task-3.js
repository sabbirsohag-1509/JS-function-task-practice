// Write a function called make_avg() which will take an array of integers and
// the size of that array and return the average of those values.

function make_avg(number){
    // console.log(number);
     let sum = 0;
    for(let i = 0; i < number.length; i++){
        sum = sum + number[i];
    }
    let avgNumbers = sum / number.length;
    return avgNumbers;
}
console.log(make_avg([2, 4, 5, 6, 93, 92, 10]).toFixed(2));