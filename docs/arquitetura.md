# Arquitetura Técnica — Aninha & Milly Confeitaria

Este documento descreve a arquitetura, o fluxo de dados, os contratos entre módulos e os comandos de execução e verificação do site da **Aninha & Milly Confeitaria (Casa Rosa)**.

## Visão Geral

O projeto é uma aplicação web estática sem dependências de runtime ou etapa de build (`HTML5 + CSS3 + JavaScript ES Modules`). A escolha prioriza carregamento imediato, hospedagem estática simples, baixa manutenção e testabilidade nativa com `node --test`.

### Camadas e Responsabilidades

| Camada | Arquivo(s) | Responsabilidade |
| --- | --- | --- |
| Estrutura semântica | `index.html` | Landmarks acessíveis, cabeçalho, hero, destaques, cardápio, montador de encomendas, seção da loja, rodapé e modal lightbox |
| Sistema visual | `styles.css` | Tokens de cor/tipografia da Casa Rosa, grid editorial, responsividade (`360px` a `1440px+`), foco visível e `prefers-reduced-motion` |
| Dados de domínio | `js/catalog.js` | Metadados da loja, horários, taxas de entrega, 21 itens do cardápio diário, 3 especialidades e opções do montador |
| Lógica pura | `js/order.js` | Formatação BRL, normalização de texto sem acento, filtragem do cardápio, status aberto/fechado (Bahia UTC-3), formatação de data e geração de mensagem/link WhatsApp |
| Controlador DOM | `js/app.js` | Renderização dinâmica das seções, eventos de filtro/busca, prévia ao vivo do WhatsApp, cópia para clipboard, drawer mobile, modal lightbox e fallback de imagens |
| Mídia local | `assets/*.jpg` | Fotos editoriais locais do hero, Festival de Fatias e Cestas Comemorativas |
| Testes | `tests/order.test.mjs` | Testes unitários executados com o runner nativo do Node.js |

## Fluxo de Dados

```text
js/catalog.js (dados estáticos verificados)
        │
        ▼
js/order.js (funções puras, testadas sem DOM)
        │
        ▼
js/app.js (estado de UI + renderização + eventos)
        │
        ▼
index.html + styles.css (interface e links externos Yooga / WhatsApp / Instagram)
```

## Contratos dos Módulos

### `js/catalog.js`
Exporta constantes imutáveis por convenção:
- `STORE_INFO`: nome, slogan, endereço, links (`yoogaUrl`, `instagramUrl`, `mapsUrl`), `whatsappPhone`, `logoUrl`, `schedule`, `pillars`, `paymentMethods`.
- `CATEGORIES`: lista de categorias `{ id, label }` (`todos`, `mini-vulcao`, `salgados`, `congelados`, `bebidas`).
- `MENU_ITEMS`: itens do cardápio `{ id, name, category, price, badge, description, image }`. Itens sem foto utilizam `image: null` e recebem tile visual da categoria.
- `SIGNATURE_HIGHLIGHTS`: 3 destaques editoriais com `presetOrder` para pré-preenchimento do formulário de encomendas.
- `DELIVERY_ZONES`: bairros e taxas `{ area, fee, note }`.
- `ORDER_OPTIONS`: listas `types`, `sizes`, `flavors` e `deliveryModes`.

### `js/order.js`
Todas as funções são puras e importáveis tanto no navegador quanto no Node.js:
- `formatBRL(value: number): string` — formata valores monetários em `pt-BR` (`R$`).
- `normalizeText(text: string): string` — remove acentos (`NFD`), normaliza para minúsculas e remove espaços laterais.
- `filterMenuItems(items: Array, category?: string, query?: string): Array` — filtra por categoria e busca sem acento em `name`, `description` e `badge`.
- `getStoreStatus(date?: Date): { isOpen: boolean, label: string, detail: string }` — calcula status em tempo real usando o fuso da Bahia (`UTC-3` fixo, sem horário de verão).
- `formatDateBR(isoDate: string): string` — converte `YYYY-MM-DD` em `DD/MM/YYYY`; retorna `""` para entradas vazias ou inválidas.
- `buildCustomOrderMessage(order?: Object): string` — monta texto estruturado para WhatsApp omitindo campos opcionais vazios.
- `buildWhatsAppUrl(phone: string, message: string): string` — remove caracteres não numéricos do telefone e aplica `encodeURIComponent` na mensagem.

### `js/app.js`
Mantém estado local minimalista (`{ category, query }`) e conecta:
- `renderStoreStatus()`: atualiza pílula do cabeçalho e resumo de horários no hero.
- `renderHighlights()`: monta grid editorial assimétrico (1 destaque principal + 2 secundários) com pré-preenchimento de `#encomendas` e abertura do lightbox.
- `renderCategoryTabs()` / `renderMenuItems()`: controle de filtros por categoria, busca com limpeza de estado vazio e fallback seguro em `onerror` de imagens.
- `initOrderComposer()` / `prefillOrderComposer()`: atualiza prévia da mensagem e `href` do botão WhatsApp em tempo real; define `min` da data como hoje.
- `openPreviewModal()` / `closePreviewModal()`: gerencia modal acessível com fechamento via botão, clique fora e tecla `Escape`, restaurando foco anterior.

## Decisões Técnicas e Limites Conhecidos

- **Sem `node_modules` ou bundler:** mantém o projeto portátil e executável em qualquer servidor estático. Se o projeto crescer para múltiplas páginas com estado complexo compartilhado, avaliar migração para bundler.
- **Horário fixo `UTC-3` em `js/order.js`:** a Bahia não adota horário de verão; cálculo por deslocamento fixo evita dependências externas e garante resultados determinísticos nos testes.
- **Imagens externas do Yooga CDN:** fotos do cardápio apontam para `cdn-production.yooga.com.br`. Qualquer imagem que falhe no carregamento é substituída automaticamente por um tile de categoria via `attachSafeImage`, evitando ícones quebrados. Itens cuja URL do CDN retorne erro (como ORB/404) devem permanecer com `image: null`.
- **Checkout externo:** pedidos de pronta entrega seguem para o Yooga e encomendas personalizadas seguem para o WhatsApp; o site não armazena dados de clientes nem processa pagamentos.

## Execução Local e Verificação

### Requisitos
- Node.js 18+ (verificado no ambiente com Node v25.6.0).

### Executar testes unitários
```powershell
node --test tests/order.test.mjs
```

### Subir servidor estático local (porta 4173)
```powershell
node -e "const http=require('http'),fs=require('fs'),path=require('path');const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml'};http.createServer((req,res)=>{const u=decodeURIComponent(req.url.split('?')[0]);const r=u==='/'?'index.html':u.replace(/^\/+/,'');const f=path.resolve(process.cwd(),r);if(!f.startsWith(process.cwd())||!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);return res.end('Not found');}res.writeHead(200,{'Content-Type':mime[path.extname(f).toLowerCase()]||'application/octet-stream'});fs.createReadStream(f).pipe(res);}).listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173'));"
```

### Checklist de Validação Visual e Funcional
1. `node --test tests/order.test.mjs` com 0 falhas.
2. Console do navegador com 0 erros e 0 requisições HTTP com falha.
3. Todas as imagens `<img>` carregadas (`naturalWidth > 0`).
4. Layout sem overflow horizontal em desktop (`1440px`) e mobile (`390px`).
5. Filtros de categoria, busca sem acento, modal lightbox e prévia do montador de encomendas funcionando.
