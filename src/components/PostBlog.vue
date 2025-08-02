<!-- src/views/Post.vue -->
<template>
    <div class="post">
        <h2>Post #{{ $route.params.id }}</h2>
        <p>Conteúdo do post número {{ $route.params.id }}.</p>
        <router-link to="/postagens/comentarios" class="comentarios-link">
            Ver comentários
        </router-link>

    </div>
</template>

<script>
export default {
    name: 'PostBlog'
}
</script>

<style scoped>
.postagem {
  padding: 1rem;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 0 10px rgba(0,0,0,0.1);
  max-width: 600px;
  margin: 2rem auto;
  text-align: center;
}

h2 {
  color: #2c3e50;
}

.comentarios-link {
  display: inline-block;
  margin-top: 1rem;
  padding: 0.5rem 1rem;
  background-color: #3498db;
  color: white;
  text-decoration: none;
  border-radius: 4px;
}

.comentarios-link:hover {
  background-color: #2980b9;
}
</style>