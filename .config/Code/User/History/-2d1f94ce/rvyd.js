let stuff={
    Name:"Jean bapttiste",
    salary:15000,
    experience:5

};

allowance=stuff.salary*0/100
transport=15000
experience=5000*stuff.experience
gross=stuff.salary+allowance+transport+experience
tax=gross*15/100
health=gross*7.5/100;
nets=gross-tax-health;
console.log("Employee name:",stuff.Name);
console.log("House allowance:",allowance,"Rwf");
console.log("Transport allowance:",transport,"Rwf");
console.log("Experience bonus:",experience,"Rwf");
console.log("Gross salary;",gross,"Rwf");
console.log("Tax deduction:",tax,"Rwf");
console.log("Health deduction:",health,"Rwf");
console.log("Net salary:",nets,"Rwf");