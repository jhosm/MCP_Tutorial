#!/usr/bin/env node

/**
 * Cliente MCP Simples para Teste Local
 * 
 * Este é um exemplo básico de como conectar a um servidor MCP
 * e executar ferramentas. Para uso educacional.
 */

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { spawn } from "child_process";
import readline from "readline";

// Criar cliente
const client = new Client({
  name: "tutorial-client",
  version: "1.0.0"
});

// Função para conectar ao servidor
async function connectToServer() {
  try {
    console.log("🔌 Conectando ao servidor MCP...");
    
    // Iniciar o servidor em processo separado
    const serverProcess = spawn("node", [
      "/Users/joaomiranda/dev/MCP_Tutorial/build/index.js"
    ]);

    // Criar transporte STDIO
    const transport = new StdioClientTransport({
      command: "node",
      args: ["/Users/joaomiranda/dev/MCP_Tutorial/build/index.js"]
    });

    // Conectar cliente
    await client.connect(transport);
    console.log("✅ Conectado ao servidor com sucesso!\n");

    // Listar ferramentas disponíveis
    console.log("📋 Ferramentas disponíveis:");
    const tools = await client.listTools();
    tools.tools.forEach((tool) => {
      console.log(`  - ${tool.name}: ${tool.description}`);
    });

    return transport;
  } catch (error) {
    console.error("❌ Erro ao conectar:", error);
    process.exit(1);
  }
}

// Função para executar uma ferramenta
async function executeTool(
  name: string,
  params: Record<string, unknown>
) {
  try {
    console.log(`\n🚀 Executando ferramenta: ${name}`);
    console.log("Parâmetros:", JSON.stringify(params, null, 2));

    const result = await client.callTool({
      name,
      arguments: params
    });

    console.log("✅ Resultado:");
    result.content.forEach((content) => {
      if (content.type === "text") {
        console.log(content.text);
      }
    });
  } catch (error) {
    console.error("❌ Erro ao executar ferramenta:", error);
  }
}

// Função principal
async function main() {
  const transport = await connectToServer();

  // Exemplos de uso
  console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("📚 Exemplos de Uso");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

  // Exemplo 1: Adicionar números
  await executeTool("add_numbers", { a: 10, b: 5 });

  // Exemplo 2: Obter informações do sistema
  await executeTool("get_system_info", {});

  // Exemplo 3: Processar texto
  await executeTool("process_text", {
    text: "Olá, Mundo!",
    operation: "uppercase"
  });

  // Exemplo 4: Contar palavras
  await executeTool("process_text", {
    text: "Este é um exemplo de texto para contar palavras",
    operation: "word_count"
  });

  // Desconectar
  console.log("\n🔌 Desconectando...");
  await client.close();
  console.log("✅ Desconectado com sucesso!");
}

main().catch(console.error);
