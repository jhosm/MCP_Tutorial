/**
 * MCP Tutorial - Exemplo Avançado
 *
 * Este arquivo mostra conceitos mais avançados de desenvolvimento MCP:
 * - Validação complexa com Zod
 * - Tratamento de erros
 * - Contexto e logging
 * - Padrões de implementação profissional
 */
import { z } from "zod";
// ========================
// Exemplo de Validação Avançada
// ========================
// Schema complexo para um usuário
const UserSchema = z.object({
    name: z.string().min(1).max(100),
    email: z.string().email(),
    age: z.number().int().min(0).max(150).optional(),
    tags: z.array(z.string()).default([])
});
// ========================
// Exemplo de Ferramenta com Logging
// ========================
export function createAdvancedExamples(server) {
    // Ferramenta com validação completa
    server.registerTool("validate_user", {
        title: "Validar Dados de Usuário",
        description: "Valida dados de usuário contra um schema",
        inputSchema: z.object({
            name: z.string().describe("Nome do usuário"),
            email: z.string().describe("Email do usuário"),
            age: z.number().optional().describe("Idade (opcional)"),
            tags: z.array(z.string()).optional().describe("Tags associadas")
        })
    }, async (params) => {
        try {
            // Validar contra o schema
            const validated = UserSchema.parse(params);
            return {
                content: [
                    {
                        type: "text",
                        text: `✅ Usuário válido!\nDados: ${JSON.stringify(validated, null, 2)}`
                    }
                ]
            };
        }
        catch (error) {
            // Capturar erros de validação
            if (error instanceof z.ZodError) {
                const errorMessages = error.errors
                    .map(e => `- Campo "${e.path.join('.')}": ${e.message}`)
                    .join("\n");
                return {
                    content: [
                        {
                            type: "text",
                            text: `❌ Validação falhou:\n${errorMessages}`
                        }
                    ]
                };
            }
            throw error;
        }
    });
    // Ferramenta com múltiplas etapas
    server.registerTool("calculate_fibonacci", {
        title: "Calcular Sequência Fibonacci",
        description: "Calcula a sequência de Fibonacci até um número máximo",
        inputSchema: z.object({
            count: z
                .number()
                .int()
                .min(1)
                .max(50)
                .describe("Quantidade de números na sequência")
        })
    }, async (params) => {
        try {
            const fibonacci = [];
            let a = 0;
            let b = 1;
            for (let i = 0; i < params.count; i++) {
                fibonacci.push(a);
                [a, b] = [b, a + b];
            }
            return {
                content: [
                    {
                        type: "text",
                        text: `Sequência Fibonacci (${params.count} números):\n${fibonacci.join(", ")}`
                    }
                ]
            };
        }
        catch (error) {
            return {
                content: [
                    {
                        type: "text",
                        text: `Erro ao calcular Fibonacci: ${error instanceof Error ? error.message : 'Desconhecido'}`
                    }
                ]
            };
        }
    });
    // Ferramenta com estado (simulado)
    const cache = new Map();
    server.registerTool("cache_operation", {
        title: "Operação de Cache",
        description: "Operações simples de cache (set/get/delete)",
        inputSchema: z.object({
            operation: z.enum(["set", "get", "delete", "list"]).describe("Operação a realizar"),
            key: z.string().optional().describe("Chave do cache"),
            value: z.string().optional().describe("Valor a armazenar (para 'set')")
        })
    }, async (params) => {
        try {
            switch (params.operation) {
                case "set":
                    if (!params.key || !params.value) {
                        throw new Error("'set' requer 'key' e 'value'");
                    }
                    cache.set(params.key, params.value);
                    return {
                        content: [
                            {
                                type: "text",
                                text: `✅ Armazenado: ${params.key} = ${params.value}`
                            }
                        ]
                    };
                case "get":
                    if (!params.key) {
                        throw new Error("'get' requer 'key'");
                    }
                    const value = cache.get(params.key);
                    if (value === undefined) {
                        return {
                            content: [
                                {
                                    type: "text",
                                    text: `❌ Chave não encontrada: ${params.key}`
                                }
                            ]
                        };
                    }
                    return {
                        content: [
                            {
                                type: "text",
                                text: `✅ Encontrado: ${params.key} = ${value}`
                            }
                        ]
                    };
                case "delete":
                    if (!params.key) {
                        throw new Error("'delete' requer 'key'");
                    }
                    const deleted = cache.delete(params.key);
                    return {
                        content: [
                            {
                                type: "text",
                                text: deleted ? `✅ Deletado: ${params.key}` : `❌ Chave não encontrada: ${params.key}`
                            }
                        ]
                    };
                case "list":
                    const keys = Array.from(cache.keys());
                    return {
                        content: [
                            {
                                type: "text",
                                text: `Chaves em cache:\n${keys.length > 0 ? keys.join("\n") : "(vazio)"}`
                            }
                        ]
                    };
                default:
                    throw new Error(`Operação desconhecida: ${params.operation}`);
            }
        }
        catch (error) {
            return {
                content: [
                    {
                        type: "text",
                        text: `❌ Erro: ${error instanceof Error ? error.message : 'Desconhecido'}`
                    }
                ]
            };
        }
    });
}
//# sourceMappingURL=advanced-examples.js.map