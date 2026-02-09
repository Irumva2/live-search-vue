let emp={
    Name:"Jean bapttiste",
    salary:15000,
    experience:5

};

Allowance=emp.salary*20/100
Transport=15000
Experience=5000*emp.experience
Gross=emp.salary+allowance+transport+experience
Tax=Gross*15/100
Health=Gross*7.5/100;
Netsalary=Gross-tax-health;
console.log("Employee name:",emp.Name);
console.log("House allowance:",allowance,"Rwf");
console.log("Transport allowance:",transport,"Rwf");
console.log("Experience bonus:",experience,"Rwf");
console.log("Gross salary;",Gross,"Rwf");
console.log("Tax deduction:",tax,"Rwf");
console.log("Health deduction:",health,"Rwf");
console.log("Net salary:",nets,"Rwf");