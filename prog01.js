

function calculo(r, i){
    return r * i
}

let resultado = document.getElementById("resultado")
let calcular = document.getElementById("calcular")

calcular.addEventListener("click", ()=>{
    let r = Number(document.getElementById('r').value)
    let i = Number(document.getElementById('i').value)

    
    let resultado = calculo(r, i)

        console.log = `O resultado é ${resultado}`

        resposta.innerHTML = ``
        resposta.innerHTML += `O resultado é ${resultado}`
        resposta.innerHTML += `<br>`
    
    }
    )





