const studentName = document.getElementById("studentName");
const studentAge = document.getElementById("studentAge");
const courseName = document.getElementById("courseName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const attendance = document.getElementById("attendance");
const enrollmentStatus = document.getElementById("enrollmentStatus");
const htmlMarks = document.getElementById("htmlMarks");
const cssMarks = document.getElementById("cssMarks");
const jsMarks = document.getElementById("jsMarks");
const reactMarks = document.getElementById("reactMarks");
const databaseMarks = document.getElementById("databaseMarks");
const generateBtn = document.getElementById("generateBtn");

const result = document.getElementById("result");
generateBtn.addEventListener("click", function () {

    let name = studentName.value;
    let age = studentAge.value;
    let course = courseName.value;
    let studentEmail = email.value;
    let studentPhone = phone.value;
    let studentAttendance = Number(attendance.value);
    let status = enrollmentStatus.value;
    let html = Number(htmlMarks.value);
    let css = Number(cssMarks.value);
    let javascript = Number(jsMarks.value);
    let react = Number(reactMarks.value);
    let database = Number(databaseMarks.value);
    let totalMarks = html + css + javascript + react + database;

    console.log("Total Marks:", totalMarks);
    let averageMarks = totalMarks / 5;

    console.log("Average Marks:", averageMarks);
    let percentage = (totalMarks / 500) * 100;

    console.log("Percentage:", percentage + "%");
    let resultStatus;

    if (percentage >= 40) {
        resultStatus = "Pass";
    } else {
        resultStatus = "Fail";
    }

    console.log("Result:", resultStatus);
    let eligibility;

    if (status === "Enrolled" && studentAttendance >= 75 && resultStatus === "Pass") {
        eligibility = "Eligible for Examination";
    } else {
        eligibility = "Not Eligible for Examination";
    }

    console.log("Examination Eligibility:", eligibility);
    // String Operations

    console.log("Name Length:", name.length);

    console.log("Uppercase Name:", name.toUpperCase());

    console.log("Lowercase Name:", name.toLowerCase());

    console.log("Email Contains @:", studentEmail.includes("@"));


    console.log(name);
    console.log(age);
    console.log(course);
    console.log(studentEmail);
    console.log(studentPhone);
    console.log(studentAttendance);
    console.log(status);
    console.log(totalMarks);
    console.log(averageMarks);
    console.log(percentage);

    result.innerHTML = `
    <h2>Student Information</h2>

    <p><b>Name:</b> ${name}</p>
    <p><b>Age:</b> ${age}</p>
    <p><b>Course:</b> ${course}</p>
    <p><b>Email:</b> ${studentEmail}</p>
    <p><b>Phone:</b> ${studentPhone}</p>
    <p><b>Attendance:</b> ${studentAttendance}%</p>
    <p><b>Enrollment Status:</b> ${status}</p>

    <h3>Subject Marks</h3>

    <p>HTML: ${html}</p>
    <p>CSS: ${css}</p>
    <p>JavaScript: ${javascript}</p>
    <p>React: ${react}</p>
    <p>Database: ${database}</p>

    <h3>Final Result</h3>

    <p><b>Total Marks:</b> ${totalMarks}</p>
    <p><b>Average:</b> ${averageMarks}</p>
    <p><b>Percentage:</b> ${percentage}%</p>
    <p><b>Result:</b> ${resultStatus}</p>
    <p><b>Exam Eligibility:</b> ${eligibility}</p>
`;

});