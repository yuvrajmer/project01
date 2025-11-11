// 17. Write a JavaScript code snippet that uses arithmetic, comparison, and logical operators to determine if a number is both even and greater than 10. Display the result using console.log.

let number = 20

if(number % 2 === 0 && number > 10)
{
    console.log(number + " Number is even and greaterthan.")
}else
{
    console.log(number + " Number are not match in any situation")
}


// 19. Given num1 = 8 and num2 = 3, use a combination of arithmetic, assignment, and comparison operators to find if num1 is a multiple of num2 after incrementing num1 by 1. Log the result.

let num1 = 8
let num2 = 3

num1 += 1

let mul = (num1 % num2 === 0)

console.log(mul)


// 20. Write a JavaScript code snippet that checks if a given variable age is either less than 18 or greater than 60 using logical operators, and displays the message "Not eligible" using console.log. If neither condition is met, display "Eligible".

let age = 30

if(age < 18 || age > 60)
{
    console.log("Not Eligible")
}else{
    console.log("Eligible")
}