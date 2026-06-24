
function atualizarTabela(trs, calcularIMC, classificarIMC){

    for (let index = 0; index < trs.length; index++) {

        let filho = trs[index].children

        let altura = parseFloat(filho[2].textContent)
        let peso = parseFloat(filho[3].textContent)

        let tdIMC = filho[4]
        let tdStatus = filho[5]

        let imc = calcularIMC(peso, altura)

        tdIMC.textContent = imc.toFixed(1)

        classificarIMC(imc, tdStatus)
    }

    return trs
}


function realcarStatus(trs){

    trs.forEach(tr => {

        let filhos = tr.children
        let status = filhos[5]

       
    if (status.textContent == 'Abaixo do peso') {
        tr.style.backgroundColor = '#eec6c6'
    } 
    else if (status.textContent == 'Peso normal') {
        tr.style.backgroundColor = 'white'
    } 
    else if (status.textContent == 'Sobrepeso') {
        tr.style.backgroundColor = '#edf4d8'
    } 
    else if (status .textContent == 'Obesidade Grau I') {
        tr.style.backgroundColor = '#cb9c9c'
    } 
    else if (status.textContent == 'Obesidade Grau II') {
        tr.style.backgroundColor = '#6f3939'
    } 
    else {
        tr.style.backgroundColor = '#350a0a'
    }
})
}

export {atualizarTabela, realcarStatus}