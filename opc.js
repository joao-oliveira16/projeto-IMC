export function calcularIMC(altura, peso){
    let imc = peso / (altura * altura)
    return imc
}

export function definirClassificacao(imc, tagAluno){

    if(imc < 18.5){
        tagAluno.textContent = "Abaixo do peso"
    } else if(imc < 25){
        tagAluno.textContent = "Peso normal"
    } else if(imc < 30){
        tagAluno.textContent = "Sobrepeso"
    } else if(imc < 35){
        tagAluno.textContent = "Obesidade Grau I"
    } else if(imc < 40){
        tagAluno.textContent = "Obesidade Grau II"
    } else {
        tagAluno.textContent = "Obesidade Grau III"
    }
}