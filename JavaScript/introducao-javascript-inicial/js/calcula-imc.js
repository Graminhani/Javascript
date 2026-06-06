				
let titulo = document.querySelector(".titulo");
titulo.textContent = "Dados Nutricionais";

let pacientes = document.querySelectorAll(".paciente");


for(const element of pacientes){

    let paciente = element;

    let tdpeso = paciente.querySelector(".info-peso");
    let peso = tdpeso.textContent;

    let tdaltura = paciente.querySelector(".info-altura");
    let altura = tdaltura.textContent;

    let tdimc = paciente.querySelector(".info-imc");

    let pesoEhValido = true;
    let alturaEhValida = true;

    if(peso<= 0 || peso >= 1000){
        console.log("Peso inválido!");
        pesoEhValido = false;
        tdimc.textContent = "Peso inválido!";
        paciente.classList.add("paciente-invalido");
    }
    if(altura<= 0 || altura >= 3.00){
        console.log("Altura inválida!");
        alturaEhValida = false;
        tdimc.textContent = "Altura inválida!";
        paciente.classList.add("paciente-invalido");
    }

    if(alturaEhValida && pesoEhValido){
        let imc = calculaimc(peso, altura);
        tdimc.textContent = imc;
    }else {
        tdimc.textContent = "Altura e/ou peso inválidos!"
    }
}  

titulo.addEventListener("click",mostraMensagem);

    function mostraMensagem(){
        console.log("Click-Título");
    }
   
 function calculaimc(peso, altura){
    let imc = 0;
    imc = peso / (altura * altura);

    return imc.toFixed(2);
 }   