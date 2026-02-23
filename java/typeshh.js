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
  if (incomeValueQ27 < 50000) {
    console.log("Q27: Scholarship approved");
  } else {
    console.log("Q27: Income too high");
  }
} else {
  console.log("Q27: GPA too low");
}

// 28
let triA_Q28 = 5, triB_Q28 = 5, triC_Q28 = 8;

if (triA_Q28 + triB_Q28 > triC_Q28 &&
    triA_Q28 + triC_Q28 > triB_Q28 &&
    triB_Q28 + triC_Q28 > triA_Q28) {

  if (triA_Q28 === triB_Q28 && triB_Q28 === triC_Q28) {
    console.log("Q28: Equilateral");
  } else if (triA_Q28 === triB_Q28 || triB_Q28 === triC_Q28 || triA_Q28 === triC_Q28) {
    console.log("Q28: Isosceles");
  } else {
    console.log("Q28: Scalene");
  }

} else {
  console.log("Q28: Not a valid triangle");
}

// 29
let viewerAgeQ29 = 25;
let weekendFlagQ29 = true;
let ticketCostQ29;

if (viewerAgeQ29 < 12) ticketCostQ29 = 8;
else if (viewerAgeQ29 <= 64) ticketCostQ29 = 12;
else ticketCostQ29 = 9;

if (weekendFlagQ29) {
  ticketCostQ29 *= 1.2;
}

console.log("Q29:", ticketCostQ29);

// 30
let yearCheckQ30 = 2024;

if (yearCheckQ30 % 4 === 0) {
  if (yearCheckQ30 % 100 === 0) {
    if (yearCheckQ30 % 400 === 0) {
      console.log("Q30: Leap year");
    } else {
      console.log("Q30: Not leap year");
    }
  } else {
    console.log("Q30: Leap year");
  }
} else {
  console.log("Q30: Not leap year");
}

// 31
let attendRateQ31 = 80;
let paymentStatusQ31 = true;

if (attendRateQ31 >= 75) {
  if (paymentStatusQ31) {
    console.log("Q31: Exam allowed");
  } else {
    console.log("Q31: Fees unpaid");
  }
} else {
  console.log("Q31: Attendance too low");
}

// 32
let rangeNumberQ32 = 75;

if (rangeNumberQ32 >= 1 && rangeNumberQ32 <= 100) {
  if (rangeNumberQ32 <= 50) {
    console.log("Q32: Lower half");
  } else {
    console.log("Q32: Upper half");
  }
} else {
  console.log("Q32: Out of range");
}

// 33
let creditValueQ33 = 700;
let salaryValueQ33 = 45000;
let jobYearsQ33 = 3;

if (creditValueQ33 >= 650) {
  if (salaryValueQ33 >= 30000) {
    if (jobYearsQ33 >= 2) {
      console.log("Q33: Loan approved");
    } else {
      console.log("Q33: Not enough work history");
    }
  } else {
    console.log("Q33: Income too low");
  }
} else {
  console.log("Q33: Credit too low");
}

// 34
let mailInputQ34 = "user@example.com";

if (mailInputQ34.includes("@")) {
  if (mailInputQ34.includes(".com") || mailInputQ34.includes(".org")) {
    console.log("Q34: Email valid");
  } else {
    console.log("Q34: Invalid domain");
  }
} else {
  console.log("Q34: Invalid format");
}

// 35
let marksQ35 = 96;

if (marksQ35 >= 90) {
  if (marksQ35 >= 95) {
    console.log("Q35: A with Honors");
  } else {
    console.log("Q35: A");
  }
} else if (marksQ35 >= 80) {
  console.log("Q35: B");
} else if (marksQ35 >= 70) {
  console.log("Q35: C");
} else if (marksQ35 >= 60) {
  console.log("Q35: D");
} else {
  console.log("Q35: F");
}

// =======================
// SECTION 6 + BONUS (36–45)
// =======================

// 36
let cartValueQ36 = 150;
let memberFlagQ36 = true;
let discountRateQ36 = 0;

if (cartValueQ36 < 50) discountRateQ36 = 0;
else if (cartValueQ36 < 100) discountRateQ36 = 0.05;
else if (cartValueQ36 < 200) discountRateQ36 = 0.10;
else discountRateQ36 = 0.15;

let totalCostQ36 = cartValueQ36 - (cartValueQ36 * discountRateQ36);

if (memberFlagQ36) {
  totalCostQ36 -= totalCostQ36 * 0.05;
}

console.log("Q36:", totalCostQ36);

// 37
let enteredPinQ37 = 1234;
let storedPinQ37 = 1234;
let withdrawAmountQ37 = 50;
let accountBalanceQ37 = 200;

if (enteredPinQ37 === storedPinQ37) {
  if (withdrawAmountQ37 % 10 === 0) {
    if (withdrawAmountQ37 <= accountBalanceQ37) {
      console.log("Q37: Withdrawal successful");
    } else {
      console.log("Q37: Insufficient funds");
    }
  } else {
    console.log("Q37: Must withdraw multiples of 10");
  }
} else {
  console.log("Q37: Wrong PIN");
}

// 38
let attendPercentQ38 = 80;
let assignmentMarkQ38 = 75;
let examMarkQ38 = 65;

if (attendPercentQ38 >= 75) {
  if (assignmentMarkQ38 >= 70 && examMarkQ38 >= 60) {
    console.log("Q38: Passed");
  } else {
    console.log("Q38: Failed academics");
  }
} else {
  console.log("Q38: Failed attendance");
}

// 39
let pizzaSizeQ39 = "Large";
let toppingCountQ39 = 2;
let deliveryFlagQ39 = true;
let pizzaTotalQ39;

switch(pizzaSizeQ39){
  case "Small": pizzaTotalQ39 = 8; break;
  case "Medium": pizzaTotalQ39 = 10; break;
  case "Large": pizzaTotalQ39 = 12; break;
  default: pizzaTotalQ39 = 0;
}

pizzaTotalQ39 += toppingCountQ39 * 1.5;

if (deliveryFlagQ39) {
  pizzaTotalQ39 += 3;
}

console.log("Q39:", pizzaTotalQ39);

// 40
let applicantAgeQ40 = 28;
let degreeTypeQ40 = "Bachelor";
let yearsExpQ40 = 3;
let skillFlagQ40 = true;

if (applicantAgeQ40 >= 18 && applicantAgeQ40 <= 65) {
  switch(degreeTypeQ40){
    case "PhD":
    case "Master":
    case "Bachelor":
      if (yearsExpQ40 >= 2 && skillFlagQ40) {
        console.log("Q40: Highly Eligible");
      } else {
        console.log("Q40: Partially Eligible");
      }
      break;
    case "HS":
      console.log("Q40: Minimum Qualification");
      break;
    default:
      console.log("Q40: Not Qualified");
  }
} else {
  console.log("Q40: Age not eligible");
}

// 41
let incomeValueQ41 = 55000;
let marriageStatusQ41 = true;
let dependentCountQ41 = 2;
let taxRateQ41;

if (incomeValueQ41 < 10000) taxRateQ41 = 0;
else if (incomeValueQ41 < 40000) taxRateQ41 = 0.10;
else if (incomeValueQ41 < 100000) taxRateQ41 = 0.20;
else taxRateQ41 = 0.30;

let taxAmountQ41 = incomeValueQ41 * taxRateQ41;

if (marriageStatusQ41) taxAmountQ41 *= 0.85;

taxAmountQ41 -= dependentCountQ41 * 500;

console.log("Q41:", taxAmountQ41);

// 42
let packageWeightQ42 = 5;
let travelDistanceQ42 = 500;
let shippingModeQ42 = "Express";
let shippingCostQ42 = 0;

if (packageWeightQ42 <= 5) shippingCostQ42 = 10;
else if (packageWeightQ42 <= 20) shippingCostQ42 = 20;
else shippingCostQ42 = 30;

if (travelDistanceQ42 > 300) shippingCostQ42 += 15;

switch(shippingModeQ42){
  case "Standard": shippingCostQ42 += 5; break;
  case "Express": shippingCostQ42 += 15; break;
  case "Overnight": shippingCostQ42 += 25; break;
}

console.log("Q42:", shippingCostQ42);

// 43
let baseBillQ43 = 95;
let serviceLevelQ43 = "Excellent";
let finalBillQ43 = baseBillQ43 * 1.08;

switch(serviceLevelQ43){
  case "Poor": finalBillQ43 *= 1.10; break;
  case "Good": finalBillQ43 *= 1.15; break;
  case "Excellent": finalBillQ43 *= 1.20; break;
}

if (finalBillQ43 > 100) finalBillQ43 *= 0.95;

console.log("Q43:", finalBillQ43);

// 44
let securePassQ44 = "MyP@ss123";
let strengthScoreQ44 = 0;

if (securePassQ44.length >= 8) {
  if (/[A-Z]/.test(securePassQ44)) strengthScoreQ44++;
  if (/[a-z]/.test(securePassQ44)) strengthScoreQ44++;
  if (/[0-9]/.test(securePassQ44)) strengthScoreQ44++;
  if (/[^A-Za-z0-9]/.test(securePassQ44)) strengthScoreQ44++;
}

if (strengthScoreQ44 === 4) console.log("Q44: Very Strong");
else if (strengthScoreQ44 === 3) console.log("Q44: Strong");
else if (strengthScoreQ44 === 2) console.log("Q44: Medium");
else console.log("Q44: Weak");

// 45
let seatCategoryQ45 = "Premium";
let attendeeAgeQ45 = 20;
let studentFlagQ45 = true;
let earlyBirdQ45 = true;
let memberStatusQ45 = false;
let seatPriceQ45;

switch(seatCategoryQ45){
  case "VIP": seatPriceQ45 = 100; break;
  case "Premium": seatPriceQ45 = 70; break;
  case "Regular": seatPriceQ45 = 40; break;
  default: seatPriceQ45 = 0;
}

if (attendeeAgeQ45 < 12) seatPriceQ45 *= 0.5;
else if (studentFlagQ45) seatPriceQ45 *= 0.8;
else if (attendeeAgeQ45 >= 65) seatPriceQ45 *= 0.7;

if (earlyBirdQ45) seatPriceQ45 *= 0.9;
if (memberStatusQ45) seatPriceQ45 *= 0.9;

console.log("Q45:", seatPriceQ45);
