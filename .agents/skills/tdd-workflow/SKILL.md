---
name: tdd-workflow
description: Use when fixing bugs, investigating unexpected behavior, or implementing new features, business rules, or catalog logic changes in this repository.
---

# TDD Workflow — Correção de Bugs e Novas Funcionalidades

## Princípio Central

**Nenhum código de correção ou nova regra de negócio deve ser escrito antes de um teste automatizado falhar pelo motivo esperado.**

Neste projeto, os testes rodam nativamente com Node.js (`node --test tests/order.test.mjs`), sem dependências externas e em menos de 100ms — não há justificativa técnica para pular o ciclo RED-GREEN.

## Quando Aplicar

- **Obrigatório:** qualquer correção de bug, erro reportado, caso de borda, alteração de regra de negócio, cálculo, filtro, formatação, horário ou dado validado (`js/order.js`, `js/catalog.js`). Se o bug estiver em lógica misturada no DOM em `js/app.js`, extraia a regra pura para `js/order.js` para reproduzi-la em teste antes de corrigir.
- **Obrigatório em novas funcionalidades:** sempre que a nova funcionalidade envolver lógica testável, extraia a regra pura para `js/order.js` (ou módulo dedicado em `js/`) e desenvolva com TDD antes de ligar ao DOM em `js/app.js`.
- **Exceção controlada:** ajustes estritamente estéticos em `styles.css` ou textos estáticos em `index.html` sem lógica associada dispensam teste unitário, mas continuam exigindo validação visual no navegador e atualização de documentação se alterarem tokens ou contratos.

## Fluxo Obrigatório (7 Etapas)

Siga as 7 etapas nesta ordem exata, sem pular nenhuma:

| Etapa | Ação Obrigatória | Evidência Esperada |
| --- | --- | --- |
| **1. Identificação** | Analise o erro no código-fonte e em todos os chamadores (`js/order.js`, `js/catalog.js`, `js/app.js`, `index.html`) para determinar a causa raiz. | Causa raiz identificada no arquivo e linha exatos. |
| **2. Reprodução** | Crie um teste unitário objetivo em `tests/order.test.mjs` que reproduza o bug ou especifique o novo comportamento esperado. | Teste adicionado cobrindo a entrada problemática e a saída correta. |
| **3. Falha (RED)** | Execute `node --test tests/order.test.mjs` antes de tocar no código de produção. | Saída do terminal provando que o novo teste falha pelo motivo esperado (assert falhando, não erro de sintaxe). |
| **4. Correção (GREEN)** | Implemente a menor alteração necessária para resolver a causa raiz (ou atender à nova especificação), sem refatorações especulativas. | Diff mínimo e focado nos arquivos afetados. |
| **5. Validação** | Reexecute o teste criado e confirme que ele agora passa. | Novo teste verde no terminal. |
| **6. Regressão** | Execute a suíte completa (`node --test tests/order.test.mjs`). Se a alteração impactar a interface (`js/app.js`, `index.html`, `styles.css`), valide também no navegador em desktop e mobile. | `0 fail` na suíte completa + checagem de interface sem erros de console. |
| **7. Documentação** | Atualize `docs/arquitetura.md`, `docs/negocio-e-identidade.md` e/ou `AGENTS.md` sempre que a mudança alterar comportamentos, regras de negócio, contratos ou estrutura de arquivos. | Documentação e mapas 100% sincronizados (`docs/manutencao-documentacao.md`). |

## TDD para Novas Funcionalidades

Ao criar uma nova funcionalidade:
1. Separe a regra pura da manipulação de DOM: coloque a lógica em `js/order.js` (ou novo módulo puro em `js/`) e mantenha `js/app.js` apenas como adaptador de interface.
2. Escreva primeiro os testes do caminho feliz e dos principais casos de borda (entrada vazia, acentos, limites de horário/valor, caracteres especiais).
3. Rode `node --test tests/order.test.mjs` e confirme a falha (RED).
4. Implemente o mínimo necessário para passar os testes (GREEN) e depois conecte ao DOM em `js/app.js`.
5. Rode toda a suíte (Regressão), valide visualmente no navegador e atualize `docs/` + `AGENTS.md`.

## Exemplo Prático no Projeto

Cenário: bug reportado onde `formatDateBR` aceita datas com mês inválido (`2026-13-40`).

```js
// 1–2. Reprodução em tests/order.test.mjs (antes de editar js/order.js)
test('formatDateBR rejects impossible calendar months and days', () => {
  assert.equal(formatDateBR('2026-13-40'), '');
  assert.equal(formatDateBR('2026-02-20'), '20/02/2026');
});
```

```powershell
# 3. Falha (RED) — confirmar que retorna '40/13/2026' em vez de ''
node --test tests/order.test.mjs

# 4. Correção mínima em js/order.js (validar mês 1..12 e dia válido)

# 5–6. Validação + Regressão — todos os testes verdes
node --test tests/order.test.mjs
```

7. **Documentação:** atualizar a assinatura/comportamento de `formatDateBR` em `docs/arquitetura.md` caso o contrato documentado tenha mudado.

## Tabela de Racionalizações (Proibido Ceder)

| Desculpa comum | Realidade |
| --- | --- |
| "É só mudar uma linha, não precisa de teste antes." | Alterações de 1 linha frequentemente escondem efeitos colaterais nos chamadores (`js/app.js`). O teste leva segundos. |
| "Estou com pressa / pedido urgente." | `node --test` roda em < 100ms. Corrigir às cegas e quebrar produção custa muito mais tempo. |
| "O cliente ou gerente pediu para pular o teste." | Testes levam segundos e evitam retrabalho em produção; explique brevemente e mantenha o ciclo RED-GREEN. |
| "Vou corrigir primeiro e escrever o teste depois." | Um teste escrito depois pode passar por acidente sem nunca ter provado que captura o bug original. |
| "Já testei manualmente no navegador." | Teste manual não protege contra regressões futuras e não substitui validação automatizada. |
| "Não alterei muita coisa, não precisa atualizar a documentação." | Se mudou regra de negócio, taxa, horário, contrato ou arquivo, a documentação fica desatualizada na hora. |

## Sinais de Alerta (Pare Imediatamente)

- Você está editando lógica em `js/order.js`, `js/catalog.js` ou `js/app.js` sem ter executado um teste falhando antes.
- O teste passou na primeira execução antes da correção (o teste não reproduziu o bug).
- Você vai responder "corrigido" sem ter rodado `node --test tests/order.test.mjs` após a última edição.
- Você alterou comportamento ou adicionou arquivo `.md` / `.js` sem checar `AGENTS.md` e `docs/`.
