<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        <div class="absolute inset-0 bg-slate-900/40 backdrop-blur-md" @click="$emit('close')"></div>
        
        <div class="relative bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] w-full max-w-md overflow-hidden transform transition-all border border-gray-100">
          
          <button 
            @click="$emit('close')" 
            class="absolute top-5 right-5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-full transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div class="p-8">
            <h2 class="text-2xl font-extrabold text-gray-900 tracking-tight mb-1">
              {{ isEdit ? 'Редактирование' : 'Новый сотрудник' }}
            </h2>
            <p class="text-sm text-gray-500 mb-8">Заполните данные для актуализации базы</p>

            <div class="space-y-5">
              <div class="grid grid-cols-2 gap-4">
                <div class="space-y-1.5">
                  <label class="block text-xs font-bold uppercase tracking-wider text-gray-500 ml-1">Имя</label>
                  <input v-model="form.name" type="text" placeholder="Иван" class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white outline-none transition-all duration-200">
                </div>
                
                <div class="space-y-1.5">
                  <label class="block text-xs font-bold uppercase tracking-wider text-gray-500 ml-1">Фамилия</label>
                  <input v-model="form.surname" type="text" placeholder="Иванов" class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white outline-none transition-all duration-200">
                </div>
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div class="space-y-1.5">
                  <label class="block text-xs font-bold uppercase tracking-wider text-gray-500 ml-1">Стаж (лет)</label>
                  <input v-model.number="form.experience" type="number" class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white outline-none transition-all duration-200 text-center">
                </div>
                <div class="space-y-1.5">
                  <label class="block text-xs font-bold uppercase tracking-wider text-gray-500 ml-1">Возраст</label>
                  <input v-model.number="form.age" type="number" class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white outline-none transition-all duration-200 text-center">
                </div>
              </div>

              <div class="space-y-1.5">
                <label class="block text-xs font-bold uppercase tracking-wider text-gray-500 ml-1">Адрес проживания</label>
                <div class="relative">
                  <input v-model="form.address" type="text" placeholder="г. Москва, ул. Ленина..." class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white outline-none transition-all duration-200">
                </div>
              </div>
            </div>

            <div class="flex items-center justify-end mt-10 space-x-4">
              <button 
                @click="$emit('close')" 
                class="px-5 py-2.5 text-sm font-semibold text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-all"
              >
                Отмена
              </button>
              <button 
                @click="$emit('save')"
                class="px-8 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm font-bold rounded-xl hover:from-indigo-700 hover:to-violet-700 shadow-[0_10px_20px_-5px_rgba(79,70,229,0.4)] transition-all active:scale-95 flex items-center"
              >
                <span>Сохранить данные</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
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