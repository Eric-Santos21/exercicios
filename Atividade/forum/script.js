// Seleciona o formulário de login usando a tag 'form'
const formularioLogin = document.querySelector('form');

// Seleciona o novo formulário de comentários usando o ID
const formularioComentarios = document.getElementById('form-comentarios');

// Seleciona a seção de comentários usando o ID 'comentarios'
const secaoComentarios = document.getElementById('comentarios');

// Evento para o formulário de login
formularioLogin.addEventListener('submit', function(event) {
    event.preventDefault(); // Evita que a página recarregue
    secaoComentarios.style.display = 'block'; // Mostra os comentários
});

// Evento para o formulário de comentários
formularioComentarios.addEventListener('submit', function(event) {
    event.preventDefault(); // Evita que a página recarregue
    
});
