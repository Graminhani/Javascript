let botaoadicionar = document.querySelector("#adicionar-paciente");
    botaoadicionar.addEventListener("click",function(event){
        event.preventDefault();

        let form = document.querySelector("#form-adiciona");
        //Extraindo inf. do form
        let paciente = obtemDadosformulario(form);
        
        //Criar a tr e td do form
        let pacienteTr = montaTr(paciente);
        //Adiciona paciente na tabela
        let tabela = document.querySelector("#tabela-pacientes");

        tabela.appendChild(pacienteTr)

        form.reset();
    })

    function obtemDadosformulario(form){
         let paciente = {
            nome: form.nome.value,
            peso: form.peso.value,
            altura: form.altura.value,
            gordura: form.gordura.value,
            imc: calculaimc(form.peso.value, form.altura.value)
        }
        return paciente;    
    }

    function montaTr(paciente){
        let pacienteTr = document.createElement("tr");
        pacienteTr.classList.add("paciente");

        pacienteTr.appendChild(montaTd(paciente.nome, "info-nome"));
        pacienteTr.appendChild(montaTd(paciente.peso, "info-peso"));
        pacienteTr.appendChild(montaTd(paciente.altura, "info-altura"));
        pacienteTr.appendChild(montaTd(paciente.gordura, "info-gorduraTd"));
        pacienteTr.appendChild(montaTd(paciente.imc, "info-imc"));

        return pacienteTr;
    }
    function montaTd(dado, classe){
        let td = document.createElement("td")
        td.textContent = dado;
        td.classList.add(classe);
        return td;

    }