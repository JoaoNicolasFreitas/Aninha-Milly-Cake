# Governança e Manutenção da Documentação

Este guia define como manter `AGENTS.md`, `docs/` e os dados do catálogo sempre sincronizados com o código-fonte.

## Princípio Central

Documentação desatualizada induz agentes e desenvolvedores a erro. Toda alteração de comportamento, estrutura de arquivos ou regra de negócio só está concluída quando a documentação afetada também foi atualizada.

## Gatilhos Obrigatórios de Atualização

| Tipo de mudança no projeto | O que atualizar obrigatoriamente |
| --- | --- |
| Criar, renomear ou remover arquivo/diretório | Atualizar **Mapa de arquivos** no `AGENTS.md` e, se for módulo de código, atualizar `docs/arquitetura.md` |
| Criar, renomear ou remover arquivo `.md` | Atualizar **Mapa da documentação** no `AGENTS.md` |
| Alterar assinatura ou responsabilidade em `js/catalog.js`, `js/order.js` ou `js/app.js` | Atualizar `docs/arquitetura.md` e os testes em `tests/order.test.mjs` |
| Alterar preços, categorias, horários, taxas de entrega, endereço, links ou paleta | Atualizar `js/catalog.js` (e/ou `styles.css` / `index.html`), ajustar testes se aplicável e sincronizar `docs/negocio-e-identidade.md` |
| Corrigir bug que altera regra de negócio ou caso de borda documentado | Registrar/atualizar a regra em `docs/arquitetura.md` ou `docs/negocio-e-identidade.md` |
| Criar ou atualizar Skill em `.agents/skills/` | Referenciar no **Mapa da documentação** (ou seção de skills) do `AGENTS.md` |

## Regras Anti-Bloat e Anti-Duplicação

1. **`AGENTS.md` é índice, não enciclopédia:** mantenha o `AGENTS.md` enxuto. Se um assunto exigir detalhes extensos (tabelas longas de produtos, fluxos detalhados, decisões técnicas), documente em `docs/` e apenas aponte o link a partir do `AGENTS.md`.
2. **Uma única fonte de verdade por assunto:**
   - Regras de negócio, marca e dados da loja → `docs/negocio-e-identidade.md`
   - Arquitetura, contratos de código e comandos → `docs/arquitetura.md`
   - Processo de TDD para bugs e novas funcionalidades → `.agents/skills/tdd-workflow/SKILL.md`
   - Histórico de especificação/plano inicial → `docs/superpowers/` (não duplicar no restante de `docs/`)
3. **Limpeza ativa:** ao remover uma funcionalidade, arquivo ou rota externa, remova todas as referências a ela em `AGENTS.md` e `docs/`.
4. **Não criar documentos especulativos:** só crie um novo arquivo `.md` quando o assunto não couber naturalmente nos documentos existentes e tiver valor contínuo para manutenção.

## Rotina Segura para Atualizar o Cardápio

Ao adicionar ou editar itens em `js/catalog.js`:
1. Verifique se a categoria existe em `CATEGORIES`.
2. Se usar imagem externa do Yooga CDN, valide no navegador que ela retorna HTTP 200 (sem erro ORB/404). Caso não haja foto válida, use `image: null`.
3. Execute `node --test tests/order.test.mjs` — se a quantidade de itens por categoria mudar, atualize os testes correspondentes conscientemente.
4. Atualize o resumo de linhas de produtos em `docs/negocio-e-identidade.md` caso novas categorias ou faixas de preço sejam introduzidas.
