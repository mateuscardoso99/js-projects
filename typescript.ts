//Tipos de dados
let nome: string = "Carlos";
let idade: number = 30;
let ativo: boolean = true;
let saldo: bigint = 1000n;
let identificador: symbol = Symbol("id");//Symbol é um Identificador único

let valor: any = 10;//desativa a verificação de tipos para essa variável.
valor = "Texto";
valor = true;
valor.metodoInexistente();
//praticamente desliga a proteção do TypeScript

let valor2: unknown = "Olá";//unknown Aceita qualquer valor, mas exige verificação antes de utilizá-lo.

if (typeof valor2 === "string") {
    console.log(valor2.toUpperCase());
}
//Prefira unknown quando não souber qual tipo receberá.

function mensagem(): void {//função sem retorno
    console.log("Olá!");
}

function erro(): never {//Representa algo que nunca acontece, como uma função que sempre lança um erro.
    throw new Error("Falha!");
}

let usuario: string | null = null;//permitir nulos
let resultado: undefined = undefined;//tipo undefined

let pessoa: object = {//Representa valores que não são primitivos.
    nome: "Ana"
};//prefira tipar as propriedades do objeto em vez de usar apenas object




//Non-null assertion
//O "!" é utilizado quando você quer informar ao TypeScript:
//"Pode confiar, esse valor não é null nem undefined neste momento."
let m: string | null = null;
console.log(m!.toUpperCase());
//O ! diz ao TypeScript que você garante que nome não será null ou undefined naquele momento. 
// Assim, ele deixa de reclamar.





//Inferência de tipos
let nome2 = "Maria";
let idade2 = 25;
let aprovado = true;

// O TypeScript infere automaticamente:
// nome: string
// idade: number
// aprovado: boolean

//use inferência quando o tipo for óbvio. 
// Declare explicitamente quando quiser melhorar a compreensão do código ou definir contratos.



//Arrays
const numeros: number[] = [1, 2, 3];
const nomes: string[] = [
    "Ana",
    "João",
    "Pedro"
];
//outra sintaxe
const numeros2: Array<number> = [1, 2, 3];

//Array com mais de um tipo:
const valores: (string | number)[] = [
    "Ana",
    20,
    "Pedro",
    30
];


//tuplas
//Tuplas são arrays com posições e tipos definidos.
const usuario2: [number, string, boolean] = [
    1,
    "Carlos",
    true
];

type Coordenada = [number, number];//declarando um tipo personalizada
const ponto: Coordenada = [10, 20];

//Tupla com elemento opcional:
type Pessoa = [string, number?];
const pessoa1: Pessoa = ["Ana"];
const pessoa2: Pessoa = ["João", 30];



//tipando objetos
const usuario3: {
    nome: string;
    idade: number;
    ativo?: boolean; //"?" torna uma propriedade opcional fazendo com que isso funcione: {nome: "Carlos", idade: 30}
} = {
    nome: "Carlos",
    idade: 30,
    ativo: true
};


//readonly
type Produto = {
    readonly id: number;
    nome: string;
};
const produto: Produto = {
    id: 1,
    nome: "Notebook"
};
// produto.id = 2; // Erro
produto.nome = "Computador"; // Permitido




//type Alias.
//Permite criar nomes para tipos.
type Usuario = {
    id: number;
    nome: string;
};

type Status = "ativo" | "inativo" | "pendente";
type Cachorro = Usuario & {//herança de types
    raca: string;
};
type Teste = "UP" | "DOWN" | "LEFT" | "RIGHT";

//interface
interface Usuario2 {
    id: number;
    nome: string;
    email: string;
}
interface Animal extends Usuario2 {//herança de interfaces
    nome: string;
}

//Use interface para contratos extensíveis de objetos e type quando precisar de unions, interseções e composições mais variadas.




//funções
function somar(a: number, b: number): number {
    return a + b;
}
const resultado2 = somar(10, 20);

//Parâmetros opcionais
function apresentar(nome: string, idade?: number): string {
    return idade
        ? `${nome} tem ${idade} anos`
        : `Olá, ${nome}`;
}
apresentar('ola')

//parâmetros com valor padrão
function saudacao(nome: string = "Visitante"): string {
    return `Olá, ${nome}`;
}

//arrow function
const multiplicar = (a: number, b: number): number => {
    return a * b;
};

//tipando funções
type Operacao = (a: number, b: number) => number;
const somar2: Operacao = (a, b) => a + b;
const subtrair: Operacao = (a, b) => a - b;

//rest parameters
//Recebe vários argumentos.
function somar3(...numeros: number[]): number {
    return numeros.reduce((total, n) => total + n, 0);
}
somar3(1, 2, 3, 4, 5);


//Function Overload
//Permite declarar diferentes assinaturas para uma função.
function formatar(valor: string): string;
function formatar(valor: number): string;
function formatar(valor: string | number): string {
    return String(valor);
}



//Union Types
//Permite que uma variável aceite mais de um tipo
let id: string | number;
id = 10;
id = "ABC123";

//Literal Types
//Limita os valores possíveis
type StatusPedido = "pendente" | "aprovado" | "rejeitado";
let pedido: StatusPedido = "pendente";

//Intersection Types. Combina tipos
type Nome = {
    nome: string;
};
type Idade = {
    idade: number;
};
type Pessoas = Nome & Idade;
const pessoa3: Pessoas = {
    nome: "Ana",
    idade: 25
};

//enums
enum StatusPedido2 {
    Pendente,
    Aprovado,
    Cancelado
}
const s = StatusPedido2.Aprovado;

//Enum com strings:
enum Direcao {
    Cima = "UP",
    Baixo = "DOWN",
    Esquerda = "LEFT",
    Direita = "RIGHT"
}
//para muitos casos, unions de strings são mais simples e evitam algumas particularidades de enums.



//generics
//Generics permitem criar funções, classes e estruturas reutilizáveis que trabalham com diferentes tipos sem perder a segurança da tipagem.
function retornar<T>(valor: T): T {
    return valor;
}
const numero = retornar<number>(10);
const texto = retornar<string>("Olá");
const r = retornar(true);//inferência

//generics em arrays
function primeiro<T>(lista: T[]): T | undefined {
    return lista[0];
}
primeiro<number>([10, 20, 30]);
primeiro<string>(["Ana", "João"]);

//Generic com restrições
//Utilizamos extends para limitar os tipos aceitos.
function tamanho<T extends { length: number }>(valor: T): number {
    return valor.length;
}
tamanho("TypeScript");
tamanho([1, 2, 3]);

//generics com dois tipos
function juntar<T, U>(a: T, b: U) {
    return { a, b };
}
const teste = juntar("Ana", 25);

//Generic em interfaces
interface Resposta<T> {
    sucesso: boolean;
    dados: T;
}
const resposta: Resposta<string> = {
    sucesso: true,
    dados: "Operação realizada"
};
//generics são especialmente úteis para APIs, respostas de banco de dados, funções utilitárias e componentes reutilizáveis.







//Narrowing e Type Guards
//Narrowing é o processo de refinar um tipo para descobrir com mais precisão o que uma variável contém.
//typeof
function imprimir(valor: string | number) {
    if (typeof valor === "string") {
        console.log(valor.toUpperCase());
    } else {
        console.log(valor.toFixed(2));
    }
}
//instanceof
function verificar(data: Date | string) {
    if (data instanceof Date) {
        console.log(data.getFullYear());
    }
}
//in
type Pessoa1 = {
    nome: string;
};
type Empresa = {
    cnpj: string;
};
function mostrar(item: Pessoa1 | Empresa) {
    if ("nome" in item) {
        console.log(item.nome);
    } else {
        console.log(item.cnpj);
    }
}

//Type Predicate
//Permite criar funções que identificam tipos.
function isString(valor: unknown): valor is string {
    return typeof valor === "string";
}
const v: unknown = "Olá";
if (isString(v)) {
    console.log(v.toUpperCase());
}

//Discriminated Unions. Uma técnica muito útil para modelar estados
type Resultado =
    | { status: "sucesso"; dados: string }
    | { status: "erro"; mensagem: string }
    | { status: "carregando" };
function processar(resultado: Resultado) {
    switch (resultado.status) {
        case "sucesso":
            console.log(resultado.dados);
            break;

        case "erro":
            console.log(resultado.mensagem);
            break;

        case "carregando":
            console.log("Carregando...");
            break;
    }
}






//Utility Types (Tipos Utilitários)
//Utility Types são tipos especiais disponibilizados pelo próprio TypeScript para facilitar a manipulação de tipos existentes.
//Em vez de criar um novo tipo do zero, podemos aproveitar um tipo que já existe e modificá-lo conforme nossas necessidades.
type User = {
    id: number;
    nome: string;
    email: string;
    idade: number;
};
//Esse tipo representa um usuário com quatro propriedades obrigatórias.
//Agora imagine que precisamos trabalhar com diferentes situações:
//Criar um usuário sem informar o ID.
//Atualizar somente algumas propriedades.
//Permitir que todas as propriedades sejam opcionais.
//Criar uma versão somente para leitura.
//Selecionar apenas algumas propriedades.
//Podemos fazer tudo isso usando Utility Types

//PRINCIPAIS UTILITY TYPES:
//Partial: Torna todas as propriedades opcionais.
//Required: Torna todas obrigatórias.
//Readonly: Impede alterações nas propriedades.
//Pick: Seleciona propriedades específicas.
//Omit: Remove propriedades específicas.
//Record: Cria um objeto com chaves e valores definidos.
//Exclude: Exclui tipos de uma união. (só funciona com types como type Usuario = {id: number...})
//Extract: Extrai tipos de uma união. (só funciona com types como type Usuario = {id: number...})
//NonNullable: Remove null e undefined.
//ReturnType: Obtém o tipo de retorno de uma função.
//Parameters: Obtém os tipos dos parâmetros de uma função.
//Awaited: Obtém o tipo resolvido de uma Promise.

//PARTIAL
//O Partial transforma todas as propriedades de um tipo em opcionais.

type Usuario1 = {
    id: number;
    nome: string;
    email: string;
};

type AtualizarUsuario = Partial<Usuario1>;

//com partial, O tipo AtualizarUsuario equivale a:
//type AtualizarUsuario = {
//    id?: number;
//    nome?: string;
//    email?: string;
//};

//Imagine uma função que permite atualizar somente o nome ou somente o email de um usuário.
type Usuario3 = {
    id: number;
    nome: string;
    email: string;
};
function atualizarUsuario(
    usuario: Usuario3,
    dados: Partial<Usuario3>
): Usuario3 {
    return {
        ...usuario,
        ...dados
    };
}
const u: Usuario3 = {
    id: 1,
    nome: "Carlos",
    email: "carlos@email.com"
};
const atualizado = atualizarUsuario(u, {
    nome: "Carlos Silva"
});
console.log(atualizado);
/**
 * resultado:
    {
        id: 1,
        nome: "Carlos Silva",
        email: "carlos@email.com"
    }
 */
//Observe que não precisamos informar todas as propriedades.
//Quando utilizar? Atualizações parciais, Formulários de edição, Atualização de configurações, Operações PATCH em APIs.


//REQUIRED. O Required faz exatamente o contrário do Partial.
//Ele transforma todas as propriedades opcionais em obrigatórias.
type A = {
    nome?: string;
    email?: string;
    idade?: number;
};

type ARequired = Required<A>;//agora todas as propriedades de A são obrigatorias


//Readonly
//O Readonly impede que as propriedades de um objeto sejam modificadas diretamente depois de sua criação
type Produto1 = {
    id: number;
    nome: string;
    preco: number;
};
type ProdutoImutavel = Readonly<Produto1>;//agora qualquer variável do tipo ProdutoImutavel não poderá alterar suas propriedades





//PICK
//O Pick permite selecionar somente determinadas propriedades de um tipo existente.
type Usuario4 = {
    id: number;
    nome: string;
    email: string;
    senha: string;
    idade: number;
};
//Queremos criar um tipo que contenha apenas nome e email.
type UsuarioPublico = Pick<Usuario4, "nome" | "email">;
//quando usar:
//Criar respostas públicas de APIs.
//Esconder informações confidenciais.
//Criar estruturas específicas para componentes.
//Reaproveitar tipos existentes.




//OMIT
//Omit faz o inverso do Pick.
type UsuarioPublico2 = Omit<Usuario4, "senha" | "email">;
//variaveis do tipo UsuarioPublico2 não terão propriedades email e senha




//Record
//Record cria um tipo de objeto em que definimos o tipo das chaves e o tipo dos valores.
type DiasDaSemana =
    "segunda" |
    "terca" |
    "quarta";

type Horarios = Record<DiasDaSemana, string>;
const tt: Record<number, string> = {3: 'ola'};
const horarios: Horarios = {
    segunda: "08:00",
    terca: "09:00",
    quarta: "10:00"
};
//acesso:
horarios['segunda']; tt[8]
//Aplicação prática: configurações, tabelas de referência, dicionários e mapas de dados.




//Exclude (só funciona com type, não funciona com Objetos e interfaces)
//O Exclude remove determinados tipos de uma união.
type Status2 =
    "ativo" |
    "inativo" |
    "pendente";
//Queremos criar um tipo que não permita o status pendente.
type StatusFinal = Exclude<
    Status,
    "pendente"
>;
type Numeros = string | number | boolean;
type SomenteNumeros = Exclude<Numeros, string | boolean>;//tipo SomenteNumeros só vai aceitar number




//NonNullable: remove null e undefined de um tipo.
type Valor =
    string |
    number |
    null |
    undefined;
type ValorSeguro = NonNullable<Valor>;//string e number serão os tipos aceitos




//ReturnType: permite descobrir o tipo de retorno de uma função.
function criarUsuario() {
    return {
        id: 1,
        nome: "João",
        ativo: true
    };
}
type Usuario5 = ReturnType<typeof criarUsuario>;
//O TypeScript infere:
//type Usuario5 = {
//    id: number;
//    nome: string;
//    ativo: boolean;
//};






//O Parameters permite obter os tipos dos parâmetros de uma função na forma de uma tupla
function cadastrar(
    nome: string,
    idade: number,
    ativo: boolean
) {
    console.log(nome, idade, ativo);
}
type ParametrosCadastro = Parameters<typeof cadastrar>;//obter parametros
//resultado:
// type ParametrosCadastro = [
//     nome: string,
//     idade: number,
//     ativo: boolean
// ];
const dados: ParametrosCadastro = [
    "Pedro",
    25,
    true
];
cadastrar(...dados);





//Awaited: extrai o tipo que uma Promise resolve.
async function buscarUsuario() {
    return {
        id: 1,
        nome: "Mariana"
    };
}
//O tipo retornado pela função é uma Promise.
//Podemos obter o tipo interno:
type Usuario6 = Awaited<ReturnType<typeof buscarUsuario>>;
//resultado:
//type Usuario6 = {
//    id: number;
//    nome: string;
//};
//Isso é útil em aplicações que trabalham com APIs e funções assíncronas.






// Classes, herança e encapsulamento
class C {
    nome: string;
    idade: number;

    constructor(nome: string, idade: number) {
        this.nome = nome;
        this.idade = idade;
    }

    apresentar(): void {
        console.log(`Olá, sou ${this.nome} e tenho ${this.idade} anos.`);
    }
}

const c1 = new C("Carlos", 25);
c1.apresentar();
/*
class: declara uma classe.
constructor: executa quando um objeto é criado.
this: representa o próprio objeto.
void: indica que o método não retorna nenhum valor.
new: cria uma instância da classe.
*/

//herança
class Animal {
    nome: string;

    constructor(nome: string) {
        this.nome = nome;
    }

    emitirSom(): void {
        console.log("O animal fez um som.");
    }
}
class Cao extends Animal {
    latir(): void {
        console.log("Au au!");
    }
}

const cachorro = new Cao("Rex");
console.log(cachorro.nome);
cachorro.emitirSom();
cachorro.latir();

//Encapsulamento
class ContaBancaria {
    private saldo: number = 0;//private só existe no typescript
    depositar(valor: number): void {
        if (valor > 0) {
            this.saldo += valor;
        }
    }
    consultarSaldo(): number {
        return this.saldo;
    }
}

const conta = new ContaBancaria();
conta.depositar(500);
console.log(conta.consultarSaldo());
//public Acessível de qualquer lugar.
//private Acessível somente dentro da própria classe.
//protected Acessível dentro da classe e de suas subclasses.





//Modules: import e export
//O export permite disponibilizar funções, classes, variáveis e tipos para outros arquivos.
export function soma(a: number, b: number): number {
    return a + b;
}

export function subtracao(a: number, b: number): number {
    return a - b;
}
//Import permite utilizar elementos exportados de outros arquivos.
import { somar, subtrair } from "./calculadora";
console.log(somar(10, 5));
console.log(subtrair(10, 5));

//export default permite definir uma exportação padrão por módulo.
export default class Teste2 {
    constructor(public nome: string) {}

    apresentar(): void {
        console.log(`Olá, ${this.nome}`);
    }
}
import Teste2 from "./usuario";



//Union Types Permite que uma variável aceite mais de um tipo.
let i: string | number;
i = "ABC123";
i = 123;

//Intersection Types Combina dois ou mais tipos em um único tipo.
type Pessoa6 = {
    nome: string;
};
type Funcionario = {
    salario: number;
};
type FuncionarioCompleto = Pessoa6 & Funcionario;
const funcionario: FuncionarioCompleto = {
    nome: "João",
    salario: 3000
};

//Type Alias Permite criar nomes personalizados para tipos.
type Produtos = {
    nome: string;
    preco: number;
    disponivel: boolean;
};
const produtos: Produtos = {
    nome: "Notebook",
    preco: 3500,
    disponivel: true
};

//keyof permite obter as chaves de um tipo.
type ChavesUsuario = keyof Usuario // "id" | "nome"

//Optional Chaining (?.) Permite acessar propriedades sem provocar erro quando algum elemento intermediário é null ou undefined.
const o = {
    nome: "Pedro",
    endereco: {
        cidade: "São Paulo"
    }
};
console.log(o.endereco?.cidade);

//Satisfies. Permite verificar se um valor atende a determinado tipo sem perder a inferência mais específica daquele valor.
type Config = {
    nome: string;
    ativo: boolean;
};
const config = {
    nome: "Sistema",
    ativo: true
} satisfies Config;

const config2 = {
    nome: "Meu sistema",
    ativo: "true" //erro
} satisfies Config;

//Const Assertions: O as const transforma valores em tipos literais e propriedades somente leitura.
const cores = ["vermelho", "azul", "verde"] as const;
// Tipo readonly ["vermelho", "azul", "verde"]



//Inferência de tipos
//Você não precisa declarar o tipo de tudo. O TypeScript consegue descobrir vários tipos automaticamente.
let n = "Carlos";
let num = 25;
n = "Ana";
num = 30;


//Evite utilizar any desnecessariamente.
// Ruim
let ruim: any = "Olá";
// Melhor
let valorSeguro: unknown = "Olá";
//O unknown exige que você verifique o tipo antes de realizar operações específicas.




//Use enum quando fizer sentido
enum Status0 {
    Pendente,
    Aprovado,
    Cancelado
}
const pedidoStatus: Status0 = Status0.Aprovado;
//Uma alternativa moderna e simples para muitos casos é usar união de strings:
type StatusPedido0 = "pendente" | "aprovado" | "cancelado";