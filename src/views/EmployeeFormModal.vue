<template>
  <Teleport to="body">
    <div v-if="isOpen" class="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6">
      <div class="absolute inset-0 bg-slate-900/40 backdrop-blur-md" @click="$emit('close')"></div>
      
      <div class="relative bg-white rounded-t-3xl sm:rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] w-full sm:max-w-md max-h-[90vh] sm:max-h-auto overflow-y-auto transform border-t border-gray-100 sm:border">
        
        <button 
          @click="$emit('close')" 
          class="absolute top-4 sm:top-5 right-4 sm:right-5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-full transition-colors z-10"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <!-- Drag indicator for mobile -->
        <div class="sm:hidden flex justify-center pt-3 pb-1">
          <div class="w-12 h-1.5 bg-gray-300 rounded-full"></div>
        </div>

        <div class="p-6 sm:p-8">
          <h2 class="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight mb-1">
            {{ isEdit ? 'Редактирование' : 'Новый сотрудник' }}
          </h2>
          <p class="text-xs sm:text-sm text-gray-500 mb-6 sm:mb-8">Заполните данные для актуализации базы</p>

          <div class="space-y-4 sm:space-y-5">
            <!-- Name and Surname -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="space-y-1.5">
                <label class="block text-xs font-bold uppercase tracking-wider text-gray-500 ml-1">Имя</label>
                <input 
                  v-model="form.name" 
                  type="text" 
                  placeholder="Иван" 
                  class="w-full px-4 py-3 sm:py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white outline-none transition-all duration-200 text-base"
                >
              </div>
              
              <div class="space-y-1.5">
                <label class="block text-xs font-bold uppercase tracking-wider text-gray-500 ml-1">Фамилия</label>
                <input 
                  v-model="form.surname" 
                  type="text" 
                  placeholder="Иванов" 
                  class="w-full px-4 py-3 sm:py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white outline-none transition-all duration-200 text-base"
                >
              </div>
            </div>

            <!-- Experience and Age -->
            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1.5">
                <label class="block text-xs font-bold uppercase tracking-wider text-gray-500 ml-1">Стаж (лет)</label>
                <input 
                  v-model.number="form.experience" 
                  type="number" 
                  inputmode="numeric"
                  class="w-full px-4 py-3 sm:py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white outline-none transition-all duration-200 text-center text-base"
                >
              </div>
              <div class="space-y-1.5">
                <label class="block text-xs font-bold uppercase tracking-wider text-gray-500 ml-1">Возраст</label>
                <input 
                  v-model.number="form.age" 
                  type="number" 
                  inputmode="numeric"
                  class="w-full px-4 py-3 sm:py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white outline-none transition-all duration-200 text-center text-base"
                >
              </div>
            </div>

            <!-- Address -->
            <div class="space-y-1.5">
              <label class="block text-xs font-bold uppercase tracking-wider text-gray-500 ml-1">Адрес проживания</label>
              <div class="relative">
                <input 
                  v-model="form.address" 
                  type="text" 
                  placeholder="г. Москва, ул. Ленина..." 
                  class="w-full px-4 py-3 sm:py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white outline-none transition-all duration-200 text-base"
                >
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end mt-8 sm:mt-10 space-y-reverse space-y-3 sm:space-y-0 sm:space-x-4">
            <button 
              @click="$emit('close')" 
              class="w-full sm:w-auto px-5 py-3 sm:py-2.5 text-sm font-semibold text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-all"
            >
              Отмена
            </button>
            <button 
              @click="$emit('save')"
              class="w-full sm:w-auto px-8 py-3 sm:py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm font-bold rounded-xl hover:from-indigo-700 hover:to-violet-700 shadow-[0_10px_20px_-5px_rgba(79,70,229,0.4)] transition-all active:scale-95 flex items-center justify-center"
            >
              <span>Сохранить данные</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: scale(0.95);
}
</style>

<script setup>

defineProps({
  isOpen: Boolean,
  isEdit: Boolean,
  form: Object 
});
defineEmits(['close', 'save']);
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>