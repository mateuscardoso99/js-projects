//const copia = original, ambos apontam para a mesma referência na memória e alterar um afeta o outro.

//CÓPIA RASA (apenas o primeiro nível):
//Funciona bem quando o array ou objeto contém apenas valores primitivos (números, strings, booleanos) 
// ou quando você não vai mutar estruturas aninhadas.

const arrayCopia = [...arrayOriginal];
const objetoCopia = { ...objetoOriginal };
//O "..." espalha todas as propriedades do objeto usuario dentro do novo objeto.

const usuario = {
  nome: "João",
  idade: 25
};
//também pode adicionar ou sobrescrever propriedades:
const novoUsuario = {
  ...usuario,
  idade: 30,
  cidade: "Porto Alegre"
};
//ao fazer o spread(...) as propriedades de usuario copiadas para o novo objeto,
//mas a idade foi definida para 30 no novo objeto fazendo com que a cópia do spread na propriedade "idade" seja sobrescrita
//ou seja, o que vier por último sobrescreve o que está acima

const user = {
  nome: "João",
  endereco: {
    cidade: "Curitiba"
  }
};

const copia = {
  ...usuario
};

copia.endereco.cidade = "Florianópolis";
console.log(usuario.endereco.cidade);//Florianópolis. alterou o objeto original pois é uma cópia rasa



//Object.assign(): também copia propriedades de um ou mais objetos para um objeto de destino.
const objCopia = Object.assign({}, objOriginal);
//"{}" é o objeto de destino. "objOriginal" é o objeto de origem. 
// As propriedades de usuario são copiadas para {}.

let pessoa = { nome: "Maria" };
Object.assign(pessoa, {
  idade: 28
});
console.log(pessoa);
// { nome: "Maria", idade: 28 }
//Aqui modificamos o próprio objeto pessoa, porque ele foi passado como destino.

pessoa = {
  nome: "João"
};

const dados = {
  idade: 25
};

const endereco = {
  cidade: "Porto Alegre"
};

let resultado = Object.assign(
  {},
  pessoa,
  dados,
  endereco
);

console.log(resultado);//{nome: "João",idade: 25,cidade: "Porto Alegre"}
//E se houver propriedades repetidas? o último objeto tem prioridade.
//O mesmo resultado pode ser obtido usando Spread:
resultado = {
  ...objeto1,
  ...objeto2,
  ...objeto3
};

// Cria um novo objeto
resultado = Object.assign({}, objeto1, objeto2);

// Modifica o objeto1
Object.assign(objeto1, objeto2);


//Spread (...): prefira quando quiser criar novos objetos, atualizar propriedades ou combinar objetos. É uma sintaxe mais limpa e bastante utilizada no JavaScript moderno.
//Object.assign(): é útil quando você precisa copiar propriedades diretamente para um objeto de destino existente.


//Métodos de array como (slice, map, from, concat): retornam um novo array com os elementos do original. 
// também é cópia rasa









//CÓPIA PROFUNDA (clona objetos e arrays aninhados):
//Use quando houver objetos dentro de objetos, arrays de objetos ou estruturas aninhadas que não podem compartilhar referência
//structuredClone(): forma nativa e moderna de fazer cópia profunda de várias estruturas 
// (como objetos, arrays, Map, Set e Date), sem precisar de biblioteca externa. 
// Não clona funções nem nós do DOM.

const copiaProfunda = structuredClone(original);

//JSON.parse(JSON.stringify()): converte para texto JSON e volta a ser objeto/array. 
//É simples, mas perde funções, undefined e símbolos, além de transformar Date em string.
const copiaJson = JSON.parse(JSON.stringify(original));

//Bibliotecas como lodash (cloneDeep): útil se você já usa a biblioteca no projeto e precisa de um clone profundo mais abrangente

//outra alternativa é fazer uma função recursiva
