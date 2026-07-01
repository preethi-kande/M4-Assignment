//STEP 1 - halfNumber()

let num = Number(prompt("Enter a number : "))
function halfNumber(num){
    return (num/2)
}
console.log(String(`Half of ${num} is ${halfNumber(num)}`))


//STEP 2 - squareNumber()

let sqnum = Number(prompt("Enter a number : "))
function squareNumber(sqnum){
    return (Math.pow(sqnum,2))
}
console.log(String(`The result of squaring the number ${sqnum} is ${squareNumber(sqnum)}`))


//STEP 3 - percentOf()

let num1 = Number(prompt("Enter a number 1 : "))
let num2 = Number(prompt("Enter a number 2 : "))
function percentOf(num1,num2){
    return ((num1/num2)*100)
}
console.log(`${num1} is ${percentOf(num1,num2)}% of ${num2}`)


//STEP 4 - findModulus()

let mod1 = Number(prompt("Enter a number 1 : "))
let mod2 = Number(prompt("Enter a number 2 : "))
function findModulus(mod1,mod2){
    return (mod1 % mod2)
}
console.log(`${findModulus(mod1,mod2)} is the modulus of ${mod1} and ${mod2}`)