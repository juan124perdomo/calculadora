/*
  Calculadora - index.js
  - Controla la interacción de los botones y la lógica básica de la calculadora.
  - Nota: se utiliza `eval()` para evaluar expresiones (ver advertencia más abajo).
*/

const pantalla = document.querySelector(".pantalla");
// Selecciona todos los botones (.btn) de la calculadora
const botones = document.querySelectorAll(".btn");

// Añadimos un listener 'click' a cada botón
botones.forEach(boton => {
    boton.addEventListener("click", () => {
        const valor = boton.textContent; // Texto que muestra el botón

        // 1. Botón C (Limpiar) - Usamos toLowerCase() para evitar errores de mayúsculas
        if (boton.id === "limpiar" || valor.toLowerCase() === "c") {
            pantalla.textContent = "0"; // Reinicia la pantalla
            return;
        }

        // 2. Botón Borrar (Retroceso)
        if (boton.id === "borrar") {
            // Si queda un solo carácter o hay un error, volvemos al estado "0"
            if (pantalla.textContent.length === 1 || pantalla.textContent === "Error!") {
                pantalla.textContent = "0";
            } else {
                // Elimina el último carácter (retroceso)
                pantalla.textContent = pantalla.textContent.slice(0, -1);
            }
            return;
        }

        // 3. Botón Igual
        if (boton.id === "igual") {
            try {
                // ATENCIÓN: eval() ejecuta la cadena como código JS. Acepta expresiones aritméticas simples,
                // pero puede ser peligroso si se permite entrada no controlada. Para proyectos reales,
                // usar un parser matemático en lugar de eval.
                pantalla.textContent = eval(pantalla.textContent);
            } catch {
                // En caso de error de evaluación, mostrar mensaje de error
                pantalla.textContent = "Error!";
            }
            return;
        }

        // 4. Escribir números y operadores
        // Si la pantalla está en "0" o muestra "Error!", al escribir reemplazamos el contenido.
        if (pantalla.textContent === "0" || pantalla.textContent === "Error!") {
            pantalla.textContent = valor;
        } else {
            // Si ya hay contenido, concatenamos el nuevo valor
            pantalla.textContent += valor;
        }
    });
});