# MCP Tutorial Server

Um servidor MCP (Model Context Protocol) educacional para aprender sobre como criar servidores MCP com TypeScript e Node.js.

## 🎯 O que é MCP?

Model Context Protocol (MCP) é um protocolo aberto que permite que aplicações de IA (como Claude) se conectem a ferramentas e dados externos de forma padronizada.

## 🚀 Como começar

### Pré-requisitos
- Node.js 16+
- npm ou yarn

### Instalação

```bash
npm install
npm run build
```

### Executar o servidor

```bash
npm start
```

## 📚 Estrutura do Projeto

```
MCP_Tutorial/
├── src/
│   └── index.ts          # Código principal do servidor
├── build/                # Saída compilada (gerada após npm run build)
├── package.json          # Dependências e scripts
├── tsconfig.json        # Configuração TypeScript
└── README.md            # Este arquivo
```

## 🛠️ Ferramentas Implementadas

### 1. **add_numbers**
Uma ferramenta simples que soma dois números.

**Parâmetros:**
- `a` (number): Primeiro número
- `b` (number): Segundo número

**Retorno:** String com o resultado da soma

### 2. **get_system_info**
Retorna informações sobre o sistema onde o servidor está rodando.

**Parâmetros:** Nenhum

**Retorno:** Informações do sistema em JSON

### 3. **process_text**
Processa um texto aplicando diferentes transformações.

**Parâmetros:**
- `text` (string): Texto a processar
- `operation` (enum): Uma das operações:
  - `uppercase`: Converter para maiúsculas
  - `lowercase`: Converter para minúsculas
  - `reverse`: Inverter o texto
  - `word_count`: Contar palavras

**Retorno:** Resultado da operação

## 🔌 Conectar a VS Code

Para usar este servidor com VS Code:

1. Crie um arquivo `.vscode/mcp.json` na sua pasta de trabalho:

```json
{
  "mcpServers": {
    "tutorial": {
      "command": "node",
      "args": ["/absolute/path/to/MCP_Tutorial/build/index.js"]
    }
  }
}
```

2. Reinicie o VS Code e o servidor aparecerá disponível

## 📖 Aprendizando com este Projeto

Este projeto demonstra:

- ✅ Como estruturar um projeto MCP em TypeScript
- ✅ Como registrar ferramentas (tools)
- ✅ Como validar entrada com Zod
- ✅ Como retornar respostas corretamente formatadas
- ✅ Como usar transporte STDIO
- ✅ Como compilar TypeScript para produção

## 🔗 Recursos Úteis

- [Documentação MCP Oficial](https://modelcontextprotocol.io)
- [SDK TypeScript GitHub](https://github.com/modelcontextprotocol/typescript-sdk)
- [Exemplos Oficiais](https://github.com/modelcontextprotocol/servers)

## 📝 Próximos Passos

Para expandir este servidor, você pode:

1. Adicionar mais ferramentas (tools)
2. Implementar Recursos (resources)
3. Adicionar Templates de Prompts (prompts)
4. Implementar autenticação OAuth
5. Criar testes automatizados

## 📄 Licença

MIT

## 👤 Autor

João Miranda - Tutorial MCP
