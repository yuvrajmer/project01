// 15. Write a JavaScript code snippet that checks if a number is positive, negative, or zero using nested if-else statements. Display the appropriate message using console.log.

let number = 10

if(number >= 0)
{
    if(number === 0)
    {
        console.log("The number is zero.")
    }
    else
    {
        console.log("The number is positive.")
    }
}
else
{
    console.log("The number is negative.")
}



// 16. Write a JavaScript code using nested if-else statements to determine the grade of a student based on the following conditions:
// Grade "A" if score is 90 or above
// Grade "B" if score is between 80 and 89
// Grade "C" if score is between 70 and 79
// Grade "D" if score is below 70
// Assume the score is 75.

let score = 75

if(score >= 90)
{
    console.log("Your Grade is A.")
}else if(score >= 80)
{
    console.log("Your Grade is B.")
}else if(score >= 70)
{
    console.log("Your Grade is C.")
}else{
    console.log("Your Grade is D.")
}