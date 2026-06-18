// 1. Cálculo de Desconto Progressivo
let valorCompra = 600;

let desconto = 0;
if (valorCompra >= 1000) {
  desconto = 0.20;
} else if (valorCompra >= 500) {
  desconto = 0.10;
}

let valorFinal = valorCompra - valorCompra * desconto;
console.log("Valor final: R$ " + valorFinal.toFixed(2));


// 2. Sistema de Pontos de Fidelidade
let categoria = "Prata";

switch (categoria) {
  case "Ouro":
    console.log("O cliente ganhou 20 pontos.");
    break;
  case "Prata":
    console.log("O cliente ganhou 15 pontos.");
    break;
  case "Bronze":
    console.log("O cliente ganhou 10 pontos.");
    break;
  default:
    console.log("Categoria inválida");
}


// 3. Sequência de Fibonacci
let a = 0;
let b = 1;

for (let i = 0; i < 10; i++) {
  console.log(a);
  let proximo = a + b;
  a = b;
  b = proximo;
}


// 4. Simulador de Bateria
let nivelBateria = 100;

console.log("Nível da bateria: " + nivelBateria + "%");

while (nivelBateria > 0) {
  nivelBateria -= 10;
  console.log("Nível da bateria: " + nivelBateria + "%");
}

console.log("Bateria esgotada");


// 5. Função para Calcular Dias de Vida
function calcularDiasDeVida(idadeEmAnos) {
  return idadeEmAnos * 365;
}

let idade = 30;
let dias = calcularDiasDeVida(idade);
console.log("Uma pessoa de " + idade + " anos viveu aproximadamente " + dias + " dias.");


// 6. Verificador de Aprovação Escolar
let nota1 = 7;
let nota2 = 6;
let nota3 = 8;
let nota4 = 5;
let frequencia = 85;

let media = (nota1 + nota2 + nota3 + nota4) / 4;

if (media >= 6 && frequencia >= 75) {
  console.log("Aluno Aprovado. Média: " + media.toFixed(2) + " | Frequência: " + frequencia + "%");
} else {
  console.log("Aluno Reprovado. Média: " + media.toFixed(2) + " | Frequência: " + frequencia + "%");
}


// 7. Menor Número da Lista
let listaDeNumeros = [42, 7, 15, 3, 99, 23, 1, 56];
let menor = listaDeNumeros[0];

for (let numero of listaDeNumeros) {
  if (numero < menor) {
    menor = numero;
  }
}

console.log("O menor número da lista é: " + menor);