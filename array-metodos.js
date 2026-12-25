let array = [2, 5, 74, 4, 8, 34, 6, 34, 100, 27];
let arrayObjetos = [
    { nome: 'joao', idade: 56, cep: '99432-355' },
    { nome: 'maria', idade: 17, cep: '91450-103' },
    { nome: 'alceu', idade: 87, cep: '97289-887' },
    { nome: 'felix', idade: 79, cep: '95328-564' }
]
array.push(56)//adiciona elemento no final
console.log(array);
array.pop();//remove último elemento
console.log(array);
array.shift();//remove primeiro elemento
console.log(array);
array.unshift(33)//adiciona elemento no início
console.log(array);







//splice: permite: inserir, remover e substituir elementos.
//arr.splice(start, deleteCount, elem1, ..., elemN)
//A função modifica o array arra partir do índice start: remove a partir do indice deleteCount e insere outros elem1, ..., elemNem seus lugares.
//Retorna o array com os elementos removidos.

//remoção:
let arr = ["I", "study", "JavaScript"];
arr.splice(1, 1); // a partir do índice 1 remove 1 elemento
console.log(arr); // ["I", "JavaScript"]

arr = ["I", "study", "JavaScript", "right", "now"];
let retorno = arr.splice(0, 3, "Let's", "dance");//retorno contém os elementos removidos
// remove os 3 primeiros elementos a partir do índice 0, depois adiciona "Let's" e "dance"
console.log(arr) // ["Let's", "dance", "right", "now"]

//inserção:
//O splice também é capaz de inserir os elementos sem remover nenhum. Para isso, precisamos definir deleteCount como 0:
arr = ["I", "study", "JavaScript"];
arr.splice(2, 0, "complex", "language");
// a partir do índice 2, delete 0 elementos e insira "complex" e "language"
console.log(arr) // "I", "study", "complex", "language", "JavaScript"

//índice negativo:
arr = [1, 2, 5];
arr.splice(-1, 0, 3, 4);
// índice -1 significa que a partir do último índice, delete 0 zero elementos e insira 3 e 4 antes dele
console.log(arr)// 1,2,3,4,5
//Em JavaScript, índices negativos contam de trás para frente a partir do tamanho total do array (array.length + índice)
//arr.length é 3. O índice -1 equivale a 3 + (-1) = 2, que é exatamente a posição do número 5 (o último elemento).






//slice: Retorna um novo array copiando todos os itens do índice start até end (não incluindo end)
//Tanto start quanto end podem ser negativos; nesse caso, a posição a partir do final do array é assumida.
//É semelhante ao método de string str.slice, mas em vez de substrings, cria subarrays.
arr = ["t", "e", "s", "t"];
console.log(arr.slice(2, 4));//s, t (índice 4 não existe então vai até o último índice)
console.log(arr.slice(1, 3)); // e,s (copia do índice 1 até o índice 3 (sem incluir o valor do índice 3))
console.log(arr.slice(-2)); // s,t (copy from -2 till the end)
console.log(arr.slice()); //retorna todos os elementos





//concat: cria um novo array que inclui valores de outros arrays e itens adicionais.
arr = [1, 2];
console.log(arr.concat([3, 4])); // 1,2,3,4
console.log(arr.concat([3, 4], [5, 6])); // 1,2,3,4,5,6
console.log(arr.concat([3, 4], 5, 6)); // 1,2,3,4,5,6
//Normalmente, ele copia apenas elementos de arrays. Outros objetos, mesmo que pareçam arrays, são adicionados por inteiro:
let arrayLike = {
    0: "something",
    length: 1
};
console.log(arr.concat(arrayLike));//1, 2, { '0': 'something', length: 1 }
//se um objeto semelhante a um array tiver a propriedade especial Symbol.isConcatSpreadable, 
// ele será tratado como um array e seus elementos serão adicionados em vez do objeto inteiro:
arrayLike = {
    0: "something",
    1: "else",
    [Symbol.isConcatSpreadable]: true,
    length: 2
};
console.log(arr.concat(arrayLike)); // 1,2,something,else







//forEach: permite executar uma função para cada elemento do array
arr.forEach(function (item, index, array) {
    // ... do something with an item
});
//Por exemplo, isto mostra cada elemento da matriz:
["Bilbo", "Gandalf", "Nazgul"].forEach((item, index, array) => console.log(item, index, array));
//E este código detalha melhor suas posições na matriz de destino:
["Bilbo", "Gandalf", "Nazgul"].forEach((item, index, array) => {
    console.log(`${item} is at index ${index} in ${array}`);
});





//indexOf e includes: fazem essencialmente o mesmo que suas contrapartes em formato de string, mas operam em itens em vez de caracteres:
//indexOf(item, from): procura item a partir do índice from, e retorna o índice onde foi encontrado, caso contrário -1.
//includes(item, from): procura itema partir do índice from, retorna true se encontrado.
//Normalmente, esses métodos são usados ​​com apenas um argumento: o item da pesquisa. Por padrão, a pesquisa começa do início.
arr = [1, 0, false];
console.log(arr.indexOf(0)); // 1
console.log(arr.indexOf(false)); // 2
console.log(arr.indexOf(null)); // -1
console.log(arr.includes(1)); // true

//Observe que a comparação indexOfutiliza a igualdade estrita ===. Portanto, se procurarmos por false, ela encontrará exatamente false e não o zero.

//lastIndexOf: é o mesmo que indexOf, mas procura da direita para a esquerda.
let fruits = ['Apple', 'Orange', 'Apple']
console.log(fruits.indexOf('Apple')); // 0 (first Apple)
console.log(fruits.lastIndexOf('Apple')); // 2 (last Apple)







//find, findIndex e findLastIndex
//Imagine que temos um array de objetos. Como encontramos um objeto com uma condição específica?
//Aqui o método arr.find(fn) se torna útil.
//Se retornar true, a busca é interrompida e o valor é retornado. Se nada for encontrado, é retornado undefined
let users = [
    { id: 1, name: "John" },
    { id: 2, name: "Pete" },
    { id: 3, name: "Mary" }
];
let user = users.find(item => item.id == 1);
console.log(user.name); // John

users = [
    { id: 1, name: "John" },
    { id: 2, name: "Pete" },
    { id: 3, name: "Mary" },
    { id: 4, name: "John" }
];
// retorna o primeiro índice que name for 'John' ou -1 se não achar
console.log(users.findIndex(user => user.name == 'John')); // 0
// retorna o último índice que name for 'John' ou -1 se não achar
console.log(users.findLastIndex(user => user.name == 'John')); // 3






//filter: O método find procura um único elemento (o primeiro) que faça a função retornar true. Se houver muitos, podemos usar arr.filter(fn).
//A sintaxe é semelhante a find, mas filter retorna um array com todos os elementos correspondentes:
users = [
    { id: 1, name: "John" },
    { id: 2, name: "Pete" },
    { id: 3, name: "Mary" }
];
// returns array of the first two users
let someUsers = users.filter(item => item.id < 3);
console.log(someUsers.length); // 2






//map: A função é chamada para cada elemento do array e retorna o array de resultados.
//transforma um array em outro e o retorna
let lengths = ["Bilbo", "Gandalf", "Nazgul"].map(item => item.length);
console.log(lengths); // 5,7,6








//sort: sort() ordena o array, alterando a ordem dos seus elementos, ou seja, modifica o array original
arr = [1, 2, 15];
arr.sort();
console.log(arr);  // 1, 15, 2
//Literalmente, todos os elementos são convertidos em strings para comparações. 
//Para strings, a ordenação lexicográfica é aplicada e de fato "2" > "15"...

//Para usar nossa própria ordem de classificação, precisamos fornecer uma função como argumento
//Por exemplo, para classificar como números:
arr = [1, 15, 2];
arr.sort((a, b) => {
    if (a > b) return 1; //1 ou qualquer numero positivo = maior
    if (a == b) return 0; //0 = igual
    if (a < b) return -1; //-1 ou qualquer numero negativo = menor
});
console.log(arr); // 1, 2, 15
arr.sort((a, b) => a - b);// na vdd só precisa retornar qualquer número positivo para indicar "maior" e qualquer número negativo para indicar "menor".
console.log(arr); // 1, 2, 15
//por baixo dos panos usa na maioria das vezes, um Quicksort ou Timsort otimizado








//reverse: inverte a ordem dos elementos em arr.
arr = [1, 2, 3, 4, 5];
arr.reverse();
console.log(arr)// 5,4,3,2,1







//split e join
// split: divide a string em um array pelo delimitador fornecido 
let names = 'Bilbo, Gandalf, Nazgul';
arr = names.split(', ');
for (let name of arr) {
    console.log(`A message to ${name}.`); // A message to Bilbo  (and other names)
}
//método split possui um segundo argumento numérico opcional 
//um limite para o comprimento da matriz. Se fornecido, os elementos extras serão ignorados. 
arr = 'Bilbo, Gandalf, Nazgul, Saruman'.split(', ', 2);
console.log(arr);//Bilbo, Gandalf

//chamada split() sem parâmetros dividiria a string em uma matriz de letras:
let str = "test";
console.log(str.split('')); // t,e,s,t

//join: faz o inverso de split. Ela cria uma string a partir de um array unidos pelo delimitador passado
arr = ['Bilbo', 'Gandalf', 'Nazgul'];
console.log(arr.join(';')); //Bilbo;Gandalf;Nazgul











//reduce e reduceRight: são usados ​​para calcular UM ÚNICO VALOR com base no array
//A função é aplicada a todos os elementos do array um após o outro e "repassa" seu resultado para a próxima iteração.

/*
let value = arr.reduce(function (accumulator, item, index, array) {
    // ...
}, initial);
*/
//Argumentos:
//accumulator: é o resultado da chamada de função anterior, igual initial na primeira iteração (se initial for fornecido).
//item: é o item atual do array.
//index: índice do item.
//array: o próprio array.

//A medida que a função é aplicada, o resultado da chamada da função anterior é passado para a próxima como primeiro argumento.
//Portanto, o primeiro argumento é essencialmente o acumulador que armazena o resultado combinado de todas as execuções anteriores. 
// E no final, torna-se o resultado de reduce.
//exemplo:
arr = [1, 2, 3, 4, 5];
let result = arr.reduce((acumulador, elementoAtual) => acumulador + elementoAtual, 0); //"0" é o initial
console.log(result); // 15

//iterações:
//                      acumulador      elementoAtual   resultado
//a primeira chamada	0               1               1
//a segunda chamada	    1	            2           	3
//a terceira chamada	3	            3           	6
//a quarta chamada	    6           	4           	10
//a quinta chamada	    10              5               15

//*se não houver um valor inicial, primeiro elemento do array é usado como valor inicial e a iteração começa a partir do segundo elemento.








//Array.isArray: retorna se uma varáivel é um array, já que typeof não funciona nesse caso
//alert(typeof {}); // object
//alert(typeof []); // object
//alert(Array.isArray({})); // false
//alert(Array.isArray([])); // true






//some(fn): verifica se um elemento do array bate com a condição passada (semelhante ao anymatch no java) 
//every(fn) verifica se todos os elementos do array batem com a condição passada (semelhante ao allmatch no java) 
//fill(value, start, end) – preenche o array com repetições do índice start até end.
//copyWithin(target, start, end) – copia seus elementos da posição start até a posição end para si mesmo, na posição target(sobrescreve o existente).
//flat(depth) / arr.flatMap(fn) criam um novo array plano a partir de um array multidimensional.


//*** A maioria dos métodos suporta "thisArg"
//Quase todos os métodos de array que chamam funções – como find, filter, map, com uma exceção notável de sort, aceitam um parâmetro adicional opcional thisArg.
//O valor do parâmetro "thisArg" torna-se o this para a funcão.
//Por exemplo, aqui usamos um método dentro do objeto como filtro e como "thisArg" passamos o próprio objeto, nesse caso o this será o próprio objeto passado:
let objeto = {
    minAge: 18,
    maxAge: 27,
    canJoin(user) {
        return user.age >= this.minAge && user.age < this.maxAge;
    }
};
users = [
    { age: 16 },
    { age: 20 },
    { age: 23 },
    { age: 30 }
];

retorno = users.filter(objeto.canJoin, objeto);
console.log(retorno.length); // 2
console.log(retorno[0].age); // 20
console.log(retorno[1].age); // 23

//Se no exemplo acima usássemos users.filter(objeto.canJoin),
//então objeto.canJoin seria chamada como uma função independente, com this=undefined, levando assim a um erro instantâneo.
