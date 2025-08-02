<!-- src/components/Navbar.vue -->
<template>
  <nav class="navbar">
    <router-link to="/" class="nav-link">Início</router-link>
    <router-link to="/postagens" class="nav-link">Postagens</router-link>
  </nav>
</template>

<script>
export default {
  name: 'NavBar'
}
</script>

<style scoped>
.navbar {
  background-color: #2c3e50;
  padding: 1rem;
  display: flex;
  gap: 1.5rem;
}

.nav-link {
  color: #ecf0f1;
  text-decoration: none;
  font-weight: bold;
}

.nav-link:hover {
  text-decoration: underline;
}
</style>
