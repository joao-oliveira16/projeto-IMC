import { calcularIMC, classificarIMC } from './opc.js'
import { preencherTabela } from './preencher.js'
import { atualizarTabela, realcarStatus } from './atualizarTabela.js'

let trs = document.querySelectorAll('tbody tr')

let input = document.querySelector('.entrada')

trs = await preencherTabela(trs)

trs = atualizarTabela(trs, calcularIMC, classificarIMC)

realcarStatus(trs)

input.addEventListener('input', () => {

    let valorInput = input.value.toLowerCase()

    trs.forEach(tr => {

        let status = tr.children[5].textContent.toLowerCase()

        if(status.includes(valorInput)) {

            tr.style.display = ''

        } else {

            tr.style.display = 'none'
        }
    })
})








