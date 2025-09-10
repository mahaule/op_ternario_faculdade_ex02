
function verificar(){

    let num = document.getElementById('n1').value
    let numero = parseInt(num)

    let resultado = (numero%2 == 0) ? "PAR" : "não é PAR"
    let cor = (numero%2 == 0) ? "primary" : "danger"

    console.log(numero, typeof numero)

    document.getElementById('resultado').innerHTML = `
    <p>
    <strong>Resultado: </strong>
    O numero ${numero} é <span class="${cor}">${resultado} </span>
    </p>
    `
    
    
}


    
    
