# AGENTS.md — Aninha & Milly Confeitaria ("Casa Rosa")

Guia enxuto de entrada para qualquer agente trabalhando neste repositório. Consulte os documentos em `docs/` quando precisar de detalhes aprofundados.

## Objetivo do Projeto

Site institucional e vitrine interativa da **Aninha & Milly Confeitaria (Casa Rosa)** em Conceição do Jacuípe (BA).

- **O que faz:** apresenta a marca e especialidades da Casa Rosa, exibe o cardápio diário filtrável com preços e busca sem acento, informa status de funcionamento ao vivo (fuso da Bahia) e oferece um montador de encomendas personalizadas com prévia e envio direto para o WhatsApp.
- **Problema que resolve:** centraliza a presença web da confeitaria sem duplicar a operação de delivery do Yooga — direciona pedidos de pronta entrega para o Yooga e organiza pedidos sob encomenda (bolos decorados, cestas e kits festa) em mensagens estruturadas para o WhatsApp.

## Contexto da Loja Original

- **Marca:** Aninha & Milly Confeitaria (`@aninhamillycake`), conhecida localmente como **Casa Rosa**.
- **Endereço:** Av. Getúlio Vargas, 4ª travessa, 05 — Centro, Conceição do Jacuípe, BA.
- **Funcionamento (UTC-3 Bahia):** Terça a Sábado `13:00–19:00`, Domingo `12:00–19:00`, Segunda `Fechado`.
- **Canais ativos:** Delivery diário via Yooga (`delivery.yooga.app/aninhamillycake`) e encomendas via WhatsApp `(75) 98104-5406`.
- **Linhas de produtos:** cardápio diário (*Mini Vulcão*, *Salgados & Sonhos*, *Kits Congelados*, *Bebidas*) e linha artesanal/encomendas (*Bolos Decorados*, *Festival de Fatias*, *Cestas Comemorativas* e sazonais).
- **Identidade visual:** rosa vibrante (`#EC3B83`), rosa blush (`#FFF2F7`), cetim (`#F7B6D2`), marrom cacau (`#4A2318`), branco chantilly (`#FFFFFF`), tipografia `Fraunces` + `Plus Jakarta Sans` e slogan *"O sabor que abraça, o carinho que fica!"*.
- **Detalhes completos de negócio e identidade:** consulte `docs/negocio-e-identidade.md`.

## Mapa de Arquivos

```text
.
├── AGENTS.md                        # Ponto de entrada, mapas e regras para agentes
├── index.html                       # Estrutura semântica da página e modal lightbox
├── styles.css                       # Tokens da Casa Rosa, layout editorial e responsividade
├── assets/                          # Fotos editoriais locais (hero, fatias e cesta)
│   ├── hero-casa-rosa.jpg
│   ├── festival-fatias.jpg
│   └── cesta-comemorativa.jpg
├── js/
│   ├── catalog.js                   # Dados oficiais da loja, cardápio, zonas e opções
│   ├── order.js                     # Lógica pura (filtros, BRL, horário ao vivo, WhatsApp)
│   └── app.js                       # Controlador DOM, eventos, modal e fallback de imagens
├── tests/
│   └── order.test.mjs               # Testes unitários nativos (node --test)
├── docs/                            # Documentação técnica, negócio e governança
└── .agents/
    └── skills/
        └── tdd-workflow/
            └── SKILL.md             # Skill obrigatória de TDD para bugs e novas features
```

## Mapa da Documentação

| Arquivo | Finalidade |
| --- | --- |
| `AGENTS.md` | Orientação rápida, mapas do repositório e regras operacionais para agentes |
| `docs/arquitetura.md` | Arquitetura técnica, fluxo de dados, contratos dos módulos e comandos de validação |
| `docs/negocio-e-identidade.md` | Dados verificados da loja, horários, taxas de entrega, produtos e tokens de marca |
| `docs/manutencao-documentacao.md` | Regras de sincronização, anti-duplicação e rotina segura para atualizar cardápio e docs |
| `.agents/skills/tdd-workflow/SKILL.md` | Fluxo obrigatório de TDD (7 etapas) para correção de bugs e desenvolvimento de funcionalidades |
| `docs/superpowers/specs/2026-12-03-aninha-milly-site-design.md` | Registro histórico da especificação inicial do site |
| `docs/superpowers/plans/2026-12-03-aninha-milly-site.md` | Registro histórico do plano inicial de implementação |

## Regras Gerais para os Agentes

1. **Leia antes de agir:** consulte este `AGENTS.md` e os documentos relevantes em `docs/` antes de modificar qualquer código.
2. **Não assuma, verifique:** analise os arquivos existentes antes de propor ou implementar alterações.
3. **Simplicidade compatível:** priorize soluções simples, organizadas e alinhadas à arquitetura estática atual (`HTML5 + CSS3 + ES Modules`, sem dependências externas desnecessárias).
4. **Reproduza antes de corrigir:** nunca corrija um bug sem antes compreender a causa e reproduzi-lo em teste.
5. **Valide antes de concluir:** nenhuma tarefa está concluída sem executar testes (`node --test tests/order.test.mjs`) e verificar visualmente alterações de interface.
6. **Sincronize documentação e mapas:** mantenha `AGENTS.md`, `docs/` e testes alinhados a qualquer alteração no código.
7. **Evite bloat e duplicação:** não crie arquivos desnecessários, abstrações especulativas ou responsabilidades duplicadas.

## Regras de Desenvolvimento

- **Separação clara:** mantenha dados em `js/catalog.js`, regras puras testáveis em `js/order.js` e manipulação de DOM apenas em `js/app.js`.
- **TDD obrigatório:** siga a skill `.agents/skills/tdd-workflow/SKILL.md` ao corrigir bugs ou criar funcionalidades em lógica de negócio/dados.
- **Resiliência de mídia:** novas URLs externas de imagem devem ser verificadas com HTTP 200 no navegador; na ausência de foto válida, use `image: null`.
- **Qualidade de UI:** preserve acessibilidade (foco visível, landmarks, `prefers-reduced-motion`), contraste e responsividade (`360px` a `1440px+`), sem quebrar a identidade visual da Casa Rosa.
- **Comando de testes:** `node --test tests/order.test.mjs` (consulte `docs/arquitetura.md` para servidor local e checklist completo).

## Regras de Atualização da Documentação

- Alterou, criou ou removeu uma funcionalidade? Atualize o documento correspondente em `docs/` na mesma tarefa.
- Criou um novo arquivo `.md`? Adicione-o imediatamente ao **Mapa da Documentação** acima.
- Removeu ou renomeou arquivo ou funcionalidade? Remova ou atualize todas as referências obsoletas em `AGENTS.md` e `docs/`.
- Mantenha este `AGENTS.md` curto e direcione detalhes extensos para `docs/` (regras completas em `docs/manutencao-documentacao.md`).
