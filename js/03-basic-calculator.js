//defining variables
let calNum1, calNum2, operation
// ADD A FUNCTION CALLED CALCULATE
function calculate(calNum1,calNum2,operation){
    let result
switch (operation)
{
    case "add" :
      result =  calNum1 + calNum2
        break
    case "subtract" :
      result =  calNum1 - calNum2
        break
    case "multiply" :
      result =  calNum1 * calNum2
        break
    case "divide" :
      result =  calNum1/calNum2
        break
    default:
        result = null

}
return result
}

do {
// COLLECT FIRST NUMBER FROM USER
calNum1 = Number(prompt(`Enter a number1 : `))

// COLLECT SECOND NUMBER FROM USER
calNum2 = Number(prompt(`Enter a number2 : `))

// COLLECT OPERATION TO PERFORM (+,-,*,/) FROM USER
operation = prompt(`Please enter an operation you would like to perform (add, subtract, multiply, divide) - `)

// CALL THE FUNCTION AND RETURN THE RESULT WITHIN AN ALERT
result = calculate(calNum1, calNum2, operation);

    if (result === null) {
        alert("Invalid operation entered. Please try again.");
    }
}
while (result === null)

console.log(calNum1)
console.log(calNum2)
console.log(operation)
// DISPLAY RESULT
alert(`Result is : ${result}`)