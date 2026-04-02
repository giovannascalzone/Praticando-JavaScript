//Outra forma condicional:
const nome = 'Giovanna';
const saudacao = nome ? `olá, ${nome}` : 'olá, pessoa';
console.log(saudacao); // olá, Fernando

//podemos ler também dessa forma:
nome ? saudar(nome) : saudar('pessoa');

//Switch Case:
switch (avaliacao) {
    case 5:
        console.log('avaliação ótima');
        break;
    case 4:
        console.log('avaliação boa');
        break;
    case 3:
        console.log('avaliação neutra');
        break;
    default:
        console.log('avaliação baixa');
        break;
}
