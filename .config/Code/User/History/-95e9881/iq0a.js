
//Question1
let age = 20;
if(age>=18){
    console.log("you are eligible to vote")
}

//Question2
let nmber =15;
if(nmber>=0){
    console.log("number is positive");
}

//Question 3

let password ="mySecret123"
if(password.length>=8){
    console.log("your password is strong enough")
}


//Question 4
let num =24
if(num%2==0){
    console.log("your number is even")
}

//Question5
let temperature=35
if(temperature>30){
    console.log("it is hot outside")
}

//SECTION B
//Question 6
let number2=17
if(number2%2==0){
    console.log("number is even")
}
else{
    console.log("Number is odd")
}

//Question 7
let age2 = 16;
if(age2>=18){
    console.log("you are eligible to vote")
}
else{
    console.log("you are not eligible to vote")
}

//Question 8
let score=45
if(score>=50){
    console.log("You have passed")
}
else{
    console.log("you have failed")
}

//Question 9
let num2 =-12
if(num2>=0){
    console.log("your number is positive")
}
else{
    console.log("your number is negative")
}
//Question 10
let isLoggedIn = false;

if (isLoggedIn) {
  console.log("Welcome back!");
} else {
  console.log("Please log in.");
}
//Question12
let lightColor="Yellow"
if(lightColor=="Green"){
    console.log("Go")
}
else if(lightColor=="Yellow"){
    console.log("Caution")
}
else if(lightColor=="Red"){
    console.log("Stop")
}
else{
    console.log("Invalid traffic light color")
}

let bmi=22.5
if(bmi<18.5){
    console.log("Underweight")
}
else if(bmi>=18.5 && bmi<24.9){
    console.log("Normal weight")
}
else if(bmi>=25 && bmi<29.9){
    console.log("Overweight")
}
else{
    console.log("Obesity")
}
//Question13
let ib=0
if(ib>0){
    console.log("The number is positive")
}
else if(ib<0){
    console.log("The number is negative")
}
else{
    console.log("The number is zero")
}
//Question14
let number = 0;

if (number > 0) {
  console.log("Positive");
} else if (number < 0) {
  console.log("Negative");
} else {
  console.log("Zero");
}
//Question15
let a
ge = 15;

if (age >= 0 && age <= 12) {
  console.log("Child");
} else if (age >= 13 && age <= 19) {
  console.log("Teenager");
} else if (age >= 20 && age <= 59) {
  console.log("Adult");
} else if (age >= 60) {
  console.log("Senior");
} else {
  console.log("Invalid age");
}
//Question16
let temp = 28;

if (temp < 0) {
  console.log("Freezing");
} else if (temp >= 0 && temp <= 15) {
  console.log("Cold");
} else if (temp >= 16 && temp <= 25) {
  console.log("Moderate");
} else if (temp >= 26 && temp <= 35) {
  console.log("Warm");
} else {
  console.log("Hot");
}
//Question17
let purchaseAmount = 150;
let discount;

if (purchaseAmount < 50) {
  discount = 0;
} else if (purchaseAmount >= 50 && purchaseAmount <= 99) {
  discount = 5;
} else if (purchaseAmount >= 100 && purchaseAmount <= 199) {
  discount = 10;
} else {
  discount = 15;
}

console.log("Discount: " + discount + "%");
//Question18
let hour = 14;

if (hour >= 5 && hour <= 11) {
  console.log("Morning");
} else if (hour >= 12 && hour <= 16) {
  console.log("Afternoon");
} else if (hour >= 17 && hour <= 20) {
  console.log("Evening");
} else if ((hour >= 21 && hour <= 23) || hour === 0) {
  console.log("Night");
} else {
  console.log("Invalid hour");
}
//Question19
let day = 3;

switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("Thursday");
    break;
  case 5:
    console.log("Friday");
    break;
  case 6:
    console.log("Saturday");
    break;
  case 7:
    console.log("Sunday");
    break;
  default:
    console.log("Invalid day number");
}
//Question20
let month = 2; // February

switch (month) {
  case 1:
  case 3:
  case 5:
  case 7:
  case 8:
  case 10:
  case 12:
    console.log("31 days");
    break;

  case 4:
  case 6:
  case 9:
  case 11:
    console.log("30 days");
    break;

  case 2:
    console.log("28 days");
    break;

  default:
    console.log("Invalid month number");
}
//Question21
let num1 = 10, numb
er2 = 5, operator = '*';
let result;

switch (operator) {
  case '+':
    result = num1 + num2;
    break;
  case '-':
    result = num1 - num2;
    break;
  case '*':
    result = num1 * num2;
    break;
  case '/':
    if (num2 !== 0) {
      result = num1 / num2;
    } else {
      result = "Cannot divide by zero";
    }
    break;
  default:
    result = "Invalid operator";
}

console.log("Result: " + result);

//Question22
let grade = 'B';