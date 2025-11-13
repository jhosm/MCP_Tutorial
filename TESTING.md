# Guia de Teste - MCP Tutorial Server

Este guia explica como testar o servidor MCP que acabou de ser criado.

## 🧪 Opção 1: Testar via VS Code (Recomendado)

### Pré-requisitos
- VS Code instalado
- Extensão GitHub Copilot instalada

### Passos

1. **Abrir o workspace**
   ```bash
   code /Users/joaomiranda/dev/MCP_Tutorial
   ```

2. **Verificar configuração**
   - Verifique se `.vscode/mcp.json` contém o caminho correto para seu servidor

3. **Certificar que o servidor está compilado**
   ```bash
   npm run build
   ```

4. **Usar o MCP no VS Code**
   - Abra o Chat do Copilot
   - Clique no ícone de "Pesquisa e Ferramentas" (próximo ao input)
   - Você deve ver "mcp-tutorial-server" com as ferramentas disponíveis
   - Selecione as ferramentas que deseja usar

## 🧪 Opção 2: Testar com MCP Inspector

O MCP Inspector é uma ferramenta para debugar e testar servidores MCP.

### Instalação (primeira vez)

```bash
npx @modelcontextprotocol/inspector node /Users/joaomiranda/dev/MCP_Tutorial/build/index.js
```

Isso abrirá uma interface web em `http://localhost:5173` onde você pode:
- Listar ferramentas disponíveis
- Executar ferramentas com diferentes parâmetros
- Ver os resultados e mensagens de erro

## 🧪 Opção 3: Teste Manual via Terminal

### Pré-requisitos
```bash
# Instalar dependências de desenvolvimento
npm install --save-dev @modelcontextprotocol/sdk
```

### Script de Teste
```bash
# Compilar
npm run build

# Pode testar chamando manualmente via stdio se conhecer JSON-RPC
```

## ✅ Testes a Fazer

### Teste 1: Adição de Números
- **Ferramenta**: `add_numbers`
- **Parâmetros**: `{"a": 15, "b": 10}`
- **Resultado esperado**: Deve retornar "15 + 10 = 25"

### Teste 2: Informações do Sistema
- **Ferramenta**: `get_system_info`
- **Parâmetros**: (nenhum) `{}`
- **Resultado esperado**: JSON com informações do sistema

### Teste 3: Converter para Maiúsculas
- **Ferramenta**: `process_text`
- **Parâmetros**: `{"text": "olá mundo", "operation": "uppercase"}`
- **Resultado esperado**: "OLÁL MUNDO"

### Teste 4: Contar Palavras
- **Ferramenta**: `process_text`
- **Parâmetros**: `{"text": "Uma duas três quatro", "operation": "word_count"}`
- **Resultado esperado**: "O texto contém 4 palavra(s)"

### Teste 5: Erro de Validação
- **Ferramenta**: `add_numbers`
- **Parâmetros**: `{"a": "texto", "b": 10}`
- **Resultado esperado**: Erro de validação (tipos incorretos)

## 🐛 Troubleshooting

### Problema: "Servidor não aparece no VS Code"
- **Solução**: Verifique se `.vscode/mcp.json` tem o caminho absoluto correto
- **Solução**: Verifique se o arquivo foi compilado com `npm run build`
- **Solução**: Reinicie o VS Code completamente

### Problema: "Erro ao compilar"
- **Solução**: Certifique-se de ter executado `npm install`
- **Solução**: Limpe e recrie: `rm -rf node_modules build && npm install && npm run build`

### Problema: "Ferramenta não aparece no Inspector"
- **Solução**: Verifique se não há erros na compilação
- **Solução**: Confirme que o servidor inicia sem erros

## 📊 Monitoração

Para ver logs do servidor:

```bash
# Com verbose
MCP_LOG=debug npm start
```

## 🎓 Próximos Passos Educacionais

Depois de testar com sucesso, tente:

1. **Adicionar uma nova ferramenta**
   - Crie uma função que calcula a área de um círculo
   - Registre no servidor com `server.registerTool()`

2. **Modificar uma ferramenta existente**
   - Mude `add_numbers` para aceitar 3 parâmetros
   - Teste a mudança

3. **Explorar Recursos (Resources)**
   - Implemente um resource que lê um arquivo de texto

4. **Explorar Prompts**
   - Crie um template de prompt para usar as ferramentas

## 📚 Referências

- [MCP Inspector Docs](https://modelcontextprotocol.io/docs/tools/inspector)
- [Building Servers](https://modelcontextprotocol.io/docs/develop/build-server)
- [Architecture](https://modelcontextprotocol.io/docs/learn/architecture)
