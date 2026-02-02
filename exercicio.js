// dobrar um número

function dobrar(n) {
    return n * 2;
}
console.log(dobrar(4)); 

// criar uma saudação

function saudar(nome) {
    return "Olá, " + nome + "!";
}

console.log(saudar("Maria"));


// somar dois valores

function somar(a, b) {
    return a + b;
}
console.log(somar(2, 6));


//verificar se é par
function ehPar(n) {
    return n % 2 === 0;
}
console.log(ehPar(8));


//Converter Celsius para Fahrenheit
function converter(celsius) {
    return (celsius * 9/5) + 32;
}

console.log(converter(22));

// PARTE 2


function multiDez(a) {
    return a*10;
}

console.log(multiDez(10))


function idadeEmDIas(idade) {
    return idade*365;
}

console.log(idadeEmDIas(17))

function gritar(texto) {
    return texto.toUpperCase();
}

console.log(gritar("corinthians"))

function aplicarDesconto(valores) {
    return valores*0.05;
}

console.log(aplicarDesconto(100))

function subtrair(a, b) {
    return a - b;
}

console.log(subtrair(3,2))