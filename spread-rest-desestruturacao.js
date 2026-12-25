//As duas estruturas de dados mais usadas em JavaScript são Object e Array.
//A desestruturação é uma sintaxe especial que nos permite "desempacotar" arrays ou objetos em várias variáveis, pois às vezes isso é mais conveniente.

//Aqui está um exemplo de como um array é desestruturado em variáveis:
let arr = ["John", "Smith"]

// destructuring
// firstName = arr[0]
// surname = arr[1]
let [firstName, surname] = arr;
console.log(firstName); // John
console.log(surname);  // Smith

//Agora podemos trabalhar com variáveis ​​em vez de elementos de array.

//também da pra usar com split
[firstName, surname] = "Maria Smith".split(' ');
console.log(firstName); // Maria
console.log(surname);  // Smith

//É chamada de "atribuição por desestruturação", porque "desestrutura" copiando itens para variáveis. No entanto, o próprio array não é modificado.
//É apenas uma forma mais curta de escrever:

// let [firstName, surname] = arr;
firstName = arr[0];
surname = arr[1];


//Elementos indesejados do array também podem ser descartados com uma vírgula extra:

// não quero o segundo elemento 
let [firstName2, , title2] = ["Julius", "Caesar", "Consul", "of the Roman Republic"];
console.log(firstName2); // Julius
console.log(title2);  // Consul

//No código acima, o segundo elemento do array é ignorado, o terceiro é atribuído a title,
// e os demais itens do array também são ignorados (pois não há variáveis ​​para eles).

//...Na verdade, podemos usá-lo com qualquer iterável, não apenas com arrays:
let [a, b, c] = "abc"; // ["a", "b", "c"]
let [one, two, three] = new Set([1, 2, 3]);
//Isso funciona porque, internamente, uma atribuição por desestruturação funciona iterando sobre o valor à direita. 
// É uma espécie de açúcar sintático para chamar for..of e atribuir os valores.

//podemos usar quaisquer "itens atribuíveis" do lado esquerdo.
//Por exemplo, uma propriedade de objeto:
let user = {};
[user.name, user.surname] = "John Smith".split(' ');
console.log(user.name); // John
console.log(user.surname); // Smith


//Podemos usar Object.entries com desestruturação para percorrer os pares chave-valor de um objeto:
user = {
    name: "John",
    age: 30
};
// loop over the keys-and-values
for (let [key, value] of Object.entries(user)) {
    console.log(`${key}:${value}`); // name:John, age:30
}

//com map
user = new Map();
user.set("name", "John");
user.set("age", "30");

// Map iterates as [key, value] pairs, very convenient for destructuring
for (let [key, value] of user) {
    console.log(`${key}:${value}`); // name:John, age:30
}


//Existe um truque bem conhecido para trocar os valores de duas variáveis ​​usando uma atribuição por desestruturação:
let guest = "Jane";
let admin = "Pete";
// Let's swap the values: make guest=Pete, admin=Jane
[guest, admin] = [admin, guest];

console.log(`${guest} ${admin}`); // Pete Jane (successfully swapped!)
//Aqui criamos um array temporário de duas variáveis ​​e o desestruturamos imediatamente, trocando a ordem das variáveis.
//Podemos trocar mais de duas variáveis ​​dessa forma.


//Desestruturação de objetos
//A tarefa de desestruturação também funciona com objetos.
//A sintaxe básica é: let {var1, var2} = {var1:..., var2:...}
//Devemos ter um objeto existente no lado direito, que queremos dividir em variáveis. 
//O lado esquerdo contém um padrão semelhante a um objeto para as propriedades correspondentes. 
//No caso mais simples, trata-se de uma lista de nomes de variáveis ​​entre { }
//exemplo:
let options = {
    title: "Menu",
    width: 100,
    height: 200
};
let { title, width, height } = options;
console.log(title);  // Menu
console.log(width);  // 100
console.log(height); // 200

//A ordem não importa. Isso também funciona:
let { h, w, t } = { t: "Menu", h: 200, w: 100 }
console.log(h, w, t); //200 100 Menu

//definindo outros nomes de variáveis
let { h1: aa, w1: bb, t1: cc } = { t1: "Menu", h1: 200, w1: 100 }
console.log(aa, bb, cc); //200 100 Menu

//para propriedades potencialmente ausentes, podemos definir valores padrão usando "=", assim:
options = {
    teste: "Menu"
};
let { largura: l = 100, altura = 200, teste } = options; //largura: l = 100 atribui uma variavel "l" com valor padrão 100
console.log(teste);  // Menu
console.log(l);  // 100
console.log(altura); // 200
//Assim como ocorre com arrays ou parâmetros de funções, os valores padrão podem ser quaisquer expressões ou até mesmo chamadas de funções. 
// Eles serão avaliados caso nenhum valor seja fornecido. ex: let { largura = 100, altura = minhaFuncao(params), teste } = options;


//Se tivermos um objeto complexo com muitas propriedades, podemos extrair apenas o que precisamos:
options = {
    title: "Menu",
    width: 100,
    height: 200,
    color: '#fff'
};
// only extract title as a variable
let { color } = options;
console.log(color); //#fff




//isto não funciona: {tt, ww, hh} = {tt: "Menu", ww: 200, hh: 100} pois o js trata o codigo dentro de { } como um bloco. 
//o certo é envolver entre parenteses ({tt, ww, hh} = {tt: "Menu", ww: 200, hh: 100})
let tt, ww, hh;
// error in this line
({ tt, ww, hh } = { tt: "Menu", ww: 200, hh: 100 })




//Desestruturação aninhada
//Se um objeto ou um array contiver outros objetos e matrizes aninhados, 
//podemos usar padrões mais complexos do lado esquerdo para extrair porções mais profundas.
//No código abaixo, há outro objeto na propriedade "size" e um array na propriedade "items". 
//O padrão no lado esquerdo da atribuição tem a mesma estrutura para extrair valores deles:
let pessoa = {
    endereco: {
        cep: '90433',
        rua: 'sdfsf'
    },
    nomes: ["Cake", "Donut"],
    idoso: true
};
let {
    endereco: {
        cep,
        rua
    },
    nomes: [nome1, nome2], // assign items here
    cpf = "353535" // não presente no objeto (o valor padrão é usado)
} = pessoa;
console.log(cpf);// 353535
console.log(cep);// 90433
console.log(rua);// sdfsf
console.log(nome1);// Cake
console.log(nome2);// Donut
//Todas as propriedades do objeto pessoa, exceto "idoso" que está ausente na parte esquerda, são atribuídas às variáveis ​​correspondentes
//Note que não existem variáveis ​​para "endereco" e "nomes", pois consideramos o conteúdo delas.







//Parâmetros de função inteligentes
//Há momentos em que uma função possui muitos parâmetros, a maioria dos quais opcionais. 
//Isso é especialmente verdadeiro para interfaces de usuário. Imagine uma função que cria um menu. Ela pode ter uma largura, uma altura, um título, uma lista de itens e assim por diante.
//Eis uma maneira inadequada de escrever tal função:
function showMenu(title = "Untitled", width = 200, height = 100, items = []) { /* ... */ }

//Na vida real, o problema é como lembrar a ordem dos argumentos. 
//Normalmente, as IDEs tentam nos ajudar, especialmente se o código estiver bem documentado, mas mesmo assim... 
//Outro problema é como chamar uma função quando a maioria dos parâmetros são válidos por padrão.

//se eu quero manter os valores padrão na declaração da função, passo eles como?
showMenu("My Menu", undefined, undefined, ["Item1", "Item2"])
//Isso é feio. E fica ilegível quando lidamos com mais parâmetros.
//A desestruturação vem em socorro!
//Podemos passar parâmetros como um objeto, e a função os desestrutura imediatamente em variáveis:

//Podemos passar parâmetros como um objeto, e a função os desestrutura imediatamente em variáveis:
options = {
    title: "My menu",
    items: ["Item1", "Item2"]
};
// ...e isso se expande imediatamente para variáveis.
function showMenu({ title = "Untitled", width = 200, height = 100, items = [] }) {
    // title, items – retirados das opções, 
    // width, height – valores padrão utilizados
    console.log(`${title} ${width} ${height}`); // My Menu 200 100
    console.log(items); // [ 'Item1', 'Item2' ]
}
showMenu(options);

//Também podemos usar desestruturação mais complexa com objetos aninhados e mapeamentos de dois pontos:
options = {
    title: "My menu",
    items: ["Item1", "Item2"]
};

function showMenu2({
    title = "Untitled",
    width: w = 100,  // a largura vai para variavel "w"
    height: h = 200, // altura vai para variavel "h"
    items: [item1, item2] // O primeiro elemento vai para "item1", o segundo para "item2"
}) {
    console.log(`${title} ${w} ${h}`); // My Menu 100 200
    console.log(item1); // Item1
    console.log(item2); // Item2
}
showMenu2(options);

//observe que essa desestruturação pressupõe que showMenu2() possua um argumento. 
//Se desejarmos todos os valores por padrão, devemos especificar um objeto vazio:

showMenu2({}); // ok, todos os valores serão os valores default
showMenu2(); // erro

//Podemos corrigir isso definindo o valor padrão para todo o objeto de parâmetros:
function showMenu2({ title = "Menu", width = 100, height = 200 } = {}) {
    console.log(`${title} ${width} ${height}`);
}
showMenu2(); // Menu 100 200
//No código acima, o objeto de argumentos inteiro é "{}" por padrão, então sempre há algo para desestruturar.





















//rest
//Normalmente, se o array for maior que a lista à esquerda, os itens "extras" são omitidos.
//Por exemplo, aqui apenas dois itens são considerados, e o restante é simplesmente ignorado:
let [name1, name2] = ["Julius", "Caesar", "Consul", "of the Roman Republic"];
console.log(name1); // Julius
console.log(name2); // Caesar

//Se quisermos também reunir tudo o que se segue, podemos adicionar mais um parâmetro que obtém "o resto" usando três pontos "...":
[name1, name2, ...rest] = ["Julius", "Caesar", "Consul", "of the Roman Republic"];
console.log(rest[0]); // Consul
console.log(rest[1]); // of the Roman Republic
console.log(rest.length); // 2

//O valor de rest é um array dos elementos restantes.
//Podemos usar qualquer outro nome de variável no lugar de rest, apenas certifique-se de que ele tenha três pontos antes e seja o último na atribuição de desestruturação.
[name1, name2, ...titles] = ["Julius", "Caesar", "Consul", "of the Roman Republic"];
console.log(rest)// ["Consul", "of the Roman Republic"]

//Se o array for menor que a lista de variáveis ​​à esquerda, não haverá erros. Valores ausentes são considerados indefinidos.
let [a1, b1] = [];
console.log(a1); // undefined
console.log(b1); // undefined

//Se quiser um valor padrão para substituir o valor ausente, podemos fornecê-lo usando =:
// default values
let [n1 = "Guest", s1 = "Anonymous"] = ["Julius"];
console.log(n1);    // Julius (from array)
console.log(s1); // Anonymous (default used)

//Os valores padrão podem ser expressões mais complexas ou até mesmo chamadas de função.
// Eles são avaliados somente se nenhum valor for fornecido.
//Por exemplo, aqui usamos a função prompt para dois valores padrão:
// runs only prompt for surname
//let [n2 = prompt('name?'), s2 = prompt('surname?')] = ["Julius"]; //prompt só funciona no contexto web, ao rodar esse arquivo no node dá erro
//console.lo(n2);    // Julius (from array)
//console.log(s2); // whatever prompt gets
//Atenção: o programa prompt será executado apenas para o valor ausente (s2).




//rest em objetos:
//E se o objeto tiver mais propriedades do que variáveis? Podemos pegar algumas e atribuir o "restante" a algum lugar?
//Podemos usar o padrão rest, assim como fizemos com arrays. 
//Ele não é suportado por alguns navegadores mais antigos (IE, use o Babel para criar um polyfill), mas funciona nos navegadores modernos.
options = {
    title: "Menu",
    height: 200,
    width: 100,
    border: 'none'
};

// border = property named border
// rest = object with the rest of properties
let { border, ...resto } = options;
console.log(border);//none
console.log(resto.height);// 200
console.log(resto.width);// 100



//rest em funções:
//Uma função pode ser chamada com qualquer número de argumentos, independentemente de como ela seja definida.
//Como aqui:
function sum(a, b) {
    return a + b;
}
console.log(sum(1, 2, 3, 4, 5));
//Não haverá erro devido a argumentos excessivos. Mas, é claro, no resultado apenas os dois primeiros serão contados, 
//então o resultado no código acima é 3.

//Os parâmetros restantes podem ser incluídos na definição da função usando três pontos ... seguidos pelo nome do array que os conterá. 
// Os pontos significam literalmente "reunir os parâmetros restantes em um array".

//Por exemplo, para reunir todos os argumentos em uma matriz args:
function sumAll(...args) { // args é o nome do array
    let sum = 0;
    for (let arg of args) sum += arg;
    return sum;
}
console.log(sumAll(1));// 1
console.log(sumAll(1, 2));// 3
console.log(sumAll(1, 2, 3));// 6


//Podemos optar por obter os primeiros parâmetros como variáveis ​​e coletar apenas o restante.
//Aqui, os dois primeiros argumentos vão para variáveis ​​e o restante vai para o array "titles":
function showName(firstName, lastName, ...titles) {
    console.log(firstName + ' ' + lastName); // Julius Caesar
    // o resto dos parametros está no array "titles"
    console.log(titles[0]); // Consul
    console.log(titles[1]); // Imperator
    console.log(titles.length); // 2
}
showName("Julius", "Caesar", "Consul", "Imperator");


//Os parâmetros rest reúnem todos os argumentos restantes, portanto, o seguinte codigo não faz sentido e causa um erro:

//function f(arg1, ...rest, arg2) { /* arg2 after ...rest ?! error */ }
//Erro: Um parâmetro rest deve ser o último em uma lista de parâmetros.



//variável arguments:
//Existe também um objeto especial semelhante a um array, chamado "arguments", que contém todos os argumentos por seu índice.
//Por exemplo:
function showName() {
    console.log(arguments.length);
    console.log(arguments[0]);
    console.log(arguments[1]);
    // é iteravel
    // for(let arg of arguments) alert(arg);
}
showName("Julius", "Caesar");//2, Julius, Caesar
showName("Ilya");//1, Ilya, undefined (no second argument)

//Antigamente, os parâmetros rest não existiam na linguagem, e usar "arguments" era a única maneira de obter todos os argumentos da função. 
// E ainda funciona, podemos encontrar exemplos disso em códigos antigos.
//Mas a desvantagem é que, embora arguments seja semelhante a um array e iterável, não é um array. 
// Não suporta métodos de array, então não podemos chamar, arguments.map(...) por exemplo.
//Além disso, sempre contém todos os argumentos. Não podemos capturá-los parcialmente, como fazíamos com os parâmetros rest.
//Assim, quando precisamos dessas funcionalidades, os parâmetros rest são preferidos.


//arrow functions não tem arguments
//Se acessarmos o objeto arguments a partir de uma arrow function, ele será obtido da função "normal" externa.
//Aqui está um exemplo:
function f() {
    let showArg = () => console.log(arguments[0]);
    showArg();
}
f(1); // 1
//Como sabemos, as funções de seta não têm seu próprio objeto this. Agora sabemos que elas também não têm um objeto especial arguments



























//spread: (propagar)
//Acabamos de ver como obter um array a partir da lista de parâmetros.
//Mas às vezes precisamos fazer exatamente o contrário.

//Por exemplo, existe uma função integrada chamada Math.max que retorna o maior número de uma lista:
console.log(Math.max(2, 8, 4));//8

//Agora, digamos que temos um array [3, 5, 1]. Como fazemos para chamar Math.max?
//Passar o argumento como está não funcionará, porque Math.max espera uma lista de argumentos numéricos, não um único array:
arr = [3, 5, 1];
console.log(Math.max(arr)); // NaN

//E certamente não podemos listar os itens manualmente no código Math.max(arr[0], arr[1], arr[2]), 
//porque podemos não ter certeza de quantos são. Conforme nosso script é executado, pode haver muitos itens, ou pode não haver nenhum. 
//E isso seria complicado.
//A sintaxe de propagação vem ao resgate! Ela parece similar aos parâmetros REST, também usando o ..., mas faz exatamente o oposto.
//Quando o ... é usado na chamada da função, ele "expande" um objeto iterável em uma lista de argumentos.

//Para Math.max:
console.log(Math.max(...arr));//5
//o operador spread transforma um array em uma lista de argumentos.

//Também podemos passar vários iteráveis ​​dessa forma:
let arr1 = [1, -2, 3, 4];
let arr2 = [8, 3, -8, 1];
console.log(Math.max(...arr1, ...arr2)); // 8
//Podemos até combinar o spread com valores normais:
arr1 = [1, -2, 3, 4];
arr2 = [8, 3, -8, 1];
console.log(Math.max(1, ...arr1, 2, ...arr2, 25)); // 25

//Além disso, a sintaxe de propagação pode ser usada para mesclar arrays:
arr = [3, 5, 1];
arr2 = [8, 9, 15];
let merged = [0, ...arr, 2, ...arr2];
console.log(merged); // 0,3,5,1,2,8,9,15

//Nos exemplos acima, usamos um array para demonstrar o spread operator, mas qualquer iterável serve.
//Por exemplo, aqui usamos o spread operator para transformar a string em uma matriz de caracteres:
let str = "Hello";
console.log([...str]); // [ 'H', 'e', 'l', 'l', 'o' ]

//o spread usa internamente iteradores para coletar elementos, da mesma forma que for..of
//Assim, para uma string, for..ofretorna caracteres e ...strse torna "H","e","l","l","o". A lista de caracteres é passada para o inicializador de array [...str].

//Para essa tarefa específica, também poderíamos usar Array.from, pois ele converte um iterável (como uma string) em um array:
str = "Hello";
// Array.from converte tanto iteravel como array
console.log(Array.from(str)); // [ 'H', 'e', 'l', 'l', 'o' ]
//O resultado é o mesmo que [...str].
//Mas existe uma diferença sutil entre Array.from(obj) e [...obj]:
//Array.fro mOpera tanto em elementos do tipo array quanto em iteráveis.
//A sintaxe de propagação (spread) funciona apenas com iteráveis.
//Portanto, para a tarefa de transformar algo em uma matriz, Array.fromtende a ser mais universal.



//Copiar uma matriz/objeto com spread
//Lembra do Object.assign()?
//É possível fazer o mesmo com a sintaxe de propagação.
arr = [1, 2, 3];
let arrCopy = [...arr]; // Espalha o array em uma lista de parâmetros, em seguida, coloca o resultado em um novo array

// Os arrays têm o mesmo conteúdo?
console.log(JSON.stringify(arr) === JSON.stringify(arrCopy)); // true
console.log(arr === arrCopy); // false (endereços de memória diferentes)

// Modificar nosso array inicial não modifica a cópia:
arr.push(4);
console.log(arr); // 1, 2, 3, 4
console.log(arrCopy); // 1, 2, 3




//Note que é possível fazer o mesmo para criar uma cópia de um objeto:
let obj = { a: 1, b: 2, c: 3 };
let objCopy = { ...obj }; //divida o objeto em uma lista de parâmetros e em seguida, retorne o resultado em um novo objeto

// Os arrays têm o mesmo conteúdo?
console.log(JSON.stringify(obj) === JSON.stringify(objCopy)); // true
console.log(obj === objCopy); // false (endereços de memória diferentes)

// Modificar o objeto inicial não modifica a cópia:
obj.d = 4;
console.log(JSON.stringify(obj)); // {"a":1,"b":2,"c":3,"d":4}
console.log(JSON.stringify(objCopy)); // {"a":1,"b":2,"c":3}
//Essa forma de copiar um objeto é muito mais curta do que copiar um objeto: let objCopy = Object.assign({}, obj)
// ou copiar um array: let arrCopy = Object.assign([], arr), por isso preferimos usá-la sempre que possível.
//lembrando que spread faz cópia rasa!!







//rest vs spread operator em javascript
//Ambos usam a mesma sintaxe de três pontos (...), mas têm funções opostas:
// o Rest agrupa vários elementos em um único array ou objeto,
// enquanto o Spread espalha os itens de um array ou objeto em elementos individuais

//Se os ... estão recebendo valores (como na definição de uma função function(...x) ou antes do "=" na desestruturação), é Rest.
//Se os ... estão enviando ou expandindo valores (como ao chamar funcao(...x) ou criar [...x] / {...x}), é Spread


//Onde é usado
// REST: Parâmetros de funções e desestruturação (lado esquerdo da atribuição "=").
// SPREAD: Chamadas de funções, criação de arrays e objetos (lado direito da atribuição "=").
//Regra de posição
// REST: Deve ser sempre o último elemento.
// SPREAD: Pode ser usado em qualquer posição.














