let age = 20;

if (age >= 18) {
  console.log("You are eligible to vote.");
}
let number = 15;

if (number > 0) {
  console.log("The number is positive.");
}
let password = "mySecret123";

if (password.length >= 8) {
  console.log("Password is strong enough.");
}
let num = 24;

if (num % 2 === 0) {
  console.log("The number is even.");
}
let temperature = 35;

if (temperature > 30) {
  console.log("It's hot outside!");
}
let number = 17;

if (number % 2 === 0) {
  console.log("The number is even.");
} else {
  console.log("The number is odd.");
}
let age = 16;

if (age >= 18) {
  console.log("You are eligible to vote.");
} else {
  console.log("You are not eligible to vote.");
}
let score = 45;

if (score >= 50) {
  console.log("You passed.");
} else {
  console.log("You failed.");
}
let number = -12;

if (number > 0) {
  console.log("Positive number.");
} else if (number < 0) {
  console.log("Negative number.");
} else {
  console.log("Zero.");
}
let isLoggedIn = false;

if (isLoggedIn) {
  console.log("Welcome back!");
} else {
  console.log("Please log in.");
}
let score = 85;

if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 80) {
  console.log("Grade: B");
} else if (score >= 70) {
  console.log("Grade: C");
} else if (score >= 60) {
  console.log("Grade: D");
} else {
  console.log("Grade: F");
}
let lightColor = "yellow";

if (lightColor === "red") {
  console.log("Stop");
} else if (lightColor === "yellow") {
  console.log("Slow down");
} else if (lightColor === "green") {
  console.log("Go");
} else {
  console.log("Invalid color");
}
let bmi = 22.5;

if (bmi < 18.5) {
  console.log("Underweight");
} else if (bmi < 25) {
  console.log("Normal");
} else if (bmi < 30) {
  console.log("Overweight");
} else {
  console.log("Obese");
}
let number = 0;

if (number > 0) {
  console.log("Positive");
} else if (number < 0) {
  console.log("Negative");
} else {
  console.log("Zero");
}
let age = 15;

if (age <= 12) {
  console.log("Child");
} else if (age <= 19) {
  console.log("Teenager");
} else if (age <= 59) {
  console.log("Adult");
} else {
  console.log("Senior");
}
let temp = 28;

if (temp < 0) {
  console.log("Freezing");
} else if (temp <= 15) {
  console.log("Cold");
} else if (temp <= 25) {
  console.log("Moderate");
} else if (temp <= 35) {
  console.log("Warm");
} else {
  console.log("Hot");
}
let purchaseAmount = 150;

if (purchaseAmount < 50) {
  console.log("0% discount");
} else if (purchaseAmount < 100) {
  console.log("5% discount");
} else if (purchaseAmount < 200) {
  console.log("10% discount");
} else {
  console.log("15% discount");
}
let hour = 14;

if (hour >= 5 && hour <= 11) {
  console.log("Morning");
} else if (hour <= 16) {
  console.log("Afternoon");
} else if (hour <= 20) {
  console.log("Evening");
} else {
  console.log("Night");
}
let day = 3;

switch(day) {
  case 1: console.log("Monday"); break;
  case 2: console.log("Tuesday"); break;
  case 3: console.log("Wednesday"); break;
  case 4: console.log("Thursday"); break;
  case 5: console.log("Friday"); break;
  case 6: console.log("Saturday"); break;
  case 7: console.log("Sunday"); break;
  default: console.log("Invalid day");
}
let month = 2;

switch(month) {
  case 2:
    console.log("28 days");
    break;
  case 4: case 6: case 9: case 11:
    console.log("30 days");
    break;
  default:
    console.log("31 days");
}
let num1 = 10, num2 = 5, operator = '*';

switch(operator) {
  case '+': console.log("Result:", num1 + num2); break;
  case '-': console.log("Result:", num1 - num2); break;
  case '*': console.log("Result:", num1 * num2); break;
  case '/': console.log("Result:", num1 / num2); break;
  default: console.log("Invalid operator");
}
let fruit = "Mango";

switch(fruit) {
  case "Apple": console.log("$2"); break;
  case "Banana": console.log("$1"); break;
  case "Orange": console.log("$3"); break;
  case "Mango": console.log("$4"); break;
  default: console.log("Unknown fruit");
}
let grade = 'B';

switch(grade) {
  case 'A': console.log("4.0"); break;
  case 'B': console.log("3.0"); break;
  case 'C': console.log("2.0"); break;
  case 'D': console.log("1.0"); break;
  case 'F': console.log("0.0"); break;
}
let month = 7;

switch(month) {
  case 12: case 1: case 2:
    console.log("Winter"); break;
  case 3: case 4: case 5:
    console.log("Spring"); break;
  case 6: case 7: case 8:
    console.log("Summer"); break;
  case 9: case 10: case 11:
    console.log("Fall"); break;
}
let size = "Large";

switch(size) {
  case "Small": console.log("$2.50"); break;
  case "Medium": console.log("$3.50"); break;
  case "Large": console.log("$4.50"); break;
  case "Extra Large": console.log("$5.50"); break;
}
let username = "admin", password = "pass123";
let correctUsername = "admin", correctPassword = "pass123";

if (username === correctUsername) {
  if (password === correctPassword) {
    console.log("Login successful.");
  } else {
    console.log("Incorrect password.");
  }
} else {
  console.log("Username not found.");
}
let gpa = 3.8, familyIncome = 45000;

if (gpa >= 3.5) {
  if (familyIncome < 50000) {
    console.log("Eligible for scholarship.");
  } else {
    console.log("Income too high.");
  }
} else {
  console.log("GPA too low.");
}
let side1 = 5, side2 = 5, side3 = 8;

if (side1 + side2 > side3 &&
    side1 + side3 > side2 &&
    side2 + side3 > side1) {

  if (side1 === side2 && side2 === side3) {
    console.log("Equilateral");
  } else if (side1 === side2 || side2 === side3 || side1 === side3) {
    console.log("Isosceles");
  } else {
    console.log("Scalene");
  }

} else {
  console.log("Not a valid triangle.");
}
let age = 25, isWeekend = true;
let price;

if (age < 12) {
  price = 8;
} else if (age <= 64) {
  price = 12;
} else {
  price = 9;
}

if (isWeekend) {
  price = price * 1.2;
}

console.log("Ticket price:", price);
let year = 2024;

if (year % 4 === 0) {
  if (year % 100 === 0) {
    if (year % 400 === 0) {
      console.log("Leap year");
    } else {
      console.log("Not a leap year");
    }
  } else {
    console.log("Leap year");
  }
} else {
  console.log("Not a leap year");
}
let attendance = 80, feesPaid = true;

if (attendance >= 75) {
  if (feesPaid) {
    console.log("Allowed to take exam.");
  } else {
    console.log("Fees not paid.");
  }
} else {
  console.log("Attendance too low.");
}
let number = 75;

if (number >= 1 && number <= 100) {
  if (number <= 50) {
    console.log("Lower half (1-50)");
  } else {
    console.log("Upper half (51-100)");
  }
} else {
  console.log("Out of range");
}
let creditScore = 700, income = 45000, employmentYears = 3;

if (creditScore >= 650) {
  if (income >= 30000) {
    if (employmentYears >= 2) {
      console.log("Loan approved.");
    } else {
      console.log("Insufficient employment history.");
    }
  } else {
    console.log("Income too low.");
  }
} else {
  console.log("Credit score too low.");
}
let email = "user@example.com";

if (email.includes("@")) {
  if (email.includes(".com") || email.includes(".org")) {
    console.log("Valid email.");
  } else {
    console.log("Invalid domain.");
  }
} else {
  console.log("Invalid email format.");
}
let score = 96;

if (score >= 90) {
  if (score >= 95) {
    console.log("Grade: A with Honors");
  } else {
    console.log("Grade: A");
  }
} else if (score >= 80) {
  console.log("Grade: B");
} else if (score >= 70) {
  console.log("Grade: C");
} else if (score >= 60) {
  console.log("Grade: D");
} else {
  console.log("Grade: F");
}
let cartTotal = 150, isMember = true;
let discount = 0;

if (cartTotal < 50) {
  discount = 0;
} else if (cartTotal < 100) {
  discount = 0.05;
} else if (cartTotal < 200) {
  discount = 0.10;
} else {
  discount = 0.15;
}

let finalPrice = cartTotal - (cartTotal * discount);

if (isMember) {
  finalPrice -= finalPrice * 0.05;
}

console.log("Final price:", finalPrice);
let pin = 1234, correctPin = 1234, amount = 50, balance = 200;

if (pin === correctPin) {
  if (amount % 10 === 0) {
    if (amount <= balance) {
      console.log("Withdrawal successful.");
    } else {
      console.log("Insufficient balance.");
    }
  } else {
    console.log("Amount must be divisible by 10.");
  }
} else {
  console.log("Incorrect PIN.");
}
let attendance = 80, assignmentScore = 75, examScore = 65;

if (attendance >= 75) {
  if (assignmentScore >= 70 && examScore >= 60) {
    console.log("Student passed.");
  } else {
    console.log("Failed due to low academic scores.");
  }
} else {
  console.log("Failed due to low attendance.");
}
let size = "Large", toppings = 2, needsDelivery = true;
let price;

switch(size) {
  case "Small": price = 8; break;
  case "Medium": price = 10; break;
  case "Large": price = 12; break;
  default: price = 0;
}

price += toppings * 1.5;

if (needsDelivery) {
  price += 3;
}

console.log("Total price:", price);
let age = 28, education = "Bachelor", experience = 3, hasSkill = true;

if (age >= 18 && age <= 65) {

  switch(education) {
    case "PhD":
    case "Master":
    case "Bachelor":
      if (experience >= 2 && hasSkill) {
        console.log("Highly Eligible");
      } else {
        console.log("Eligible but lacks experience or skills.");
      }
      break;
    case "HS":
      console.log("Minimum education met.");
      break;
    default:
      console.log("Education not sufficient.");
  }

} else {
  console.log("Age not eligible.");
}
let income = 55000, isMarried = true, dependents = 2;
let taxRate;

if (income < 10000) taxRate = 0;
else if (income < 40000) taxRate = 0.10;
else if (income < 100000) taxRate = 0.20;
else taxRate = 0.30;

let tax = income * taxRate;

if (isMarried) {
  tax *= 0.85;
}

tax -= dependents * 500;

console.log("Tax to pay:", tax);
let weight = 5, distance = 500, speed = "Express";
let cost = 0;

if (weight <= 5) cost = 10;
else if (weight <= 20) cost = 20;
else cost = 30;

if (distance > 300) cost += 15;

switch(speed) {
  case "Standard": cost += 5; break;
  case "Express": cost += 15; break;
  case "Overnight": cost += 25; break;
}

console.log("Shipping cost:", cost);
let billAmount = 95, serviceQuality = "Excellent";

let total = billAmount * 1.08;

switch(serviceQuality) {
  case "Poor": total *= 1.10; break;
  case "Good": total *= 1.15; break;
  case "Excellent": total *= 1.20; break;
}

if (total > 100) {
  total *= 0.95;
}

console.log("Final bill:", total);
let password = "MyP@ss123";
let strength = 0;

if (password.length >= 8) {
  if (/[A-Z]/.test(password)) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;
}

if (strength === 4) console.log("Very Strong");
else if (strength === 3) console.log("Strong");
else if (strength === 2) console.log("Medium");
else console.log("Weak");
let seatType = "Premium", age = 20, isStudent = true, isEarlyBird = true, isMember = false;
let price;

switch(seatType) {
  case "VIP": price = 100; break;
  case "Premium": price = 70; break;
  case "Regular": price = 40; break;
  default: price = 0;
}

if (age < 12) price *= 0.5;
else if (isStudent) price *= 0.8;
else if (age >= 65) price *= 0.7;

if (isEarlyBird) price *= 0.9;

if (isMember) price *= 0.9;

console.log("Final ticket price:", price);
