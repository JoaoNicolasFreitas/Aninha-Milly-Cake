# Aninha & Milly Confeitaria — Casa Rosa

Site institucional e vitrine interativa da **Aninha & Milly Confeitaria**, conhecida como **Casa Rosa**, em Conceição do Jacuípe (BA). O projeto apresenta a marca e o cardápio diário e ajuda clientes a encaminhar pedidos para os canais oficiais da loja.

> “O sabor que abraça, o carinho que fica!”

## Funcionalidades

- Apresentação da confeitaria, suas especialidades e informações da loja.
- Cardápio diário com preços, categorias e busca que não diferencia acentos.
- Indicação do status de funcionamento conforme o horário da Bahia (UTC-3).
- Montador de encomendas personalizadas com prévia da mensagem e envio ou cópia pelo WhatsApp.
- Direcionamento de pedidos de pronta entrega para o delivery oficial no Yooga.
- Galeria editorial com modal lightbox e tratamento alternativo para imagens que não carregarem.
- Interface responsiva e recursos de acessibilidade, como foco visível e suporte a `prefers-reduced-motion`.

## Canais oficiais

- **Delivery / pronta entrega:** [Yooga](https://delivery.yooga.app/aninhamillycake)
- **Encomendas:** WhatsApp [(75) 98104-5406](https://wa.me/5575981045406)
- **Instagram:** [@aninhamillycake](https://www.instagram.com/aninhamillycake/)
- **Endereço:** Av. Getúlio Vargas, 4ª travessa, 05 — Centro, Conceição do Jacuípe, BA.

O site não substitui o checkout do Yooga, não processa pagamentos e não armazena dados de clientes. Os pedidos de pronta entrega seguem para o Yooga; as solicitações personalizadas são organizadas em uma mensagem para a loja pelo WhatsApp.

## Tecnologias

Aplicação web estática feita com **HTML5, CSS3 e JavaScript ES Modules**. Não exige dependências de runtime, instalação de pacotes nem etapa de build. Os testes usam o runner nativo do Node.js.

## Estrutura do projeto

```text
.
├── index.html                 # Estrutura da página e modal lightbox
├── styles.css                 # Identidade visual, layout e responsividade
├── js/
│   ├── catalog.js             # Dados da loja, cardápio e opções de encomenda
│   ├── order.js               # Lógica pura de busca, horários e mensagens
│   └── app.js                 # Renderização, eventos e comportamento da interface
├── assets/                    # Imagens editoriais locais
├── tests/
│   └── order.test.mjs         # Testes unitários
├── docs/                      # Documentação técnica e informações da loja
└── AGENTS.md                  # Orientações para agentes e mapa do repositório
```

### Organização do código

- **`js/catalog.js`** centraliza os dados de domínio: informações da loja, horários, categorias e itens do cardápio, especialidades, zonas de entrega e opções do montador.
- **`js/order.js`** mantém funções independentes do DOM: formatação de preços em reais, normalização e filtragem de texto, cálculo de funcionamento, formatação de datas e geração de mensagens/links do WhatsApp.
- **`js/app.js`** conecta os dados e as funções à interface: renderiza conteúdo, trata filtros e busca, atualiza a prévia da encomenda e controla navegação mobile e lightbox.
- **`index.html`** define a estrutura semântica; **`styles.css`** reúne os tokens da marca e os estilos responsivos.

Fluxo principal: `catalog.js` → `order.js` → `app.js` → interface HTML/CSS.

## Executar localmente

### Requisitos

- Node.js 18 ou superior para executar os testes.
- Um servidor HTTP estático para visualizar o site. Como os módulos JavaScript usam `import`/`export`, não abra o HTML diretamente como `file://`.

Inicie um servidor estático na raiz do repositório. Por exemplo, com Python:

```bash
python -m http.server 4173
```

Depois, acesse <http://localhost:4173> no navegador. Também é possível usar qualquer servidor estático equivalente.

## Testes

Na raiz do repositório, execute:

```bash
node --test tests/order.test.mjs
```

Os testes cobrem a lógica de domínio sem precisar de navegador ou dependências adicionais.

## Documentação adicional

- [`docs/arquitetura.md`](docs/arquitetura.md) — arquitetura, contratos dos módulos, execução e checklist de validação.
- [`docs/negocio-e-identidade.md`](docs/negocio-e-identidade.md) — dados da loja, horários, regras comerciais, produtos e identidade visual.
- [`docs/manutencao-documentacao.md`](docs/manutencao-documentacao.md) — governança e rotina de manutenção da documentação e do catálogo.
- [`AGENTS.md`](AGENTS.md) — mapa do repositório e regras para agentes de desenvolvimento.

## Manutenção

Mantenha os dados de negócio em `js/catalog.js`, as regras puras em `js/order.js` e a manipulação do DOM em `js/app.js`. Ao alterar comportamento, dados ou estrutura, atualize também os testes e a documentação correspondente. Consulte [`docs/manutencao-documentacao.md`](docs/manutencao-documentacao.md) antes de atualizar o cardápio e siga o fluxo de TDD indicado em `AGENTS.md` para bugs e novas funcionalidades.
