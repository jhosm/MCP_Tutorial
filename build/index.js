#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
// Criar instância do servidor MCP
const server = new McpServer({
    name: "mcp-tutorial-server",
    version: "1.0.0"
});
// ========================
// Exemplo 1: Ferramenta simples de matemática
// ========================
server.registerTool("add_numbers", {
    title: "Adicionar Números",
    description: "Adiciona dois números e retorna o resultado",
    inputSchema: z.object({
        a: z.number().describe("Primeiro número"),
        b: z.number().describe("Segundo número")
    })
}, async (params) => {
    const result = params.a + params.b;
    return {
        content: [
            {
                type: "text",
                text: `${params.a} + ${params.b} = ${result}`
            }
        ]
    };
});
// ========================
// Exemplo 2: Ferramenta de informações
// ========================
server.registerTool("get_system_info", {
    title: "Obter Informações do Sistema",
    description: "Retorna informações sobre o sistema onde o servidor está rodando",
    inputSchema: z.object({})
}, async () => {
    const info = {
        platform: process.platform,
        nodeVersion: process.version,
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    };
    return {
        content: [
            {
                type: "text",
                text: `Informações do Sistema:\n${JSON.stringify(info, null, 2)}`
            }
        ]
    };
});
// ========================
// Exemplo 3: Ferramenta de texto com validação
// ========================
server.registerTool("process_text", {
    title: "Processar Texto",
    description: "Processa um texto aplicando transformações",
    inputSchema: z.object({
        text: z.string().describe("O texto a processar"),
        operation: z.enum(["uppercase", "lowercase", "reverse", "word_count"]).describe("Operação a aplicar")
    })
}, async (params) => {
    let result;
    switch (params.operation) {
        case "uppercase":
            result = params.text.toUpperCase();
            break;
        case "lowercase":
            result = params.text.toLowerCase();
            break;
        case "reverse":
            result = params.text.split("").reverse().join("");
            break;
        case "word_count":
            const wordCount = params.text.trim().split(/\s+/).length;
            result = `O texto contém ${wordCount} palavra(s)`;
            break;
        default:
            result = "Operação desconhecida";
    }
    return {
        content: [
            {
                type: "text",
                text: `Operação: ${params.operation}\nResultado: ${result}`
            }
        ]
    };
});
// ========================
// Função principal
// ========================
async function main() {
    const transport = new StdioServerTransport();
    try {
        await server.connect(transport);
        console.error("🚀 Servidor MCP iniciado com sucesso!");
        console.error("📡 Aguardando conexões no stdin/stdout...");
    }
    catch (error) {
        console.error("❌ Erro ao iniciar o servidor:", error);
        process.exit(1);
    }
}
main();
//# sourceMappingURL=index.js.map