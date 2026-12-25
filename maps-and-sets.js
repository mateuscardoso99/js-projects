//Um mapa é uma coleção de itens de dados indexados, assim como um objeto. 
// Mas a principal diferença é que Map permite chaves de qualquer tipo.

//Os métodos e propriedades são:
// new Map() //cria o mapa.
// map.set(key, value) // armazena o valor pela chave.
// map.get(key) // retorna o valor pela chave, undefined caso key não exista no mapa.
// map.has(key)//retorna true se key existir, false caso contrário.
// map.delete(key)// remove o elemento (o par chave/valor) pela chave.
// map.clear()// remove tudo do mapa.
// map.size// retorna a contagem atual de elementos.

let map = new Map();
map.set('1', 'str1');   // a string key
map.set(1, 'num1');     // a numeric key
map.set(true, 'bool1'); // a boolean key

//inicializar já com os valores:
// let map = new Map([
//   ['cucumber', 500],
//   ['tomatoes', 350],
//   ['onion',    50]
// ]);

//map.set retorna o próprio mapa, então podemos "encadear" as chamadas:
//map.set('1', 'str1')
//  .set(1, 'num1')
//  .set(true, 'bool1');

// um objeto converte a chave em string
// O mapa mantém o tipo, portanto, estes dois são diferentes: (Qualquer tipo de chave é possível)
console.log(map.get(1)); // 'num1'
console.log(map.get('1')); // 'str1'
console.log(map.size); // 3

/*
map[key]não é a maneira correta de usar Map
Embora map[key] também funcione, por exemplo, podemos definir map[key] = 2, isso trata ma pcomo um objeto JavaScript simples, 
portanto, implica todas as limitações correspondentes (apenas chaves de string/símbolo e assim por diante).
Portanto, devemos usar os métodos: set, get e assim por diante.
 */

//O mapa também pode usar objetos como chaves.
let john = { name: "John" };
let visitsCountMap = new Map();
visitsCountMap.set(john, 123);
console.log(visitsCountMap.get(john)); // 123
//Usar objetos como chave é um dos recursos mais notáveis ​​e importantes do Map. 
// O mesmo não se aplica a um objeto. Uma string como chave em um objeto é aceitável, mas não podemos usar outro objeto como chave em um objeto.
//exemplo:
let joao = { name: "Joao" };
let maria = { name: "maria" };
let visitsCountObj = {}; // try to use an object

visitsCountObj[maria] = 234; // try to use maria object as the key
visitsCountObj[joao] = 123; // Tente usar o objeto joao como chave; o objeto maria será substituído.
console.log(visitsCountObj); // { '[object Object]': 123 }
console.log(visitsCountObj["[object Object]"]); // 123
//Como visitsCountObj é um objeto, ele converte todas as chaves, como joao e maria acima, na mesma string "[object Object]"


//Iterar um Mapa
map.keys() //retorna um array com as chaves
map.values() // retorna um array com os valores
map.entries() //retorna um array de chave e valor [key, value], é usado por padrão em for..of.

let recipeMap = new Map([
    ['cucumber', 500],
    ['tomatoes', 350],
    ['onion', 50]
]);

// iterate over keys
for (let key of recipeMap.keys()) {
    console.log(key); // cucumber, tomatoes, onion
}

// iterate over values
for (let value of recipeMap.values()) {
    console.log(value); // 500, 350, 50
}

// iterate over [key, value] entries
for (let entry of recipeMap.entries()) { // the same as of recipeMap.entries()
    console.log(entry); // [ 'cucumber', 500 ], [ 'tomatoes', 350 ], [ 'onion', 50 ]
}

//Além disso, Map possui um método integrado forEach, semelhante ao de Array:
// runs the function for each (key, value) pair
recipeMap.forEach((value, key, map) => {
    console.log(`${key}: ${value}`); // cucumber: 500 etc
});

//Se tivermos um objeto simples e quisermos criar um Mapa partir dele, 
// podemos usar o método integrado Object.entries(obj) que retorna um array de pares chave/valor
//Assim, podemos criar um mapa a partir de um objeto como este:
let obj = {
    name: "John",
    age: 30
};
map = new Map(Object.entries(obj));
console.log(map.get('name')); // John
//Aqui, Object.entries retorna o array de pares chave/valor: [ ["name","John"], ["age", 30] ]. E é isso que Map precisa.


//Acabamos de ver como criar Mapa partir de um objeto simples com Object.entries(obj).
//Existe o método Object.fromEntries que faz o inverso: dado um array de pares chave e valor [key, value], ele cria um objeto a partir deles:
let prices = Object.fromEntries([
    ['banana', 1],
    ['orange', 2],
    ['meat', 4]
]);
console.log(prices);//{ banana: 1, orange: 2, meat: 4 }
//Podemos usar Object.fromEntries para obter um objeto simples a partir de Map.

//Por exemplo, armazenamos os dados em um Map, mas precisamos passá-los para um código de terceiros que espera um objeto simples.
map = new Map();
map.set('banana', 1);
map.set('orange', 2);
map.set('meat', 4);
obj = Object.fromEntries(map.entries()); // make a plain object (*)
console.log(obj);//{ banana: 1, orange: 2, meat: 4 }























//SET:
//Set é um tipo especial de coleção onde cada valor pode ocorrer apenas uma vez.
//Seus principais métodos são:

// new Set([iterable]) cria o conjunto e, se um objeto iterable for fornecido (geralmente um array), copia os valores dele para o conjunto.
// set.add(value) adiciona um valor e retorna o próprio conjunto.
// set.delete(value) remove o valor e retorna true se value existia no momento da chamada, caso contrário false
// set.has(value) retorna true se o valor existir no conjunto, caso contrário, retorna false.
// set.clear() remove tudo do conjunto.
// set.size retorna o total de elementos.

//A principal característica é que chamadas repetidas set.add(value) com o mesmo valor não produzem nenhum efeito. 
// Essa é a razão pela qual cada valor aparece em um Set apenas uma vez.

let set = new Set();

john = { name: "John" };
let pete = { name: "Pete" };
let mary = { name: "Mary" };
let teste = john;

set.add(john);
set.add(pete);
set.add(mary);
set.add(john);
set.add(mary);
set.add(teste);
//não permite adicionar para objetos e tipos não primitivos o controle é por endereços de memória e teste e john apontam para o mesmo endereço
// para tipos primitivos Set compara diretamente pelo valor.

// set não permite elementos duplicados
console.log(set.size); // 3
//Set é muito melhor otimizado internamente para verificações de unicidade do que usar métodos de array pra verificar se existe antes de adicionar

for (let user of set) {
    console.log(user.name); // John,Pete,Mary
}

//Iteração
//Podemos iterar sobre um Set usando for..of, for, while ou forEach:
set = new Set(["oranges", "apples", "bananas"]);
for (let value of set) { console.log(value); }

// the same with forEach:
set.forEach((value, valueAgain, set) => {
    console.log(value);
});

//Observe um detalhe curioso. A função de retorno de chamada passada como argumento forEach possui 3 argumentos: 
// um valor value, o mesmo valor valueAgain e, por fim, o objeto de destino. De fato, o mesmo valor aparece duas vezes nos argumentos.
//Isso serve para compatibilidade com Map em situações em que a função de retorno de chamada passada para forEach possui três argumentos. 
// Parece um pouco estranho, sem dúvida. Mas isso pode ajudar a substituir Map por Set em certos casos com facilidade, e vice-versa.

//Os mesmos métodos utilizados por Map para iteradores também são suportados:
set.keys()// retorna um array com os valores,
set.values()// igual a set.keys(), para compatibilidade com Map,
set.entries()// retorna um array de valor e valor [value, value], existe para compatibilidade com Map.

//A iteração sobre Map e Set é sempre na ordem de inserção e não podemos reordenar um Map ou Set











//WEAKMAP (mapa fraco)
//o mecanismo JavaScript mantém um valor na memória enquanto ele estiver "acessível" e potencialmente utilizável (garbage collector não apaga)
john = { name: "John" };
// O objeto pode ser acessado; John é a referência a ele.
john = null;// sobrescrever a referência
// O objeto será removido da memória.

//Normalmente, as propriedades de um objeto ou os elementos de um array ou outra estrutura de dados são considerados acessíveis 
// e mantidos na memória enquanto essa estrutura de dados estiver na memória.
//Por exemplo, se colocarmos um objeto em um array, enquanto o array estiver ativo, o objeto também estará ativo, 
// mesmo que não haja outras referências a ele.
john = { name: "John" };
let array = [john];
john = null;// sobrescrever a referência
// O objeto referenciado anteriormente por john está armazenado dentro do array 
// Portanto, ele não será eliminado pelo garbage collector 
// Podemos obtê-lo como array[0]

//De forma semelhante, se usarmos um objeto como chave em um Map, enquanto o Map existir, o objeto também existirá. 
// Ele ocupa memória e pode não ser eliminado pelo garbage collector 
//Por exemplo:
john = { name: "John" };
map = new Map();
map.set(john, "...");
john = null; // sobrescrever a referência
// john está armazenado dentro do mapa
// podemos obtê-lo usando map.keys()


//WeakMap É fundamentalmente diferente nesse aspecto. Não impede a coleta de lixo de objetos-chave.
//A primeira diferença entre Map e WeakMap é que as chaves devem ser objetos, não valores primitivos:
let weakMap = new WeakMap();
obj = {};
weakMap.set(obj, "ok"); // funciona, pois chave é um objeto
weakMap.set("test", "Whoops"); // Error, chave deve ser um objeto

//Agora, se usarmos um objeto como chave e não houver outras referências a esse objeto, 
// ele será removido da memória (e do mapa) automaticamente.
john = { name: "John" };
weakMap = new WeakMap();
weakMap.set(john, "...");
john = null; // sobrescrever a referência
// john foi removido do mapa e da memória
console.log(weakMap.get(john));//undefined

//WeakMap Não suporta iteração e os métodos keys(), values(), entries() não funcionam
// portanto não há como obter todas as chaves ou valores dele.
//ele possui apenas os seguintes métodos:
// weakMap.set(key, value)
// weakMap.get(key)
// weakMap.delete(key)
// weakMap.has(key)

//Por que essa limitação? Isso se deve a razões técnicas. Se um objeto perdeu todas as outras referências (como john no código acima), 
// ele deve ser coletado pelo coletor de lixo automaticamente. Mas, tecnicamente, não há uma especificação exata de quando a limpeza ocorre .
//O mecanismo JavaScript decide isso. Ele pode optar por realizar a limpeza de memória imediatamente ou esperar e fazê-la posteriormente, 
// quando mais exclusões ocorrerem. Portanto, tecnicamente, a contagem atual de elementos de um elemento WeakMap não é conhecida. 
// O mecanismo pode tê-lo limpado ou não, ou tê-lo feito parcialmente. 
// Por esse motivo, métodos que acessam todas as chaves/valores não são suportados.

//onde usar:
//A principal área de aplicação de WeakMap é o armazenamento adicional de dados .
//Se estivermos trabalhando com um objeto que "pertence" a outro código, talvez até mesmo a uma biblioteca de terceiros, 
// e quisermos armazenar alguns dados associados a ele, que só devem existir enquanto o objeto estiver ativo, 
// então WeakMap é adequado
//Colocamos os dados em um WeakMap, usando o objeto como chave, e quando o objeto for coletado pelo coletor de lixo, 
// esses dados também desaparecerão automaticamente.

//Por exemplo, temos um código que mantém um registro das visitas dos usuários. As informações são armazenadas em um mapa: 
// um objeto de usuário é a chave e o número de visitas é o valor. Quando um usuário sai (seu objeto é coletado pelo coletor de lixo), 
// não queremos mais armazenar o número de visitas dele.
//Aqui está um exemplo de uma função de contagem com Map:

//visitsCount.js
visitsCountMap = new Map(); // map: user => visits count
// increase the visits count
function countUser(user) {
    let count = visitsCountMap.get(user) || 0;
    visitsCountMap.set(user, count + 1);
}
//E aqui está outra parte do código, talvez outro arquivo que o utilize:
// main.js
john = { name: "John" };
countUser(john); // count his visits
john = null;// Mais tarde, John sai.

//Agora, johno objeto deveria ser coletado pelo coletor de lixo, mas permanece na memória, pois é uma chave em visitsCountMap.
//Precisamos limpar o visitsCountMap quando removemos usuários, caso contrário, o uso de memória aumentará indefinidamente. 
// Essa limpeza pode se tornar uma tarefa tediosa em arquiteturas complexas.

//podemos evitar isso mudando para WeakMap:

// visitsCount.js
visitsCountMap = new WeakMap(); // weakmap: user => visits count
// increase the visits count
function countUser(user) {
    let count = visitsCountMap.get(user) || 0;
    visitsCountMap.set(user, count + 1);
}
//Agora não precisamos limpar visitsCountMap. Depois que john se torna inacessível, por todos os meios exceto como chave de WeakMap, 
// ele é removido da memória, juntamente com as informações associadas a essa chave de WeakMap.


//cache:
//Outro exemplo comum é o armazenamento em cache. Podemos armazenar ("em cache") os resultados de uma função, 
//para que chamadas futuras ao mesmo objeto possam reutilizá-lo.
//Para alcançar esse objetivo, podemos usar Map(cenário não ideal):
// cache.js
let cache = new Map();

// Calcule e memorize o resultado.
function process(obj) {
    if (!cache.has(obj)) {
        let result = /* calculations of the result for */ obj;
        cache.set(obj, result);
        return result;
    }
    return cache.get(obj);
}

// Agora usamos process() em outro arquivo:
// main.js
obj = {/* digamos que temos um objeto */ };

let result1 = process(obj); // calculated
//...mais tarde, em outra parte do código... 
let result2 = process(obj); // resultado memorizado obtido do cache

//...mais tarde, quando o objeto não for mais necessário:
obj = null;

console.log(cache.size); // 1 pois o objeto ainda está em cache, ocupando memória!

//Para chamadas múltiplas a process(obj) com o mesmo objeto, o resultado é calculado apenas na primeira vez e, em seguida, 
// é simplesmente obtido do cache. A desvantagem é que precisamos limpar o cache cachequando o objeto não for mais necessário.
//Se substituirmos Map por WeakMap, esse problema desaparece. O resultado em cache será removido da memória automaticamente após 
// o objeto ser coletado pelo coletor de lixo.













//WEAKSET (conjunto fraco)
//WeakSet comporta-se de maneira semelhante:
//É análogo a Set, mas só podemos adicionar objetos a WeakSet (não tipos primitivos).
//Um objeto existe no conjunto enquanto for alcançável a partir de algum outro lugar.
//Assim como Set, ele suporta add(), has() e delete(). Mas não suporta size, keys() e nenhuma iteração.
//Por ser "fraco", também serve como armazenamento adicional. Mas não para dados arbitrários, e sim para fatos do tipo "sim/não". 

//Por exemplo, podemos adicionar usuários para WeakSetacompanhar quem visitou nosso site:
let visitedSet = new WeakSet();
john = { name: "John" };
pete = { name: "Pete" };
mary = { name: "Mary" };
visitedSet.add(john); // John visited us
visitedSet.add(pete); // Then Pete
visitedSet.add(john); // John again

// visitedSet tem 2 usuários
// check if John visited?
console.log(visitedSet.has(john)); // true
// check if Mary visited?
console.log(visitedSet.has(mary)); // false
john = null;// objeto john é removido automaticamente de visitedSet

console.log(visitedSet);
//A limitação mais notável do WeakSet é a ausência de iterações e a impossibilidade de obter todo o conteúdo atual. 
// Isso pode parecer inconveniente, mas não impede WeakMap/WeakSet que eles cumpram sua função principal: 
// ser um armazenamento "adicional" de dados para objetos armazenados/gerenciados em outro local.