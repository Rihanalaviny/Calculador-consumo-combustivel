const form = window.document.querySelector("form");
form.addEventListener('submit',function(e){
    let km = window.document.querySelector('#km');
    let litros = window.document.querySelector('#litros');
    let consumo = window.document.querySelector('#consumo');
    const exibir = window.document.querySelector('#exibir');
    e.preventDefault();
    km = parseInt(km.value);
    litros = parseInt(litros.value);
    if(isNaN(km) || isNaN(litros)){
        exibir.textContent = "Por favor, insira apenas números dentro das caixas, sem seus meios de medida!";
    }else if(km <= 0){
        exibir.textContent = "Por favor, insira uma kilometragem acima de 0!"
    }else if(litros <= 0){
        exibir.textContent = "Por favor, insira uma litrágem acima de 0!"
    }else{
        consumo = km/litros

        if(consumo < 5){
            exibir.textContent = `(${consumo}Km/L: Custo Alto!) `;
               }else if(consumo > 5,01 && consumo <= 8){
            exibir.textContent = ` (${consumo}Km/L: Consumo Alto!)`;
        }else if(consumo > 8,01 && consumo <= 12){
            exibir.textContent = ` (${consumo}Km/L: Consumo Moderado)`;
        }else if(consumo > 12,01 && consumo <= 15){
            exibir.textContent = `(${consumo}Km/L: Consumo Bom)`;
        }else if(consumo > 15){
            exibir.textContent = `(${consumo}Km/L: Consumo Ótimo)`;
        }
    }
})
       