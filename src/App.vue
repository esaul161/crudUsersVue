<template>
  <div>
    <nav>
      <router-link to="/createUser"> Create User</router-link> |
      <router-link to="/editUser">👤 Edit User</router-link> |
      <router-link to="/contact">📞 </router-link>
    </nav>

    <hr />

    <!-- Aquí se renderiza la vista actual -->
    <router-view></router-view>
  </div>
</template>

<style>
nav {
  background: #f2f2f2;
  padding: 10px;
}
nav a {
  text-decoration: none;
  color: #333;
  font-weight: bold;
}
nav a.router-link-exact-active {
  color: #42b983; /* verde de Vue */
}
</style>
