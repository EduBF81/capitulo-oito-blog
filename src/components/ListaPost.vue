<!-- src/views/Lista.vue -->
<template>
    <div class="lista">
        <h2>Postagens</h2>
        <ul>
            <li v-for="post in postagens" :key="post.id">
                <router-link :to="`/postagens/${post.id}`">{{ post.titulo }}</router-link>
            </li>
        </ul>
    </div>
</template>

<script>
export default {
    name: 'ListaPost',
    data() {
        return {
            postagens: [
                { id: 1, titulo: 'Primeiro post' },
                { id: 2, titulo: 'Segundo post' },
                { id: 3, titulo: 'Terceiro post' },
                { id: 4, titulo: 'Quarto post' },
            ]
        }
    }
}
</script>

<style scoped>
.lista {
    padding: 1rem;
}

h2 {
    color: #2c3e50;
}

ul {
    list-style: none;
    padding: 0;
}

li {
    margin: 0.5rem 0;
}

a {
    text-decoration: none;
    color: #3498db;
}
</style>
