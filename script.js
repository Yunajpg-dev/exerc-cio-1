const button = document.querySelector('button');
button.addEventListener('click', function() {
    alert('Botão clicado!');
});

const input = document.querySelector('input');
input.addEventListener('input', function() {
    console.log('Valor do input: ' + input.value);
});

const div = document.querySelector('div');
div.addEventListener('mouseover', function() {
    div.style.backgroundColor = 'lightblue';
});

div.addEventListener('mouseout', function() {
    div.style.backgroundColor = '';
});

const form = document.querySelector('form');
form.addEventListener('submit', function(event) {
    event.preventDefault();
    alert('Formulário enviado!');
});

const link = document.querySelector('a');   
link.addEventListener('click', function(event) {
    event.preventDefault();
    alert('Link clicado!');
});

button.addEventListener('dblclick', function() {
    alert('Botão clicado duas vezes!');
});

input.addEventListener('focus', function() {
    input.style.borderColor = 'green';
}); 

input.addEventListener('blur', function() {
    input.style.borderColor = '';
}   );

div.addEventListener('click', function() {
    div.style.backgroundColor = 'yellow';
}   );

form.addEventListener('reset', function() {
    alert('Formulário resetado!');
}   );

link.addEventListener('mouseover', function() {
    link.style.color = 'red';
}   );