/////////////// Nivel 1 ///////////////

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

/////////////// Nivel 2 ///////////////

let i = 10;

while (i >= 1) {
    console.log(i);
    i--;
}

/////////////// Nivel 3 ///////////////

for (let i = 0; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

/////////////// Nivel 4 ///////////////

for (let i = 1; i <= 19; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}

/////////////// Nivel 5 ///////////////

let numero = Number(prompt("Digite um número:"));

for (let i = 1; i <= 10; i++) {
    console.log(`${numero} x ${i} = ${numero * i}`);
}

/////////////// Nivel 6 ///////////////

let soma = 0;

for (let i = 1; i <= 100; i++) {
    soma += i;
}

console.log("Soma:", soma);

/////////////// Nivel 7 ///////////////

let somar = 0;

for (let i = 1; i <= 4; i++) {
    let nota = Number(prompt(`Digite a nota ${i}:`));
    somar += nota;
}

console.log("Média:", somar / 4);

/////////////// Nivel 8 ///////////////

let senha;

while (senha !== "1234") {
    senha = prompt("Digite a senha:");
}

console.log("Acesso liberado");

/////////////// Nivel 9 ///////////////

let positivos = 0;

for (let i = 1; i <= 5; i++) {
    let numeroDigitado = Number(prompt("Digite um número:"));

    if (numeroDigitado > 0) {
        positivos++;
    }
}

console.log("Positivos:", positivos);

/////////////// Nivel 10 ///////////////

let maior = Number(prompt("Digite o primeiro número:"));

for (let i = 2; i <= 5; i++) {
    let numeroDigitado = Number(prompt(`Digite o número ${i}:`));

    if (numeroDigitado > maior) {
        maior = numeroDigitado;
    }
}

console.log("Maior número:", maior);

/////////////// Nivel 11 ///////////////

let numeros = Number(prompt("Digite um número:"));
let fatorial = 1;

for (let i = 1; i <= numeros; i++) {
    fatorial *= i;
}

console.log("Fatorial:", fatorial);

/////////////// Nivel 12 ///////////////

let a = 0;
let b = 1;

console.log(a);
console.log(b);

for (let i = 3; i <= 10; i++) {
    let proximo = a + b;
    console.log(proximo);

    a = b;
    b = proximo;
}

/////////////// Nivel 13 ///////////////

let somas = 0;
let numerox;

do {
    numerox = Number(prompt("Digite um número (0 para sair):"));

    if (numerox !== 0) {
        somas += numerox;
    }

} while (numerox !== 0);

console.log("Soma:", somas);

/////////////// Nivel 14 ///////////////

let numeroy = Number(prompt("Digite um número:"));
let primo = true;

if (numeroy <= 1) {
    primo = false;
}

for (let i = 2; i < numeroy; i++) {
    if (numeroy % i === 0) {
        primo = false;
        break;
    }
}

if (primo) {
    console.log("É primo");
} else {
    console.log("Não é primo");
}

/////////////// Nivel 15 ///////////////

let opcao;

do {
    opcao = Number(prompt(
        "1 - Olá\n2 - Data Atual\n3 - Sair"
    ));

    switch (opcao) {
        case 1:
            console.log("Olá!");
            break;

        case 2:
            console.log(new Date());
            break;

        case 3:
            console.log("Encerrando...");
            break;

        default:
            console.log("Opção inválida");
    }

} while (opcao !== 3);



///////////////////////////////////////////////////////
// 1. Controle de Entrada

for (let i = 1; i <= 15; i++) {
    console.log(`Pessoa ${i} entrou`);
}

// 2. Parcelas em Atraso

for (let i = 1; i <= 8; i++) {
    if (i <= 3) {
        console.log(`Parcela ${i} paga`);
    } else {
        console.log(`Parcela ${i} em atraso`);
    }
}

// 3. Estoque Baixo

let estoque = [8, 3, 10, 2, 7, 1, 6, 9, 4, 11, 2, 5];

for (let i = 0; i < estoque.length; i++) {
    if (estoque[i] < 5) {
        console.log(`Produto ${i + 1} - Repor urgente`);
    }
}

// 4. Alunos Aprovados

let notas = [7, 5, 8, 4, 10, 6];

for (let i = 0; i < notas.length; i++) {
    if (notas[i] >= 6) {
        console.log(`Aluno ${i + 1} aprovado`);
    } else {
        console.log(`Aluno ${i + 1} reprovado`);
    }
}

// 5. Sistema de Senhas

for (let i = 1; i <= 20; i++) {
    console.log(`Chamando senha ${i}`);

    if (i % 5 === 0) {
        console.log("Pausa para organização");
    }
}

// 6. Consumo de Energia

let consumo = [12, 14, 10, 18, 20, 9, 11];
let acima = 0;

for (let i = 0; i < consumo.length; i++) {
    console.log(`Dia ${i + 1}: ${consumo[i]} kWh`);

    if (consumo[i] > 15) {
        acima++;
    }
}

console.log(`Dias acima de 15 kWh: ${acima}`);

// 7. Caixa Registradora

let vendas = [10, 25, 30, 12, 8, 15];
let totals = 0;

for (let valor of vendas) {
    totals += valor;
}

console.log(`Total vendido: R$${totals}`);

// 8. Estacionamento

let vagas = [
    "ocupada",
    "livre",
    "livre",
    "ocupada",
    "ocupada",
    "livre",
    "livre",
    "ocupada",
    "livre",
    "livre"
];

let livres = 0;

for (let i = 0; i < vagas.length; i++) {
    console.log(`Vaga ${i + 1} ${vagas[i]}`);

    if (vagas[i] === "livre") {
        livres++;
    }
}

console.log(`Vagas livres: ${livres}`);

// 9. Meta de Produção

let meta = 50;
let producao = 0;
let ciclos = 0;

while (producao < meta) {
    producao += 7;
    ciclos++;
}

console.log(`Ciclos necessários: ${ciclos}`);
console.log(`Meta atingida no ciclo ${ciclos}`);

// 10. Sistema de Login

let tentativas = ["1234", "admin", "senha123"];
let senhaCorreta = "senha123";
let encontrou = false;

for (let i = 0; i < tentativas.length; i++) {
    if (tentativas[i] === senhaCorreta) {
        console.log(`Acertou na tentativa ${i + 1}`);
        encontrou = true;
        break;
    }
}

if (!encontrou) {
    console.log("Usuário bloqueado");
}

// 11. Promoção

let produtos = [100, 250, 80, 50, 300];

for (let i = 0; i < produtos.length; i++) {
    let desconto = produtos[i] * 0.9;

    console.log(`Produto ${i + 1}: de R$${produtos[i]} por R$${desconto}`);
}

// 12. Sensor Industrial

let temperaturas = [35, 40, 44, 52, 39, 60, 41];

for (let i = 0; i < temperaturas.length; i++) {
    if (temperaturas[i] > 50) {
        console.log(`Alerta no registro ${i + 1}`);
    }
}

// 13. Ônibus Escolar

let entradas = [3, 2, 5, 1, 4];
let totalr = 0;

for (let alunos of entradas) {
    totalr += alunos;
}

console.log(`Total de alunos: ${totalr}`);

// 14. Cofrinho Digital

let totalx = 0;

for (let semana = 1; semana <= 12; semana++) {
    totalx += 5;

    console.log(`Semana ${semana}: R$${totalx}`);
}

// 15. Desafio de Interpretação

let pedidos = [120, 80, 50, 200, 90, 70];
let total = 0;

for (let i = 0; i < pedidos.length; i++) {
    total += pedidos[i];

    if (total > 500) {
        console.log(`Passou de R$500 no pedido ${i + 1}`);
        console.log(`Total acumulado: R$${total}`);
        break;
    }
}