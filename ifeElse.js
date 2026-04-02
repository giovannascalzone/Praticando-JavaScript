// var: variáveis globais (caiu em desuso), usa o escobo hoisting 
// const: escobo local, o const não permite que a gente sobreescreva o valor da variável, diferente do let que permite isso.
// let: escobo local, o let permite que a gente sobreescreva o valor da variável, diferente do const que não permite isso.

// IF/ELSE

// definir um fluxo para somar ou multiplicar dois números usando if/else

const numero1 = 2;
const numero2 = 4;
const operacao = 'divisão';

if (operacao === 'soma'){
    console.log(numero1 + numero2);
} else if (operacao === 'multiplicação'){ 
    console.log(numero1 * numero2);
} else{
    console.log('Operação inválida');
}

//// localizar o nivel de bônus de acordo com a faixa salarial 
// ex: $11000 e acima: 3% de bônus 
// $10999 a $7000: 5% de bônus 
// $ 6999 a $4008: 7% de bônus 
// $3999 p baixo: 9% de bônus 

const salario = 11000;

if (salario >= 11000){
    console.log('3% de bônus ');
} else if (salario >= 7000 && salario < 11000) {
    console.log('5% de bônus');
} else if (salario < 7000 && salario >= 4008){
    console.log('7% de bônus')
} else{
    console.log('9% de bônus');
}