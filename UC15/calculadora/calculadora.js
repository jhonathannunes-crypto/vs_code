console.log("funcionou")

function multiplicar(){
    let n1 = document.getElementById("n1").value
    let n2 = document.getElementById("n2").value
    let resultado = n1 * n2
    document.getElementById("resultado").value = resultado
}

function dividir(){
    let n1 = document.getElementById("n1").value
    let n2 = document.getElementById("n2").value
    let resultado = n1 / n2
    document.getElementById("resultado").value = resultado
}

function somar(){
    let n1 = Number(document.getElementById("n1").value)
    let n2 = Number(document.getElementById("n2").value)
    let resultado = n1 + n2
    document.getElementById("resultado").value = resultado
}

function subtrair(){
    let n1 = document.getElementById("n1").value
    let n2 = document.getElementById("n2").value
    let resultado = n1 - n2
    document.getElementById("resultado").value = resultado
}

