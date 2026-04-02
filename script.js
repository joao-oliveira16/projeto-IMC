import { calcularIMC, definirClassificacao } from './opc.js'

let trs = document.querySelectorAll('tbody tr')


for (let index = 0; index < trs.length; index++) {

    let tr = trs[index]
    let filhos = tr.children

  
    let altura = parseFloat(filhos[2].textContent)
    let peso = parseFloat(filhos[3].textContent)

    // calcular IMC
    let resultado = calcularIMC(altura, peso)

    // colocar IMC na tabela
    let imcCell = filhos[4]
    imcCell.textContent = resultado.toFixed(1)

    // classificar
    definirClassificacao(resultado, filhos[5])
}

trs.forEach(tr => {
    let filhos = tr.children

    let classificacao = filhos[5]
    let pai = classificacao.parentNode

    if (classificacao.textContent == 'Abaixo do peso') {
        pai.style.backgroundColor = '#eec6c6'
    } 
    else if (classificacao.textContent == 'Peso normal') {
        pai.style.backgroundColor = 'white'
    } 
    else if (classificacao.textContent == 'Sobrepeso') {
        pai.style.backgroundColor = '#edf4d8'
    } 
    else if (classificacao.textContent == 'Obesidade Grau I') {
        pai.style.backgroundColor = '#cb9c9c'
    } 
    else if (classificacao.textContent == 'Obesidade Grau II') {
        pai.style.backgroundColor = '#6f3939'
    } 
    else {
        pai.style.backgroundColor = '#350a0a'
    }
})

let input = document.querySelector('.entrada')

input.addEventListener('input', ()=>{

    trs.forEach(tr => {
        tr.visible = true
        let tds = tr.children
        
        if(!tds[5].textContent.toLowerCase().includes(input.value.toLowerCase())){
            tr.visible = false      
        }
        
        if(tr.visible){
            tr.style.display = 'table-row'
        } else {
            tr.style.display = 'none'
        }
        
    })

})