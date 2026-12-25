//lançando uma exceção: throw new Error("erro"); 

//JavaScript oferece três estruturas fundamentais para trabalhar com exceções.

try {
    // Código que pode gerar uma exceção
    throw new Error("erro");
} catch (error) {
    // Tratamento da exceção
    console.error("Ocorreu um erro:", error.message);

} finally {
    // Executado independentemente do resultado
    console.log("Operação finalizada");
}

//exemplo:
function buscarUsuario(id) {
    try {
        if (!id) {
            throw new Error("ID do usuário é obrigatório");
        }
        return {
            id,
            nome: "João"
        };
    } catch (error) {
        console.error(error.message);
        return null;
    }
}

//nem sempre devemos capturar uma exceção imediatamente. Às vezes, é melhor permitir que ela suba para uma camada superior, 
//que tenha contexto suficiente para tratá-la corretamente.

//JavaScript possui diferentes tipos de erros nativos:
//Error: Erro genérico
//TypeError: Operação incompatível com o tipo
//ReferenceError: Referência inexistente
//SyntaxError: Erro de sintaxe
//RangeError: Valor fora de um intervalo permitido
//URIError: Uso incorreto de funções URI



//Criando exceções personalizadas:
//Em aplicações maiores, utilizar apenas Error pode ser insuficiente.

//Imagine um sistema que possui: Usuários, Produtos, Pedidos, Pagamentos, Autenticação, Integrações externas.
//Cada módulo pode apresentar diferentes categorias de erros.

//Uma boa prática é criar classes de exceções personalizadas.
class AppError extends Error {
    constructor(message, statusCode = 500, code = "INTERNAL_ERROR") {
        super(message);
        this.name = this.constructor.name;
        this.statusCode = statusCode;
        this.code = code;
        Error.captureStackTrace?.(this, this.constructor);
    }
}
//Agora podemos criar erros específicos
class NotFoundError extends AppError {
    constructor(message = "Recurso não encontrado") {
        super(message, 404, "NOT_FOUND");
    }
}
class ValidationError extends AppError {
    constructor(message = "Dados inválidos") {
        super(message, 400, "VALIDATION_ERROR");
    }
}
class UnauthorizedError extends AppError {
    constructor(message = "Não autorizado") {
        super(message, 401, "UNAUTHORIZED");
    }
}
function buscarUsuario(id) {
    const usuario = null;
    if (!usuario) {
        throw new NotFoundError("Usuário não encontrado");
    }
    return usuario;
}
//Agora temos informações estruturadas sobre o erro.
//Isso facilita bastante o tratamento centralizado.



//Exceções em código assíncrono
//Esse é um dos pontos mais importantes em aplicações modernas JavaScript.
//Quando trabalhamos com Promise, async e await, precisamos entender como as exceções se comportam.

//Usando async/await
async function buscarUsuario(id) {
    try {
        const response = await fetch(
            `https://api.exemplo.com/users/${id}`
        );
        //O fetch() não lança automaticamente uma exceção quando recebe respostas HTTP como 404 ou 500.
        // Por isso, precisa verificar response.ok
        if (!response.ok) {
            throw new Error("Falha ao buscar usuário");
        }
        return await response.json();
        //se colocar return response.json() sem await, uma rejeição assíncrona não será capturada pelo catch abaixo, 
        // pois a Promise foi retornada sem ser aguardada.
    } catch (error) {
        console.error("Erro na consulta:", error);
        throw error;
    }
}





//Nunca capture uma exceção sem fazer nada
//Evite:
try {
    await salvarUsuario();
} catch (error) {
    // Ignorando o erro
}
//Isso esconde problemas e dificulta muito a manutenção.

//prefira:
try {
    await salvarUsuario();
} catch (error) {
    logger.error("Falha ao salvar usuário", {
        error: error.message
    });
    throw error;
}
//Se você decidir não propagar o erro, precisa ter uma estratégia clara de recuperação.


//Preserve a causa original do erro
//Imagine que uma consulta ao banco falhou.
//Você pode adicionar contexto sem perder a exceção original:
try {
    await repository.save(usuario);
} catch (error) {
    throw new Error(
        "Não foi possível cadastrar o usuário",
        { cause: error }
    );
}
//A propriedade cause permite preservar a origem do problema.
//Isso é especialmente útil em aplicações com várias camadas.



//Não exponha detalhes internos ao usuário
//Nunca retorne diretamente mensagens internas como:
{
    error: "Connection refused at database.internal:5432"
}
//Isso pode expor detalhes da infraestrutura.
//Prefira separar a mensagem pública dos detalhes técnicos:
{
    error: {
        code: "INTERNAL_ERROR"
        message: "Não foi possível processar sua solicitação"
    }
}
//Os detalhes técnicos devem ficar nos logs internos.



//Registre contexto suficiente
//Um bom log não deve registrar somente a mensagem do erro.
//Registre também informações como:
//Nome da operação.
//Módulo responsável.
//Identificador de correlação da requisição.
//Horário.
//Stack trace.
//Código do erro.
//Identificador do usuário, quando apropriado e permitido.
//Evite registrar senhas, tokens, dados pessoais sensíveis ou informações confidenciais.


//Em uma aplicação bem arquitetada, cada camada deve ter uma responsabilidade clara:
//O Repository conhece os erros de acesso aos dados.
//O Service conhece os erros das regras de negócio.
//O Controller conhece o contexto HTTP.
//O Error Handler centraliza a transformação e a resposta dos erros.
//O Logger registra os detalhes técnicos.
//Isso evita que o tratamento de exceções fique espalhado pelo sistema e torna a aplicação muito mais previsível, testável e fácil de manter.
//tenha um Middleware global de erros

//ferramentas de logging:
//Winston: Biblioteca para gerenciamento de logs no Node.js, com diferentes transportes e níveis de log.
//Pino: Logger estruturado, rápido e bastante utilizado em aplicações Node.js.
//Sentry: Monitoramento de exceções, stack traces, agrupamento de erros e alertas.
//OpenTelemetry: Instrumentação de logs, métricas e traces distribuídos.