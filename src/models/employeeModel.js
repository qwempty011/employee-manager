import { reactive } from 'vue';
const state = reactive({
    employees: [

    ]
});

let nextId = 1;

export function getEmployees() {
    return state.employees;
}

export function addEmployee(employeeData) {
    state.employees.push({
        ...employeeData,
        id: nextId++,
    });
}

export function deleteEmployee(id) {
    const index = state.employees.findIndex(emp => emp.id === id);
    if (index !== -1) {
        state.employees.splice(index, 1);
    }
}

export function updateEmployee(id, updatedData) {
    const index = state.employees.findIndex(emp => emp.id === id);
    if (index !== -1) {
        state.employees[index] = {...updatedData, id };
    }
}

export function getEmployeeById(id) {
    return state.employees.find(emp => emp.id === id);
}