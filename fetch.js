//fetch() retorna uma Promise. Uma Promise é um objeto que representa uma operação assíncrona que pode: Resolver (sucesso) Rejeitar (falha)
//await só funciona com Promises! O await pausa a execução até que a Promise seja resolvida.

// Todas essas formas são equivalentes:
const response1 = await fetch(url);  // Mais limpo
const response2 = await new Promise((resolve) => fetch(url).then(resolve));  // Redundante
const response3 = await fetch(url).then(res => res);  // Redundante

// Funciona mas é redundante
async function func() {
  const data = await fetch(url).then((response) => data = response);
  return data;  // O .then() dentro é desnecessário
}



//isto aqui Retorna uma Promise
function func() {
  return fetch(url).then((response) => response);
}
func();  // ao chamar func(), o código continua executando imediatamente!
console.log("Isso executa antes da resposta chegar!");

// Para esperar, você precisa:
await func();  // Agora espera a Promise resolver, mas a func() precisa ser async
// ou
func().then(data => console.log(data));




//Preciso usar async se uso .then()?
//Não! .then() funciona em funções normais. O async/await é apenas uma sintaxe alternativa:
// Sem async (usa .then)
function func() {
  return fetch(url).then(response => response.json());
}
func().then(data => console.log(data));

// Com async (usa await)
async function func() {
  const response = await fetch(url);
  return response.json();
}
const r = await func();





// Melhor prática com async/await:
async function getData() {
  try {
    const response = await fetch(url);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erro:', error);
    throw error;  // Propaga o erro
  }
}
// Uso:
const dados = await getData();  // Espera os dados, O código após uma chamada assíncrona não espera, a menos que você use await ou .then()
console.log(dados);
// OU chamar ela sem await:
getData().then(dados => console.log(dados));


// NÃO espera - executa imediatamente
fetch(url);
console.log("Executa antes da resposta!");

// ESPERA com await
await fetch(url);
console.log("Executa depois da resposta!");

// "ESPERA" com .then()
fetch(url).then(() => {
    console.log("Executa depois da resposta!");
});
console.log("Este executa antes do .then()!");
//Com .then(), apenas o código DENTRO do .then() espera. O código fora continua executando normalmente.







// INVÁLIDO - Promise.resolve não aceita função como argumento
Promise.resolve(() => fetch(url));  // Retorna a função, não executa
// VÁLIDO - Promise.resolve com valor direto
Promise.resolve(valor);
// VÁLIDO - Promise.resolve com Promise
Promise.resolve(fetch(url));  // Retorna a própria promise

return this.fetchMarcadores(this._idDocumento)
    .then(itens => {
        // Processamento...
        const lis = [];
        // ... código de ordenação ...
        
        // Atualiza o DOM...
        ul.innerHTML = "";
        lis.forEach((li) => ul.append(li));
        
        // Retorna Promise.resolve(itens)
        // Isso permite que o PRÓXIMO .then() receba 'itens'
        return Promise.resolve(itens); //poderia ser apensa return itens; o .then() já retorna Promise
    })
    .then(itens => {
        // Recebe 'itens' do .then() anterior
        let input = this.querySelector("input.marcadores_search");
        el.filter(input.value);
        
        // Novamente retorna como Promise
        return Promise.resolve(itens);
    })
    .catch(reason => {
        // Captura qualquer erro
        ul.innerHTML = "";
        alert(`Falha ao buscar marcadores: ${reason}`);
    });


//Quando Promise.resolve() é realmente útil?
// 1. Quando você precisa garantir que algo seja uma Promise
function getData() {
    if (cache.has('data')) {
        return Promise.resolve(cache.get('data'));  // Garante Promise
    }
    return fetch(url);  // Já é Promise
}

// 2. Para iniciar uma cadeia de promises
Promise.resolve()
    .then(() => primeiraTarefa())
    .then(() => segundaTarefa())
    .catch(erro => console.error(erro));

// 3. Para converter valores em promises
const valor = 42;
Promise.resolve(valor).then(v => console.log(v));  // Funciona














// A API fetch provê ao navegador uma interface para a execução de requisições HTTP através de Promises.

// then - permite definir o bloco executado mediante o cumprimento de uma promise retornando um objeto do tipo Response.
// catch - permite definir o bloco executado mediante a rejeição de uma promise (Promise.reject)

//ex:
const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: Object.keys(body).map(k => `${encodeURIComponent(k)}=${encodeURIComponent(body[k])}`).join('&')
}
return fetch('http://exemplo.com/usuario', options).then(resp => resp.json())

//o .catch() do fetch não captura os erros que a api retorna, só captura erros de rede, ele so considera falha quando não recebe uma resposta do servidor. 
//ele só rejeitará uma promessa se o usuário estiver offline ou se ocorrer algum erro de rede improvável, como uma falha de pesquisa de DNS. 
//então os errors precisam ser lançados manualmente
fetch('http://exemplo.com/usuario', options)
  .then(response => {
      // valida se a requisição falhou
      if (!response.ok) {
        return new Error('falhou a requisição') // cairá no catch da promise
      }

      // verificando pelo status
      if (response.status === 404) {
        return new Error('não encontrou qualquer resultado')
      }

      // retorna uma promise com os dados em JSON
      return response.json()
    })
    .catch(error => console.log(error))


//Ao receber a resposta de uma requisição o fetch conta com uma serie de métodos para fazer a conversão do conteúdo recebido que podemos ver melhor a seguir:

//json() - retorna a resposta da requisição em formato JSON.
//clone() - cria um clone da resposta da requisição.
//redirect() - cria uma nova resposta com uma URL diferente.
//formData() - retorna o resultado da requisição como um objeto do tipo FormData.
//arrayBuffer() - retorna a resposta da requisição como um ArrayBuffer.
//blob() - retorna a resposta da requisição como um Blob.
//text() - retorna a resposta da requisição como uma string.



//tratando erros
fetch("http://localhost:8090/test/error", {
        method: 'GET',
        headers: {
            'Accept': 'application/json'
        }
    })
        .then(response => {
            //Here body is not ready yet, throw promise
            if (!response.ok) throw result;
            return result.json();
        })
        .then(response => {
            //Successful request processing
            console.log(response);
        }).catch(error => {
            //Here is still promise
            console.log(error);
            error.json().then((body) => {
                //Here is already the payload from API
                console.log(body);
            });
        })


fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify({
      email: this.username,
      password: this.password,
    }),
  })
    .then((response) => {
      // 1. check response.ok
      if (response.ok) {
        return response.json();
      }
      return Promise.reject(response); // 2. reject instead of throw
    })
    .then((json) => {
      // all good, token is ready
      this.store.commit("token", json.access_token);
    })
    .catch((response) => {
      console.log(response.status, response.statusText);
      // 3. get error messages, if any
      response.json().then((json: any) => {
        console.log(json);
      })
    });


try {
  const response = await fetch('https://restcountries.com/v4.1/all');

  if (response.ok) {
    console.log('Promise resolved and HTTP status is successful');
    // ...do something with the response
  } else {
    // Custom message for failed HTTP codes
    if (response.status === 404) throw new Error('404, Not found');
    if (response.status === 500) throw new Error('500, internal server error');
    // For any other server error
    throw new Error(response.status);
  }
} catch (error) {
  console.error('Fetch', error);
  // Output e.g.: "Fetch Error: 404, Not found"
}
