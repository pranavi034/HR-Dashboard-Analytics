// ==============================
// EMPLOYEE DATA
// ==============================

const employees = [

    {
        id: 101,
        name: "Anjali",
        department: "HR",
        gender: "Female",
        age: 31,
        attendance: 98,
        rating: "Good",
        salary: 500000,
        tenure: 6,
        newHire: true
    },

    {
        id: 102,
        name: "Arjun",
        department: "IT",
        gender: "Male",
        age: 27,
        attendance: 96,
        rating: "Excellent",
        salary: 850000,
        tenure: 3,
        newHire: false
    },

    {
        id: 103,
        name: "Kiran",
        department: "Marketing",
        gender: "Male",
        age: 35,
        attendance: 90,
        rating: "Good",
        salary: 550000,
        tenure: 5,
        newHire: false
    },

    {
        id: 104,
        name: "Meena",
        department: "Finance",
        gender: "Female",
        age: 29,
        attendance: 94,
        rating: "Excellent",
        salary: 650000,
        tenure: 4,
        newHire: true
    },

    {
        id: 105,
        name: "Priya",
        department: "IT",
        gender: "Female",
        age: 26,
        attendance: 97,
        rating: "Excellent",
        salary: 780000,
        tenure: 2,
        newHire: false
    },

    {
        id: 106,
        name: "Rahul",
        department: "IT",
        gender: "Male",
        age: 28,
        attendance: 95,
        rating: "Excellent",
        salary: 800000,
        tenure: 4,
        newHire: false
    },

    {
        id: 107,
        name: "Ravi",
        department: "Finance",
        gender: "Male",
        age: 40,
        attendance: 92,
        rating: "Excellent",
        salary: 700000,
        tenure: 8,
        newHire: false
    },

    {
        id: 108,
        name: "Sneha",
        department: "Sales",
        gender: "Female",
        age: 26,
        attendance: 88,
        rating: "Average",
        salary: 450000,
        tenure: 2,
        newHire: true
    },

    {
        id: 109,
        name: "Varun",
        department: "Sales",
        gender: "Male",
        age: 34,
        attendance: 91,
        rating: "Good",
        salary: 520000,
        tenure: 5,
        newHire: false
    },

    {
        id: 110,
        name: "Zoya",
        department: "HR",
        gender: "Female",
        age: 30,
        attendance: 96,
        rating: "Good",
        salary: 480000,
        tenure: 3,
        newHire: false
    },

    {
        id: 111,
        name: "Aditya",
        department: "IT",
        gender: "Male",
        age: 32,
        attendance: 93,
        rating: "Good",
        salary: 720000,
        tenure: 6,
        newHire: false
    },

    {
        id: 112,
        name: "Divya",
        department: "Marketing",
        gender: "Female",
        age: 38,
        attendance: 89,
        rating: "Average",
        salary: 600000,
        tenure: 7,
        newHire: false
    },

    {
        id: 113,
        name: "Nikhil",
        department: "Finance",
        gender: "Male",
        age: 33,
        attendance: 95,
        rating: "Good",
        salary: 680000,
        tenure: 5,
        newHire: false
    },

    {
        id: 114,
        name: "Pooja",
        department: "HR",
        gender: "Female",
        age: 27,
        attendance: 99,
        rating: "Excellent",
        salary: 470000,
        tenure: 2,
        newHire: true
    },

    {
        id: 115,
        name: "Sanjay",
        department: "Sales",
        gender: "Male",
        age: 42,
        attendance: 86,
        rating: "Average",
        salary: 620000,
        tenure: 9,
        newHire: false
    }

];


// ==============================
// SORT NAMES A-Z
// ==============================

employees.sort(function(a, b) {
    return a.name.localeCompare(b.name);
});


// ==============================
// PAGE NAVIGATION
// ==============================

const navItems = document.querySelectorAll(".nav-item");

const pages = {

    dashboard: document.getElementById("dashboardPage"),

    employees: document.getElementById("employeesPage"),

    departments: document.getElementById("departmentsPage"),

    reports: document.getElementById("reportsPage"),

    settings: document.getElementById("settingsPage")

};


const pageTitle = document.getElementById("pageTitle");

const pageSubtitle = document.getElementById("pageSubtitle");


function showPage(page) {

    Object.values(pages).forEach(function(section) {

        section.classList.add("hidden");

    });


    pages[page].classList.remove("hidden");


    navItems.forEach(function(item) {

        item.classList.remove("active");

    });


    const selectedItem =
        document.querySelector(
            `.nav-item[data-page="${page}"]`
        );


    if (selectedItem) {

        selectedItem.classList.add("active");

    }


    const titles = {

        dashboard: [
            "HR Analytics Dashboard",
            "Overview of employee and HR performance"
        ],

        employees: [
            "Employees",
            "View, search and filter employees"
        ],

        departments: [
            "Departments",
            "Explore employees by department"
        ],

        reports: [
            "Reports",
            "HR performance and workforce reports"
        ],

        settings: [
            "Settings",
            "Manage dashboard settings"
        ]

    };


    pageTitle.textContent = titles[page][0];

    pageSubtitle.textContent = titles[page][1];


    if (page === "employees") {

        displayEmployees();

    }


    if (page === "departments") {

        createDepartmentButtons();

    }

}


// Sidebar click

navItems.forEach(function(item) {

    item.addEventListener("click", function() {

        showPage(this.dataset.page);

    });

});


// Dashboard is ALWAYS active when refreshed

showPage("dashboard");


// ==============================
// DASHBOARD CALCULATIONS
// ==============================

function updateDashboard() {

    const total =
        employees.length;


    const newHires =
        employees.filter(function(employee) {

            return employee.newHire === true;

        }).length;


    const totalTenure =
        employees.reduce(function(total, employee) {

            return total + employee.tenure;

        }, 0);


    const averageTenure =
        totalTenure / employees.length;


    document.getElementById("totalEmployees").textContent =
        total;


    document.getElementById("newHires").textContent =
        newHires;


    document.getElementById("turnover").textContent =
        "10%";


    document.getElementById("tenure").textContent =
        averageTenure.toFixed(1) + " Years";

}


updateDashboard();


// ==============================
// EMPLOYEE TABLE
// ==============================

function employeeRow(employee) {

    return `

        <tr>

            <td>${employee.id}</td>

            <td>${employee.name}</td>

            <td>${employee.department}</td>

            <td>${employee.gender}</td>

            <td>${employee.age}</td>

            <td>${employee.attendance}%</td>

            <td>${employee.rating}</td>

            <td>
                ₹${employee.salary.toLocaleString("en-IN")}
            </td>

        </tr>

    `;

}


let employeeCategory = "all";


function displayEmployees() {

    const tbody =
        document.querySelector("#employeeTable tbody");


    const searchText =
        document.getElementById("employeeSearch")
        .value
        .toLowerCase();


    const department =
        document.getElementById("departmentFilter")
        .value;


    const filteredEmployees =
        employees.filter(function(employee) {


            let categoryMatch = true;


            if (employeeCategory === "IT") {

                categoryMatch =
                    employee.department === "IT";

            }


            if (employeeCategory === "NON-IT") {

                categoryMatch =
                    employee.department !== "IT";

            }


            const nameMatch =
                employee.name
                .toLowerCase()
                .includes(searchText);


            const departmentMatch =
                department === "all" ||
                employee.department === department;


            return (
                categoryMatch &&
                nameMatch &&
                departmentMatch
            );

        });


    tbody.innerHTML = "";


    if (filteredEmployees.length === 0) {

        tbody.innerHTML = `

            <tr>

                <td colspan="8">
                    No employees found.
                </td>

            </tr>

        `;

    }


    filteredEmployees.forEach(function(employee) {

        tbody.innerHTML += employeeRow(employee);

    });


    document.getElementById("employeeCount")
        .textContent =
        filteredEmployees.length +
        " employee" +
        (filteredEmployees.length === 1 ? "" : "s");

}


// Search

document.getElementById("employeeSearch")
    .addEventListener("input", function() {

        displayEmployees();

    });


// Department filter

document.getElementById("departmentFilter")
    .addEventListener("change", function() {

        displayEmployees();

    });


// ==============================
// IT / NON-IT BUTTONS
// ==============================

const employeeButtons =
    document.querySelectorAll(".sub-btn");


employeeButtons.forEach(function(button) {

    button.addEventListener("click", function() {


        employeeButtons.forEach(function(btn) {

            btn.classList.remove("active");

        });


        this.classList.add("active");


        employeeCategory =
            this.dataset.employeeFilter;


        if (employeeCategory === "IT") {

            document.getElementById("departmentFilter")
                .value = "IT";

        }
        else {

            document.getElementById("departmentFilter")
                .value = "all";

        }


        displayEmployees();

    });

});


// ==============================
// DEPARTMENTS
// ==============================

const departments = [

    "HR",
    "IT",
    "Finance",
    "Sales",
    "Marketing"

];


function createDepartmentButtons() {

    const container =
        document.getElementById("departmentButtons");


    container.innerHTML = "";


    departments.forEach(function(department) {

        const button =
            document.createElement("button");


        button.className =
            "department-btn";


        button.innerHTML = `

            <i class="fa-solid fa-building"></i>

            ${department}

        `;


        button.addEventListener("click", function() {

            showDepartment(department);

        });


        container.appendChild(button);

    });

}


function showDepartment(department) {

    const departmentEmployees =
        employees.filter(function(employee) {

            return employee.department === department;

        });


    document.getElementById("departmentEmployees")
        .classList.remove("hidden");


    document.getElementById("selectedDepartmentTitle")
        .textContent =
        department + " Employees";


    document.getElementById("departmentEmployeeCount")
        .textContent =
        departmentEmployees.length +
        " employee" +
        (departmentEmployees.length === 1 ? "" : "s");


    const tbody =
        document.querySelector(
            "#departmentTable tbody"
        );


    tbody.innerHTML = "";


    departmentEmployees.forEach(function(employee) {

        tbody.innerHTML += employeeRow(employee);

    });

}


createDepartmentButtons();


// ==============================
// REPORTS
// ==============================

function updateReports() {

    const totalAttendance =
        employees.reduce(function(total, employee) {

            return total + employee.attendance;

        }, 0);


    const averageAttendance =
        totalAttendance / employees.length;


    const totalSalary =
        employees.reduce(function(total, employee) {

            return total + employee.salary;

        }, 0);


    const averageSalary =
        totalSalary / employees.length;


    const excellentEmployees =
        employees.filter(function(employee) {

            return employee.rating === "Excellent";

        }).length;


    document.getElementById("attendanceReport")
        .textContent =
        averageAttendance.toFixed(1) +
        "% average attendance";


    document.getElementById("performanceReport")
        .textContent =
        excellentEmployees +
        " employees rated Excellent";


    document.getElementById("salaryReport")
        .textContent =
        "₹" +
        Math.round(averageSalary)
        .toLocaleString("en-IN") +
        " average salary";

}


updateReports();


// ==============================
// CHART DATA
// ==============================

const attendanceData =
    departments.map(function(department) {

        const departmentEmployees =
            employees.filter(function(employee) {

                return employee.department === department;

            });


        const total =
            departmentEmployees.reduce(
                function(sum, employee) {

                    return sum + employee.attendance;

                },
                0
            );


        return total / departmentEmployees.length;

    });


const salaryData =
    departments.map(function(department) {

        const departmentEmployees =
            employees.filter(function(employee) {

                return employee.department === department;

            });


        const total =
            departmentEmployees.reduce(
                function(sum, employee) {

                    return sum + employee.salary;

                },
                0
            );


        return total / departmentEmployees.length;

    });


// Gender

const maleCount =
    employees.filter(function(employee) {

        return employee.gender === "Male";

    }).length;


const femaleCount =
    employees.filter(function(employee) {

        return employee.gender === "Female";

    }).length;


// Age

const age20to30 =
    employees.filter(function(employee) {

        return employee.age >= 20 &&
               employee.age <= 30;

    }).length;


const age31to40 =
    employees.filter(function(employee) {

        return employee.age >= 31 &&
               employee.age <= 40;

    }).length;


const age41Plus =
    employees.filter(function(employee) {

        return employee.age > 40;

    }).length;


// Performance

const excellent =
    employees.filter(function(employee) {

        return employee.rating === "Excellent";

    }).length;


const good =
    employees.filter(function(employee) {

        return employee.rating === "Good";

    }).length;


const average =
    employees.filter(function(employee) {

        return employee.rating === "Average";

    }).length;


// ==============================
// CHART OPTIONS
// ==============================

const chartOptions = {

    responsive: true,

    maintainAspectRatio: false,

    plugins: {

        legend: {

            position: "bottom"

        }

    }

};


// ==============================
// ATTENDANCE CHART
// ==============================

new Chart(
    document.getElementById("attendanceChart"),
    {

        type: "bar",

        data: {

            labels: departments,

            datasets: [

                {

                    label: "Attendance %",

                    data: attendanceData

                }

            ]

        },

        options: chartOptions

    }
);


// ==============================
// GENDER CHART
// ==============================

new Chart(
    document.getElementById("genderChart"),
    {

        type: "pie",

        data: {

            labels: [
                "Male",
                "Female"
            ],

            datasets: [

                {

                    data: [
                        maleCount,
                        femaleCount
                    ]

                }

            ]

        },

        options: chartOptions

    }
);


// ==============================
// AGE CHART
// ==============================

new Chart(
    document.getElementById("ageChart"),
    {

        type: "doughnut",

        data: {

            labels: [
                "20-30",
                "31-40",
                "41+"
            ],

            datasets: [

                {

                    data: [
                        age20to30,
                        age31to40,
                        age41Plus
                    ]

                }

            ]

        },

        options: chartOptions

    }
);


// ==============================
// PERFORMANCE CHART
// ==============================

new Chart(
    document.getElementById("performanceChart"),
    {

        type: "bar",

        data: {

            labels: [
                "Excellent",
                "Good",
                "Average"
            ],

            datasets: [

                {

                    label: "Employees",

                    data: [
                        excellent,
                        good,
                        average
                    ]

                }

            ]

        },

        options: chartOptions

    }
);


// ==============================
// SALARY CHART
// ==============================

new Chart(
    document.getElementById("salaryChart"),
    {

        type: "line",

        data: {

            labels: departments,

            datasets: [

                {

                    label: "Average Salary (₹)",

                    data: salaryData,

                    fill: false,

                    tension: 0.3

                }

            ]

        },

        options: chartOptions

    }
);