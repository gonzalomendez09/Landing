document.addEventListener("DOMContentLoaded", () => {
/* menu hamburgesa*/
const hamburgerButton = document.querySelector(".hamburger-button");
const mobileMenu = document.querySelector(".mobile-menu");

hamburgerButton.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
});
});

const fomrulario = document.querySelector("form[name='newsletter']");

formulario.addEventListener("submit",cambioAsunto)

/*************  ✨ Windsurf Command ⭐  *************/
/**
 * Modifica el valor del input con name 'subject' en el formulario
 * para que contenga el texto "%{submissionId} - Consulta de {valor del
 * input con name 'nombre'} en el formulario de %{formName}"
 */
/*******  575c9a6c-af61-4ffc-87a7-6ffeef59ef03  *******/
function cambioAsunto(){
    const asunto = document.querySelector("input[name='subject']");
    const nombre = document.querySelector("input[name='nombre']");
    asunto.value = "%{submissionId} - Consulta de " + nombre.value + " en el formulario de %{formName}";
}

/*document.querySelector("form[name='newsletter']").addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.target;
    const subjectInput = form.querySelector("input[name='subject']");
    const nombreInput = form.querySelector("input[name='nombre']");
    subjectInput.value = nombreInput.value;
    form.submit();
});*/
