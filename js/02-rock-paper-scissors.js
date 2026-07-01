//Defining the choices
let choices =['Rock','Paper','Scissors']

//prompting for user input 
let userVal

do {
     userVal = Number(prompt('Please enter your choice - 0 for Rock, 1 for Paper, 2 for Scissors :'))    
} while (userVal < 0 || userVal > 2 || isNaN(userVal));

//Reset the user input to choices and print the choice
let userChoice = choices[userVal]
console.log(`User choice is : ${userChoice}`)

//generate computer's choice 
let randomnum = Math.floor(Math.random() * 3)
//Reset the user input to choices
let compChoice = choices[randomnum]
//prints computer choice
console.log(`Computer choice is : ${compChoice}`)
//compares the user choice and computer's choice and prints the winner
if(userVal === randomnum)
{
    alert(`It's a tie`)
}
else if (
    (userVal === 0 && randomnum === 2)||
    (userVal === 2 && randomnum === 1)||
    (userVal === 1 && randomnum === 0)
)
{
    alert(`User is winner`)
}
else
{
    alert(`Computer is winner`)
}
