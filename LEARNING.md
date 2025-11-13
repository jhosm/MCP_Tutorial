# 🎓 Guia de Aprendizado - MCP Tutorial

Bem-vindo ao projeto educacional de MCP! Este guia ajudará você a aprender sobre Model Context Protocol.

## 📖 Como Usar Este Projeto

### 1️⃣ Comece Aqui: README.md
- Leia a introdução
- Entenda a estrutura do projeto
- Veja as ferramentas implementadas

### 2️⃣ Entenda a Arquitetura: ARCHITECTURE.md
- Aprenda como MCP funciona
- Entenda o fluxo de comunicação
- Conheça os padrões de implementação

### 3️⃣ Teste na Prática: TESTING.md
- Siga os passos de teste
- Use VS Code ou MCP Inspector
- Execute as ferramentas exemplo

### 4️⃣ Explore o Código: src/
- **index.ts**: Servidor principal com 3 ferramentas básicas
- **advanced-examples.ts**: Exemplos avançados (validação, cache, etc)

## 🎯 Objetivos de Aprendizado

Ao completar este tutorial, você saberá:

- ✅ O que é MCP e como funciona
- ✅ Estrutura básica de um servidor MCP
- ✅ Como registrar ferramentas (tools)
- ✅ Validação com Zod
- ✅ Como compilar e testar
- ✅ Padrões de tratamento de erros
- ✅ Como conectar a VS Code

## 🚀 Roteiros de Aprendizado

### 🟢 Iniciante (1-2 horas)
1. Ler README.md
2. Executar `npm install` e `npm run build`
3. Testar ferramentas com MCP Inspector
4. Explorar o código de `index.ts`

### 🟡 Intermediário (2-4 horas)
1. Ler ARCHITECTURE.md
2. Estudar validação com Zod
3. Entender o fluxo JSON-RPC
4. Integrar com VS Code

### 🔴 Avançado (4+ horas)
1. Implementar nova ferramenta
2. Adicionar validação complexa
3. Criar resources
4. Implementar prompts
5. Adicionar testes automatizados

## 💡 Exercícios Sugeridos

### Exercício 1: Modificar Ferramenta Existente
**Objetivo**: Mudar `add_numbers` para suportar 3 números

```typescript
// Seu código aqui
server.registerTool("add_three", {...});
```

**Dicas**:
- Use `z.object()` com 3 parâmetros
- Modifique a lógica para somar 3 números
- Teste com os novos parâmetros

### Exercício 2: Criar Nova Ferramenta
**Objetivo**: Ferramenta que calcula a área de um círculo

```typescript
// Implementar:
// - Parâmetro: raio (number)
// - Validação: raio > 0
// - Retorno: área formatada
```

**Dicas**:
- Use `Math.PI` e `Math.pow()`
- Valide que raio é positivo
- Formate o resultado com 2 casas decimais

### Exercício 3: Tratamento de Erros
**Objetivo**: Adicionar melhor tratamento de erros

```typescript
// Implementar tratamento para:
// - Valores inválidos
// - Operações impossíveis
// - Limites de sistema
```

**Dicas**:
- Use try/catch
- Retorne mensagens de erro claras
- Log dos erros para debugging

### Exercício 4: Adicionar Resource
**Objetivo**: Implementar um resource que lê um arquivo

```typescript
// Implementar:
// - URI: file:///path/to/file
// - Ler conteúdo do arquivo
// - Retornar com MIME type correto
```

## 📚 Materiais de Referência

### Documentação Oficial
- [MCP Docs](https://modelcontextprotocol.io)
- [TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)
- [Exemplos Oficiais](https://github.com/modelcontextprotocol/servers)

### Ferramentas
- [MCP Inspector](https://modelcontextprotocol.io/docs/tools/inspector)
- [VS Code](https://code.visualstudio.com)
- [Zod Validation](https://zod.dev)

### Conceitos Relacionados
- JSON-RPC 2.0
- TypeScript
- Node.js
- Protocolos de Comunicação

## 🐛 Troubleshooting Comum

### "Servidor não aparece no VS Code"
**Solução**:
1. Verifique caminho em `.vscode/mcp.json`
2. Execute `npm run build`
3. Reinicie VS Code

### "Erro ao compilar TypeScript"
**Solução**:
1. Delete `node_modules` e `build`
2. Execute `npm install` novamente
3. Execute `npm run build`

### "Ferramenta não responde"
**Solução**:
1. Verifique logs no MCP Inspector
2. Procure erros de validação Zod
3. Verifique implementação da ferramenta

## 📊 Progresso

Use esta checklist para acompanhar seu progresso:

- [ ] Leu README.md
- [ ] Instalou dependências
- [ ] Compilou o projeto
- [ ] Testou com MCP Inspector
- [ ] Entendeu ARCHITECTURE.md
- [ ] Configurou VS Code
- [ ] Leu código de index.ts
- [ ] Completou Exercício 1
- [ ] Completou Exercício 2
- [ ] Completou Exercício 3
- [ ] Completou Exercício 4
- [ ] Criou seu próprio servidor

## 🎓 Certificado de Conclusão

Quando completar todos os exercícios:

```
╔════════════════════════════════════════╗
║   CERTIFICADO DE CONCLUSÃO MCP         ║
║                                        ║
║   Parabéns! Você aprendeu:            ║
║   ✅ Estrutura de servidor MCP        ║
║   ✅ Implementação de ferramentas     ║
║   ✅ Validação de dados               ║
║   ✅ Integração com VS Code           ║
║                                        ║
║   Próximo passo: Crie seu próprio     ║
║   servidor MCP e compartilhe!         ║
╚════════════════════════════════════════╝
```

## 🤝 Próximas Etapas

1. **Criar Servidor Personalizado**
   - Implemente um caso de uso real
   - Integre com API externa
   - Publique no GitHub

2. **Contribuir para MCP**
   - Crie ferramentas úteis
   - Compartilhe com comunidade
   - Abra pull requests

3. **Explorar Recursos Avançados**
   - Implementar OAuth
   - Criar Resources dinâmicos
   - Adicionar Prompts inteligentes

## ❓ Perguntas Frequentes

**P: Quanto tempo leva para aprender?**
R: 1-2 horas para básico, 4+ horas para avançado.

**P: Preciso saber TypeScript?**
R: Conhecimento básico é suficiente. O código é bem comentado.

**P: Posso usar em produção?**
R: Sim, após adicionar autenticação e testes.

**P: Como contribuir melhorias?**
R: Abra uma issue ou pull request no repositório.

## 📞 Suporte

Se tiver dúvidas:
1. Consulte a documentação oficial
2. Revise exemplos no código
3. Use MCP Inspector para debug
4. Procure na comunidade MCP

---

**Boa sorte em sua jornada de aprendizado! 🚀**
