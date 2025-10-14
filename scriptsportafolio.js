// Esperar a que todo el HTML esté cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Seleccionar los elementos del DOM que necesitamos
    const form = document.querySelector('#formulario-contacto');
    const feedbackMessage = document.querySelector('#mensaje-feedback');
    const tarjeta = document.querySelector('.tarjeta-proyecto');
    tarjeta.addEventListener('click', () => {
        window.location.href = tarjeta.dataset.url;
    });

    // 2. Añadir un "escuchador" de eventos para cuando se envíe el formulario
    form.addEventListener('submit', function(event) {
        // Prevenir que la página se recargue
        event.preventDefault(); 
        
        // 3. Lógica simple de validación
        const emailInput = document.querySelector('#email').value;
        if (emailInput === '') {
            feedbackMessage.textContent = 'Por favor, introduce tu email.';
            feedbackMessage.style.color = 'red';
        } else {
            feedbackMessage.textContent = `¡Gracias por tu mensaje, ${emailInput}!`;
            feedbackMessage.style.color = 'green';
            form.reset(); // Limpia el formulario
        }
    });
});

function generarPaleta(){
    const contenedor = document.getElementById("colores");
    contenedor.innerHTML = ""; 

    for(let i = 0 ; i < 5 ; i++){
       const nuevoDiv = document.createElement("div");
       const color = generarColorHex();
       nuevoDiv.style.backgroundColor = color;
       nuevoDiv.classList.add("color-box");
       nuevoDiv.addEventListener("click", async () => {
       try {
           await navigator.clipboard.writeText(color);
           alert(`Copiado: ${color}`);
       } catch (err) {
           document.getElementById('colores').innerHTML = `Error: ${err.message}`;
       }
    });

       contenedor.appendChild(nuevoDiv);
    }
}

function generarColorHex() {
    let letras = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letras[Math.floor(Math.random() * 16)];
    }
    return color;
}

let tareas = [];

function agregarTarea(tarea){
    tareas.push(tarea);
    renderizarTareas(tareas)
}

function renderizarTareas(listaTareas){
    const lista=document.getElementById("listaTareas");
    lista.innerHTML = "";
    for(let i = 0 ; i < listaTareas.length ; i++){
        const elemento = document.createElement("li");
        const texto = document.createElement("span");
        texto.style.margin = '20px';
        texto.textContent = listaTareas[i];
        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "QUITAR";
        botonEliminar.classList.add("boton");

        botonEliminar.addEventListener("click", () => {
        tareas.splice(i, 1); 
        renderizarTareas(tareas); 
        });

        elemento.appendChild(texto);
        elemento.appendChild(botonEliminar);
        lista.append(elemento)
    }
}
