import * as promptSync from 'prompt-sync'
var prompt = promptSync()

var numero1 : number = parseFloat(prompt("Digite o primeiro número: "))
var operacao : string = prompt("Digite a operação (+, -, *, /): ")
var numero2 : number = parseFloat(prompt("Digite o segundo número: "))

var resultado : number

switch(operacao) {
    case "+":
        resultado = numero1 + numero2
        console.log(`O resultado de ${numero1} + ${numero2} é: ${resultado}`)
        break
    case "-":
        resultado = numero1 - numero2
        console.log(`O resultado de ${numero1} - ${numero2} é: ${resultado}`)
        break
    case "*":
        resultado = numero1 * numero2
        console.log(`O resultado de ${numero1} * ${numero2} é: ${resultado}`)
        break
    case "/":
        resultado = numero1 / numero2
        console.log(`O resultado de ${numero1} / ${numero2} é: ${resultado}`)
        break
    default:
        console.log("Operação inválida.")
}