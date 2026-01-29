<template>
  <div class="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden border border-gray-100">
    <div class="overflow-x-auto">
      <table class="w-full text-left border-separate border-spacing-0">
        <thead class="bg-gray-50/50">
          <tr>
            <th class="px-4 sm:px-6 py-3 sm:py-4 text-xs font-bold uppercase tracking-wider text-gray-500 border-b border-gray-100">Сотрудник</th>
            <th class="hidden md:table-cell px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500 border-b border-gray-100">Стаж</th>
            <th class="hidden lg:table-cell px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500 border-b border-gray-100">Возраст</th>
            <th class="hidden xl:table-cell px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500 border-b border-gray-100">Адрес</th>
            <th class="px-4 sm:px-6 py-3 sm:py-4 text-right text-xs font-bold uppercase tracking-wider text-gray-500 border-b border-gray-100">Действия</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-50">
          <tr v-for="emp in employees" :key="emp.id" class="group hover:bg-indigo-50/30">
            <td class="px-4 sm:px-6 py-3 sm:py-4">
              <div class="flex items-center space-x-3 sm:space-x-4">
                <div class="h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-gradient-to-br from-indigo-100 to-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-xs sm:text-sm border border-indigo-200/50 flex-shrink-0">
                  {{ emp.name[0] }}{{ emp.surname[0] }}
                </div>
                <div class="min-w-0">
                  <div class="font-bold text-sm sm:text-base text-gray-900 group-hover:text-indigo-600 truncate">
                    {{ emp.name }} {{ emp.surname }}
                  </div>
                  <div class="text-xs text-gray-400 truncate">ID: {{ emp.id.toString().slice(0, 8) }}</div>
                  <!-- Mobile info -->
                  <div class="md:hidden flex items-center gap-2 mt-1">
                    <span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                      {{ emp.experience }} л.
                    </span>
                    <span class="text-xs text-gray-500">{{ emp.age }} лет</span>
                  </div>
                </div>
              </div>
            </td>
            
            <td class="hidden md:table-cell px-6 py-4">
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                {{ emp.experience }} л.
              </span>
            </td>
            
            <td class="hidden lg:table-cell px-6 py-4 text-sm text-gray-600 font-medium">
              {{ emp.age }}
            </td>
            
            <td class="hidden xl:table-cell px-6 py-4 text-sm text-gray-500 max-w-[200px] truncate">
              {{ emp.address }}
            </td>
            
            <td class="px-4 sm:px-6 py-3 sm:py-4 text-right">
              <div class="flex items-center justify-end space-x-1 sm:space-x-2">
                <button 
                  @click="$emit('edit', emp.id)"
                  class="p-2 text-indigo-400 hover:text-indigo-600 hover:bg-indigo-100 rounded-xl"
                  title="Редактировать"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </button>
                
                <button 
                  @click="$emit('delete', emp.id)"
                  class="p-2 text-red-300 hover:text-red-600 hover:bg-red-50 rounded-xl"
                  title="Удалить"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="employees.length === 0" class="py-12 sm:py-20 flex flex-col items-center justify-center text-center px-4">
      <div class="h-16 w-16 sm:h-20 sm:w-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 sm:h-10 sm:w-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      </div>
      <h3 class="text-base sm:text-lg font-bold text-gray-900">Сотрудников пока нет</h3>
      <p class="text-sm sm:text-base text-gray-500 max-w-xs mx-auto mt-1">Добавьте первого сотрудника, нажав на кнопку в верхней части экрана.</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  employees: { type: Array, required: true }
});
defineEmits(['edit']);
</script>