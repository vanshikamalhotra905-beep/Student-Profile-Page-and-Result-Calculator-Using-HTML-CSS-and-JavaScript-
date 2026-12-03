// Student Details
let studentName = "Vanshika Malhotra";

let subject1 = 85;
let subject2 = 75;
let subject3 = 90;

// Calculate Total Marks
let total = subject1 + subject2 + subject3;

// Calculate Percentage
let percentage = total / 3;

// Display Student Result
console.log("Student Name: " + studentName);
console.log("Total Marks: " + total);
console.log("Percentage: " + percentage + "%");

// Calculate Grade
let grade;

if (percentage >= 75) {
    grade = "A";
}
else if (percentage >= 60) {
    grade = "B";
}
else if (percentage >= 40) {
    grade = "C";
}
else {
    grade = "Fail";
}

console.log("Grade: " + grade);

// Scholarship Eligibility
if (percentage > 80 &&
    subject1 > 60 &&
    subject2 > 60 &&
    subject3 > 60) {

    console.log("Eligible for Scholarship");
}
else {
    console.log("Not Eligible for Scholarship");
}

// Print Even Numbers from 1 to 20
let sum = 0;

console.log("Even Numbers from 1 to 20:");

for (let i = 1; i <= 20; i++) {

    if (i % 2 == 0) {
        console.log(i);
        sum = sum + i;
    }
}

console.log("Sum of Even Numbers: " + sum);