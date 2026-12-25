

//NO FIM DAS CONTAS, TUDO É UMA MANIPULAÇÃO DE ESTRUTURAS DE DADOS, ENDEREÇOS DE MEMÓRIA E TROCA DE DADOS ENTRE COMPONENTES...





/**
Como o Vue funciona?
Primeiro, precisamos entender o funcionamento do framework.

O Vue trabalha principalmente com três conceitos:
1. Componentes: unidades independentes da interface.
2. Reatividade: atualização automática da interface quando os dados mudam.
3. Virtual DOM: representação virtual da estrutura da interface, utilizada para calcular e aplicar atualizações no DOM real.
*/
const nome = ref('sdfs')
	< h1 > {{ nome }}</h1 >
		nome.value = 'João'
//Quando vc altera nome
//O Vue identifica a alteração reativa, atualiza sua representação virtual e sincroniza o DOM.
//Você não precisa buscar o elemento HTML e alterar seu conteúdo manualmente.
//Isso é uma das grandes vantagens do Vue.



//estrutura projeto vue:
//main.ts		Inicialização da aplicação
//App.vue		Componente raiz
//components/	Componentes reutilizáveis
//views/		Páginas da aplicação
//router/		Configuração das rotas
//services/		Comunicação com APIs
//stores/		Estados compartilhados
//composables/	Lógica reutilizável
//types/		Interfaces e tipos TypeScript
//assets/		Recursos estáticos


//main.ts
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import roteador from './router'

const aplicacao = createApp(App)

aplicacao.use(createPinia())
aplicacao.use(roteador)

aplicacao.mount('#app')
/*
- createApp(App): cria a aplicação Vue.
- createPinia(): inicializa o gerenciamento de estado.
- use(): registra funcionalidades e plugins.
- mount('#app'): monta a aplicação no elemento HTML correspondente.
*/



















/**
 * SFC (Single-File Component) no Vue é o formato de arquivo .vue que junta o template (HTML), a lógica (JavaScript/TypeScript) e o estilo (CSS) de um componente no mesmo lugar.

	Exemplo básico (<script setup>)

	vue
	<script setup>
	import { ref } from 'vue'

	const greeting = ref('Olá, mundo!')
	</script>

	<template>
	<p class="greeting">{{ greeting }}</p>
	</template>

	<style scoped>
	.greeting {
	color: #42b883;
	font-weight: bold;
	}
	</style>
 */




/**
 * A reatividade no Vue é o sistema que rastreia quais dados um componente usa e atualiza o DOM automaticamente sempre que esses valores mudam. 
 * No Vue 3, isso funciona por meio de Proxies de JavaScript (no Vue 2, usava Object.defineProperty com getters/setters).
 */







//GERENCIAMENTO DE ESTADO:
/**
 * - troca de dados na árvore de componentes e compartilhamento de lógica ou estado:	
	Props & Emits. Escopo / Alcance: entre Pai e Filho direto. Objetivo: Passar dados para baixo e eventos para cima. Estado Compartilhado?: Sim, controlado pelo componente pai.
	Provide & Inject. Escopo / Alcance:  Ancestral -> Descendentes, pode passar pra qualquer componente da árvore. Objetivo: Evitar prop drilling (passar props por vários níveis). Estado Compartilhado?: Sim, dentro da subárvore do componente que provê.
	Composables. Escopo / Alcance: Independente (por chamada). Objetivo: Reutilizar lógica com reatividade e ciclo de vida. Estado Compartilhado?: Não por padrão (cada chamada cria uma instância nova, ou seja, um estado novo), (para permitir compartilhamento de estado, é preciso acessar a mesma instância (endereço de memória))
	Store (Pinia). Escopo / Alcance: Global (toda a aplicação). Objetivo: Gerenciar estado global persistente e centralizado. Estado Compartilhado?: Sim, qualquer componente ou rota acessa a mesma instância.
 */











ref() //cria uma variável reativa, quando o valor muda, o vue atualiza automaticamente a interface
/* <script setup lang = "ts">
import { ref } from 'vue'

const nome = ref('sdf')
const idade = ref(99)
const carregando = ref < boolean > (false)

function alterarNome() {
	nome.value = 'João'
}
</script>
<template>
	<h2>{{ nome }}</h2>
	<button @click="alterarNome">
		Alterar nome
	</button>
</template> */

//No JavaScript, você acessa o valor através de .value, No template, não precisa
//Quando utilizar? Para valores individuais - Nome, CPF, Idade, Indicador de carregamento, Etapa atual de um formulário, Mensagem de erro etc..
//- Strings. - Números. - Booleanos. - Datas. - Arrays. - Objetos quando você quer substituir a referência inteira.

//também pode utilizar ref() com objetos:
const aluno = ref({
	nome: 'sdfsf',
	idade: 42
})
aluno.value.nome = 'João'




















reactive() //cria um objeto reativo utilizando proxies do JavaScript.
//É bastante útil quando você possui vários dados relacionados.
import { reactive } from 'vue'

const formulario = reactive < Pessoa > ({
	nome: '',
	cpf: '',
	email: '',
	telefone: ''
})
//acessa as propriedades diretamente:
formulario.nome = 'pppp'
formulario.email = 'ppp@email.com'
//Diferentemente do ref, não utiliza .value para acessar o objeto.

//Quando utilizar?
//Quando tem objetos com diversas propriedades, como um formulário de cadastro.
//Uma observação importante: não desestruture diretamente propriedades de um objeto reactive esperando preservar sua reatividade. 
//Para isso, vc pode utilizar toRefs().

// Diferença entre ref e reactive
// Característica				ref				reactive
// Strings						Sim				Não
// Números						Sim				Não
// Booleanos					Sim				Não
// Objetos						Sim				Sim
// Arrays						Sim				Sim
// Acesso .value				Sim, no script	Não
// Substituir o valor inteiro	Sim				Não diretamente

//erro comum em projetos Vue
const formulario = reactive({
	nome: '',
	email: ''
})
const { nome, email } = formulario
//Essa desestruturação faz com que as variáveis primitivas percam a conexão reativa com as propriedades originais.
//solução é utilizar toRefs():
import { reactive, toRefs } from 'vue'
const formulario = reactive({
	nome: '',
	email: ''
})
const { nome, email } = toRefs(formulario) //Agora ambas continuam reativas.

//console.log(JSON.stringify(objetoReativo, null, 4));
// JSON.stringify é útil para visualizar o estado do objeto no momento do log,
// pois o DevTools pode avaliar objetos de forma tardia, exibindo alterações
// realizadas após a execução do console.log.



















computed() //O computed() cria um valor calculado a partir de outros valores reativos.
import { ref, computed } from 'vue'

const preco = ref(100)
const quantidade = ref(3)

const total = computed(() => {
	return preco.value * quantidade.value
})
//Se o preço ou a quantidade mudar, o total será recalculado automaticamente.
//No template: <p>Total: {{ total }}</p>

//Quando utilizar? Calcular valores, Filtrar registros. Verificar se um formulário está completo, Determinar se um botão deve estar habilitado, Calcular indicadores de progresso.
//Uma regra importante: utilize computed para valores derivados, não para executar operações com efeitos colaterais.


const formulario = reactive({
	nome: '',
	cpf: '',
	email: ''
})

const formularioValido = computed(() => {
	return (
		formulario.nome.trim() !== '' &&
		formulario.cpf.trim() !== '' &&
		formulario.email.trim() !== ''
	)
})
	< button : disabled = "!formularioValido" >
		Continuar
</button >

	// O botão será habilitado automaticamente quando as condições forem satisfeitas.
	// Por que não utilizar uma função comum?
	// Você poderia fazer:
	// function verificarFormulario() {
	//   return formulario.nome !== ''
	// }
	// E chamar no template.
	// Entretanto, o computed() possui cache baseado nas dependências reativas.
	// Ele só recalcula quando alguma dependência utilizada muda.
	// Isso o torna particularmente adequado para valores derivados.














	watch() //O watch() observa uma variável e executa uma função quando ela muda.
import { ref, watch } from 'vue'
const cpf = ref('')
watch(cpf, (novoValor, valorAnterior) => {
	console.log('CPF alterado:', novoValor)
}, {
	deep: true, //Faz com que o Vue monitore alterações em propriedades aninhadas dentro de objetos ou arrays, e não apenas na troca de endereço de memória da referência principal. Cuidado com deep: true em objetos grandes: ele pode gerar trabalho desnecessário.
	immediate: true, //Executa a função de retorno (callback) imediatamente assim que o observador é criado, em vez de aguardar a primeira alteração dos dados
	flush: 'post' //Controla quando o callback é executado em relação à atualização do DOM. pre: antes da atualização do DOM do componente. post: depois da atualização do DOM. sync: sincronamente, sem aguardar a fila de atualização. O padrão normalmente é suficiente. Utilize post quando precisar acessar o DOM já atualizado.
})
//Imagine que você tenha um campo de CEP. Quando o usuário digitar um CEP, você pode consultar uma API para buscar o endereço.
//Quando utilizar? Consultas automáticas. Monitoramento de filtros. Reações a alterações em formulários. Sincronização de dados.
//Cuidado: em aplicações grandes, utilizar muitos watch() pode deixar a lógica difícil de entender. 
//Use apenas quando realmente precisar reagir a uma mudança.


//Imagine que o usuário selecione uma instituição.
//Você precisa carregar os cursos disponíveis daquela instituição.
//O Vue acompanha a variável e executa a função quando ela muda.
const instituicaoSelecionada = ref < number | null > (null)
watch(instituicaoSelecionada, async (novoId) => {
	if (!novoId) {
		return
	}
	await carregarCursos(novoId)
})













watchEffect() //Executa automaticamente uma função e identifica as dependências reativas utilizadas dentro dela.
import { ref, watchEffect } from 'vue'
const nome = ref('ppp')
watchEffect(() => {
	console.log(`Nome atual: ${nome.value}`)
})
//Quando nome mudar, o efeito será executado novamente.
//Diferença principal:
//- watch(): você define explicitamente o que observar.
//- watchEffect(): o Vue identifica automaticamente as dependências.

const nome = ref('Mateus')
const sobrenome = ref('Cardoso')

watchEffect(() => {
	console.log(`${nome.value} ${sobrenome.value}`)
})

//Como ambas são acessadas dentro do efeito, o Vue passa a acompanhá-las.
//Quando qualquer uma mudar, o efeito será executado novamente.
// Use quando a identificação automática das dependências for conveniente. Para regras de negócio com gatilhos claros, geralmente prefira watch().








onMounted() //é executado quando o componente é inserido na interface.
import { onMounted } from 'vue'
onMounted(() => {
	console.log('Componente carregado')
	carregarDados()
});

onUnmounted() //é executado quando o componente é removido.
import { onUnmounted } from 'vue'
onUnmounted(() => {
	console.log('Componente removido')
})
//É importante para limpar recursos, como timers, listeners e inscrições em eventos.

import {
	onMounted,
	onUpdated,
	onUnmounted
} from 'vue'

onMounted(() => {
	console.log('Componente montado')
})

onUpdated(() => {
	console.log('Componente atualizado')
})

onUnmounted(() => {
	console.log('Componente desmontado')
})

// - onMounted: buscar dados iniciais, registrar listeners ou acessar elementos do DOM.
// - onUpdated: quando realmente precisar reagir a uma atualização do DOM.
// - onUnmounted: remover listeners, cancelar recursos e limpar timers.
// Não utilize onUpdated() indiscriminadamente. Muitas necessidades podem ser resolvidas com watch() ou computed().




















// Outros recursos importantes da reatividade
// Além dos anteriores, conheça:
// Recurso	Utilidade
// readonly()	Criar uma visão somente leitura
// toRef()	Criar uma referência para uma propriedade
// toRefs()	Converter propriedades em refs
// unref()	Obter o valor de um ref ou retornar o valor original
// isRef()	Verificar se algo é ref
// shallowRef()	Reatividade apenas na referência
// shallowReactive()	Reatividade superficial
// triggerRef()	Disparar atualização de um shallowRef
















//Templates, diretivas e eventos
//O Vue disponibiliza recursos para manipular a interface sem precisar escrever JavaScript diretamente no DOM.
//As principais diretivas são:
//Diretiva	Finalidade
//v-if		Renderização condicional
//v-else	Alternativa ao v-if
//v-show	Exibir ou ocultar elementos
//v-for		Percorrer listas
//v-model	Vincular dados a campos
//v-bind	Vincular propriedades
//v-on		Registrar eventos
//v-slot	Trabalhar com slots

//v-if O elemento só existe no DOM quando a condição é verdadeira.
//v-show mantém o elemento no DOM e controla sua visibilidade por display: none.
//use v-if para condições que mudam pouco e v-show quando a visibilidade muda frequentemente.

//v-for: Permite percorrer listas.
const alunos = ref([
	{ id: 1, nome: 'João' },
	{ id: 2, nome: 'Maria' },
	{ id: 3, nome: 'Pedro' }
])
	< div v-for= "aluno in alunos" : key = "aluno.id" >
		{{ aluno.nome }}
</div >
//O :key é muito importante. Ele permite que o Vue identifique corretamente os elementos da lista durante atualizações. Prefira identificadores únicos e estáveis, como o ID do registro.
//o Vue precisa identificar corretamente quais elementos continuam existindo.
//O key permite que ele acompanhe a identidade dos itens e atualize o DOM de maneira eficiente.
















//Interpolação de dados
/* <script setup lang="ts">
import { ref } from 'vue'

const nome = ref('Mateus')
const mensagem = ref('Bem-vindo ao sistema')
</script>

<template>
  <h1>{{ mensagem }}</h1>
  <p>Usuário: {{ nome }}</p>
</template> */

//também pode utilizar expressões JavaScript:
/* <p>{{ nome.toUpperCase() }}</p>
<p>{{ 10 + 20 }}</p>
<p>{{ nome ? 'Identificado' : 'Não identificado' }}</p> */

//Entretanto, evite colocar regras de negócio complexas diretamente no template. Para isso, prefira funções ou propriedades computed.












//v-bind — Vinculação de propriedades
//O v-bind permite vincular atributos HTML a dados reativos.
//<input v-bind:disabled="carregando"/> forma completa
//<input :disabled="carregando"> forma abreviada











//Classes dinâmicas
/* <script setup lang="ts">
import { ref } from 'vue'

const formularioValido = ref(false)
</script>

<template>
  <button
    :class="{
      'botao-habilitado': formularioValido,
      'botao-desabilitado': !formularioValido
    }"
  >
    Continuar
  </button>
</template> */

// Também pode combinar classes:
// <div
//   class="painel"
//   :class="{ 'painel-erro': possuiErro }"
// ></div>


//Estilos dinâmicos
/* <div
  :style="{
    color: possuiErro ? 'red' : 'green',
    fontSize: '16px'
  }"
>
  Status da solicitação
</div> */

//style scoped: limita a aplicação dos estilos ao componente, evitando que determinadas regras CSS vazem para outros componentes.
















//v-if, v-else-if, v-else e v-show Essas diretivas controlam a renderização de elementos.
/* <script setup lang="ts">
import { ref } from 'vue'

const situacao = ref('PENDENTE')
</script>

<template>
  <div v-if="situacao === 'APROVADO'">
    Solicitação aprovada
  </div>

  <div v-else-if="situacao === 'REPROVADO'">
    Solicitação reprovada
  </div>

  <div v-else>
    Solicitação pendente
  </div>
</template> */

// Diferença entre v-if e v-show
// Essa diferença é importante em aplicações complexas.
// Característica			v-if						 		v-show
// Cria o elemento no DOM	Condicionalmente			 		Sim
// Remove o elemento		Sim							 		Não
// Utiliza CSS display		Não como mecanismo principal 		Sim
// Custo inicial			Pode ser menor se não renderizado	Renderiza inicialmente
// Alternância frequente	Geralmente menos indicado	 		Geralmente indicado

//OBS: Evite colocar v-if e v-for no mesmo elemento quando o v-if depender de uma variável de cada item.
/* <div
  v-for="aluno in alunos"
  v-if="aluno.ativo"
  :key="aluno.id"
>
  {{ aluno.nome }}
</div> */

//Prefira filtrar a lista com computed:
const alunosAtivos = computed(() => {
			return alunos.value.filter(aluno => aluno.ativo)
		})
/*<div v-for= "aluno in alunosAtivos" :key = "aluno.id">
		{{ aluno.nome }}
</div>*/























//v-model: Permite sincronizar o valor de um campo com uma variável.
const nome = ref('')
	/*< input v-model="nome" type = "text" >
		<p>Nome digitado: {{ nome }}</p>*/
	//Quando o usuário digitar, a variável será atualizada automaticamente.

	< script setup lang = "ts" >
import { ref } from 'vue'

const nome = ref('')
const email = ref('')
const ativo = ref(true)
</script >

	/*<template>
	  <form>
		<input v-model="nome" type="text">
		<input v-model="email" type="email">
		<label>
		  <input v-model="ativo" type="checkbox">
		  Usuário ativo
		</label>
	  </form>
	</template>*/



	//Modificadores do v-model
	//Existem alguns modificadores muito úteis.

	//.trim: Remove espaços em branco no início e no final do texto. <input v-model.trim="nome">
	//.number: Tenta converter o valor para número. <input v-model.number="idade" type="number">
	//.lazy: Atualiza o valor no evento change, em vez de acompanhar cada evento input. <input v-model.lazy="nome">

	






















	//v-on — Manipulação de eventos. O v-on registra eventos.
	//<button v-on:click="salvar">Salvar</button> forma completa
	//<button @click="salvar">Salvar</button> forma abreviada
	//<button @click="removerSolicitacao(10)">Remover</button> passando parametros

	//Acessando o evento original:
	//<input @input="capturarTexto">
	function capturarTexto(evento: Event) {
		const elemento = evento.target as HTMLInputElement
		console.log(elemento.value)
	}

// Modificadores de eventos
// O Vue oferece modificadores que simplificam bastante o código.
// .prevent	Executa preventDefault
// .stop	Impede propagação
// .once	Executa apenas uma vez
// .self	Só executa se o alvo for o próprio elemento, faz o evento disparar apenas quando event.target é o próprio elemento, ignorando cliques que vêm de elementos filhos.
// .capture	Utiliza captura de eventos

//exemplo:
/* <form @submit.prevent="salvarSolicitacao">
  <button type="submit">
	Salvar
  </button>
</form> */
//Sem .prevent, o formulário pode executar o comportamento padrão de submissão do navegador, causando um recarregamento da página.

















//Template Refs — Acessando elementos do DOM
//Embora o Vue gerencie a interface, existem situações em que você precisa acessar diretamente um elemento HTML.
// Por exemplo:
// - Colocar foco em um campo.
// - Controlar um elemento de vídeo.
// - Integrar bibliotecas externas.
// - Medir dimensões de um elemento.
//Exemplo:
/* <script setup lang="ts">
import { ref, onMounted } from 'vue'

const campoNome = ref<HTMLInputElement | null>(null)

onMounted(() => {
  campoNome.value?.focus()
})
</script>

<template>
  <input
	ref="campoNome"
	type="text"
  >
</template> */
//O Vue associa o elemento HTML à variável campoNome.
//Evite manipular o DOM diretamente quando o próprio Vue consegue resolver a necessidade por meio de reatividade e diretivas.















//Outros recursos de templates:
// v-once	Renderiza uma vez, sem atualizações posteriores
// v-memo	Controla a atualização de um trecho conforme dependências
// v-html	Insere HTML
// <template>	Agrupa elementos sem criar um elemento adicional
// <component :is>	Renderização dinâmica de componentes
// <Transition>	Animações de entrada e saída
// <TransitionGroup>	Animações de listas
// <Teleport>	Renderiza conteúdo em outro ponto do DOM

//Um cuidado especial com v-html: nunca insira HTML fornecido por usuários sem sanitização adequada, pois isso pode permitir ataques XSS.

//Exemplo: componente dinâmico
//Imagine um formulário que apresenta diferentes componentes conforme a etapa selecionada.
/* <script setup lang="ts">
import { ref, computed } from 'vue'

import DadosPessoais from './DadosPessoais.vue'
import DadosAcademicos from './DadosAcademicos.vue'
import Documentos from './Documentos.vue'

const etapaAtual = ref(1)

const componenteAtual = computed(() => {
  const componentes = [
	DadosPessoais,
	DadosAcademicos,
	Documentos
  ]

  return componentes[etapaAtual.value - 1]
})
</script>

<template>
  <component :is="componenteAtual" />
</template> */
//Esse conceito é muito útil para formulários multiabas e processos em etapas.
























//Componentização e comunicação entre componentes
//Uma aplicação pode ter centenas de componentes. Se você não souber organizar a comunicação entre eles, o código ficará acoplado, difícil de testar e difícil de manter.
// Vamos estudar quatro mecanismos:
// 1. Props.
// 2. Emits.
// 3. Slots.
// 4. v-model entre componentes.


// Props — Comunicação do pai para o filho
// Props são propriedades utilizadas para transmitir dados de um componente para outro.

// Imagine que o componente pai possui os dados de um aluno.
// SolicitacaoView.vue:
/* <script setup lang="ts">
import DadosPessoais from './DadosPessoais.vue'

const aluno = {
  nome: 'trty',
  cpf: '12345678900',
  email: 'dgd@email.com'
}
</script>

<template>
  <DadosPessoais :aluno="aluno" />
</template> */

//DadosPessoais.vue:
/*<script setup lang="ts">
interface Aluno {
  nome: string
  cpf: string
  email: string
}

defineProps<{
  aluno: Aluno
}>()
</script>

<template>
  <div>
	<p>Nome: {{ aluno.nome }}</p>
	<p>CPF: {{ aluno.cpf }}</p>
	<p>E-mail: {{ aluno.email }}</p>
  </div>
</template>*/


// Props obrigatórias e opcionais
// Você pode definir propriedades opcionais:
// interface Propriedades {
//   titulo: string
//   descricao?: string
//   desabilitado?: boolean
// }
// O ? significa que a propriedade não é obrigatória.


//é possivel estabelecer valor padrão:
interface Propriedades {
	titulo: string
	desabilitado?: boolean
}

const propriedades = withDefaults(
	defineProps < Propriedades > (),
	{
		desabilitado: false
	}
)
//Agora, se o pai não enviar desabilitado, o valor será false.
//Uma regra fundamental: não modifique Props
const propriedades = defineProps < {
	nome: string
} > ()
//Não faça isso:
propriedades.nome = 'João'
// As props são somente leitura no componente filho.
// Se o filho precisa comunicar uma alteração, utilize um evento.
// Essa separação evita que componentes modifiquem dados uns dos outros sem controle.























// Emits — Comunicação do filho para o pai
// Agora imagine que o usuário alterou os dados pessoais e clicou em salvar.
// O componente filho precisa comunicar esse acontecimento ao componente pai.
// DadosPessoais.vue:
/*<script setup lang="ts">
interface DadosAluno {
  nome: string
  email: string
}

const emitir = defineEmits<{
  salvar: [dados: DadosAluno]
}>()

function salvarDados() {
  emitir('salvar', {
	nome: 'Mateus',
	email: 'mateus@email.com'
  })
}
</script>

<template>
  <button @click="salvarDados">
	Salvar dados
  </button>
</template>*/

//No pai:
/*<script setup lang="ts">
import DadosPessoais from './DadosPessoais.vue'

function receberDados(dados: {
  nome: string
  email: string
}) {
  console.log('Dados recebidos:', dados)
}
</script>

<template>
  <DadosPessoais @salvar="receberDados" />
</template>*/


// Esse padrão é extremamente importante.

// O filho não precisa conhecer o componente pai. Ele simplesmente emite um evento.
// Quando utilizar Emits?
// - Salvar informações.
// - Cancelar operações.
// - Solicitar exclusão.
// - Informar que uma etapa foi concluída.
// - Comunicar seleção de registros.
// - Informar alterações em um formulário.


// Tipagem de eventos
// Você também pode tipar eventos sem parâmetros:
// const emitir = defineEmits<{
//   cancelar: []
//   concluir: []
//   alterarEtapa: [etapa: number]
// }>()

//sintaxe moderna defineEmits: (define o nome do evento como uma chave de objeto (salvarRenda) e passa uma tupla com os parâmetros que ele envia)
const emit = defineEmits < {
	salvarRenda: [membro: MembroFamiliar, fonteRenda: CadastroFonteRenda]
} > ()
//sintaxe clássica (Era a única forma tipada disponível antes do Vue 3.3. Você declara cada evento como uma assinatura de função anônima dentro da interface.)
const emit = defineEmits < {
  (evento: 'update:modelValue', valor: string | number): void
}> ()






















//v-model personalizado entre componentes:
// Esse conceito merece atenção especial.
// Imagine que você tenha um componente de campo de texto reutilizável:
// <CampoTexto v-model="nome" />

//O componente precisa receber o valor e comunicar quando ele mudar.
//No Vue 3.4 ou superior, você pode utilizar defineModel().

//CampoTexto.vue:
/*<script setup lang="ts">
const modelo = defineModel<string>({
  required: true
})
</script>
<template>
  <input
    v-model="modelo"
    type="text"
  >
</template>*/

//componente pai:
/* <script setup lang="ts">
import { ref } from 'vue'
import CampoTexto from './CampoTexto.vue'

const nome = ref('')
</script>

<template>
  <CampoTexto v-model="nome" />
  <p>Nome informado: {{ nome }}</p>
</template> */


//O componente filho recebe o valor e comunica as alterações ao pai.
//Como funciona internamente?
//O v-model padrão de um componente equivale conceitualmente a:
<CampoTexto
  :model-value="nome"
  @update:model-value="nome = $event"
/>


//Ou seja, existe uma prop chamada modelValue e um evento chamado update:modelValue.
//Antes do Vue 3.4, era comum implementar isso manualmente:
/*<script setup lang="ts">
const propriedades = defineProps<{
  modelValue: string
}>()

const emitir = defineEmits<{
  'update:modelValue': [valor: string]
}>()

function alterarValor(evento: Event) {
  const elemento = evento.target as HTMLInputElement

  emitir('update:modelValue', elemento.value)
}
</script>

<template>
  <input
    :value="propriedades.modelValue"
    @input="alterarValor"
  >
</template>*/



//Vários v-model no mesmo componente
//Você também pode trabalhar com propriedades nomeadas:
<EnderecoFormulario
  v-model:cep="endereco.cep"
  v-model:cidade="endereco.cidade"
  v-model:estado="endereco.estado"
/>
//No componente filho:
const cep = defineModel<string>('cep')
const cidade = defineModel<string>('cidade')
const estado = defineModel<string>('estado')
//isso é útil para componentes de formulários mais elaborados.


//ESCLARESCENDO UM POUCO MAIS V-MODEL ENTRE COMPONENTES
/*
	<!-- :model-value: envia o valor atual para o componente filho -->
	<!-- @update:model-value: chama uma função quando o filho emite uma atualização. -->
	<!-- v-model faz o mesmo que :model-value e @update:model-value, só que diretamente -->
	<!-- quando tiver validação ou comportamento adicional, melhor usar :model-value e @update:model-value -->
	<!-- :model-value e @update:model-value são convenções, poderia usar :arquivos e @update:arquivos -->
	
	<!--
		<UploadArquivo
			v-model="formulario.arquivosSelecionados['moradia-familia']"
			rotulo="Anexar comprovante de moradia"
		/>
		O Vue espera encontrar no componente filho:
		Props: modelValue: File[]
		Evento: update:modelValue
	
		É equivalente a:
		<UploadArquivo
			:model-value="formulario.arquivosSelecionados['moradia-familia']"
			@update:model-value="formulario.arquivosSelecionados['moradia-familia'] = $event"
			rotulo="Anexar comprovante de moradia"
		/>
	
		<UploadArquivo
			v-model:arquivos="formulario.arquivosSelecionados['moradia-familia']"
			rotulo="Anexar comprovante de moradia"
		/>
		Agora você está personalizando o nome da propriedade e do evento.
		O Vue espera encontrar no componente filho:
		Props: arquivos: File[]
		Evento: update:arquivos
	
		É como se você tivesse escrito:
		<UploadArquivo
			:arquivos="formulario.arquivosSelecionados['moradia-familia']"
			@update:arquivos="formulario.arquivosSelecionados['moradia-familia'] = $event"
			rotulo="Anexar comprovante de moradia"
		/>
	
		RESUMO:
		v-model                  Prop               Evento
		v-model:municipio        municipio          update:municipio
		v-model:uf               uf                 update:uf
		v-model:item-moradia     itemMoradia        update:itemMoradia
	
		--multiplos v-model:
		<MeuComponente
			v-model:arquivos="arquivos"
			v-model:titulo="titulo"
		/>
	
		const props = defineProps<{
			arquivos: File[]
			titulo: string
		}>()
		const emit = defineEmits<{
			(e: 'update:arquivos', valor: File[]): void
			(e: 'update:titulo', valor: string): void
		}>()
	-->
	*/



























//Slots — Personalização de componentes
// Imagine que você queira criar um componente de painel que possa ser utilizado em diferentes telas.
// Em uma tela, ele terá uma tabela.
// Em outra, terá um formulário.
// Em outra, terá um resumo.
// Você não precisa criar três componentes de painel diferentes.
// Pode criar um componente genérico com Slots.
// Painel.vue:
<template>
  <div class="painel">
    <div class="painel-conteudo">
      <slot />
    </div>
  </div>
</template>
//uso:
<Painel>
  <h2>Dados do aluno</h2>
  <p>Nome: fdgdg</p>
  <button>Editar</button>
</Painel>

//O conteúdo enviado pelo pai será renderizado dentro do <slot />.


//Slots nomeados
//Agora imagine que o painel tenha cabeçalho, conteúdo e rodapé.
//Você pode criar três áreas:
/*<template>
  <div class="painel">

    <header>
      <slot name="cabecalho" />
    </header>

    <main>
      <slot />
    </main>

    <footer>
      <slot name="rodape" />
    </footer>

  </div>
</template>*/

//uso:
/*<Painel>

  <template #cabecalho>
    <h2>Solicitação acadêmica</h2>
  </template>

  <p>Informações da solicitação</p>

  <template #rodape>
    <button>Salvar</button>
  </template>

</Painel>*/


//Slots com escopo
//Esse é um recurso um pouco mais avançado.
//Imagine que o componente filho tenha informações que precisam ser utilizadas pelo conteúdo enviado pelo pai.
//Você pode expor esses dados através do slot.

//Componente filho:
/*<script setup lang="ts">
const situacao = 'PENDENTE'
</script>
<template>
  <slot
    name="conteudo"
    :situacao="situacao"
  />
</template>*/


//Componente pai:
/*<ComponenteSolicitacao>
  <template #conteudo="{ situacao }">
    <span>
      Situação: {{ situacao }}
    </span>
  </template>
</ComponenteSolicitacao>*/
//Isso é particularmente útil para desenvolver componentes de tabela, listas e estruturas visuais genéricas.























//Provide e Inject — Comunicação entre componentes distantes
//Imagine uma hierarquia como esta:
//App.vue
// --- Solicitacao.vue
// ------- Formulario.vue
// ------------ DadosPessoais.vue
// ----------------- CampoTexto.vue
//Suponha que App.vue possua uma configuração que CampoTexto.vue precise acessar.
//Sem provide e inject, você poderia precisar passar a mesma prop por todos os componentes intermediários.
//Isso é chamado de prop drilling.
//O Vue oferece uma alternativa.

//Componente superior:
import { provide, ref } from 'vue'
const tema = ref('claro')
provide('tema', tema)

//Componente descendente:
import { inject, type Ref } from 'vue'
const tema = inject<Ref<string>>('tema')

//Agora o componente descendente consegue acessar o dado sem que todos os componentes intermediários precisem receber e repassar uma prop.

// Quando utilizar?
// - Configurações compartilhadas.
// - Contexto de formulários.
// - Temas.
// - Informações de componentes compostos.
// - Dependências compartilhadas dentro de uma árvore de componentes.
// Atenção: provide/inject não substitui automaticamente o Pinia. São ferramentas com finalidades diferentes.



// Como decidir qual mecanismo utilizar?
// Esta é uma das decisões arquiteturais que você precisa aprender a tomar.
// Necessidade										                Recurso recomendado
// Pai envia dados ao filho							          Props
// Filho comunica um acontecimento ao pai			    Emits
// Pai personaliza o conteúdo do filho				    Slots
// Pai e filho sincronizam um valor					      v-model
// Componentes distantes compartilham contexto		Provide / Inject
// Várias áreas da aplicação compartilham estado	Pinia
// Reutilizar lógica entre componentes				    Composables
// Guarde essa tabela. Ela será útil constantemente no desenvolvimento de aplicações maiores.
























//Composables e reutilização de lógica
//Qual problema os Composables resolvem?
//Imagine que você tenha um sistema com 20 telas.
// Em várias delas você precisa realizar operações semelhantes:
// - Consultar dados de uma API.
// - Controlar carregamento.
// - Tratar erros.
// - Filtrar registros.
// - Validar formulários.
// - Controlar paginação.
// - Manipular arquivos.

//Uma abordagem ruim seria implementar toda essa lógica dentro de cada componente.
//Por exemplo, imagine dois componentes:
//AlunosView.vue
<script setup lang="ts">
import { ref, onMounted } from 'vue'

const alunos = ref([])
const carregando = ref(false)
const erro = ref('')

async function carregarAlunos() {
  carregando.value = true

  try {
    const resposta = await fetch('/api/alunos')
    alunos.value = await resposta.json()
  } catch {
    erro.value = 'Erro ao carregar alunos'
  } finally {
    carregando.value = false
  }
}

onMounted(carregarAlunos)
</script>


//Agora imagine que você precise consultar os mesmos alunos em outra tela.
//Você provavelmente acabaria repetindo boa parte desse código.
//É aqui que entram os Composables.
//Um Composable é uma função que encapsula lógica reutilizável, podendo utilizar os recursos reativos e o ciclo de vida do Vue.
//A documentação oficial recomenda a convenção de nomes começando com "use", como useMouse(), useFetch() etc...

//Vamos retirar a lógica anterior de dentro do componente...
//Arquivo useAlunos.ts:
import { ref } from 'vue'
interface Aluno {
  id: number
  nome: string
  email: string
}
export function useAlunos() {//Composable é uma função...
  const alunos = ref<Aluno[]>([])
  const carregando = ref(false)
  const erro = ref<string | null>(null)
  /**
   * Consulta os alunos disponibilizados pela API.
   */
  async function carregarAlunos(): Promise<void> {
    carregando.value = true
    erro.value = null
    try {
      const resposta = await fetch('/api/alunos')
      if (!resposta.ok) {
        throw new Error('Não foi possível consultar os alunos')
      }
      alunos.value = await resposta.json() as Aluno[]
    } catch (erroCapturado) {
      erro.value = erroCapturado instanceof Error
        ? erroCapturado.message
        : 'Erro inesperado'
    } finally {
      carregando.value = false
    }
  }
  return {
    alunos,
    carregando,
    erro,
    carregarAlunos
  }
}

// Observe algumas características importantes:
// 1. O Composable possui seu próprio estado reativo.
// 2. Encapsula a operação de consulta.
// 3. Trata carregamento e erros.
// 4. Expõe somente aquilo que outros componentes precisam utilizar.

//Agora, no componente:
<script setup lang="ts">
import { onMounted } from 'vue'
import { useAlunos } from '@/composables/useAlunos'
const {
  alunos,
  carregando,
  erro,
  carregarAlunos
} = useAlunos()
onMounted(() => {
  carregarAlunos()
})
</script>
<template>
  <div v-if="carregando">
    Carregando alunos...
  </div>
  <div v-else-if="erro">
    {{ erro }}
  </div>
  <div v-else>
    <div
      v-for="aluno in alunos"
      :key="aluno.id"
    >
      {{ aluno.nome }}
    </div>
  </div>
</template>

//Perceba como o componente ficou menor.
//Ele não precisa conhecer os detalhes de como a consulta funciona.
//Sua responsabilidade é apresentar os dados.
//O Composable cuida da lógica reutilizável.

// Composables podem ser utilizados em vários componentes
// Imagine que existam três telas:
// Todas podem importar o mesmo Composable:
import { useAlunos } from '@/composables/useAlunos'
const {
  alunos,
  carregarAlunos
} = useAlunos()

//Mas atenção a um detalhe fundamental:
//Cada chamada de um Composable normalmente cria uma nova instância de seu estado.
//exemplo:
const primeiroUso = useAlunos()
const segundoUso = useAlunos()
//Nesse exemplo, primeiroUso.alunos e segundoUso.alunos são estados independentes.
//Isso é importante para entender a diferença entre Composables e Pinia
//Você pode criar deliberadamente um estado compartilhado dentro de um módulo, mas isso exige cuidado com o ciclo de vida, 
// isolamento de testes e, especialmente, aplicações com renderização no servidor (SSR).


//para ter um estado único e ele ser compartilhado entre todos os componentes, a criação do estado deve ficar fora da declaração export function
//exemplo:
const alunos = ref<Aluno[]>([])
const carregando = ref(false)
const erro = ref<string | null>(null)
export function useAlunos() {...}


// Criando Composables para situações reais
// Vamos conhecer alguns exemplos que você provavelmente utilizará em sistemas corporativos.
// A) useFormulario
// Imagine que várias telas tenham formulários e precisem controlar:
// - Estado de envio.
// - Mensagens de erro.
// - Indicador de sucesso.
// Você pode criar:

// composables/useFormulario.ts

import { ref } from 'vue'

export function useFormulario() {
  const enviando = ref(false)
  const erro = ref<string | null>(null)
  const sucesso = ref(false)
  /**
   * Executa uma operação assíncrona controlando
   * os estados de carregamento, sucesso e erro.
   */
  async function executar(
    operacao: () => Promise<void>
  ): Promise<boolean> {
    enviando.value = true
    erro.value = null
    sucesso.value = false
    try {
      await operacao()
      sucesso.value = true
      return true
    } catch (erroCapturado) {
      erro.value = erroCapturado instanceof Error
        ? erroCapturado.message
        : 'Não foi possível realizar a operação'
      return false
    } finally {
      enviando.value = false
    }
  }
  return {
    enviando,
    erro,
    sucesso,
    executar
  }
}

//Utilização:
const {
  enviando,
  erro,
  sucesso,
  executar
} = useFormulario()

async function salvar() {
  await executar(async () => {
    await fetch('/api/solicitacoes', {
      method: 'POST'
    })
  })
}
//Esse exemplo é didático: em uma implementação real, você também verificaria response.ok e enviaria os dados corretos.



// B) useDebounce
// Imagine uma tela de consulta de alunos.
// O usuário digita:
// J
// Jo
// Joã
// João
//Você não quer disparar uma requisição para cada letra digitada.
//Uma solução é utilizar debounce.
//Debounce aguarda determinado intervalo sem novas alterações antes de executar uma ação.

import { ref, watch, onUnmounted } from 'vue'

export function useDebounce<T>(
  valorOriginal: Ref<T>,
  intervalo = 500
) {
  const valorAtrasado = ref(valorOriginal.value) as Ref<T>
  let temporizador: ReturnType<typeof setTimeout>
  watch(valorOriginal, (novoValor) => {
    clearTimeout(temporizador)//clearTimeout cancela a execução agendada do setTimeout abaixo caso ele ainda não tenha sido executado
    temporizador = setTimeout(() => {
      valorAtrasado.value = novoValor
    }, intervalo)
  })
  onUnmounted(() => {
    clearTimeout(temporizador)
  })
  return {
    valorAtrasado
  }
}

//Utilização:
const termoBusca = ref('')
const { valorAtrasado } = useDebounce(termoBusca, 500)
watch(valorAtrasado, (termo) => {
  pesquisarAlunos(termo)
})



//C) usePaginacao
//Outra lógica bastante comum em sistemas corporativos é paginação.
import { computed, ref } from 'vue'
export function usePaginacao<T>(
  registros: Ref<T[]>,
  tamanhoPagina = 10
) {
  const paginaAtual = ref(1)
  const totalPaginas = computed(() => {
    return Math.ceil(registros.value.length / tamanhoPagina)
  })
  const registrosPaginados = computed(() => {
    const inicio = (paginaAtual.value - 1) * tamanhoPagina
    return registros.value.slice(
      inicio,
      inicio + tamanhoPagina
    )
  })
  function proximaPagina() {
    if (paginaAtual.value < totalPaginas.value) {
      paginaAtual.value++
    }
  }
  function paginaAnterior() {
    if (paginaAtual.value > 1) {
      paginaAtual.value--
    }
  }
  return {
    paginaAtual,
    totalPaginas,
    registrosPaginados,
    proximaPagina,
    paginaAnterior
  }
}
//Esse exemplo realiza paginação no frontend. Para grandes volumes de registros, prefira paginação no backend, 
//usando parâmetros como page, size e sort.


// Composables vs. Services vs. Components
// Essa diferença é fundamental.
// Elemento	    Responsabilidade
// Component	  Interface e interação visual
// Composable	  Lógica reativa reutilizável
// Service	    Comunicação com sistemas externos
// Store	      Estado compartilhado entre áreas da aplicação
// Utils	      Funções auxiliares geralmente sem estado

//Uma recomendação de arquitetura: não coloque todas as chamadas HTTP diretamente nos Composables.
//Você pode manter a comunicação HTTP em Services e utilizar os Composables para organizar o estado e a lógica de interação.


// Regras e cuidados com Composables
// Existem algumas boas práticas:
// - Utilize nomes iniciados em "use".
// - Retorne estados reativos e métodos necessários.
// - Evite misturar responsabilidades diferentes.
// - Evite criar Composables gigantescos.
// - Limpe listeners e timers quando necessário.
// - Evite manipular diretamente o estado de outros componentes.
// - Tipifique parâmetros e retornos.
// - Não utilize Composables como um substituto indiscriminado para Pinia.




























//typescript com vue
//Interface versus Type
//Você encontrará essas duas construções frequentemente.
interface Aluno {
  id: number
  nome: string
  email: string
}
type Aluno = {
  id: number
  nome: string
  email: string
}
//Ambos podem representar estruturas de objetos.

//Existem diferenças importantes:
//Interface	                                Type
//Pode ser declarada novamente e ampliada	  Não permite redeclaração equivalente
//Utilizada para contratos de objetos	      Pode representar objetos, uniões, tuplas e outros tipos
//Suporta extends	                          Suporta interseções com &

//recomendação: utilize interfaces para contratos de objetos e type quando precisar expressar composições, uniões e tipos mais elaborados. 
// Não é uma regra obrigatória.

//Union Types
//Imagine que uma solicitação possa possuir três situações:
//- PENDENTE.
//- APROVADA.
//- REPROVADA.
//Você poderia utilizar uma string comum, mas isso permitiria qualquer valor.
//Com Union Types:
type SituacaoSolicitacao =
  | 'PENDENTE'
  | 'APROVADA'
  | 'REPROVADA'
//Agora:
let situacao: SituacaoSolicitacao
situacao = 'APROVADA'
//Mas:
situacao = 'CANCELADA'
//será um erro de tipagem.

//Você pode utilizar isso em diversas regras de negócio.
type PerfilUsuario =
  | 'ADMIN'
  | 'SERVIDOR'
  | 'ALUNO'
type TipoDocumento =
  | 'CPF'
  | 'COMPROVANTE_RENDA'
  | 'HISTORICO_ESCOLAR'
//Isso evita a proliferação de strings arbitrárias no código.


//Generics em componentes Vue
//Imagine um componente de tabela que pode receber diferentes tipos de registros.
//A ideia é que a tabela não precise conhecer exclusivamente a estrutura de Aluno.
//Você pode usar componentes genéricos:
<script setup lang="ts" generic="T extends { id: number }">
defineProps<{
  registros: T[]
}>()
</script>

<template>
  <div
    v-for="registro in registros"
    :key="registro.id"
  >
    <slot :registro="registro" />
  </div>
</template>
//Esse componente aceita diferentes estruturas, desde que possuam id numérico.
//Exemplo de uso:
/*<TabelaGenerica :registros="alunos">
  <template #default="{ registro }">
    {{ registro.nome }}
  </template>
</TabelaGenerica>*/
//Esse recurso é muito interessante para a construção de bibliotecas internas de componentes.


//Tipagem da reatividade no Vue
//Você precisa conhecer como tipar os principais recursos do Vue.
const nome = ref<string>('fdfg')
const aluno = ref<Aluno | null>(null)
const alunos = ref<Aluno[]>([])

interface FormularioAluno {
  nome: string
  email: string
  idade: number | null
}
const formulario = reactive<FormularioAluno>({
  nome: '',
  email: '',
  idade: null
})
const nomeCompleto = computed<string>(() => {
  return `${aluno.value?.nome ?? ''}`
})
//Normalmente o Vue consegue inferir o tipo do computed, mas você pode informá-lo explicitamente quando necessário.

watch(
  () => formulario.nome,
  (novoNome: string, nomeAnterior: string) => {
    console.log(novoNome, nomeAnterior)
  }
)


//Eventos DOM
function alterarTexto(evento: Event): void {
  const campo = evento.target as HTMLInputElement
  console.log(campo.value)
}

//Esse tipo de anotação ajuda bastante quando o projeto utiliza configurações mais rigorosas do TypeScript.


//Tipagem de Props e Emits
<script setup lang="ts">
interface Solicitacao {
  id: number
  descricao: string
  situacao: SituacaoSolicitacao
}

const propriedades = defineProps<{
  solicitacao: Solicitacao
  somenteLeitura?: boolean
}>()

const emitir = defineEmits<{
  aprovar: [id: number]
  reprovar: [id: number, justificativa: string]
  cancelar: []
}>()
</script>
//Agora seu componente apresenta um contrato explícito.
//Quem utilizar o componente saberá exatamente quais propriedades deve enviar e quais eventos poderá receber.
//O <script setup> permite declarações baseadas em tipos para Props e Emits, facilitando essa abordagem. 




//Tipagem de respostas de API
//Imagine que seu backend Spring Boot retorne:
{
  "dados": [
    {
      "id": 1,
      "nome": "Mateus",
      "email": "mateus@email.com"
    }
  ],
  "mensagem": "Consulta realizada",
  "sucesso": true
}
//Você poderia modelar:
interface Aluno {
  id: number
  nome: string
  email: string
}

interface RespostaApi<T> {
  dados: T
  mensagem: string
  sucesso: boolean
}
//Na integração:
const resposta = await api.get<RespostaApi<Aluno[]>>(
  '/api/alunos'
)
const alunos = resposta.data.dados

//Observe que isso informa ao TypeScript o formato esperado.
//Mas há uma ressalva importante: TypeScript não valida automaticamente os dados recebidos em tempo de execução. 
//A declaração de tipo não garante que o backend realmente enviou o objeto correto.
//Para isso, você poderá utilizar bibliotecas como Zod, assunto que exploraremos quando estudarmos validação e integração.





























//O conceito de DTO no frontend
//DTO significa Data Transfer Object.
//Você pode representar separadamente:
//- Dados recebidos da API.
//- Dados utilizados no formulário.
//- Dados enviados para a API.
//exemplo:
interface AlunoDTO {
  id: number
  nome: string
  email: string
  dataNascimento: string
}
interface CadastroAlunoDTO {
  nome: string
  email: string
  dataNascimento: string
}
interface AtualizacaoAlunoDTO {
  nome?: string
  email?: string
}
//Por que separar?
//Porque o objeto utilizado na tela pode possuir campos auxiliares que não precisam ser enviados ao backend.
//Além disso, o formato de entrada e o de saída da API podem ser diferentes.

// Uma estrutura profissional poderia ser:
// src/
// ├── types/
// │   ├── aluno.ts
// │   ├── curso.ts
// │   └── solicitacao.ts
//Recomendação: não utilize any como solução padrão para problemas de tipagem. Quando você não conhece o formato de um dado, prefira unknown e faça a validação ou refinamento necessário.
























//Vue Router e navegação
//permite navegar entre páginas sem precisar recarregar completamente a aplicação a cada mudança de rota.
//Criando as rotas
//Arquivo router/index.ts:
import {
  createRouter,
  createWebHistory
} from 'vue-router'
const rotas = [
  {
    path: '/',
    name: 'inicio',
    component: () => import('@/views/InicioView.vue')
  },
  {
    path: '/alunos',
    name: 'alunos',
    component: () => import('@/views/AlunosView.vue')
  },
  {
    path: '/cursos',
    name: 'cursos',
    component: () => import('@/views/CursosView.vue')
  }
]
const roteador = createRouter({
  history: createWebHistory(),
  routes: rotas
})
export default roteador

//Agora precisamos registrar o roteador na aplicação.
//main.ts:
import { createApp } from 'vue'
import App from './App.vue'
import roteador from './router'

const aplicacao = createApp(App)
aplicacao.use(roteador)
aplicacao.mount('#app')

//RouterView
//RouterView É o espaço onde a página correspondente à rota atual será renderizada.
//App.vue:
<template>
  <RouterView />
</template>

//RouterLink
//É utilizado para navegar entre páginas.
<template>
  <nav>
    <RouterLink to="/alunos">
      Alunos
    </RouterLink>

    <RouterLink to="/cursos">
      Cursos
    </RouterLink>
  </nav>
</template>
//É preferível utilizar RouterLink em vez de links HTML tradicionais quando estiver navegando dentro da aplicação.


//Rotas com parâmetros
//Imagine que você tenha uma tela de detalhes de aluno.

//O endereço será: /alunos/10
//Nesse caso, o número 10 representa o identificador do aluno.

//no arquivo de rotas configure:
{
  path: '/alunos/:id',
  name: 'aluno-detalhes',
  component: () => import('@/views/AlunoDetalhesView.vue')
}

//No componente:
<script setup lang="ts">
import { useRoute } from 'vue-router'

const rota = useRoute()

const idAluno = rota.params.id

console.log(idAluno)
</script>

<template>
  <h1>Detalhes do aluno {{ idAluno }}</h1>
</template>

//O useRoute() permite acessar as informações da rota atual.
//parâmetros de rota são normalmente recebidos como strings. Se sua lógica precisar de um número, faça a conversão e valide o resultado.
const idAluno = Number(rota.params.id)

if (!Number.isInteger(idAluno) || idAluno <= 0) {
  // Tratar identificador inválido
}



//Rotas nomeadas
//Você também pode navegar utilizando o nome de uma rota.
{
  path: '/alunos/:id',
  name: 'aluno-detalhes',
  component: () => import('@/views/AlunoDetalhesView.vue')
}
//No template:
<RouterLink
  :to="{
    name: 'aluno-detalhes',
    params: { id: 10 }
  }"
>
  Visualizar aluno
</RouterLink>

//No script:
import { useRouter } from 'vue-router'
const roteador = useRouter()
function abrirAluno(id: number) {
  roteador.push({
    name: 'aluno-detalhes',
    params: { id }
  })
}

//Diferença entre useRoute e useRouter
//useRoute(): Consultar a rota atual
//useRouter(): Controlar a navegação



//Query Parameters
//Além dos parâmetros de rota, temos parâmetros de consulta.
///alunos?nome=joao&situacao=ATIVO
//Esses parâmetros são úteis para filtros, paginação e pesquisa.

//Você pode navegar assim:
roteador.push({
  name: 'alunos',
  query: {
    nome: 'joao',
    situacao: 'ATIVO'
  }
})

//Para recuperar:
const rota = useRoute()
const nome = rota.query.nome
const situacao = rota.query.situacao
//Uma vantagem é que os filtros podem ser compartilhados por meio da URL.
//Por exemplo, alguém pode copiar o endereço e acessar novamente aquela consulta.



//Rotas aninhadas
//Esse recurso é muito importante para sistemas corporativos.

//Imagine que você possua uma área administrativa com várias páginas:
// /admin
//     /usuarios
//     /permissoes
//     /configuracoes

//Você pode manter uma estrutura visual compartilhada.
const rotas = [
  {
    path: '/admin',
    component: () => import('@/layouts/AdministracaoLayout.vue'),

    children: [
      {
        path: 'usuarios',
        component: () => import('@/views/UsuariosView.vue')
      },
      {
        path: 'permissoes',
        component: () => import('@/views/PermissoesView.vue')
      },
      {
        path: 'configuracoes',
        component: () => import('@/views/ConfiguracoesView.vue')
      }
    ]
  }
]
//Arquivo AdministracaoLayout.vue:
<template>
  <div class="administracao">
    <MenuAdministracao />
    <main>
      <RouterView />
    </main>
  </div>
</template>

//O componente RouterView interno apresenta a página correspondente à rota filha.
//Isso permite ter menu lateral, cabeçalho e estrutura visual compartilhada entre todas as páginas administrativas.
//O Vue Router oferece suporte nativo a essa hierarquia de rotas e componentes.




//Lazy Loading
//Esse é um conceito importante para performance.
//Imagine que seu sistema possua 50 páginas.
//Não é necessário carregar todos os componentes de todas as páginas logo na inicialização.
//Você pode utilizar importação dinâmica:
{
  path: '/alunos',
  component: () => import('@/views/AlunosView.vue')
}

//O Vue Router carrega o componente quando aquela rota é acessada pela primeira vez.
//Isso permite dividir o código em arquivos menores, chamados chunks.
//A documentação recomenda essa abordagem para componentes de rota em aplicações com bundlers. 




//Navigation Guards — Proteção de rotas
//Agora chegamos a um dos recursos mais importantes.

// Imagine que você tenha:
// - Página de login.
// - Área do aluno.
// - Área do servidor.
// - Área administrativa.
// Você não quer permitir que qualquer pessoa acesse todas essas páginas.

//O Vue Router oferece Navigation Guards.

// Eles permitem:
// - Bloquear uma navegação.
// - Redirecionar usuários.
// - Verificar autenticação.
// - Verificar permissões.
// - Impedir a saída de formulários não salvos.
// A documentação oficial apresenta guards globais, por rota e dentro dos componentes.

//Primeiro: identificando rotas protegidas
//Podemos criar uma propriedade meta:
const rotas = [
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/LoginView.vue')
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: () => import('@/views/DashboardView.vue'),
    meta: {
      requerAutenticacao: true
    }
  },
  {
    path: '/admin/usuarios',
    name: 'usuarios',
    component: () => import('@/views/UsuariosView.vue'),
    meta: {
      requerAutenticacao: true,
      perfisPermitidos: ['ADMIN']
    }
  }
]
//A propriedade meta permite associar informações adicionais às rotas.

//Segundo: criar o guard
//Imagine que já temos uma store responsável pelo usuário autenticado.

//Podemos verificar:
roteador.beforeEach((destino) => {
  const usuarioStore = useUsuarioStore()
  if (destino.meta.requerAutenticacao && !usuarioStore.autenticado) {
    return {
      name: 'login'
    }
  }
})
//O guard será executado antes da navegação.
//Se o usuário não estiver autenticado, ele será redirecionado.

//Terceiro: controlar permissões
//Podemos evoluir a lógica:
roteador.beforeEach((destino) => {
  const usuarioStore = useUsuarioStore()
  if (destino.meta.requerAutenticacao && !usuarioStore.autenticado) {
    return { name: 'login' }
  }

  const perfisPermitidos = destino.meta.perfisPermitidos
  if (perfisPermitidos && !perfisPermitidos.includes(usuarioStore.usuario?.perfil)) {
    return { name: 'acesso-negado' }
  }
})

//Esse exemplo pressupõe que usuarioStore.usuario seja nulo quando não houver usuário autenticado e que o perfil esteja tipado de forma compatível.
//Atenção: Navigation Guards não são mecanismos de segurança do backend. Eles controlam a navegação no frontend. 
//O backend precisa validar autenticação e autorização em cada operação protegida.



//Impedindo a saída de formulários não salvos
//Imagine que o usuário tenha preenchido metade de um formulário e clique em outro menu.
//Você pode impedir a saída.
import { onBeforeRouteLeave } from 'vue-router'
onBeforeRouteLeave(() => {
  if (formularioFoiAlterado.value) {
    const confirmar = window.confirm('Existem alterações não salvas. Deseja sair?')
    if (!confirmar) {
      return false
    }
  }
})
//Esse mecanismo é muito útil em sistemas com formulários longos.





































//Pinia e gerenciamento de estado
// Qual problema o Pinia resolve?
// Imagine que você desenvolva um sistema com as seguintes funcionalidades:
// - Login.
// - Dashboard.
// - Consulta de alunos.
// - Solicitações.
// - Administração.
// - Gerenciamento de permissões.
// Agora imagine que diversas telas precisem acessar os dados do usuário autenticado.

//Sem gerenciamento centralizado, você poderia começar a passar dados de componente para componente usando Props e Emits.
//Em uma aplicação pequena isso pode funcionar.
//Mas, conforme a aplicação cresce, a comunicação fica complicada.
//O Pinia resolve esse problema permitindo que diferentes componentes acessem e modifiquem um estado compartilhado.
//Pinia é a biblioteca oficial de gerenciamento de estado recomendada para aplicações Vue.
//Pense nele como um local centralizado para armazenar informações que precisam ser compartilhadas entre diferentes partes da aplicação.

//Instalando Pinia: npm install pinia
//Agora precisamos registrar o Pinia na aplicação.
//main.ts:
import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import roteador from './router'

const aplicacao = createApp(App)
const pinia = createPinia()

aplicacao.use(pinia)
aplicacao.use(roteador)
aplicacao.mount('#app')

//Observe que registramos o Pinia antes do Vue Router. 
//Isso é especialmente importante quando os guards de navegação utilizam stores durante a navegação inicial.

//O que é uma Store?
//Uma Store é uma estrutura que concentra determinado estado e suas operações.

//Imagine que você tenha:
//stores/
//├── usuarioStore.ts
//├── alunoStore.ts
//├── solicitacaoStore.ts
//└── configuracaoStore.ts

//Cada Store possui uma responsabilidade.
//Por exemplo:
// usuarioStore.ts:
// - Armazenar usuário autenticado.
// - Identificar perfil.
// - Controlar autenticação.
// - Realizar logout.
// solicitacaoStore.ts:
// - Armazenar solicitações.
// - Consultar solicitações.
// - Controlar filtros.
// - Controlar informações compartilhadas sobre solicitações.
// Isso permite organizar o estado conforme os domínios da aplicação.

//Os três conceitos fundamentais do Pinia
//Toda Store costuma trabalhar com três elementos:
//1. State: Armazena os dados e estados da aplicação. Equivalente conceitual ao data dos componentes.
//2. Getters: Calcula informações derivadas do estado. Equivalente conceitual ao computed.
//3. Actions: Executa operações e regras que alteram o estado. Equivalente conceitual aos métodos, podendo ser assíncronos.
//Esses três conceitos são a base do Pinia.

//Criando sua primeira Store
//Vamos desenvolver uma Store de alunos.

//Crie: stores/alunoStore.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

interface Aluno {
  id: number
  nome: string
  email: string
  ativo: boolean
}

export const useAlunoStore = defineStore('aluno', () => {
    // STATE
    const alunos = ref<Aluno[]>([])
    const carregando = ref(false)

    // GETTERS
    const totalAlunos = computed(() => {
      return alunos.value.length
    })
    const alunosAtivos = computed(() => {
      return alunos.value.filter(
        aluno => aluno.ativo
      )
    })

    // ACTIONS
    function adicionarAluno(aluno: Aluno) {
      alunos.value.push(aluno)
    }
    function removerAluno(id: number) {
      alunos.value = alunos.value.filter(
        aluno => aluno.id !== id
      )
    }
    return {
      alunos,
      carregando,
      totalAlunos,
      alunosAtivos,
      adicionarAluno,
      removerAluno
    }
  }
)

//Observe a seguinte sintaxe:
defineStore('aluno', () => {
  // Estado, propriedades computadas e funções
  return {
    // Propriedades e funções disponíveis
  }
})
//Estamos utilizando a chamada Setup Store.
//Ela é bastante interessante porque trabalha de maneira semelhante à Composition API.

//O funcionamento é:
//Vue	        Pinia Setup Store
//ref()	      State
//computed()	Getter
//function()	Action
//É importante retornar todos os estados que devem ser reconhecidos pelo Pinia.
//Não esconda propriedades de estado internas em uma Setup Store esperando que o Pinia as gerencie normalmente.


//Utilizando a Store em diferentes componentes
//Imagine que você tenha dois componentes.
//AlunosView.vue:
<script setup lang="ts">
import { useAlunoStore } from '@/stores/alunoStore'
const alunoStore = useAlunoStore()
function adicionar() {
  alunoStore.adicionarAluno({
    id: 1,
    nome: 'joao',
    email: 'joao@email.com',
    ativo: true
  })
}
</script>
{/*<template>
  <button @click="adicionar">
    Adicionar aluno
  </button>
</template>*/}

//Outro componente: DashboardView.vue:
<script setup lang="ts">
import { useAlunoStore } from '@/stores/alunoStore'
const alunoStore = useAlunoStore()
</script>
<template>
  <h2>Total de alunos</h2>
  <p>{{ alunoStore.totalAlunos }}</p>
</template>

//Quando você adicionar um aluno em AlunosView.vue, o Dashboard apresentará o novo total automaticamente.
//Não precisamos passar Props ou emitir eventos entre os dois componentes.
//Ambos acessam a mesma instância da Store.


//Um detalhe muito importante: storeToRefs()
//Observe este código:
const alunoStore = useAlunoStore()
const { alunos, totalAlunos } = alunoStore
//Parece correto, mas existe um problema.
//A desestruturação direta das propriedades de estado pode quebrar a reatividade.
//O motivo é que a instância da Store é um objeto reativo e suas propriedades não devem ser desestruturadas diretamente como valores comuns.
//A solução é utilizar storeToRefs().
import { storeToRefs } from 'pinia'
import { useAlunoStore } from '@/stores/alunoStore'
const alunoStore = useAlunoStore()
const {
  alunos,
  totalAlunos,
  alunosAtivos
} = storeToRefs(alunoStore)
//Agora os valores extraídos continuam reativos.

//As Actions podem ser desestruturadas diretamente:
const {
  adicionarAluno,
  removerAluno
} = alunoStore
//O Pinia mantém o vínculo das Actions com a Store.

//Essa é uma das boas práticas mais importantes que você deve memorizar.



//Actions assíncronas
//Até agora, criamos operações locais.
//Mas, em sistemas reais, as Stores frequentemente precisam consultar APIs.
//Imagine que seu backend disponibilize:
//GET /api/alunos
//POST /api/alunos
//DELETE /api/alunos/10
//Você pode concentrar as operações na Store.

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { alunoService } from '@/services/alunoService'

interface Aluno {
  id: number
  nome: string
  email: string
  ativo: boolean
}

export const useAlunoStore = defineStore('aluno', () => {
    const alunos = ref<Aluno[]>([])
    const carregando = ref(false)
    const erro = ref<string | null>(null)

    const totalAlunos = computed(() => {
      return alunos.value.length
    })

    /**
     * Consulta os alunos no backend e atualiza
     * o estado compartilhado da aplicação.
     */
    async function carregarAlunos(): Promise<void> {
      carregando.value = true
      erro.value = null

      try {
        alunos.value = await alunoService.listar()
      } catch (erroCapturado) {
        erro.value = erroCapturado instanceof Error
          ? erroCapturado.message
          : 'Erro ao consultar alunos'
        throw erroCapturado
      } finally {
        carregando.value = false
      }
    }

    return {
      alunos,
      carregando,
      erro,
      totalAlunos,
      carregarAlunos
    }
  }
)

//O Service poderia ser: 
//services/alunoService.ts
import { api } from './api'

interface Aluno {
  id: number
  nome: string
  email: string
  ativo: boolean
}

export const alunoService = {
  /**
   * Consulta a lista de alunos na API.
   */
  async listar(): Promise<Aluno[]> {
    const resposta = await api.get<Aluno[]>('/api/alunos')
    return resposta.data
  }
}

//Agora qualquer componente pode chamar:
const alunoStore = useAlunoStore()
await alunoStore.carregarAlunos()
//E os dados serão compartilhados com todos os componentes que utilizam essa Store.
//As Actions do Pinia podem ser assíncronas, aguardar chamadas HTTP e executar outras Actions


//Atualizando vários estados com $patch()
//Imagine que você precise atualizar diversas propriedades da Store em uma única operação.
//O Pinia oferece $patch().
alunoStore.$patch({
  carregando: false,
  erro: null
})


//Você também pode executar alterações mais complexas:
alunoStore.$patch((estado) => {
  estado.alunos.push({
    id: 10,
    nome: 'João',
    email: 'joao@email.com',
    ativo: true
  })
  estado.carregando = false
})

//Esse recurso permite agrupar alterações do estado e facilita o acompanhamento das mutações no Vue DevTools.



//Resetando o estado
//Imagine que o usuário saia do sistema.
//Você precisa limpar os dados armazenados na Store.
//Nas Setup Stores, é necessário implementar seu próprio método de reset.
function limparDados() {
  alunos.value = []
  carregando.value = false
  erro.value = null
}
//Retorne a função limparDados no return
//Agora pode executar:
alunoStore.limparDados()



//Option Store versus Setup Store
//Existe outra maneira de definir uma Store no Pinia.
//É a chamada Option Store.
//exemplo:
export const useContadorStore = defineStore('contador', {
    state: () => ({
      quantidade: 0
    }),
    getters: {
      quantidadeDobrada: (estado) => {
        return estado.quantidade * 2
      }
    },
    actions: {
      incrementar() {
        this.quantidade++
      }
    }
  }
)

//Compare:
//Característica	      Option Store	                Setup Store
//Estrutura	            state, getters, actions	      Função de configuração
//Reatividade	          Gerenciada pelo Pinia	        Composition API
//computed	            Getters	                      computed()
//Métodos	              Actions	                      Funções
//Flexibilidade	        Mais convencional	            Maior flexibilidade
//Composables	          Integração mais restrita	    Integração mais natural

//As duas abordagens são válidas.
//recomendação: como você está trabalhando com Vue 3 e Composition API, priorize Setup Stores.
//A documentação oficial apresenta as duas formas e seus respectivos comportamentos.


// Como decidir o que deve ficar no Pinia?
// Esse é um ponto arquitetural muito importante.

// Não transforme o Pinia em um lugar para guardar todos os dados da aplicação.

//Imagine:
// Informação                                               	Onde armazenar?
// Valor digitado em um input isolado	                        Componente
// Modal aberto ou fechado	                                  Componente
// Estado de um formulário complexo exclusivo de uma página	  Componente ou Composable
// Usuário autenticado	                                      Pinia
// Permissões do usuário	                                    Pinia
// Preferências compartilhadas	                              Pinia
// Carrinho compartilhado	                                    Pinia
// Informações compartilhadas de uma solicitação	            Pinia, conforme a necessidade
// Lógica reutilizável de paginação	                          Composable

//Uma regra prática:
//Utilize Pinia quando diferentes partes da aplicação precisarem acessar ou modificar o mesmo estado.
//Não existe necessidade de criar uma Store para cada componente.



//Persistência do estado
//Por padrão, o estado do Pinia permanece durante a execução da aplicação, mas não é automaticamente persistido depois de atualizar a página.
//Imagine que o usuário atualize o navegador.
//O estado em memória será recriado.
//Existem algumas estratégias:
//- LocalStorage.
//- SessionStorage.
//- Cookies.
//- Plugins de persistência.
//Exemplo básico de persistência de uma preferência:
const tema = ref<'claro' | 'escuro'>('claro')
function carregarTema() {
  const temaSalvo = localStorage.getItem('tema')
  if (temaSalvo === 'claro' || temaSalvo === 'escuro') {
    tema.value = temaSalvo
  }
}
function salvarTema() {
  localStorage.setItem('tema', tema.value)
}

//Não persista automaticamente todos os estados da aplicação.
//Dados sensíveis e credenciais exigem cuidados específicos. 
//O LocalStorage, por exemplo, pode ser acessado por JavaScript executado na origem da aplicação, 
//então não é um local seguro para guardar tokens sensíveis em qualquer arquitetura.
//Em aplicações corporativas, a estratégia de autenticação precisa ser definida em conjunto com o backend.




























//GERENCIAMENTO DE DADOS ENTRE COMPONENTES
/*

<!--
Passar o objeto reativo formulario que está no composable ou usar com props e emits?
- Passar o formulário e as funções do composable
exemplo:
<BseLocalMoradiaForm
  :formulario="formulario"
  :municipio="municipioMoradia"
  :atualiza-uf="atualizaUfMoradia"
  :atualiza-situacao="atualizaSituacaoMoradia"
/>
Vantagens:
- Menos eventos para declarar.
- O componente tem acesso direto aos dados.
- Menos código de integração no componente pai.

Desvantagens:
- O componente fica acoplado à estrutura interna do formulário.
- Se você mudar a estrutura do composable, poderá precisar modificar o componente.
- O componente passa a conhecer detalhes específicos da solicitação BSE.
- Fica mais difícil reutilizá-lo em outro formulário com estrutura diferente.


- Props e emits
O componente recebe apenas os dados que precisa e emite os eventos de alteração.
exemplo:
<MoradiaForm
  :municipio="municipioMoradia"
  :uf="formulario.moradia.moradiaFamilia.uf"
  :item-moradia="formulario.moradia.moradiaFamilia.itemMoradia"
  @update:municipio="municipioMoradia = $event"
  @update:uf="atualizaUfMoradia"
  @update:item-moradia="atualizaSituacaoMoradia"
/>
Vantagens:
- Menor acoplamento.
- Componente mais reutilizável.
- O componente não precisa conhecer o composable.
- O pai mantém o controle do estado.
- Facilita testes unitários.
- apenas lê os dados do formulário, para alterar emite eventos e não altera diretamente

Desvantagem:
- Mais declarações de props e emits.
- Um pouco mais de código na integração.



- Usar um objeto reativo local:
E se usar um objeto reativo local no componente?
exemplo:
const moradia = reactive({
  municipio: '',
  uf: '',
  itemMoradia: null
})
O problema é que já possui um estado centralizado no composable.
Se criar outro estado dentro do componente, terá dois lugares armazenando as mesmas informações:

precisaria sincronizar os dois estados, e isso pode gerar problemas:
- O pai altera a UF e o filho não acompanha.
- O filho altera o município e o pai ainda mantém o valor anterior.
- precisa de watchers para sincronização.
- Pode acabar duplicando regras de atualização.

usar um estado local se existe uma necessidade real de edição temporária, 
como um formulário com botão Cancelar que não deve alterar os dados oficiais antes da confirmação.
-->
*/























//TRATAMENTO DE EXCEÇÕES:
//Em um projeto Vue 3, é interessante arquitetura de tratamento de erros centralizada, 
//mas com responsabilidades distribuídas entre as camadas da aplicação.
//O principal cuidado é não deixar que cada componente Vue implemente seu próprio tratamento de erros de maneira isolada.

//Em aplicações maiores, isso acaba gerando:
//Vários try/catch repetidos.
//Mensagens de erro inconsistentes.
//Dificuldade para identificar a origem dos problemas.
//Componentes acoplados à implementação da API.
//Erros silenciosos ou não tratados.

//Minha recomendação é combinar Vue 3 + Composition API + serviços HTTP + classes de erro + tratamento global.

//organizaria o tratamento de erros desta forma:
//Vue Components: Views, Components e Composables
//Application Services: Casos de uso e regras de aplicação
//API Layer: Axios, interceptors e normalização de erros
//Backend / External APIs
//Error Management: AppError, ErrorHandler, Logger, Monitoring

//A ideia é que cada camada saiba lidar somente com os erros pelos quais é responsável.
//exemplo de estrutura:
/*
src/
│
├── core/
│   ├── errors/
│   │   ├── AppError.ts
│   │   ├── ApiError.ts
│   │   ├── ValidationError.ts
│   │   ├── AuthenticationError.ts
│   │   └── ErrorHandler.ts
│   │
│   ├── http/
│   │   ├── api.ts
│   │   └── interceptors.ts
│   │
│   └── logger/
│       └── logger.ts
│
├── modules/
│   ├── users/
│   │   ├── components/
│   │   ├── composables/
│   │   ├── services/
│   │   ├── stores/
│   │   ├── views/
│   │   └── errors/
│   │
│   └── products/
│       ├── components/
│       ├── composables/
│       ├── services/
│       ├── stores/
│       └── views/
│
├── shared/
│   ├── components/
│   ├── composables/
│   └── utils/
│
├── router/
├── App.vue
└── main.ts

Observe que existe uma separação entre:
core/errors: erros e infraestrutura compartilhados.
modules: erros específicos de cada domínio.
core/http: comunicação com APIs.
core/logger: registro e monitoramento.
*/

//classe default de erro:
export class AppError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly details?: unknown,
    options?: ErrorOptions
  ) {
    super(message, options);

    this.name = new.target.name;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}
//Agora podemos criar erros especializados.
import { AppError } from './AppError';
export class ApiError extends AppError {
  constructor(
    message: string,
    public readonly statusCode: number,
    code = 'API_ERROR',
    details?: unknown
  ) {
    super(message, code, details);
  }
}

import { AppError } from './AppError';
export class ValidationError extends AppError {
  constructor(
    message: string,
    public readonly fields?: Record<string, string[]>
  ) {
    super(message, 'VALIDATION_ERROR');
  }
}

import { AppError } from './AppError';
export class AuthenticationError extends AppError {
  constructor(message = 'Sessão expirada') {
    super(message, 'AUTHENTICATION_ERROR');
  }
}
//Com isso, podemos identificar o tipo de erro sem depender exclusivamente da mensagem.


//Centralizando a comunicação HTTP
//Se estiver utilizando Axios, eu criaria uma instância única.
//core/http/api.ts

import axios from 'axios';
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json'
  }
});

//Agora podemos configurar interceptors.
//core/http/interceptors.ts

import { api } from './api';
import { ApiError } from '../errors/ApiError';
api.interceptors.response.use(
  response => response,
  error => {
    if (!error.response) {
      return Promise.reject(
        new ApiError(
          'Não foi possível conectar ao servidor',
          0,
          'NETWORK_ERROR'
        )
      );
    }
    const { status, data } = error.response;
    return Promise.reject(
      new ApiError(
        data?.message || 'Erro na comunicação com servidor',
        status,
        data?.code || 'API_ERROR',
        data?.errors
      )
    );
  }
);

//Agora qualquer serviço que utilizar api receberá erros padronizados.
//Uma observação: o interceptor não deve exibir notificações automaticamente para todo erro. 
//Ele deve normalizar os erros, deixando a decisão de apresentação para a camada apropriada.


//Criando um ErrorHandler centralizado
//Aqui está uma das partes mais interessantes da arquitetura.
//core/errors/ErrorHandler.ts
import { AppError } from './AppError';
import { ApiError } from './ApiError';
import { logger } from '../logger/logger';

export class ErrorHandler {
  static handle(error: unknown): string {
    if (error instanceof AppError) {
      logger.warn(error.message, {
        code: error.code,
        details: error.details
      });

      return error.message;
    }
    if (error instanceof Error) {
      logger.error(error.message, {
        stack: error.stack
      });
      return 'Ocorreu um erro inesperado.';
    }
    logger.error('Erro desconhecido', { error });
    return 'Ocorreu um erro inesperado.';
  }
}

//Uma ressalva: não exponha automaticamente error.message ao usuário em todos os erros de aplicação. 
//Em produção, prefira mensagens públicas controladas por código de erro, mantendo detalhes técnicos apenas nos logs.




//Criando um composable para tratamento de erros
//Aqui entra um recurso muito interessante do Vue 3: os composables.
//usar um composable reutilizável para operações assíncronas.
//shared/composables/useAsync.ts
import { ref } from 'vue';
import { ErrorHandler } from '@/core/errors/ErrorHandler';
interface ExecuteOptions {
  rethrow?: boolean;
}
export function useAsync() {
  const loading = ref(false);
  const error = ref<string | null>(null);
  async function execute<T>(callback: () => Promise<T>, options: ExecuteOptions = {}): Promise<T | null> {
    loading.value = true;
    error.value = null;
    try {
      return await callback();
    } catch (err) {
      error.value = ErrorHandler.handle(err);
	  if (options.rethrow) {
        throw err;//propaga o erro pra ficar acessível pra quem chamou
      }
      return null; //erro não é propagado.. poderia propagar com throw error pra ficar acessível pra quem chamou
    } finally {
      loading.value = false;
    }
  }
  return {
    loading,
    error,
    execute
  };
}
//Agora podemos utilizar em qualquer componente.
//UserView.vue
<script setup lang="ts">
import { useAsync } from '@/shared/composables/useAsync';
import { userService } from '../services/userService';

const {
  loading,
  error,
  execute
} = useAsync();

async function loadUsers() {
  const users = await execute(
    () => userService.find(id)
  );
  if (!users) return;
  console.log(users);
}
</script>

<template>
  <div>
    <button
      :disabled="loading"
      @click="loadUsers"
    >
      Buscar usuários
    </button>

    <p v-if="loading">
      Carregando...
    </p>

	//alert de erro por exemplo
    <p v-if="error">
      {{ error }}
    </p>
  </div>
</template>

//Uma vantagem desse padrão é padronizar loading e error sem repetir a mesma implementação em dezenas de componentes.
//Importante: esse composable é adequado para operações em que você deseja transformar a falha em estado de interface. 
//Para operações que precisam propagar o erro, como fluxos de autenticação ou transações compostas, mantenha a possibilidade de relançá-lo ou utilize outro padrão.


//Tratamento global de erros do Vue
//Além do tratamento nas operações HTTP, o Vue possui mecanismos próprios.
//app.config.errorHandler:
//Captura erros não tratados durante a execução de componentes e outras operações gerenciadas pelo Vue.
//No main.ts:
import { createApp } from 'vue';
import App from './App.vue';
import { ErrorHandler } from '@/core/errors/ErrorHandler';
const app = createApp(App);
app.config.errorHandler = (error, instance, info) => {
  ErrorHandler.handle(error);
  console.error('Vue error context:', info);
};
app.mount('#app');


//onErrorCaptured:
//Permite capturar erros na árvore de componentes, criando limites locais de tratamento.
<script setup lang="ts">
import { onErrorCaptured, ref } from 'vue';

const hasError = ref(false);

onErrorCaptured((error) => {
  hasError.value = true;
  console.error(error);
  return false;
});
</script>

<template>
  <div v-if="hasError">
    Não foi possível carregar este componente.
  </div>
  <slot v-else />
</template>
//Isso é especialmente útil para componentes complexos, dashboards e widgets independentes.
//Atenção: nenhum desses mecanismos substitui o tratamento explícito de rejeições de Promises. 
//Operações assíncronas devem continuar tendo tratamento próprio.


//mapeando erros para mensagens genéricas para exibir ao usuário:
//errors/errorMessages.ts
export const errorMessages: Record<string, string> = {
  NETWORK_ERROR: 'Não foi possível conectar ao servidor.',
  VALIDATION_ERROR: 'Verifique os dados informados.',
  UNAUTHORIZED: 'Sua sessão expirou. Faça login novamente.',
  FORBIDDEN: 'Você não tem permissão para realizar esta ação.',
  NOT_FOUND: 'O recurso solicitado não foi encontrado.',
  CONFLICT: 'Não foi possível concluir a operação devido a um conflito.',
  INTERNAL_ERROR: 'Ocorreu um erro interno. Tente novamente.'
};

// no errorHandler:
import { errorMessages } from './errorMessages';
import { AppError } from './AppError';

export class ErrorHandler {
  static handle(error: unknown): string {
    if (error instanceof AppError) {
      return errorMessages[error.code]
        ?? errorMessages.INTERNAL_ERROR;
    }
    return errorMessages.INTERNAL_ERROR;
  }
}


//OBS: O Vue não garante que qualquer Promise criada em qualquer lugar da aplicação será automaticamente capturada pelo app.config.errorHandler.
//por isso deve usar await e try catch


//no useasync, em vez de retornar null em caso de erro, poderia ser:
type Result<T> =
  | { success: true; data: T }
  | { success: false; error: unknown };
async function execute<T>(
  callback: () => Promise<T>
): Promise<Result<T>> {
  loading.value = true;
  error.value = null;

  try {
    const data = await callback();

    return {
      success: true,
      data
    };

  } catch (err) {

    error.value = ErrorHandler.handle(err);

    return {
      success: false,
      error: err
    };

  } finally {
    loading.value = false;
  }
}















//PERGUNTAS:
//1. Quando extrair uma lógica para um Composable? 
// Quando ela precisa ser reutilizada ou merece ficar separada da responsabilidade visual do componente.


//2. Quando utilizar Pinia? 
// Quando o estado precisa ser compartilhado entre diferentes áreas da aplicação.


//3. Como organizar os contratos TypeScript? 
// Quando dados são compartilhados entre componentes, Services, Stores e APIs, eles precisam ter tipos claros e consistentes.




//Se eu passar uma propriedade reativa para um método de outro arquivo .ts e eu alterar essa variável/propriedade lá, o que vai acontecer?
//A resposta depende de como você passa a propriedade.
//Vamos analisar quatro situações.
//Passando um ref() diretamente
//Imagine que você tenha um componente:
{/* <script setup lang="ts">
import { ref } from 'vue'
import { incrementar } from '@/utils/contador'

const quantidade = ref(10)

function executar() {
  incrementar(quantidade)
}
</script>

<template>
  <p>Quantidade: {{ quantidade }}</p>

  <button @click="executar">
    Incrementar
  </button>
</template> */}

//Agora, em outro arquivo:
//utils/contador.ts
import type { Ref } from 'vue'

export function incrementar(quantidade: Ref<number>): void {
  quantidade.value++
}

//O que acontecerá? O valor original será alterado!
//Quando você passa quantidade, está passando o próprio objeto Ref, e não apenas seu valor.
//Consequentemente, quando o método executa:
//quantidade.value++
//Ele está modificando o mesmo ref que pertence ao componente.

//O arquivo .ts não precisa ser um Composable para isso funcionar.
//Uma função TypeScript comum consegue modificar um ref perfeitamente.
//O Vue continua acompanhando a alteração porque ela foi realizada através do próprio objeto reativo. 






//Passando somente o valor do ref:
//Agora observe a diferença:

//No componente:
const quantidade = ref(10)
incrementar(quantidade.value)

//Arquivo contador.ts:
export function incrementar(quantidade: number): void {
  quantidade++
}
//O que acontece?
//A função recebe apenas o número 10.
//Ela não recebe o objeto Ref.
//Portanto, quando executar:
//quantidade++

//Estará alterando somente a variável local da função.
//O valor original do componente continuará sendo 10.
//Esse detalhe é muito importante!

//Comparação:
incrementar(quantidade)
//A função recebe o objeto reativo.

incrementar(quantidade.value)
//A função recebe o valor atual, naquele momento.
//Essa diferença é fundamental para entender a comunicação entre arquivos.






//Passando um objeto reactive()
//Agora imagine que você tenha um formulário:
const formulario = reactive({
  nome: 'joao',
  email: 'joao@email.com'
})

//Você possui outro arquivo: utils/formulario.ts
interface Formulario {
  nome: string
  email: string
}
export function limparFormulario(formulario: Formulario): void {
  formulario.nome = ''
  formulario.email = ''
}
//No componente:
limparFormulario(formulario)
//O que acontece?
//Os dados originais serão modificados.
//Isso acontece porque você está passando o próprio objeto reativo, que é um Proxy do Vue.
//A função recebe uma referência para o mesmo objeto.

//Quando executa:
formulario.nome = ''
//Está modificando diretamente a propriedade do objeto reativo original.
//Consequentemente, o Vue detectará a alteração e atualizará os componentes que dependem daquela propriedade





//Mas e se eu passar somente uma propriedade do reactive?
//Aqui existe uma diferença muito importante.

//Imagine:
const formulario = reactive({
  nome: 'joao',
  email: 'joao@email.com'
})

//Agora faça:
alterarNome(formulario.nome)
//E no outro arquivo:
export function alterarNome(nome: string): void {
  nome = 'João'
}
//O formulário original continuará com:
{
  nome: 'joao',
  email: 'joao@email.com'
}

//Por quê
//Porque formulario.nome é uma string, e você passou o valor dela para a função.
//A função recebeu uma variável local.
//Para preservar o vínculo com o objeto original, existem duas alternativas.

//Alternativa A: passar o objeto inteiro
alterarNome(formulario)
export function alterarNome(formulario: { nome: string }): void {
  formulario.nome = 'João'
}

//Alternativa B: passar uma referência para a propriedade
import { toRef } from 'vue'
alterarNome(toRef(formulario, 'nome'))

//No outro arquivo:
import type { Ref } from 'vue'
export function alterarNome(nome: Ref<string>): void {
  nome.value = 'João'
}

//As duas alternativas permitem modificar o dado original.
//A segunda é particularmente útil quando você quer trabalhar somente com uma propriedade do objeto.
//O toRef() cria uma referência vinculada à propriedade original, mantendo a conexão reativa







//E se eu tentar substituir o objeto inteiro dentro da função?
//Existe mais um detalhe que vale a pena entender.
//Imagine:
const formulario = reactive({
  nome: 'joao'
})
//Você chama:
substituirFormulario(formulario)

//No outro arquivo:
export function substituirFormulario(formulario: { nome: string }) {
  formulario = {
    nome: 'maria'
  }
}
//O objeto original continuará contendo joao.
//Isso acontece porque você apenas modificou a variável local chamada formulario, fazendo com que ela passe a apontar para outro objeto.
//Se quiser substituir os dados do objeto original, faça:
Object.assign(formulario, {
  nome: 'João'
})

//Assim, você modifica as propriedades do Proxy original.
//A regra é:
//- Modificar propriedades do objeto recebido: altera o objeto original.
//- Reatribuir o parâmetro: altera somente a variável local da função.
















//posso criar um arquivo .ts comum com algumas funções que recebem propriedades reativas? Como isso funciona?
//Sim, perfeitamente!
//Na verdade, essa é uma prática muito interessante para organizar sistemas grandes.
//Você não precisa transformar tudo em Composable.
//Existem situações em que um arquivo .ts comum é até mais apropriado.

//Vamos entender.
//Criando um arquivo comum de funções
//Imagine que você tenha um formulário:
const formulario = reactive({
  nome: '',
  cpf: '',
  email: ''
})

//Você deseja separar as operações de validação em outro arquivo.
//Crie:
// src/
// └── utils/
//     └── validacaoFormulario.ts

//validacaoFormulario.ts:
interface Formulario {
  nome: string
  cpf: string
  email: string
}

/**
 * Verifica se todos os campos obrigatórios
 * do formulário foram preenchidos.
 */
export function formularioValido(formulario: Formulario): boolean {
  return (
    formulario.nome.trim() !== '' &&
    formulario.cpf.trim() !== '' &&
    formulario.email.trim() !== ''
  )
}

/**
 * Limpa os campos do formulário.
 */
export function limparFormulario(formulario: Formulario): void {
  formulario.nome = ''
  formulario.cpf = ''
  formulario.email = ''
}

/**
 * Converte o nome para letras maiúsculas.
 */
export function formatarNome(formulario: Formulario): void {
  formulario.nome = formulario.nome.toUpperCase()
}

//Agora, no componente Vue:
{/* <script setup lang="ts">
import { reactive } from 'vue'

import {
  formularioValido,
  limparFormulario,
  formatarNome
} from '@/utils/validacaoFormulario'

const formulario = reactive({
  nome: '',
  cpf: '',
  email: ''
})

function salvar() {

  if (!formularioValido(formulario)) {
    return
  }

  console.log('Formulário válido')

}

</script>

<template>

  <input v-model="formulario.nome">

  <input v-model="formulario.cpf">

  <input v-model="formulario.email">

  <button @click="formatarNome(formulario)">
    Formatar nome
  </button>

  <button @click="limparFormulario(formulario)">
    Limpar
  </button>

  <button
    :disabled="!formularioValido(formulario)"
    @click="salvar"
  >
    Salvar
  </button>

</template> */}


//Perceba como separamos as responsabilidades.
//O componente controla a interface, enquanto o arquivo .ts concentra funções relacionadas ao formulário.
//Não precisamos criar um Composable para isso.

//Uma função comum também pode participar da reatividade!
//Esse é um detalhe que muitos desenvolvedores iniciantes acabam não percebendo.

//Imagine a seguinte função:
//utils/formatador.ts
export function formatarNome(nome: string): string {
  return nome.toUpperCase()
}

//No componente:
const formulario = reactive({
  nome: 'maria'
})
const nomeFormatado = computed(() => {
  return formatarNome(formulario.nome)
})

//Agora, quando você modificar:
formulario.nome = 'João'
//O nomeFormatado será atualizado automaticamente.
//Por quê?
//Porque a função computed() está observando as dependências reativas utilizadas durante sua execução.
//Ao executar:
//formulario.nome

//O Vue identifica que essa propriedade é uma dependência do computed.
//A função formatarNome() não precisa conhecer Vue, não precisa importar ref, reactive ou computed.
//Ela é uma função TypeScript comum.
//Essa é uma característica muito poderosa: a reatividade pode ser preservada mesmo quando você utiliza funções que não conhecem o Vue.

//Quando usar arquivo .ts comum e quando usar Composable?
//Essa é a decisão mais importante da sua terceira pergunta.

//Considere os seguintes exemplos:
//Situação                                      Arquivo recomendado
//Formatar CPF                                  .ts comum
//Calcular idade                                .ts comum
//Validar campos                                .ts comum
//Converter dados para DTO                      .ts comum
//Limpar um formulário recebido por parâmetro	  .ts comum
//Controlar estado de carregamento reutilizável	Composable
//Criar lógica reativa de paginação	            Composable
//Observar mudanças com watch	                  Geralmente Composable
//Controlar listeners e ciclo de vida	          Composable
//Compartilhar estado entre páginas	            Pinia

//A diferença não está na extensão do arquivo.
//Tanto um utilitário quanto um Composable podem ser arquivos .ts.
//A diferença está na responsabilidade e nos recursos utilizados.

//Exemplo de arquivo comum
// utils/formatador.ts
export function formatarCPF(cpf: string): string {
  return cpf.replace(
    /(\d{3})(\d{3})(\d{3})(\d{2})/,
    '$1.$2.$3-$4'
  )
}
//Não possui estado, não observa alterações e não precisa do ciclo de vida do Vue.
//É uma função utilitária.


//Exemplo de Composable
// composables/useContador.ts
import { ref, computed } from 'vue'
export function useContador() {
  const quantidade = ref(0)
  const quantidadeDobrada = computed(() => {
    return quantidade.value * 2
  })
  function incrementar() {
    quantidade.value++
  }
  return {
    quantidade,
    quantidadeDobrada,
    incrementar
  }
}
//Aqui estamos utilizando a Composition API para encapsular estado reativo e lógica.
//Isso caracteriza um Composable.
//A própria documentação oficial diferencia funções utilitárias sem estado de Composables que encapsulam lógica com estado.


//Um padrão ainda mais interessante: funções que recebem Ref ou valor comum
//Imagine que você queira criar uma função reutilizável que aceite tanto um valor normal quanto um ref.
//Você pode fazer isso utilizando MaybeRefOrGetter e toValue, recursos disponíveis no Vue 3.3 ou superior.
//exemplo:
// utils/formatador.ts
import { toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
export function formatarTexto(texto: MaybeRefOrGetter<string>): string {
  return toValue(texto).toUpperCase()
}
//Utilização:
const nome = ref('maria')
const primeiro = formatarTexto('João')
const segundo = formatarTexto(nome)
const terceiro = formatarTexto(() => nome.value)

//Os três formatos são aceitos.
//Entretanto, existe uma diferença importante: essa função apenas obtém o valor atual e retorna o resultado. Ela não fica observando alterações.
//Por exemplo:
const resultado = formatarTexto(nome)
//Se nome mudar depois, resultado não será atualizado automaticamente.

//Para isso, você precisaria utilizar computed ou watch.
//Exemplo:
const resultado = computed(() => {
  return formatarTexto(nome)
})
//Agora o resultado acompanha as mudanças de nome.
//A documentação do Vue explica justamente essa possibilidade de receber valores comuns, refs ou getters com MaybeRefOrGetter e toValue(). 
























//DESESTRUTURAÇÃO EM OBJETOS REACTIVE
//Desestruturar objetos reativos no Vue 3 geralmente quebra a reatividade, pois extrai valores primitivos ou cópias desconectadas do Proxy original. 
//Para manter a conexão com o estado reativo, você deve usar utilitários específicos do Vue ou acessar as propriedades diretamente.

//Objetos criados com reactive()
//Ao desestruturar um objeto reactive(), as variáveis extraídas tornam-se valores estáticos e deixam de atualizar o template ou reagir a mudanças.
//O que evitar: const { nome, idade } = reactive({ nome: 'Ana', idade: 30 })
//Como resolver: Use toRefs() ou toRef() para converter cada propriedade do objeto em uma ref vinculada ao estado original:
import { reactive, toRefs } from 'vue'
const estado = reactive({ nome: 'Ana', idade: 30 })
const { nome, idade } = toRefs(estado) // Mantém a reatividade (.value)



//Propriedades (defineProps)
//As props são passadas como um objeto reativo somente leitura. Desestruturá-las diretamente faz com que o componente ignore atualizações vindas do componente pai.
//Em versões anteriores ao Vue 3.5: Use toRefs(props) ou acesse via props.nomeDaProp.

//A partir do Vue 3.5+: A desestruturação reativa de props (const { titulo } = defineProps(...)) é suportada nativamente pelo compilador, 
//mas exige atenção ao passá-las para funções externas ou composables (onde você deve envolvê-las em uma getter function, como () => titulo)


//Stores do Pinia
//Uma store do Pinia é um objeto envolvido por reactive(). Desestruturar o estado diretamente também remove a reatividade.
//O que evitar: const { usuario, total } = useCarrinhoStore()
//Como resolver: Use storeToRefs() apenas para estados e getters. As actions (funções) devem ser desestruturadas normalmente:
import { storeToRefs } from 'pinia'
import { useCarrinhoStore } from '@/stores/carrinho'

const store = useCarrinhoStore()
const { usuario, total } = storeToRefs(store) // Estados e getters
const { adicionarItem } = store // Actions (funções)



//Composables
//Ao criar ou consumir composables (ex: useMouse()), o padrão recomendado na documentação oficial do Vue.js é retornar um objeto simples contendo refs. EX: return { formulario } //formulario sendo um objeto ref ou reactive
//Por que funciona: Como o retorno é um objeto comum contendo instâncias de ref(), 
//desestruturá-lo (const { x, y } = useMouse()) extrai as próprias refs intactas, preservando a reatividade sem precisar de toRefs().



//Resumo Prático
//Origem do Dado	      Desestruturar direto funciona?	      Solução recomendada
//reactive()          	Não	                                  Envolver com toRefs(obj)
//defineProps()       	Apenas no Vue 3.5+	                  props.prop, toRefs(props) ou Vue 3.5+
//Pinia Store         	Não (para estado/getters)	            storeToRefs(store) para dados; direto para actions
//Composable (ref)	    Sim (se retornar objeto de refs)	    Desestruturar normalmente
