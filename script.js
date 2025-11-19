const input=document.getElementById("input")
const valor=(input-32)*5/9;
const mostrarResultado=document.getElementById("mostrar-resultado")

let botao=addEventListener("click",()=>{
const valorDoInput=parseFloat(input.value);
document.getElementById('mostrar-resultado').textContent=valor;
 if (!isNaN(valorDoInput)) {
        const valor = (valorDoInput - 32) * 5 / 9;
        mostrarResultado.textContent = valor + " FAHRENHEIT"; 
    } else {
        mostrarResultado.textContent = "Por favor, insira um número válido.";
    }
});

