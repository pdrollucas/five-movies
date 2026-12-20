// Hook PostToolUse (Edit|Write): confere o limite de linhas e o typecheck.
// Sai com código 2 e mensagem em stderr para o Claude corrigir.
import { readFileSync, existsSync } from "node:fs";
import { execSync } from "node:child_process";
import { extname } from "node:path";

const LIMITE_ARQUIVO = 150;
const LIMITE_COMPONENTE = 100;

const entrada = JSON.parse(readFileSync(0, "utf8"));
const arquivo = entrada.tool_input?.file_path?.replaceAll("\\", "/");
if (!arquivo || !/\/src\//.test(arquivo) || !existsSync(arquivo)) process.exit(0);

const ext = extname(arquivo);
if (![".ts", ".tsx", ".css"].includes(ext)) process.exit(0);

const linhas = readFileSync(arquivo, "utf8").split("\n").length;
const limite = arquivo.endsWith(".tsx") ? LIMITE_COMPONENTE : LIMITE_ARQUIVO;
if (linhas > limite) {
  console.error(`${arquivo} tem ${linhas} linhas (limite ${limite}). Divida por responsabilidade.`);
  process.exit(2);
}

if (ext !== ".css" && existsSync("tsconfig.json")) {
  try {
    execSync("npx tsc --noEmit", { stdio: "pipe" });
  } catch (e) {
    console.error(`Erros de tipo:\n${e.stdout}`);
    process.exit(2);
  }
}
