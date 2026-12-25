const arraySimples = [1, 2, 3, 4]
const arrayDeArrays = [[1, 2, 3], [4, 5, 6]]
const arrayDeObjetos = [
    {
        nome: 'dgdfg',
        telefone: '86876'
    },
    {
        nome: 'cvncnc',
        telefone: '78979'
    }
]
const objetoSimples = {
    nome: 'joao',
    idade: 33
}
//o objeto acima, é a mesma coisa que este em TS, a única diferença é a adição de tipagem
//const c: Record<string, number> = {
//  maca: 5,
//    banana: 3
//};
const objetoComObjetoAninhado = {
    nome: 'maria',
    idade: 44,
    documentos: {
        cpf: '46467966',
        telefone: '456456'
    }
}
const objetoComArrayAninhado = {
    nome: 'juan',
    idade: 24,
    emails: ['rtew@hfh', 'erte@tyry']
}
const objetoComArrays = {
    frutas: ['banana', 'maça', 'pera'],
    emails: ['rtew@hfh', 'erte@tyry']
}
const objetoCom2NiveisObjetosAninhados = {
    nome: 'maria',
    idade: 44,
    documentos: {
        cpf: '46467966',
        dados: {
            telefone: '80808',
            cep: '45'
        }
    }
}
const map = new Map([['a', 1], ['b', 2]]);
const set = new Set([1, 2, 3])

console.log('Object.keys()');
console.log(Object.keys(arraySimples))//[ '0', '1', '2', '3' ]
console.log(Object.keys(arrayDeArrays))//[ '0', '1' ]
console.log(Object.keys(arrayDeObjetos))//[ '0', '1' ]
console.log(Object.keys(objetoSimples))//[ 'nome', 'idade' ]
console.log(Object.keys(objetoComObjetoAninhado))//[ 'nome', 'idade', 'documentos' ]
console.log(Object.keys(objetoComArrayAninhado))//[ 'nome', 'idade', 'emails' ]
console.log(Object.keys(objetoComArrays))//[ 'frutas', 'emails' ]
console.log(Object.keys(objetoCom2NiveisObjetosAninhados))//[ 'nome', 'idade', 'documentos' ]
console.log(Object.keys(map))//[] map guarda seus pares de chave e valor em uma estrutura interna privada, e não como propriedades comuns. Por isso, os métodos de Object ignoram os itens dentro de um Map.
console.log(Object.keys(set))//[] set guarda seus elementos em um slot interno privado da linguagem, e não como propriedades chave-valor acessíveis. Para os métodos estáticos de Object, um Set parece um objeto vazio.
//Object.keys retorna um array com apenas as chaves do primeiro nível de um objeto em JavaScript.





console.log('\n\nObject.values');
console.log(Object.values(arraySimples))//[ 1, 2, 3, 4 ]
console.log(Object.values(arrayDeArrays))//[ [ 1, 2, 3 ], [ 4, 5, 6 ] ]
console.log(Object.values(arrayDeObjetos))
//[
//  { nome: 'dgdfg', telefone: '86876' },
//  { nome: 'cvncnc', telefone: '78979' }
//]
console.log(Object.values(objetoSimples))//[ 'joao', 33 ]
console.log(Object.values(objetoComObjetoAninhado))//[ 'maria', 44, { cpf: '46467966', telefone: '456456' } ]
console.log(Object.values(objetoComArrayAninhado))//[ 'juan', 24, [ 'rtew@hfh', 'erte@tyry' ] ]
console.log(Object.values(objetoComArrays))//[ [ 'banana', 'maça', 'pera' ], [ 'rtew@hfh', 'erte@tyry' ] ]
console.log(Object.values(objetoCom2NiveisObjetosAninhados))
//[ 
// 'maria', 44, 
// { 
//   cpf: '46467966', 
//   dados: 
//      { 
//          telefone: '80808', 
//          cep: '45' 
//      } 
//  } 
//]
console.log(Object.values(map))//[]
console.log(Object.values(set))//[]
//Object.values retorna um array com apenas os valores do primeiro nível do objeto, objetos aninhados ele retorna todo o objeto e não só os valores








console.log('\n\nObject.entries');
console.log(Object.entries(arraySimples))//[ [ '0', 1 ], [ '1', 2 ], [ '2', 3 ], [ '3', 4 ] ]
console.log(Object.entries(arrayDeArrays))//[ [ '0', [ 1, 2, 3 ] ], [ '1', [ 4, 5, 6 ] ] ]
console.log(Object.entries(arrayDeObjetos))
// [
//   [ '0', { nome: 'dgdfg', telefone: '86876' } ],
//   [ '1', { nome: 'cvncnc', telefone: '78979' } ]
// ]
console.log(Object.entries(objetoSimples))//[ [ 'nome', 'joao' ], [ 'idade', 33 ] ]
console.log(Object.entries(objetoComObjetoAninhado))
// [
//   [ 'nome', 'maria' ],
//   [ 'idade', 44 ],
//   [ 'documentos', { cpf: '46467966', telefone: '456456' } ]
// ]
console.log(Object.entries(objetoComArrayAninhado))
// [
//   [ 'nome', 'juan' ],
//   [ 'idade', 24 ],
//   [ 'emails', [ 'rtew@hfh', 'erte@tyry' ] ]
// ]
console.log(Object.entries(objetoComArrays))
// [
//   [ 'frutas', [ 'banana', 'maça', 'pera' ] ],
//   [ 'emails', [ 'rtew@hfh', 'erte@tyry' ] ]
// ]
console.log(Object.entries(objetoCom2NiveisObjetosAninhados))
// [
//   [ 'nome', 'maria' ],
//   [ 'idade', 44 ],
//   [ 'documentos', { cpf: '46467966', dados: [Object] } ]
// ]
console.log(Object.entries(map))//[]
console.log(Object.entries(set))//[]
//Object.entries retorna um array contendo todos os pares [chave, valor] das propriedades enumeráveis próprias de um objeto
//Se você passar null ou undefined, ocorrerá um TypeError. Se passar uma string, ela será dividida por índices ("oi" vira [['0', 'o'], ['1', 'i']])
//Ele ignora propriedades herdadas via prototype e propriedades não enumeráveis como "length"
//Adicionando uma propriedade não enumerável:
//Object.defineProperty(conta, "senhaSecreta", {
//  value: "123456",
//  enumerable: false // Fica oculta nas listagens
//});
//Quando usar: quando você precisa percorrer um objeto acessando simultaneamente suas propriedades e seus valores.
//exemplo:
for (const [chave, valor] of Object.entries(objetoComArrayAninhado)) {
    console.log('[chave, valor]', chave, valor);
}
//saída:
// [chave, valor] nome juan
// [chave, valor] idade 24
// [chave, valor] emails [ 'rtew@hfh', 'erte@tyry' ]











console.log('\n\nObject.fromEntries');
//console.log(Object.fromEntries(arraySimples))
//erro pois não tem chave e valor, Como o primeiro item lido é o número primitivo 1 em vez de um objeto ou array de dois elementos, o JavaScript interrompe a execução

console.log(Object.fromEntries(arrayDeArrays))
//{ '1': 2, '4': 5 }
//Apenas os dois primeiros itens importam: O método Object.fromEntries() espera pares de [chave, valor]. Ele lê o índice 0 como a chave e o índice 1 como o valor.
//Valores extras são ignorados: Os terceiros elementos de cada sub-array (3 e 6) são descartados automaticamente.

console.log(Object.fromEntries(arrayDeObjetos))//{ undefined: undefined }
//Isso acontece porque Object.fromEntries() espera um array de pares [chave, valor] (como [['a', 1], ['b', 2]]), e não um array de objetos (como [{ a: 1 }, { b: 2 }]).
//Quando passa um objeto { a: 1 } no lugar de um array [chave, valor], o JavaScript tenta acessar os índices 0 e 1 desse objeto:
//objeto[0] retorna undefined (que vira a chave)
//objeto[1] retorna undefined (que vira o valor)
//Por isso o resultado final é { undefined: undefined }

//console.log(Object.fromEntries(objetoSimples))
//erro, pois ele espera uma estrutura iterável (como um array de pares [chave, valor] ou um Map), e não um objeto comum.

//console.log(Object.fromEntries(objetoComObjetoAninhado))
//erro, porque está passando um objeto comum ({}), null ou undefined para o Object.fromEntries(), mas esse método exige um iterável de pares [chave, valor] (como um Array de arrays ou um Map).

//console.log(Object.fromEntries(objetoComArrayAninhado))
//erro, o metodo exige um iteravel de pares chave e valor

//console.log(Object.fromEntries(objetoComArrays))
//erro, o metodo exige um iteravel de pares chave e valor

//console.log(Object.fromEntries(objetoCom2NiveisObjetosAninhados))
//erro, o metodo exige um iteravel de pares chave e valor

console.log(Object.fromEntries(map))//{ a: 1, b: 2 }
//console.log(Object.fromEntries(set)) erro pois não tem chave e valor, Como o primeiro item lido é o número primitivo 1 em vez de um objeto ou array de dois elementos, o JavaScript interrompe a execução


//Object.fromEntries() transforma um array de pares [chave, valor] em um objeto (fazendo o inverso de Object.entries())
//ele exige um iterável (como um Array ou um Map) que contenha pares de chave e valor, e aceita valores de qualquer tipo, mas converte todas as chaves para string (ou Symbol).


console.log(arrayDeObjetos.map(item => [item.nome, item]))
// [
//   [ 'dgdfg', { nome: 'dgdfg', telefone: '86876' } ],
//   [ 'cvncnc', { nome: 'cvncnc', telefone: '78979' } ]
// ]
console.log(Object.fromEntries(arrayDeObjetos.map(item => [item.nome, item])));
//aqui funciona pois arrayDeObjetos é transformado em um array de [chave e valor] como está exibido acima
//resultado de Object.fromEntries(arrayDeObjetos.map(item => [item.nome, item])):
// {
//   dgdfg: { nome: 'dgdfg', telefone: '86876' },
//   cvncnc: { nome: 'cvncnc', telefone: '78979' }
// }













//Object.assign(): Copia as propriedades de um ou mais objetos para outro objeto.
const pessoa1 = {
    nome: "João"
};
const pessoa2 = {
    idade: 25
};
const resultado = Object.assign(pessoa1, pessoa2);
console.log(resultado);//{ nome: 'João', idade: 25 }











Object.freeze() //Impede que um objeto seja modificado.
const produto = {
    nome: "Notebook",
    preco: 3000
};
Object.freeze(produto);
produto.preco = 4000;
console.log(produto.preco); //3000
//Quando usar: quando você quer impedir alterações nas propriedades de um objeto.
//Observação: o congelamento é superficial (shallow). Objetos internos ainda podem ser modificados.









Object.seal() //Impede adicionar ou remover propriedades, mas permite modificar os valores das propriedades existentes.
const usuario = {
    nome: "Maria",
    idade: 30
};
Object.seal(usuario);
usuario.idade = 35;  // Permitido
usuario.email = "maria@email.com"; // Não permitido
delete usuario.nome; // Não permitido
//Quando usar: quando você quer manter a estrutura do objeto, mas permitir alterações nos valores.









//Object.hasOwn() //Verifica se uma propriedade pertence diretamente ao objeto.
const carro = {
    marca: "Toyota",
    modelo: "Corolla",
    documentos: {
        placa: '456',
        detalhes: {
            cor: 'preto'
        }
    }
};
console.log(Object.hasOwn(carro, "marca"));//true
console.log(Object.hasOwn(carro, "documentos"));//true
console.log(Object.hasOwn(carro, "detalhes"));//false
console.log(Object.hasOwn(carro, "cor"));//false
//Quando usar: quando você precisa verificar se uma propriedade realmente existe naquele objeto, sem considerar propriedades herdadas.












//Object.create() //Cria um novo objeto utilizando outro objeto como protótipo
const animal = {
    respirar() {
        console.log("Respirando...");
    }
};
const cachorro = Object.create(animal);
cachorro.latir = function () {
    console.log("Au au!");
}
cachorro.respirar();
cachorro.latir();
//Quando usar: quando você quer trabalhar com herança baseada em protótipos.











//Object.is(): Compara dois valores de maneira semelhante ao ===, com algumas diferenças.
//Object.fromEntries(): Transforma pares de chave e valor em um objeto.
//Object.getOwnPropertyNames(): Retorna os nomes de todas as propriedades próprias, inclusive as não enumeráveis.
//Object.getPrototypeOf(): Retorna o protótipo de um objeto.
//Object.setPrototypeOf(): Define o protótipo de um objeto.
//Object.defineProperty(): Cria ou modifica uma propriedade com configurações específicas.
//Object.getOwnPropertyDescriptor(): Retorna as configurações de uma propriedade.
//Object.isFrozen(): Verifica se um objeto está congelado.
//Object.isSealed(): Verifica se um objeto está selado.
//Object.isExtensible(): Verifica se novas propriedades podem ser adicionadas.
//Object.preventExtensions(): Impede adicionar novas propriedades ao objeto