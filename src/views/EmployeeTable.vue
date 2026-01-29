<template>
  <table>
    <thead>
      <tr>
        <th>Имя</th>
        <th>Фамилия</th>
        <th>Стаж</th>
        <th>Возраст</th>
        <th>Адрес</th>
        <th></th>
      </tr>
    </thead>

    <tbody>
      <tr v-for="emp in employees" :key="emp.id">
        <td>{{ emp.name }}</td>
        <td>{{ emp.surname }}</td>
        <td>{{ emp.experience }}</td>
        <td>{{ emp.age }}</td>
        <td>{{ emp.address }}</td>
        <td>
          <button @click="$emit('edit', emp.id)">
            Редактировать
          </button>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
defineProps({
  employees: Array
});

defineEmits(['edit']);
</script>