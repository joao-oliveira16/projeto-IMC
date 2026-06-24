export function calcularIMC(peso, altura){
    let imc = peso / (altura * altura)
    return imc
}

export function classificarIMC(imc, tdStatus){

    if(imc < 18.5){
        tdStatus.textContent = "Abaixo do peso"

    } else if(imc < 25){
        tdStatus.textContent = "Peso normal"

    } else if(imc < 30){
        tdStatus.textContent = "Sobrepeso"

    } else{
        tdStatus.textContent = "Obesidade Grau I"
    }
}
