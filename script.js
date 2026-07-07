            //  Task3


// Task 1 - Employee Login Eligibility Concepts

// let age = 22;
// let hasID = true;
// let attendance = 80;

// if (age >= 18 && hasID && attendance >= 75) {
//     console.log("Access Granted");
// } else {
//     console.log("Access Denied");
// }  


// Task 2 - Student Grade System


// let marks = 87;

// if (marks >= 90) {
//     console.log("Grade A+");
// } else if (marks >= 80) {
//     console.log("Grade A");
// } else if (marks >= 70) {
//     console.log("Grade B");
// } else if (marks >= 60) {
//     console.log("Grade C");
// } else {
//     console.log("Fail");
// }


// Task 3 - ATM Withdrawal


// let balance = 5000;
// let withdraw = 3000;

// if (withdraw <= balance && withdraw % 100 === 0) {
//     balance -= withdraw;
//     console.log("Transaction Successful");
//     console.log("Remaining Balance :", balance);
// } else {
//     console.log("Transaction Failed");
// }


// Task 4 - Food Ordering App


// let choice = 4;

// switch (choice) {
//     case 1:
//         console.log("You Ordered Pizza");
//         break;

//     case 2:
//         console.log("You Ordered Burger");
//         break;

//     case 3:
//         console.log("You Ordered Shawarma");
//         break;

//     case 4:
//         console.log("You Ordered Biryani");
//         break;

//     case 5:
//         console.log("You Ordered Juice");
//         break;

//     default:
//         console.log("Invalid Choice");
// }

// Task 5 - E-Commerce Discount 


// let purchase = 6000;
// let premiumUser = true;

// let discount = 0;

// if (purchase > 5000 && premiumUser) {
//     discount = purchase * 0.20;
// } else {
//     discount = purchase * 0.10;
// }

// let finalPrice = purchase - discount;

// console.log("Original Price :", purchase);
// console.log("Discount :", discount);
// console.log("Final Price :", finalPrice);

// Task 6 - Attendance Report

// for (let day = 1; day <= 30; day++) {
//     console.log("Day " + day + " Present");
// }

// Task 7 - Even Number Generator

// for (let i = 2; i <= 100; i += 2) {
//     console.log(i);
// }

// Task 8 - Mobile Number Validation

// let mobile = "9876543210";

// if (
//     mobile.length === 10 &&
//     (mobile.startsWith("6") ||
//         mobile.startsWith("7") ||
//         mobile.startsWith("8") ||
//         mobile.startsWith("9"))
// ) {
//     console.log("Valid Mobile Number");
// } else {
//     console.log("Invalid Mobile Number");
// }


// Task 9 - Shopping Cart


// let cart = [
//     "Milk",
//     "Bread",
//     "Egg",
//     "Rice",
//     "Oil"
// ];

// console.log("First Item :", cart[0]);
// console.log("Last Item :", cart[cart.length - 1]);
// console.log("Total Items :", cart.length);

// Task 10 - Employee Database

// let employee = {
//     name: "Rahul",
//     salary: 45000,
//     department: "Development",
//     experience: 3
// };

// console.log("Employee Name :", employee.name);
// console.log("Department :", employee.department);
// console.log("Experience :", employee.experience);


// Task 11 - Company ID Generator

// let name = "Naveen";
// let id = 1045;
// let department = "Development";

// console.log(`Welcome ${name}`);
// console.log(`Your Employee ID is EMP${id}`);
// console.log(`Department : ${department}`);


// Task 12 - User Registration


// let name = prompt("Enter Your Name");
// let age = prompt("Enter Your Age");

// let accept = confirm("Do you accept Terms and Conditions?");

// if (accept) {
//     alert("Registered Successfully");
// } else {
//     alert("Registration Cancelled");
// }


// Task 13 - Salary Increment Calculator

// let salary = 35000;
// let increment = 15;

// let incrementAmount = salary * increment / 100;
// let newSalary = salary + incrementAmount;

// console.log("Old Salary :", salary);
// console.log("Increment Amount :", incrementAmount);
// console.log("New Salary :", newSalary);


// Task 15 - Company Attendance Dashboard


// let employees = [
//     { name: "Rahul", status: "Present" },
//     { name: "Arun", status: "Absent" },
//     { name: "Kamal", status: "Present" },
//     { name: "Priya", status: "Present" },
//     { name: "Divya", status: "Absent" }
// ];

// let present = 0;
// let absent = 0;

// console.log("Present Employees");

// for (let emp of employees) {
//     if (emp.status === "Present") {
//         console.log(emp.name);
//         present++;
//     }
// }

// console.log("----------------");

// console.log("Absent Employees");

// for (let emp of employees) {
//     if (emp.status === "Absent") {
//         console.log(emp.name);
//         absent++;
//     }
// }

// console.log("----------------");

// console.log("Total Present :", present);
// console.log("Total Absent :", absent);


//  --------------------------------------------------------4 session task---------------------------------------------------------


// task1 Company Welcome Function

// function welcome() {
//     console.log("Welcome to Stackly IT");
// }

// welcome();


// Task 2 - Employee Details

// function employee(name, department, salary) {
//     console.log("Employee Name :", name);
//     console.log("Department :", department);
//     console.log("Salary :", salary);
// }

// employee("Naveen", "Developer", 30000);

// Task 3 - Calculate Bonus

// function calculateBonus(salary, bonus) {
//     console.log("Total Salary :", salary + bonus);
// }

// calculateBonus(40000, 5000);

// Task 4 - Student Result


// function result(marks) {
//     if (marks >= 35) {
//         console.log("Pass");
//     } else {
//         console.log("Fail");
//     }
// }

// result(45);


// Task 5 - Return Employee Name

// function getEmployee() {
//     return "Naveen";
// }

// let empName = getEmployee();

// console.log(empName);

// Task 6 - Product Price


// function getPrice() {
//     return 25000;
// }

// let price = getPrice();

// let gst = price * 0.18;

// console.log("Price :", price);
// console.log("GST :", gst);
// console.log("Total :", price + gst);

// Task 7 - Scope


// function demo() {

//     if (true) {

//         var a = 10;
//         let b = 20;
//         const c = 30;

//     }

//     console.log(a);
//     console.log(b);
//     console.log(c);

// }

// demo();

// Task 8 - Hoisting


// console.log(a);

// var a = 100;


// console.log(b);

// let b = 200;


// Task 9 - Named Function


// function greeting() {
//     console.log("Good Morning");
// }

// greeting();


// Task 10 - Anonymous Function


// let employeeWelcome = function () {
//     console.log("Welcome Employee");
// };

// employeeWelcome();

// Task 11 - Arrow Function

// const training = () => {
//     console.log("JavaScript Training");
// };

// training();


// Task 12 - Return Function


// function company() {
//     return "Stackly";
// }

// let name = company();

// console.log("Welcome", name);


// Task 13 - Higher Order Function

// function dashboard() {
//     console.log("Dashboard Loaded");
// }

// function login(callback) {
//     console.log("Login Successful");
//     callback();
// }

// login(dashboard);

// Task 14 - Callback Function

// function order(callback) {
//     console.log("Order Received");
//     callback();
// }

// function prepare(callback) {
//     console.log("Preparing Food");
//     callback();
// }

// function deliver() {
//     console.log("Delivered");
// }

// order(function () {
//     prepare(deliver);
// });

// Task 15 - Generator Function


// function* coupons() {
//     yield "10% Discount";
//     yield "20% Discount";
//     yield "30% Discount";
//     yield "Better Luck Next Time";
// }

// let coupon = coupons();

// console.log(coupon.next().value);
// console.log(coupon.next().value);
// console.log(coupon.next().value);
// console.log(coupon.next().value);

// Task 16 - Return + Generator

// function* fruits() {
//     yield "Apple";
//     yield "Orange";
//     yield "Banana";
// }

// let fruit = fruits();

// console.log(fruit.next().value);
// console.log(fruit.next().value);
// console.log(fruit.next().value);

// Task 17 - Currying

// function discount(price) {
//     return function (discountPercent) {

//         let finalPrice = price - (price * discountPercent / 100);

//         console.log("Final Price :", finalPrice);
//     };
// }

// discount(1000)(10);


// Task 18 - Company Salary


// function salary(salaryAmount) {
//     return function (bonus) {
//         return function (allowance) {
//             console.log(salaryAmount + bonus + allowance);
//         };
//     };
// }

// salary(30000)(5000)(2000);

// Task 19 - Real-Time Login System

// function enterUsername() {
//     console.log("Enter Username");
// }

// function verifyPassword() {
//     console.log("Verify Password");
// }

// function loginSuccess() {
//     console.log("Login Successful");
// }

// function dashboard() {
//     console.log("Load Dashboard");
// }

// enterUsername( );
// verifyPassword();
// loginSuccess();
// dashboard();



// Employee Salary Management System

// Employee Details

// function employee(name, department, salary) {
//     console.log("==== Employee Details ====");
//     console.log("Name :", name);
//     console.log("Department :", department);
//     console.log("Salary :", salary);
// }

// // Salary + Bonus

// function totalSalary(salary, bonus) {
//     return salary + bonus;
// }

// // Arrow Function

// const welcome = () => {
//     console.log("Welcome Employee");
// };

// // Anonymous Function

// const department = function (dept) {
//     console.log("Department :", dept);
// };

// // Higher Order Function

// function login(callback) {
//     console.log("Login Successful");
//     callback();
// }

// // Callback

// function dashboard() {
//     console.log("Dashboard Loaded");
// }

// // Generator

// function* coupons() {
//     yield "5% Bonus Coupon";
//     yield "10% Bonus Coupon";
//     yield "15% Bonus Coupon";
// }

// // Currying

// function tax(amount) {
//     return function (taxPercent) {
//         return amount - (amount * taxPercent / 100);
//     };
// }

// // Program Execution

// welcome();

// employee("Naveen", "Developer", 30000);

// department("Developer");

// let salary = totalSalary(30000, 5000);

// console.log("Salary + Bonus :", salary);

// login(dashboard);

// let coupon = coupons();

// console.log(coupon.next().value);
// console.log(coupon.next().value);
// console.log(coupon.next().value);

// let finalSalary = tax(salary)(10);

// console.log("Final Salary After Tax :", finalSalary);

// console.log("=== Employee Report ====");
// console.log("Employee :", "Naveen");
// console.log("Department :", "Developer");
// console.log("Final Salary :", finalSalary);





//  --------------------------------------------------------5 session task---------------------------------------------------------


// 1. Employee Login (Scope)



// var companyName = "Stackly IT";

// if (true) {
//     let employeeId = 101;
//     const password = "stack123";

//     console.log("Employee ID:", employeeId);
//     console.log("Password:", password);
// }

// console.log("Company Name:", companyName);

// // These will throw errors
// console.log(employeeId);
// console.log(password);



// 2.ATM Machine (Hoisting)


// // var
// console.log(accountBalance);
// var accountBalance = 5000;

// // let
// console.log(balance);
// let balance = 10000;

// // const
// console.log(amount);
// const amount = 15000;




// 3. Food Delivery App (Named Function)


// function orderFood(foodName) {
//     console.log("Order Placed :", foodName);
// }

// orderFood("Chicken Biryani");



// 4. WhatsApp Status (Anonymous Function)



// const updateStatus = function(status) {
//     console.log("Status Updated :", status);
// };

// updateStatus("Busy in Meeting");


// // 5. Weather App (Arrow Function)


// const weather = (city, temperature) => {
//     console.log(`${city} Temperature is ${temperature}°C`);
// };

// weather("Chennai", 36);

// 6. Flipkart Offer (IIFE)

// (function () {
//     console.log("Today's Offer");
//     console.log("Flat 60% Discount");
// })();


// 7. Online Payment (Higher Order + Callback)


// function paymentSuccess() {
//     console.log("Payment Successful");
// }

// function makePayment(callback) {
//     console.log("Payment Processing...");
//     callback();
// }

// makePayment(paymentSuccess);



// 8. YouTube Playlist (Generator Function)


// function* playlist() {
//     yield "Video 1";
//     yield "Video 2";
//     yield "Video 3";
//     yield "Video 4";
//     return "Playlist Completed";
// }

// const videos = playlist();

// console.log(videos.next());
// console.log(videos.next());
// console.log(videos.next());
// console.log(videos.next());
// console.log(videos.next());


// 9. Student Result (Return)


// function calculateTotal() {
//     return 485;
// }

// let totalMarks = calculateTotal();

// console.log("Total Marks :", totalMarks);



// 10. Shopping Cart (Return)

// function cartTotal(price1, price2, price3) {
//     return price1 + price2 + price3;
// }

// let total = cartTotal(1000, 2000, 1500);

// console.log("Total Amount :", total);


// 11. Salary Calculator (Uncurrying)

// function salary(basic, hra, bonus) {
//     let total = basic + hra + bonus;
//     console.log("Total Salary :", total);
// }

// salary(40000, 10000, 8000)


// 12. Food Bill (Currying)


// function foodBill(food) {
//     return function (drinks) {
//         return function (dessert) {
//             return food + drinks + dessert;
//         };
//     };
// }

// console.log(foodBill(200)(100)(80));


// 13. E-commerce Coupon Generator


// function* couponGenerator() {
//     yield "WELCOME10";
//     yield "SAVE20";
//     yield "SUPER30";
//     yield "MEGA50";
//     return "No More Coupons";
// }

// const coupon = couponGenerator();

// console.log(coupon.next());
// console.log(coupon.next());
// console.log(coupon.next());
// console.log(coupon.next());
// console.log(coupon.next());


// 14. Bank Transaction (Higher Order + Callback)


// function transactionSuccess() {
//     console.log("Transaction Successful");
// }

// function withdraw(callback) {
//     console.log("Processing...");
//     callback();
// }

// withdraw(transactionSuccess);

// 15. Employee Profile (Scope)


// function employeeProfile() {

//     if (true) {

//         var company = "Stackly";
//         let designation = "MERN Developer";
//         const salary = 50000;

//     }

//     console.log("Company:", company);

//     console.log(designation);

//     console.log(salary);

// }

// employeeProfile();



//  --------------------------------------------------------6 session task---------------------------------------------------------


// Task 1 - Employee Bonus (Spread Operator)


// let employee = {
//     name: "Naveen",
//     salary: 35000
// };

// let newEmployee = {
//     ...employee,
//     bonus: 5000,
//     department: "Developer"
// };

// console.log(newEmployee);


// Task 2 - Shopping Cart (Rest Operator)


// function calculateBill(...prices) {
//     let total = prices.reduce((sum, price) => sum + price, 0);

//     console.log("Items :", prices.length);
//     console.log("Total :", total);
// }

// calculateBill(10, 20, 30, 40);


// Task 3 - Student Details (Object Destructuring)


// let student = {
//     name: "Rahul",
//     age: 22,
//     course: "MERN",
//     city: "Chennai"
// };

// let { name, age, course, city } = student;

// console.log(name);
// console.log(age);
// console.log(course);
// console.log(city);


// Task 4 - Online Food Order


// let foods = [
//     "Pizza",
//     "Burger",
//     "Fries"
// ];

// foods.push("Coke");
// foods.push("Ice Cream");

// foods.splice(2, 1);

// console.log(foods);


// Task 5 - Bank Transactions

// let transactions = [1000, 2000, 3000, 4000];

// transactions.shift();

// transactions.unshift(500);

// console.log(transactions);


// Task 6 - Company Departments


// let dept1 = ["HR", "Sales"];
// let dept2 = ["Developer", "Testing"];

// let departments = dept1.concat(dept2);

// console.log(departments);

// Task 7 - Product Search


// let products = [
//     "Laptop",
//     "Mouse",
//     "Keyboard",
//     "Monitor"
// ];

// if (products.includes("Keyboard")) {
//     console.log("Available");
// } else {
//     console.log("Not Available");
// }


// Task 8 - User Login (Callback Function)


// function dashboard() {
//     console.log("Dashboard Opened");
// }

// function login(callback) {
//     console.log("Login Success");
//     callback();
// }

// login(dashboard);



// Task 9 - Coupon Generator (Generator Function)


// function* coupons() {
//     yield "WELCOME10";
//     yield "SAVE20";
//     yield "MEGA50";
//     yield "FREE100";
// }

// let coupon = coupons();

// console.log(coupon.next().value);
// console.log(coupon.next().value);
// console.log(coupon.next().value);
// console.log(coupon.next().value);


// Task 10 - Course Registration (Currying)

// function course(courseName) {
//     return function(batch) {
//         return function(room) {
//             console.log("Course :", courseName);
//             console.log("Batch :", batch);
//             console.log("Room :", room);
//         };
//     };
// }

// course("JavaScript")("Morning")("Batch-36");

// Task 11 - Movie Collection


// let movies = [
//     "Leo",
//     "GOAT",
//     "Dragon",
//     "Retro",
//     "Coolie"
// ];

// let selected = movies.slice(2, 4);

// console.log(selected);


// // Task 12 - Employee IDs


// let ids = [101, 102, 103, 104, 105];

// ids.splice(2, 2, 501, 502);

// console.log(ids);

// Task 13 - Sort Product Prices


// let price = [
//     5000,
//     250,
//     700,
//     12000,
//     50
// ];

// price.sort((a, b) => a - b);

// console.log(price);

// Task 15 - Company Team


// let developers = [
//     "John",
//     "David"
// ];

// let designers = [
//     "Ram",
//     "Kiran"
// ];

// let team = [...developers, ...designers];

// console.log(team);

// Task 16 - Return Function

// function calculateSalary(salary, bonus) {
//     return salary + bonus;
// }

// let totalSalary = calculateSalary(35000, 5000);

// console.log(totalSalary);


// // Task 17 - Scope Checking


// if (true) {
//     var company = "Stackly";
//     let employee = "Rahul";
//     const id = 101;
// }

// console.log(company); // Works

// console.log(employee); // Error
// console.log(id); // Error


// Task 18 - Customer Orders

// let orders = [
//     "Pizza",
//     "Burger",
//     "Pizza",
//     "Sandwich",
//     "Pizza"
// ];

// console.log("First Index :", orders.indexOf("Pizza"));
// console.log("Last Index :", orders.lastIndexOf("Pizza"));

// Task 19 - Flatten Product Categories


// let items=[1,2,[3,4,[5,6]]]

// let result = items.flat(2);

// console.log(result);


// Task 20 - Mini Shopping Cart Challenge


// let cart = ["Mouse", "Keyboard"];

// cart.push("Monitor");

// cart.unshift("Laptop");

// cart.splice(2, 1);

// if (cart.includes("Mouse")) {
//     console.log("Mouse exists");
// } else {
//     console.log("Mouse not found");
// }

// let accessories = ["Webcam", "Speaker"];

// let finalCart = [...cart, ...accessories];

// console.log(finalCart);