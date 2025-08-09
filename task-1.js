// Take four parameters. Multiply the four numbers and then return the result

function multiply(num1, num2, num3, num4){
    console.log(num1, num2, num3, num4);
    let multiplyNumber = num1 * num2 * num3 * num4;

    return multiplyNumber;
}
const result = multiply(4, 2, 5, 10);
console.log("Multiply the four numbers result is:", result);
