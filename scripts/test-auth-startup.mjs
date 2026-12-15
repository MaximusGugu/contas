import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("../src/main.js", import.meta.url), "utf8");
const start = source.indexOf("async function iniciarSessaoUsuario(");
const end = source.indexOf("\nonAuthStateChanged(auth, user =>", start);
assert.ok(start > 0 && end > start);

let saiu = false;
const state = {
  sessaoInicializadaUid: null,
  usuarioLogado: null,
  senhaDoUsuario: "",
  modoDemoOnboarding: false,
  auth: {},
  document: { getElementById: () => ({ textContent: "" }) },
  sessionStorage: { getItem: () => null },
  signOut: async () => { saiu = true; },
  getDoc: () => { throw new Error("O documento não deve ser buscado sem a senha."); }
};

vm.createContext(state);
vm.runInContext(source.slice(start, end), state);
await state.iniciarSessaoUsuario({ uid: "teste", email: "teste@exemplo.com" });
assert.equal(saiu, true);
console.log("Sessão: chave ausente retorna ao login antes da leitura dos dados.");
