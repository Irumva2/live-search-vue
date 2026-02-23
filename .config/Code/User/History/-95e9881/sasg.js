// =======================
// SECTION 1
// =======================

// 1
let ageQ1 = 20;
if (ageQ1 >= 18) {
  console.log("Q1: You are eligible to vote.");
}

// 2
let numberQ2 = 15;
if (numberQ2 > 0) {
  console.log("Q2: The number is positive.");
}

// 3
let passwordQ3 = "mySecret123";
if (passwordQ3.length >= 8) {
  console.log("Q3: Password is strong enough.");
}

// 4
let evenCheckQ4 = 24;
if (evenCheckQ4 % 2 === 0) {
  console.log("Q4: The number is even.");
}

// 5
let temperatureQ5 = 35;
if (temperatureQ5 > 30) {
  console.log("Q5: It's hot outside!");
}

// =======================
// SECTION 2
// =======================

// 6
let numberQ6 = 17;
if (numberQ6 % 2 === 0) {
  console.log("Q6: Even");
} else {
  console.log("Q6: Odd");
}

// 7
let ageQ7 = 16;
if (ageQ7 >= 18) {
  console.log("Q7: Eligible to vote");
} else {
  console.log("Q7: Not eligible to vote");
}

// 8
let scoreQ8 = 45;
if (scoreQ8 >= 50) {
  console.log("Q8: Passed");
} else {
  console.log("Q8: Failed");
}

// 9
let numberQ9 = -12;
if (numberQ9 > 0) {
  console.log("Q9: Positive");
} else if (numberQ9 < 0) {
  console.log("Q9: Negative");
} else {
  console.log("Q9: Zero");
}

// 10
let loginStatusQ10 = false;
if (loginStatusQ10) {
  console.log("Q10: Welcome back!");
} else {
  console.log("Q10: Please log in.");
}

// =======================
// SECTION 3
// =======================

// 11
let gradeScoreQ11 = 85;
if (gradeScoreQ11 >= 90) console.log("Q11: A");
else if (gradeScoreQ11 >= 80) console.log("Q11: B");
else if (gradeScoreQ11 >= 70) console.log("Q11: C");
else if (gradeScoreQ11 >= 60) console.log("Q11: D");
else console.log("Q11: F");

// 12
let trafficColorQ12 = "yellow";
if (trafficColorQ12 === "red") console.log("Q12: Stop");
else if (trafficColorQ12 === "yellow") console.log("Q12: Slow down");
else if (trafficColorQ12 === "green") console.log("Q12: Go");
else console.log("Q12: Invalid color");

// 13
let bmiValueQ13 = 22.5;
if (bmiValueQ13 < 18.5) console.log("Q13: Underweight");
else if (bmiValueQ13 < 25) console.log("Q13: Normal");
else if (bmiValueQ13 < 30) console.log("Q13: Overweight");
else console.log("Q13: Obese");

// 14
let numberQ14 = 0;
if (numberQ14 > 0) console.log("Q14: Positive");
else if (numberQ14 < 0) console.log("Q14: Negative");
else console.log("Q14: Zero");

// 15
let ageGroupQ15 = 15;
if (ageGroupQ15 <= 12) console.log("Q15: Child");
else if (ageGroupQ15 <= 19) console.log("Q15: Teenager");
else if (ageGroupQ15 <= 59) console.log("Q15: Adult");
else console.log("Q15: Senior");

// 16
let tempQ16 = 28;
if (tempQ16 < 0) console.log("Q16: Freezing");
else if (tempQ16 <= 15) console.log("Q16: Cold");
else if (tempQ16 <= 25) console.log("Q16: Moderate");
else if (tempQ16 <= 35) console.log("Q16: Warm");
else console.log("Q16: Hot");

// 17
let purchaseQ17 = 150;
if (purchaseQ17 < 50) console.log("Q17: 0%");
else if (purchaseQ17 < 100) console.log("Q17: 5%");
else if (purchaseQ17 < 200) console.log("Q17: 10%");
else console.log("Q17: 15%");

// 18
let hourQ18 = 14;
if (hourQ18 >= 5 && hourQ18 <= 11) console.log("Q18: Morning");
else if (hourQ18 <= 16) console.log("Q18: Afternoon");
else if (hourQ18 <= 20) console.log("Q18: Evening");
else console.log("Q18: Night");

// =======================
// SECTION 4 (SWITCH)
// =======================

// 19
let dayQ19 = 3;
switch(dayQ19){
  case 1: console.log("Q19: Monday"); break;
  case 2: console.log("Q19: Tuesday"); break;
  case 3: console.log("Q19: Wednesday"); break;
  case 4: console.log("Q19: Thursday"); break;
  case 5: console.log("Q19: Friday"); break;
  case 6: console.log("Q19: Saturday"); break;
  case 7: console.log("Q19: Sunday"); break;
  default: console.log("Q19: Invalid");
}

// 20
let monthQ20 = 2;
switch(monthQ20){
  case 2: console.log("Q20: 28 days"); break;
  case 4: case 6: case 9: case 11:
    console.log("Q20: 30 days"); break;
  default: console.log("Q20: 31 days");
}

// 21
let numA_Q21 = 10, numB_Q21 = 5, operatorQ21 = '*';
switch(operatorQ21){
  case '+': console.log("Q21:", numA_Q21 + numB_Q21); break;
  case '-': console.log("Q21:", numA_Q21 - numB_Q21); break;
  case '*': console.log("Q21:", numA_Q21 * numB_Q21); break;
  case '/': console.log("Q21:", numA_Q21 / numB_Q21); break;
}

// 22
let fruitQ22 = "Mango";
switch(fruitQ22){
  case "Apple": console.log("Q22: $2"); break;
  case "Banana": console.log("Q22: $1"); break;
  case "Orange": console.log("Q22: $3"); break;
  case "Mango": console.log("Q22: $4"); break;
  default: console.log("Q22: Unknown");
}

// 23
let gradeLetterQ23 = "B";
switch(gradeLetterQ23){
  case "A": console.log("Q23: 4.0"); break;
  case "B": console.log("Q23: 3.0"); break;
  case "C": console.log("Q23: 2.0"); break;
  case "D": console.log("Q23: 1.0"); break;
  case "F": console.log("Q23: 0.0"); break;
}

// 24
let seasonMonthQ24 = 7;
switch(seasonMonthQ24){
  case 12: case 1: case 2:
    console.log("Q24: Winter"); break;
  case 3: case 4: case 5:
    console.log("Q24: Spring"); break;
  case 6: case 7: case 8:
    console.log("Q24: Summer"); break;
  case 9: case 10: case 11:
    console.log("Q24: Fall");
}

// 25
let coffeeSizeQ25 = "Large";
switch(coffeeSizeQ25){
  case "Small": console.log("Q25: $2.50"); break;
  case "Medium": console.log("Q25: $3.50"); break;
  case "Large": console.log("Q25: $4.50"); break;
  case "Extra Large": console.log("Q25: $5.50");
}
// =======================
// SECTION 5 (26–35)
// =======================

// 26
let userInputQ26 = "admin";
let passInputQ26 = "pass123";
let storedUserQ26 = "admin";
let storedPassQ26 = "pass123";

if (userInputQ26 === storedUserQ26) {
  if (passInputQ26 === storedPassQ26) {
    console.log("Q26: Login successful");
  } else {
    console.log("Q26: Incorrect password");
  }
} else {
  console.log("Q26: Username not found");
}

// 27
let gpaValueQ27 = 3.8;
let incomeValueQ27 = 45000;

if (gpaValueQ27 >= 3.5) {
