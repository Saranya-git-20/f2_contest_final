const form = document.getElementById("new_employee_form");
const nameInput = document.getElementById('name');
const professionInput = document.getElementById('profession');
const ageInput = document.getElementById('age');
const success = document.getElementById('success_message');
const error = document.getElementById('error_message');
const employeeContainer = document.getElementById('add_employee');

let employees = [];
let employeeId = 1;

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const profession = professionInput.value.trim();
    const age = ageInput.value.trim();

    if (!name || !profession || !age) {
        success.textContent = '';
        error.textContent = 'Error : Please Make sure All the fields are filled before adding in an employee!';
        error.style.color = 'red';
        return;
    }

    const newEmployee = {
        id: employeeId++,
        name: name,
        profession: profession,
        age: parseInt(age)
    };

    employees.push(newEmployee);
    renderEmployees();

    success.textContent = 'Success : Employee Added!';
    success.style.color = 'green';
    error.textContent = '';

    form.reset();
});

function renderEmployees() {
    // Remove all previous employee blocks
    const oldEmployeeList = document.querySelectorAll('.employee-block');
    oldEmployeeList.forEach(el => el.remove());

    if (employees.length === 0) {
        const msg = document.createElement('p');
        msg.textContent = 'You have 0 Employees.';
        msg.className = 'employee-block';
        employeeContainer.appendChild(msg);
        return;
    }

    employees.forEach(emp => {
        const wrapper = document.createElement('div');
        wrapper.className = 'employee-block';
        wrapper.style.display = 'flex';
        wrapper.style.alignItems = 'center';
        wrapper.style.justifyContent = 'space-between';
        wrapper.style.margin = '10px 0';
        wrapper.style.padding = '10px';
        wrapper.style.border = '1px solid white';
        wrapper.style.borderRadius = '10px';
        wrapper.style.maxWidth = '500px';

        const info = document.createElement('p');
        info.textContent = `${emp.id}.  Name : ${emp.name}     Profession: ${emp.profession}    Age:${emp.age}`;

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete User';
        deleteBtn.style.borderRadius = '10px';
        deleteBtn.style.padding = '5px 10px';
        deleteBtn.style.cursor = 'pointer';

        deleteBtn.addEventListener('click', () => {
            deleteEmployee(emp.id);
        });

        wrapper.appendChild(info);
        wrapper.appendChild(deleteBtn);
        employeeContainer.appendChild(wrapper);
    });
}

function deleteEmployee(id) {
    employees = employees.filter(emp => emp.id !== id);
    success.textContent = '';
    error.textContent = '';
    renderEmployees();
}
