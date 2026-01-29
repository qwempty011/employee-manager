<template>
  <div class="min-h-screen bg-gray-100 p-4 md:p-8">
    <div class="max-w-6xl mx-auto">
      <header class="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 class="text-3xl font-extrabold text-gray-900">Управление кадрами</h1>
          <p class="text-gray-500 mt-1">Система учета сотрудников предприятия</p>
        </div>
        
        <button 
          @click="openAddForm"
          class="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-indigo-200 active:scale-95"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="12 4v16m8-8H4" />
          </svg>
          Добавить сотрудника
        </button>
      </header>

      <main>
        <EmployeeList 
          :employees="employees" 
          @edit="openEditForm" 
          @delete="removeEmployee" 
        />
      </main>

      <EmployeeFormModal 
        :is-open="isModalOpen"
        :is-edit="isEditMode"
        :form="selectedEmployee"
        @close="closeModal"
        @save="saveEmployee"
      />
    </div>
  </div>
</template>

<script setup>
import { useEmployeesController } from './controllers/employeeController';
import EmployeeList from './views/EmployeeList.vue';
import EmployeeFormModal from './views/EmployeeFormModal.vue';


const {
  employees,
  selectedEmployee,
  isEditMode,
  isModalOpen,
  openAddForm,
  removeEmployee,
  openEditForm,
  saveEmployee,
  closeModal
} = useEmployeesController();
</script>

<style>

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
