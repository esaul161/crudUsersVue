<script setup lang="ts">
import { ref } from 'vue'



const userName = ref('');
const userEmail = ref('');
</script>

<template>
<h1 class="read-the-docs">Create New User</h1>
  <form @submit.prevent="console.log(`Creating user: ${userName}, Email: ${userEmail}`)">
    <input type="text" v-model="userName" placeholder="Enter user name" required />
    <input type="text" v-model="userEmail" placeholder="Enter user email" required />
    <button type="submit">Create User</button>
  </form>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>
