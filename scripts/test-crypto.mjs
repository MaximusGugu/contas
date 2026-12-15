import assert from "node:assert/strict";
import { encryptData, decryptData } from "../src/crypto/crypto.js";

const senha = "senha-de-teste";
const original = {
  dados: { 2026: { meses: [{ nome: "Dezembro", notas: "Lançamento á".repeat(30000) }] } },
  cartoes: [{ id: "cartao-1", nome: "Cartão de teste" }]
};

const pacote = await encryptData(original, senha);
assert.deepEqual(Object.keys(pacote).sort(), ["encrypted", "iv", "salt"]);
assert.ok(pacote.encrypted.length > 300000);
assert.deepEqual(await decryptData(pacote, senha), original);
await assert.rejects(decryptData(pacote, "senha-errada"), /Senha incorreta/);

console.log("Criptografia: pacote grande, leitura e senha incorreta passaram.");
