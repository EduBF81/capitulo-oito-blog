<template>
  <div class="comentarios">
    <h2>Comentários</h2>
    <ul>
      <li v-for="(comentario, index) in listaComentarios" :key="index">
        <strong>{{ comentario.autor }}:</strong> {{ comentario.texto }}
      </li>
    </ul>
    <router-link to="/postagens" class="voltar-link">
      Voltar para a postagem
    </router-link>
  </div>
</template>

<script>
export default {
  name: 'ComentariosPost',
  data() {
    return {
      listaComentarios: [
        { autor: 'Maria', texto: 'Adorei essa postagem!' },
        { autor: 'João', texto: 'Muito interessante o conteúdo.' },
        { autor: 'Ana', texto: 'Gostei da forma como foi explicado.' }
      ]
    }
  }
}
</script>

<style scoped>
.comentarios {
  max-width: 600px;
  margin: 2rem auto;
  padding: 1.5rem;
  background-color: #f4f4f4;
  border-radius: 8px;
  box-shadow: 0 0 8px rgba(0,0,0,0.1);
}

h2 {
  color: #2c3e50;
  margin-bottom: 1rem;
  text-align: center;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  padding: 0.5rem;
  border-bottom: 1px solid #ccc;
}

.voltar-link {
  display: block;
  margin-top: 1.5rem;
  text-align: center;
  text-decoration: none;
  color: #3498db;
  font-weight: bold;
}

.voltar-link:hover {
  color: #2980b9;
}
</style>
