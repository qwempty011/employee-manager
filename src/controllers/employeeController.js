import { ref, computed } from 'vue';
import * as model from '../models/employeeModel';

const initialFormState = {
    name: '',
    surname: '',
    experience: 0,
    age: 18,
    address: ''
};

export function useEmployeesController() {
    const employees = ref(model.getEmployees());

    const selectedEmployee = ref({...initialFormState });
    const isEditMode = ref(false);
    const isModalOpen = ref(false);

    function openAddForm() {
        isEditMode.value = false;
        selectedEmployee.value = {...initialFormState };
        isModalOpen.value = true;
    }

    function removeEmployee(id) {
        if (confirm('Вы уверены, что хотите удалить этого сотрудника?')) {
            model.deleteEmployee(id);
        }
    }

    function openEditForm(id) {
        const employee = model.getEmployeeById(id);
        if (!employee) return;
        isEditMode.value = true;
        selectedEmployee.value = {...employee };
        isModalOpen.value = true;
    }

    function saveEmployee() {
        if (isEditMode.value) {
            model.updateEmployee(selectedEmployee.value.id, selectedEmployee.value);
        } else {
            model.addEmployee(selectedEmployee.value);
        }
        closeModal();
    }

    function closeModal() {
        isModalOpen.value = false;
    }

    return {
        employees,
        selectedEmployee,
        isEditMode,
        isModalOpen,
        openAddForm,
        openEditForm,
        saveEmployee,
        removeEmployee,
        closeModal,
    };
}