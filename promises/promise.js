async function getCursosConcluidos() {
    let cursos = getStorageData("ctConcluidos");
    if (cursos === null) {
        cursos = await getJSON("/estudantil/requerimentodispensa/verticaliza/cursosConcluidos.json");
        setStorageData("ctConcluidos", cursos);
    }
    cursosInternos.value = cursos;
}
function getJSON(url) {
    return new Promise((resolve, reject) => {
        $.getJSON(url)
            .done(resolve)
            .fail(reject);
    });
}
// O que acontece por trás dos panos:

// 1. Quando você escreve: new Promise((resolve, reject) => {...})
// É como se o JavaScript fizesse isso:

function criarPromise() {
    let resolve, reject;  // JavaScript cria estas variáveis
    
    const promise = {
        then: function(callback) {
            // Armazena o callback para chamar depois
            this.successCallback = callback;
            return this;
        },
        catch: function(callback) {
            // Armazena o callback de erro
            this.errorCallback = callback;
            return this;
        }
    };
    
    // JavaScript define as funções
    resolve = function(valor) {
        promise.successCallback && promise.successCallback(valor);
    };
    
    reject = function(erro) {
        promise.errorCallback && promise.errorCallback(erro);
    };
    
    return {
        promise,
        resolve,
        reject
    };
}

// 2. No seu getJSON:
function getJSON(url) {
    const { promise, resolve, reject } = criarPromise();
    
    $.getJSON(url)
        .done(resolve)   // Agora resolve é uma função real
        .fail(reject);   // reject também é uma função real
    
    return promise;
}

// 3. No seu await:
cursos = await getJSON(url);
// O await automaticamente registra um callback no .then()
// e pausa a execução até resolve() ser chamado

// Exemplo completo mostrando os dois cenários usando await e try catch
// Promise que rejeita
function getJSON(url) {
    return new Promise((resolve, reject) => {
        $.getJSON(url)
            .done(resolve)
            .fail(reject);  // Se falhar, chama reject(erro)
    });
}

// CENÁRIO 1: Usando try/catch (com await)
async function buscarComAwait() {
    try {
        const dados = await getJSON("url-invalida");
        console.log('Não vai chegar aqui');
    } catch (erro) {
        console.log('Erro no try/catch:', erro.message);
    }
}

// CENÁRIO 2: Usando .catch()
function buscarComThen() {
    getJSON("url-invalida")
        .then(dados => {
            console.log('Não vai chegar aqui');
        })
        .catch(erro => {
            console.log('Erro no .catch():', erro.message);
        });
}
















//PROMISES SÃO FUNCIONALIDADES DO JAVASCRIPT PARA GERENCIAR
// A PARTE ASSÍNCRONA DA LINGUAGEM

//exemplo de assíncronismo do javascript:
/*
console.log("primeiro")
setTimeout(function(){
    console.log("segundo")
}, 0)
//o javascript processou a primeira linha, processou essa função
// e mandou ela para uma fila de execução, e continuou processando
// os comandos seguintes, sem interromper a aplicação
setTimeout(function(){
    console.log("terceiro")
}, 0)

console.log("quarto")

console.log("quinto")
console.log("sexto")
*/




//PROMISES POSSUEM 4 ESTADOS:
//  - PENDENTE
//  - REALIZADA
//  - REJEITADA
//  - ESTABELECIDA

/**
 * Usamos o new Promise para criar a promise,
 * ela recebe como parâmetro uma função.
 * Essa função têm dois parâmetros, resolve e
 * reject.
 * Usamos resolve quando queremos retornar o
 * sucesso e reject quando queremos demonstrar
 * a falha.
 */
const promise = new Promise((resolve, reject) => {
  /**
   * Adicionei um setTimeout para falar que
   * essa promise precisa esperar 300
   * milisegundos para retornar (resolve)
   * o seu resultado
   */
  setTimeout(() => {
    resolve('mundo!');
  }, 300)
});

/**
 * O .then() é um código padrão para quando
 * a promise finalizar, com sucesso ou falha.
 * Isso vai executar o que você quer fazer 
 * com o resultado quando sua promise retornar
 * o resultado esperado.
 */
promise.then(response => {
  console.log(response);
});



function realizada(){
    return Promise.resolve(45)//podem ser passados parametros
}
function rejeitada(){
    return Promise.reject()//promise.reject e .resolve ambas retornan uma promise que precisa de um .then()
}


realizada().then(function(valor){
    console.log('promise resolvida',valor)
})
//o método then() é retornado quando a promise é resolvida
rejeitada().catch(function(){
    console.log('rejeitado')
})
//o método catch() é retornado quando a promise é rejeitada


//melhor maneira de trabalhar com promises:
function promise(){
    return new Promise(function(resolve,reject){//função sempre deve retornar uma promise
        //resolve('ola mundo')
        setTimeout(function(){
            reject('promise rejeitada')
        }, 1500)
        
    })
}

promise().catch(function(message){
    console.log(message)
})
// o método resolve() chama o método then()
// já o reject() chama o método catch()


//fazendo uma request http fetch, fetch retorna uma promise:
window.fetch('https://viacep.com.br/ws/01001000/json').then(function(data){
    data.json().then(function(endereco){
        console.log(endereco)
    })
})



//encadeando promises (se deve fazer quando uma operação depende da outra):

function pegaCEP(cep){
    return window.fetch('https://viacep.com.br/ws/'+cep+'/json')
}
function extraiEndereco(data){
    return data.json()
}
function imprimeEndereco(endereco){
    console.log(endereco)
}
function error(e){
    console.log('houve um erro', e)
}

realizada()
    .then(pegaCEP)
    .then(extraiEndereco)
    .then(imprimeEndereco)
    .catch(error)
    .finally(function(){
        console.log('finally sempre será executado')
    })




//USANDO O MÉTODO PROMISE ALL():
Promise.all([
    realizada(),
    pegaCEP('97095540')
]).then(function(promisesResolvidas){
    console.log(promisesResolvidas)
})
//no método promise all() deve ser passado um array com as promises dentro
//quando todas as promises deste array forem resolvidas ele retorna
// um array com os valores de cada uma das promises resolvidas
// neste caso será retornado um array com o resultados das promises 'realizada'
//e 'pegaCEP'





//USANDO O MÉTODO PROMISE RACE():
Promise.race([
    realizada(),
    pegaCEP('97095540')
]).then(function(promisesResolvidas){
    console.log(promisesResolvidas)
}, function(valorRejeitado){
    console.log(valorRejeitado)
})
//é igual ao promise.all() a diferença é que ele não retorna os valores de cada 
// uma das promises resolvidas, e sim apenas o valor da primeira promise
// que for resolvida, ou da primeira que for rejeitada
