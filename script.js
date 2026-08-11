const employees = [
  {
    id: 101,
    name: "Rahul",
    department: "IT",
    gender: "Male",
    age: 28,
    attendance: 95,
    rating: "Excellent",
    salary: 800000,
    tenure: 4
  },
  {
    id: 102,
    name: "Anjali",
    department: "HR",
    gender: "Female",
    age: 31,
    attendance: 98,
    rating: "Good",
    salary: 500000,
    tenure: 6
  },
  {
    id: 103,
    name: "Ravi",
    department: "Finance",
    gender: "Male",
    age: 40,
    attendance: 92,
    rating: "Excellent",
    salary: 700000,
    tenure: 8
  },
  {
    id: 104,
    name: "Sneha",
    department: "Sales",
    gender: "Female",
    age: 26,
    attendance: 88,
    rating: "Average",
    salary: 450000,
    tenure: 2
  },
  {
    id: 105,
    name: "Kiran",
    department: "Marketing",
    gender: "Male",
    age: 35,
    attendance: 90,
    rating: "Good",
    salary: 550000,
    tenure: 5
  }
];

// Dashboard Cards
document.getElementById("totalEmployees").textContent = employees.length;
document.getElementById("newHires").textContent = 2;
document.getElementById("turnover").textContent = "10%";

const avgTenure =
  employees.reduce((sum, emp) => sum + emp.tenure, 0) / employees.length;

document.getElementById("tenure").textContent =
  avgTenure.toFixed(1) + " Years";

// Employee Table
const tbody = document.querySelector("#employeeTable tbody");

employees.forEach(emp => {
  const row = `
    <tr>
      <td>${emp.id}</td>
      <td>${emp.name}</td>
      <td>${emp.department}</td>
      <td>${emp.gender}</td>
      <td>${emp.age}</td>
      <td>${emp.attendance}%</td>
      <td>${emp.rating}</td>
      <td>₹${emp.salary.toLocaleString()}</td>
    </tr>
  `;
  tbody.innerHTML += row;
});

// Attendance Chart
new Chart(document.getElementById("attendanceChart"), {
  type: "bar",
  data: {
    labels: ["HR", "IT", "Sales", "Finance", "Marketing"],
    datasets: [{
      label: "Attendance %",
      data: [98, 95, 88, 92, 90]
    }]
  },
  options: {
    responsive: true
  }
});

// Gender Chart
new Chart(document.getElementById("genderChart"), {
  type: "pie",
  data: {
    labels: ["Male", "Female"],
    datasets: [{
      data: [3, 2]
    }]
  },
  options: {
    responsive: true
  }
});

// Age Distribution
new Chart(document.getElementById("ageChart"), {
  type: "doughnut",
  data: {
    labels: ["20-30", "31-40", "41+"],
    datasets: [{
      data: [2, 2, 1]
    }]
  },
  options: {
    responsive: true
  }
});

// Performance Ratings
new Chart(document.getElementById("performanceChart"), {
  type: "bar",
  data: {
    labels: ["Excellent", "Good", "Average"],
    datasets: [{
      label: "Employees",
      data: [2, 2, 1]
    }]
  },
  options: {
    responsive: true
  }
});

// Salary Analysis
new Chart(document.getElementById("salaryChart"), {
  type: "line",
  data: {
    labels: ["HR", "IT", "Finance", "Sales", "Marketing"],
    datasets: [{
      label: "Average Salary (₹)",
      data: [500000, 800000, 700000, 450000, 550000],
      fill: false,
      tension: 0.3
    }]
  },
  options: {
    responsive: true
  }
});