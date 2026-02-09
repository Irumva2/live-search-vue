let emp={
    Name:"Jean bapttiste",
    salary:15000,
    experience:5

};

Allowance=emp.salary*20/100
Transport=15000
Experience=5000*emp.experience
Gross=emp.salary+Allowance+Transport+Experience
Tax=Gross*15/100
Health=Gross*7.5/100;
Netsalary=Gross-Tax-Health;
console.log("Employee name:",emp.Name);
console.log("House allowance:",Allowance,"Rwf");
console.log("Transport allowance:",Transport,"Rwf");
console.log("Experience bonus:",Experience,"Rwf");
console.log("Gross salary;",Gross,"Rwf");
console.log("Tax deduction:",Tax,"Rwf");
console.log("Health deduction:",Health,"Rwf");
console.log("Net salary:",Netsalary,"Rwf");

let feedback=function(){
    return "thank you for using our payroll system";
}