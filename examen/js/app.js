const nombreInpunt = document.querySelector('.nombre');
const emailInput = document.querySelector('.email');
const edadInput = document.querySelector('.edad');
const paisInput = document.querySelector('.pais');
const btnEnviar = document.querySelector('.btnEnviar');

const mostrarNombre = document.querySelector(".mostrarNombre");
const mostrarEmail = document.querySelector(".mostrarEmail");
const mostrarEdad = document.querySelector(".mostrarEdad");
const mostrarPais = document.querySelector(".mostrarPais");
const mensaje = document.querySelector(".mensaje");

const textoNombre = localStorage.getItem("nombre");
const textoEmail = localStorage.getItem("email");
const textoEdad = localStorage.getItem("edad");
const textoPais = localStorage.getItem("pais");

if(textoNombre !== "" && textoEmail !== "" && textoEdad !== "" && textoPais !== ""){
    mostrarNombre.textContent = `Nombre: ${textoNombre}`;
    mostrarEmail.textContent = `Email: ${textoEmail}`
    mostrarEdad.textContent = `Edad: ${textoEdad}`;
    mostrarPais.textContent = `Pais: ${textoPais}`; 
}

btnEnviar.addEventListener("click",()=>{
    const nombreValue = nombreInpunt.value;
    const emailValue = emailInput.value;
    const edadValue = edadInput.value;
    const paisValue = paisInput.value;

    if(nombreValue === "" || emailValue === "" || edadValue === "" || paisValue === ""){
        mensaje.textContent = "Por favor complete todos los campos.";
        mensaje.style.color = "red";
        return;
    }else{
        localStorage.setItem("nombre", nombreValue);
        localStorage.setItem("email", emailValue);
        localStorage.setItem("edad", edadValue);
        localStorage.setItem("pais", paisValue);

        mostrarNombre.textContent = `Nombre: ${nombreValue}`;
        mostrarEmail.textContent = `Email: ${emailValue}`
        mostrarEdad.textContent = `Edad: ${edadValue}`;
        mostrarPais.textContent = `Pais: ${paisValue}`; 

        mensaje.textContent = "Datos guardados correctamente";
        mensaje.style.color = "green";

    }
})