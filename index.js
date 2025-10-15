"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var promptSync = require("prompt-sync");
var prompt = promptSync();
var numero1 = parseFloat(prompt("Digite o primeiro número: "));
var operacao = prompt("Digite a operação (+, -, *, /): ");
var numero2 = parseFloat(prompt("Digite o segundo número: "));
var resultado;
switch (operacao) {
    case "+":
        resultado = numero1 + numero2;
        console.log("O resultado de ".concat(numero1, " + ").concat(numero2, " \u00E9: ").concat(resultado));
        break;
    case "-":
        resultado = numero1 - numero2;
        console.log("O resultado de ".concat(numero1, " - ").concat(numero2, " \u00E9: ").concat(resultado));
        break;
    case "*":
        resultado = numero1 * numero2;
        console.log("O resultado de ".concat(numero1, " * ").concat(numero2, " \u00E9: ").concat(resultado));
        break;
    case "/":
        resultado = numero1 / numero2;
        console.log("O resultado de ".concat(numero1, " / ").concat(numero2, " \u00E9: ").concat(resultado));
        break;
    default:
        console.log("Operação inválida.");
}
