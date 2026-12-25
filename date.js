//criando data
const agora = new Date();
console.log(agora);//O horário e a apresentação dependem do ambiente e do fuso horário.

//O objeto Date representa um instante no tempo, internamente armazenado como milissegundos desde 1º de janeiro de 1970 (UTC).
//Esse instante é chamado de Unix Epoch.

data = new Date("2026-12-22");
console.log(data);
//quando utiliza o formato ISO somente com a data (YYYY-MM-DD), o JavaScript interpreta como meia-noite UTC.
//Isso pode fazer com que, no Brasil, a data apareça como o dia anterior ao utilizar métodos locais.

//Informando data e hora
data = new Date("2026-12-22T15:30:00");
//Nesse formato, como não existe indicação de fuso horário, o horário é interpretado como horário local.
//também pode informar UTC:
data = new Date("2026-12-22T15:30:00Z");
//O Z indica que o horário está em UTC.

//Informando ano, mês e dia
data = new Date(2026, 11, 22);//meses começam em zero

//métodos úteis
//getFullYear() retorna o ano
//getMonth() retorna Mês (0 a 11)
//getDate() Dia do mês
//getDay() Dia da semana (0 a 6)
//getHours() Hora
//getMinutes() Minutos
//getSeconds() Segundos
//getMilliseconds() Milissegundos
//getTime() Timestamp em milissegundos




//Formatando datas
//Imagine que você deseja transformar: 2026-12-22T15:30:00 Em 22/12/2026
//Utilizando toLocaleDateString()
data = new Date();
console.log(data.toLocaleDateString("pt-BR"));// 22/12/2026

//também pode especificar opções:
const formatada = data.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
});
console.log(formatada);

//Outros formas:
console.log(data.toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric"
})) //22 de dezembro de 2026

console.log(data.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
}));//terça-feira, 22 de dezembro de 2026






//formatar horários:
console.log(data.toLocaleTimeString("pt-BR")); //17:27:15
console.log(data.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit"
}));//17:27





//formatar data e horário juntos:
console.log(data.toLocaleString("pt-BR"));// 22/12/2026, 17:28:38
console.log(data.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
}));// 22/12/2026, 17:29

//Principais opções de formatação
//Opção                 Resultado
//day: "2-digit"        22
//day: "numeric"        22
//month: "2-digit"      12
//month: "numeric"      12
//month: "long"         dezembro
//month: "short"        dez.
//year: "numeric"       2026
//weekday: "long"       terça-feira
//weekday: "short"      ter.
//hour: "2-digit"       05
//minute: "2-digit"     06
//second: "2-digit"     00







//Formatando datas manualmente
//Às vezes precisa de um formato específico, como: 2026-12-22
//Uma maneira de fazer isso é usando getFullYear(), getMonth() e getDate().
function formatarData(data) {
    const dia = String(data.getDate()).padStart(2, "0");
    const mes = String(data.getMonth() + 1).padStart(2, "0");
    const ano = data.getFullYear();
    return `${dia}/${mes}/${ano}`;
}
console.log(formatarData(new Date()));//22/12/2026
//padStart() completa uma string até atingir determinado tamanho. String(5).padStart(2, "0") retorna "05"





//Convertendo datas para ISO
console.log(data.toISOString());//2026-12-22T20:34:46.979Z
//Observe que o horário pode ser diferente do horário local. Isso acontece porque toISOString() sempre retorna a data em UTC.
//O formato ISO 8601 é muito utilizado em APIs e sistemas.

//Exemplo de envio para uma API:
// const usuario = {
//     nome: "João",
//     criadoEm: new Date().toISOString()
// };
// fetch("/api/usuarios", {
//     method: "POST",
//     headers: {
//         "Content-Type": "application/json"
//     },
//     body: JSON.stringify(usuario)
// });






//Entendendo UTC e fusos horários
//Essa parte merece bastante atenção.
//Imagine que você está no Brasil, no fuso UTC-3.
//Se temos:
data = new Date("2026-12-22T15:00:00Z");
//O horário representa:
//UTC: 15:00
//Brasil (UTC-3): 12:00
//Para visualizar no horário brasileiro:
console.log(
    data.toLocaleString("pt-BR", {
        timeZone: "America/Sao_Paulo"
    })
);//22/12/2026, 12:00:00

//pode especificar outros fusos:
console.log(data.toLocaleString("pt-BR", {
    timeZone: "Europe/London"
}))//22/12/2026, 15:00:00








//Manipulando datas
//alterar ano
data.setFullYear(2030);
//alterar mês
data.setMonth(5);//junho
//alterar dia
data.setDate(4)
data.setHours(10);
data.setMinutes(30);
data.setSeconds(0);
console.log(data);//2030-06-04T13:30:00.000Z








//Comparando datas. Você pode comparar datas utilizando operadores comuns.
let data1 = new Date("2026-12-22");
let data2 = new Date("2026-12-25");
console.log(data1 < data2);  // true
console.log(data1 > data2);  // false
console.log(data1 === data2); // false

//Um detalhe importante: comparar dois objetos Date usando === compara as referências, não os instantes representados.
//Para comparar corretamente:
console.log(data1.getTime() === data2.getTime())//false
//ou
data1.valueOf() === data2.valueOf();

//Verificando se uma data já passou
const vencimento = new Date("2026-12-20");
const hoje = new Date();
if (vencimento < hoje) {
    console.log("Data vencida");
}
//Verificando se uma data está no futuro
if (vencimento > new Date()) {
    console.log("Ainda não venceu");
}


//Calculando diferenças entre datas
//Imagine que você deseja descobrir quantos dias existem entre duas datas.
data1 = new Date("2026-12-22");
data2 = new Date("2026-12-30");
const diferenca = data2.getTime() - data1.getTime();
let dias = diferenca / (1000 * 60 * 60 * 24);
console.log(dias); // 8
//Entendendo a conta:
//1000 milissegundos = 1 segundo.
//60 segundos = 1 minuto.
//60 minutos = 1 hora.
//24 horas = 1 dia.

//Para obter apenas dias inteiros:
dias = Math.floor(
    Math.abs(data2 - data1) / (1000 * 60 * 60 * 24)
);
console.log(dias);
//essa conta representa períodos de 24 horas. Para calcular dias de calendário em fusos horários diferentes,
//é necessário outro tratamento.








//Métodos UTC
//Além dos métodos locais, existem métodos que trabalham diretamente com UTC.

//Local             UTC
//getFullYear()     getUTCFullYear()
//getMonth()        getUTCMonth()
//getDate()         getUTCDate()
//getDay()          getUTCDay()
//getHours()        getUTCHours()
//getMinutes()      getUTCMinutes()
//getSeconds()      getUTCSeconds()

data = new Date();
console.log(data.getHours());//17
console.log(data.getUTCHours());//20
//Os resultados podem ser diferentes dependendo do fuso horário.






//Validando datas
data = new Date("data inválida");
console.log(data);//Invalid Date
//Você pode verificar assim:
function dataValida(data) {
    return data instanceof Date && !Number.isNaN(data.getTime())
}

console.log(new Intl.DateTimeFormat(
    "pt-BR",
    {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    }
).format(new Date()));
//Ele é uma API própria do JavaScript para formatação internacionalizada e é uma excelente opção para aplicações reais.









//manipulação em formulários:
//Em formulários: utilize Date para manipulação
//Imagine um formulário com um campo de nascimento:

//<input type="date" id="nascimento">
//Você pode capturar o valor assim:
const input = document.querySelector("#nascimento");
const data = input.value;
console.log(data);
// "1995-08-20"

//Aqui existe um detalhe importante: o input type="date" retorna uma string no formato YYYY-MM-DD.
//Para datas de calendário, como nascimento, vencimento e agendamento sem horário, recomendo preservar essa string, sem convertê-la desnecessariamente para Date.
//Se precisar trabalhar com um instante ou horário, aí sim utilize Date.

//Para enviar à API: utilize ISO 8601 quando representar um instante
//Imagine que você tem um cadastro com a data de criação:
usuario = {
    nome: "João",
    criadoEm: new Date().toISOString()
};
//Resultado:
{
    nome: "João"
    criadoEm: "2026-12-22T20:00:00.000Z"
}
//Esse formato é ótimo para representar instantes porque contém a informação de UTC.
//Mas atenção: nem toda data deve ser convertida para ISO com toISOString().
//Por exemplo, nascimento:
usuario = {
    nascimento: "1995-08-20"
};
//Nesse caso, manter YYYY-MM-DD é melhor porque aniversário não representa um instante específico no tempo.

//Para exibir datas: utilize Intl
//Imagine que sua API retorna:
usuario = {
    nascimento: "1995-08-20"
};
//Você pode apresentar:
const [ano, mes, dia] = usuario.nascimento.split("-");
data = new Date(
    Number(ano),
    Number(mes) - 1,
    Number(dia)
);
formatada = new Intl.DateTimeFormat("pt-BR").format(data);
console.log(formatada);
//Resultado: 20/08/1995
//Observe que fizemos a conversão dos componentes manualmente para evitar problemas de fuso horário com datas sem horário.


//Situação                  Formato recomendado
//Input de nascimento       YYYY-MM-DD
//Input de vencimento       YYYY-MM-DD
//Data de criação           ISO 8601 UTC
//Data de atualização       ISO 8601 UTC
//Horário de agendamento    Data/hora com fuso definido
//Exibição brasileira       Intl.DateTimeFormat
//Cálculos de instantes     Date
//Exibição de horários      Intl.DateTimeFormat

//exemplo de dateutils.js para usar:
// Formata uma data de calendário YYYY-MM-DD
export function formatarData(data) {
    if (!data) return "";
    const [ano, mes, dia] = data.split("-");
    return `${dia}/${mes}/${ano}`;
}
// Formata um instante recebido da API
export function formatarDataHora(data) {
    if (!data) return "";
    return new Intl.DateTimeFormat("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "America/Sao_Paulo"
    }).format(new Date(data));
}
// Obtém o instante atual em ISO
export function agoraISO() {
    return new Date().toISOString();
}

// use Date para Manipular datas e horários
// Intl para Formatar para exibição
// ISO 8601 para Transportar instantes entre sistemas
// YYYY-MM-DD para Transportar datas sem horário

//nunca converta automaticamente uma data de nascimento ou vencimento para UTC. Isso pode fazer a data mudar dependendo do fuso horário.













//TEMPORAL
//A Temporal API é a proposta moderna do JavaScript para substituir o objeto Date, resolvendo problemas clássicos como mutabilidade,
// parsing imprevisível, cálculos de horário de verão e suporte limitado a fusos horários e calendários.
//O suporte nativo vem avançando entre motores e navegadores (como Chrome, Edge e Firefox, com variações de versão e flags em ambientes como Node.js).
// Para garantir compatibilidade ampla em produção, costuma-se usar o polyfill oficial @js-temporal/polyfill
hoje = Temporal.Now.plainDateISO(); // ex.: 2026-12-22
const entrega = hoje.add({ days: 7 });
const reuniaoSP = Temporal.ZonedDateTime.from({
    year: 2026,
    month: 12,
    day: 23,
    hour: 14,
    minute: 30,
    timeZone: 'America/Sao_Paulo',
});