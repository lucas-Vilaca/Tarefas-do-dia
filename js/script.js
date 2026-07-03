const body = document.querySelector('body')

const modo = document.querySelector('#modo')
modo.addEventListener('click', () => {
    body.classList.toggle('dark')
})

const data = document.querySelector('.data')
function dataAtual() {
    const novaData = new Date()
    data.textContent = novaData.toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    })
}
dataAtual()

const contar = document.getElementById('contar')
let valor = Number(contar.innerText)
function adiciona() { //ADICIONAR
    valor++
    contar.innerText = valor
}
function subtrai() { //SUBTRAÇÂO
    valor--
    contar.innerText = valor
}

const tarefa = document.querySelector('#tarefa')

const add = document.getElementById('add')

const lista = document.querySelector('#lista')


add.addEventListener('click', () => {
    const textoTarefa = tarefa.value.trim()
    console.log(textoTarefa)
    if (textoTarefa !== '') {

        const li = document.createElement('li')

        const checkbox = document.createElement('input')
        checkbox.type = 'checkbox'
        checkbox.name = `tarefa${Date.now()}`
        checkbox.id = `tarefa${Date.now()}`

        const label = document.createElement('label')
        label.htmlFor = checkbox.id
        label.textContent = textoTarefa

        const botaoDelete = document.createElement('button')
        botaoDelete.innerHTML = '&times;'
        botaoDelete.addEventListener('click', () => {
            li.remove()
            subtrai()
        })
        li.appendChild(checkbox)
        li.appendChild(label)
        li.appendChild(botaoDelete)
        lista.appendChild(li)
        tarefa.value = ''
        adiciona()
    }
})