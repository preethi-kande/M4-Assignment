//STEP 1 - halfNumber()
//prompts user to enter a number
let num = Number(prompt("Enter a number : "))
//calculates the half number
function halfNumber(num){
    return (num/2)
}
//prints the output
console.log(String(`Half of ${num} is ${halfNumber(num)}`))


//STEP 2 - squareNumber()
//prompts user to enter a number
let sqnum = Number(prompt("Enter a number : "))
//calculates the square of number
function squareNumber(sqnum){
    return (Math.pow(sqnum,2))
}
//prints output
console.log(String(`The result of squaring the number ${sqnum} is ${squareNumber(sqnum)}`))


//STEP 3 - percentOf()
//prompts user to enter 2 nums
let num1 = Number(prompt("Enter a number 1 : "))
let num2 = Number(prompt("Enter a number 2 : "))
//calculates percentof 2 numbers
function percentOf(num1,num2){
    return ((num1/num2)*100)
}
//prints output
console.log(`${num1} is ${percentOf(num1,num2)}% of ${num2}`)


//STEP 4 - findModulus()
//prompts user to enter 2 nums
let mod1 = Number(prompt("Enter a number 1 : "))
let mod2 = Number(prompt("Enter a number 2 : "))
//calculates modulus of 2 numbers
function findModulus(mod1,mod2){
    return (mod1 % mod2)
}
//prints output
console.log(`${findModulus(mod1,mod2)} is the modulus of ${mod1} and ${mod2}`)