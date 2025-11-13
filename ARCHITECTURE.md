# Arquitetura e Estrutura - MCP Tutorial

## 📐 Visão Geral da Arquitetura MCP

Um servidor MCP funciona como um provedor de serviços que expõe suas capacidades (ferramentas, recursos, prompts) para clientes MCP (como Claude, VS Code, ou aplicações personalizadas).

```
┌─────────────────────────┐
│   Aplicação Cliente     │
│   (VS Code, Claude)     │
└────────────┬────────────┘
             │
             │ JSON-RPC 2.0
             │ (via STDIO, HTTP, SSE)
             │
┌────────────▼────────────┐
│   Servidor MCP          │
│   (Seu Código)          │
│                         │
│  ┌─────────────────┐    │
│  │  Ferramentas   │    │
│  │  (Tools)       │    │
│  └─────────────────┘    │
│  ┌─────────────────┐    │
│  │  Recursos      │    │
│  │  (Resources)   │    │
│  └─────────────────┘    │
│  ┌─────────────────┐    │
│  │  Prompts       │    │
│  └─────────────────┘    │
└─────────────────────────┘
```

## 📁 Estrutura de Diretórios

```
MCP_Tutorial/
│
├── src/
│   ├── index.ts              # Servidor principal
│   └── advanced-examples.ts  # Exemplos avançados (opcional)
│
├── build/                    # Código compilado (gerado)
│   └── index.js
│
├── examples/
│   └── client.ts            # Exemplo de cliente
│
├── .vscode/
│   └── mcp.json            # Configuração para VS Code
│
├── package.json            # Dependências e scripts
├── tsconfig.json          # Configuração TypeScript
├── README.md              # Documentação principal
├── TESTING.md             # Guia de testes
└── ARCHITECTURE.md        # Este arquivo
```

## 🔌 Componentes Principais

### 1. **Servidor MCP** (`McpServer`)

O servidor é responsável por:
- Gerenciar a conexão com clientes
- Registrar ferramentas disponíveis
- Processar solicitações de ferramentas
- Fornecer recursos e prompts

```typescript
const server = new McpServer({
  name: "mcp-tutorial-server",
  version: "1.0.0"
});
```

### 2. **Transporte** (`StdioServerTransport`)

Define como o servidor se comunica:
- **STDIO**: Entrada/saída padrão (recomendado para testes)
- **HTTP**: Servidor HTTP (para deployment)
- **SSE**: Server-Sent Events (para conexões streaming)

```typescript
const transport = new StdioServerTransport();
await server.connect(transport);
```

### 3. **Ferramentas** (Tools)

São funções que o cliente pode invocar:

```typescript
server.registerTool(
  "tool_name",
  {
    title: "Título da Ferramenta",
    description: "Descrição",
    inputSchema: z.object({...})
  },
  async (params) => {
    // Implementação
  }
);
```

## 🔄 Fluxo de Comunicação

### 1. Inicialização
```
Cliente → Servidor: {"method": "initialize", ...}
Servidor → Cliente: {"result": {"capabilities": {...}}}
```

### 2. Descoberta de Ferramentas
```
Cliente → Servidor: {"method": "tools/list"}
Servidor → Cliente: {"result": {"tools": [...]}}
```

### 3. Execução de Ferramenta
```
Cliente → Servidor: {"method": "tools/call", "params": {"name": "...", "arguments": {...}}}
Servidor → Cliente: {"result": {"content": [...]}}
```

## 🛠️ Ciclo de Desenvolvimento

### 1. Desenvolvimento
```bash
npm run build      # Compilar TypeScript
npm start         # Iniciar servidor
```

### 2. Teste
```bash
# Opção 1: VS Code
code .

# Opção 2: Inspector
npx @modelcontextprotocol/inspector node build/index.js
```

### 3. Deployment
```bash
# Build otimizado
npm run build

# Copiar para produção
cp -r build/ /production/path/
```

## 📋 Padrões de Implementação

### Padrão 1: Ferramenta Simples
```typescript
server.registerTool(
  "simple_tool",
  { ... },
  async (params) => ({
    content: [{ type: "text", text: "Resultado" }]
  })
);
```

### Padrão 2: Ferramenta com Validação
```typescript
server.registerTool(
  "validated_tool",
  {
    inputSchema: z.object({
      name: z.string().min(1)
    })
  },
  async (params) => {
    // Zod validação acontece automaticamente
  }
);
```

### Padrão 3: Ferramenta com Tratamento de Erros
```typescript
server.registerTool(
  "safe_tool",
  { ... },
  async (params) => {
    try {
      return { content: [{ type: "text", text: "OK" }] };
    } catch (error) {
      return { content: [{ type: "text", text: `Erro: ${error}` }] };
    }
  }
);
```

## 🔐 Segurança

### Princípios Importantes

1. **Validação de Entrada**
   - Sempre validar parâmetros com Zod
   - Rejeitar dados inesperados

2. **Isolamento**
   - Cada ferramenta deve ser independente
   - Não compartilhar estado global sem motivo

3. **Autenticação** (quando necessário)
   - Usar OAuth 2.1 para servidores HTTP
   - Verificar origem das requisições

4. **Rate Limiting**
   - Implementar quando necessário
   - Proteger contra abuso

## 📚 Conceitos Avançados

### Recursos (Resources)
Dados passivos que o cliente pode ler:
```typescript
server.registerResource(
  "file://path/to/file",
  { ... },
  async () => ({ contents: [...] })
);
```

### Prompts
Templates de instruções para o modelo:
```typescript
server.registerPrompt(
  "prompt_name",
  { ... },
  async (params) => ({
    messages: [{ role: "user", content: "..." }]
  })
);
```

### Logging e Debug
```typescript
// Usar stderr para logging (stdout é reservado)
console.error("Log message");
```

## 🚀 Performance

### Otimizações

1. **Compilar TypeScript para JavaScript**
   - Melhor performance em produção
   - Reduz tamanho do bundle

2. **Cache de Resultados**
   - Armazenar resultados frequentes
   - Evitar computações repetidas

3. **Processamento Assíncrono**
   - Usar async/await
   - Não bloquear thread principal

4. **Monitoramento**
   - Rastrear tempo de execução
   - Identificar gargalos

## 🔗 Integração

### Com VS Code
```json
{
  "mcpServers": {
    "tutorial": {
      "command": "node",
      "args": ["/path/to/build/index.js"]
    }
  }
}
```

### Com Claude Desktop
```json
{
  "mcpServers": {
    "tutorial": {
      "command": "node",
      "args": ["/path/to/build/index.js"]
    }
  }
}
```

### Com Aplicações Personalizadas
```typescript
const client = new Client(...);
const transport = new StdioClientTransport({...});
await client.connect(transport);
```

## 📖 Referências

- [Documentação MCP Oficial](https://modelcontextprotocol.io)
- [SDK TypeScript](https://github.com/modelcontextprotocol/typescript-sdk)
- [JSON-RPC 2.0](https://www.jsonrpc.org/specification)
- [Zod Validation](https://zod.dev)

## 🎓 Próximos Passos

1. **Explore a API Completa**
   - Leia documentação do SDK
   - Experimente com diferentes padrões

2. **Crie Suas Próprias Ferramentas**
   - Implemente casos de uso reais
   - Integre com APIs externas

3. **Publique Seu Servidor**
   - Coloque no GitHub
   - Publique no npm

4. **Contribua para MCP**
   - Crie ferramentas úteis
   - Compartilhe com comunidade
