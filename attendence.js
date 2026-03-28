let students = [];
let count = 0;

document.body.style.margin = "0";
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.backgroundColor = "#222223";

let container = document.createElement("div");
document.body.append(container);

container.style.width = "85%";
container.style.margin = "30px auto";
container.style.textAlign = "center";
container.style.backgroundColor = "white";
container.style.padding = "30px";
container.style.borderRadius = "15px";
container.style.boxShadow = "0 0 10px rgba(243, 234, 234, 0.1)";

let heading = document.createElement("h1");
heading.textContent = "Smart Attendance Tracker";
container.append(heading);

heading.style.color = "#222";
heading.style.marginBottom = "10px";

let subtitle = document.createElement("p");
subtitle.textContent = "Hackathon Project";
container.append(subtitle);

subtitle.style.color = "#666";
subtitle.style.fontSize = "18px";
subtitle.style.marginBottom = "30px";

let signupTitle = document.createElement("h2");
signupTitle.textContent = "Student Sign Up";
container.append(signupTitle);

let signupNameInput = document.createElement("input");
signupNameInput.placeholder = "Enter Student Name";
container.append(signupNameInput);

signupNameInput.style.width = "250px";
signupNameInput.style.padding = "12px";
signupNameInput.style.margin = "10px";
signupNameInput.style.border = "1px solid #ccc";
signupNameInput.style.borderRadius = "8px";

let signupRollInput = document.createElement("input");
signupRollInput.placeholder = "Enter Roll Number";
container.append(signupRollInput);

signupRollInput.style.width = "250px";
signupRollInput.style.padding = "12px";
signupRollInput.style.margin = "10px";
signupRollInput.style.border = "1px solid #ccc";
signupRollInput.style.borderRadius = "8px";

let registerBtn = document.createElement("button");
registerBtn.textContent = "Register Student";
container.append(registerBtn);

registerBtn.style.display = "block";
registerBtn.style.margin = "20px auto";
registerBtn.style.padding = "12px 20px";
registerBtn.style.backgroundColor = "#010203";
registerBtn.style.color = "white";
registerBtn.style.border = "none";
registerBtn.style.borderRadius = "8px";
registerBtn.style.cursor = "pointer";

let studentListTitle = document.createElement("h3");
studentListTitle.textContent = "Registered Students";
container.append(studentListTitle);

let studentList = document.createElement("ul");
container.append(studentList);

studentList.style.listStyle = "none";
studentList.style.padding = "0";
studentList.style.marginBottom = "30px";

let attendanceTitle = document.createElement("h2");
attendanceTitle.textContent = "Mark Attendance";
container.append(attendanceTitle);

let nameInput = document.createElement("input");
nameInput.placeholder = "Enter Student Name";
container.append(nameInput);

nameInput.style.width = "250px";
nameInput.style.padding = "12px";
nameInput.style.margin = "10px";
nameInput.style.border = "1px solid #ccc";
nameInput.style.borderRadius = "8px";

let rollInput = document.createElement("input");
rollInput.placeholder = "Enter Roll Number";
container.append(rollInput);

rollInput.style.width = "250px";
rollInput.style.padding = "12px";
rollInput.style.margin = "10px";
rollInput.style.border = "1px solid #ccc";
rollInput.style.borderRadius = "8px";

let markBtn = document.createElement("button");
markBtn.textContent = "Mark Attendance";
container.append(markBtn);

markBtn.style.display = "block";
markBtn.style.margin = "20px auto";
markBtn.style.padding = "12px 20px";
markBtn.style.backgroundColor = "#222";
markBtn.style.color = "white";
markBtn.style.border = "none";
markBtn.style.borderRadius = "8px";
markBtn.style.cursor = "pointer";

let countText = document.createElement("h3");
countText.textContent = "Total Students Present: 0";
container.append(countText);
let table = document.createElement("table");
container.append(table);

table.style.width = "100%";
table.style.marginTop = "30px";
table.style.borderCollapse = "collapse";

let headerRow = document.createElement("tr");
table.append(headerRow);

let th1 = document.createElement("th");
th1.textContent = "Name";

let th2 = document.createElement("th");
th2.textContent = "Roll Number";

let th3 = document.createElement("th");
th3.textContent = "Date";

let th4 = document.createElement("th");
th4.textContent = "Time";

let th5 = document.createElement("th");
th5.textContent = "Status";


headerRow.append(th1, th2, th3, th4, th5);

[th1, th2, th3, th4].forEach(th => {
  th.style.border = "2px solid black";
  th.style.padding = "10px";
});

registerBtn.addEventListener("click", function () {
  let signupName = signupNameInput.value;
  let signupRoll = signupRollInput.value;

  if (signupName === "" || signupRoll === "") {
    alert("Please fill all signup fields");
    return;
  }
    if (!isNaN(signupName)) {
    alert("Name should contain only letters");
    return;
  }

  if (isNaN(signupRoll)) {
    alert("Roll number should contain only numbers");
    return;
  }

  let student = {
    name: signupName,
    roll: signupRoll
  };

  students.push(student);

  let listItem = document.createElement("li");
  listItem.textContent = signupName + " - Roll No: " + signupRoll;
  listItem.style.padding = "8px";
  listItem.style.margin = "5px";
  listItem.style.backgroundColor = "#f1f1f1";
  listItem.style.borderRadius = "8px";

  studentList.append(listItem);

  signupNameInput.value = "";
  signupRollInput.value = "";
});

markBtn.addEventListener("click", function () {
  let name = nameInput.value;
  let roll = rollInput.value;

  if (name === "" || roll === "") {
    alert("Please fill all attendance fields");
    return;
  }
  
  let foundStudent = students.find(function (student) {
    return student.name === name && student.roll === roll;
  });

  if (!foundStudent) {
    alert("Student not registered! Please sign up first.");
    return;
  }

  let now = new Date();
  let date = now.toLocaleDateString();
  let time = now.toLocaleTimeString();

  let row = document.createElement("tr");

  let td1 = document.createElement("td");
  let td2 = document.createElement("td");
  let td3 = document.createElement("td");
  let td4 = document.createElement("td");
  let td5 = document.createElement("td");

  td1.textContent = name;
  td2.textContent = roll;
  td3.textContent = date;
  td4.textContent = time;
  td5.textContent = "present";

  [td1, td2, td3, td4].forEach(td => {
    td.style.border = "1px solid black";
    td.style.padding = "10px";
  });

  row.append(td1, td2, td3, td4, td5);
  table.append(row);

  count++;
  countText.textContent = "Total Students Present: " + count;

  nameInput.value = "";
  rollInput.value = "";
});

document.body.style.margin = "0";
document.body.style.backgroundImage = "url('https://img.freepik.com/free-photo/flat-lay-international-worker-s-day-still-life_23-2150337560.jpg')";
document.body.style.backgroundSize = "cover";
document.body.style.backgroundPosition = "center";
document.body.style.backgroundRepeat = "no-repeat";

