# Contexto da Loja, Identidade e Regras de Negócio

Este documento registra as informações verificadas da loja original **Aninha & Milly Confeitaria**, sua identidade visual e as regras comerciais refletidas no site.

## Dados Oficiais da Loja

- **Nome da marca:** Aninha & Milly Confeitaria
- **Apelido / Identidade física:** Casa Rosa
- **Instagram:** `@aninhamillycake` (`https://www.instagram.com/aninhamillycake/`)
- **Delivery oficial (Yooga):** `https://delivery.yooga.app/aninhamillycake`
- **WhatsApp de encomendas:** `(75) 98104-5406` (`5575981045406`)
- **Endereço:** Av. Getúlio Vargas, 4ª travessa, 05 — Centro, Conceição do Jacuípe, BA

## Horário de Funcionamento (Fuso da Bahia — UTC-3)

| Dias | Horário | Regra no site |
| --- | --- | --- |
| Terça a Sábado | `13:00` às `19:00` | Aberto a partir das `13:00`; fecha às `19:00` |
| Domingo | `12:00` às `19:00` | Abre 1 hora mais cedo (`12:00`); após `19:00` indica reabertura na Terça às `13:00` |
| Segunda-feira | Fechado | Fechado o dia inteiro; indica reabertura na Terça às `13:00` |

## Canais e Fluxo Comercial

O site complementa os canais ativos da confeitaria sem duplicar estoque nem competir com o fluxo de cozinha:

1. **Cardápio do dia (pronta entrega / delivery):**
   - Exibido no site com preços atualizados, busca e filtros por categoria.
   - A finalização do pedido redireciona para o **Yooga** (`delivery.yooga.app/aninhamillycake`).
   - **Retirada na Casa Rosa:** gratuita, estimativa de ~30 minutos.
   - **Formas de pagamento (na entrega):** Dinheiro, Cartão de Crédito e Cartão de Débito.
2. **Encomendas personalizadas (bolos decorados, cestas e kits festa):**
   - O cliente monta a solicitação no **Montador de Encomenda** (`#encomendas`).
   - O site gera uma mensagem formatada pronta para envio no **WhatsApp** da loja (com opção de copiar texto).

### Taxas de Entrega (Conceição do Jacuípe)

| Bairro / Modalidade | Taxa |
| --- | --- |
| Retirada na Casa Rosa | Grátis |
| Centro | R$ 6,00 |
| Beco da Carniça | R$ 6,00 |
| 7 de Setembro | R$ 7,00 |
| Caiçara | R$ 7,00 |
| Guedes e demais bairros | R$ 7,00 |

## Linhas de Produtos

### Cardápio Diário (`js/catalog.js`)
- **Mini Vulcão (4 sabores — R$ 16,00):** Ninho com Nutella, Ninho com Geleia de Morango, Mesclado, Ninho com Geleia de Maracujá.
- **Salgados & Sonhos (9 itens — R$ 8,00 a R$ 20,00):** Empadão Gratinado, Kit de Pãozinho (10 un), Empada de Frango, Hambúrguer de Forno, Esfirra de Frango, Bauru de Frango, Enroladinho de Queijo e Presunto, Sonho de Goiabada, Sonho de Doce de Leite.
- **Kits Congelados (2 itens — R$ 32,00):** Bolinha de Queijo Congelada (20 un), Bolinha de Pizza Congelada (20 un).
- **Bebidas (6 itens — R$ 3,00 a R$ 6,00):** Suco Natural de Morango, Água Mineral 500ml, Guaraná Antarctica, Fanta Laranja, Schweppes Citrus Zero, Kuat.

### Especialidades e Campanhas do Instagram
- **Bolos Decorados sob Encomenda:** bolos altos em chantininho, mini bolos vintage com laços de cetim e temas personalizados.
- **Festival de Fatias:** fatias altas e generosamente recheadas (evento recorrente na Casa Rosa e edições externas).
- **Cestas & Presentes da Casa Rosa:** caixas brancas com laço de cetim rosa, mini bolo, salgados, docinhos gourmet e frutas; itens sazonais como Morango do Amor e Fondue Doce.

## Identidade Visual e Voz da Marca

### Paleta Oficial (`styles.css`)
- `--rosa-casa`: `#EC3B83` (rosa vibrante principal — logo, ações primárias, destaques)
- `--rosa-casa-dark`: `#C9266A` (hover de botões primários)
- `--rosa-blush`: `#FFF2F7` (superfície suave inspirada na Casa Rosa)
- `--rosa-suave`: `#FCE4EE` (divisórias leves)
- `--rosa-cetim`: `#F7B6D2` (bordas e fitas de cetim)
- `--cacau`: `#4A2318` (títulos e texto principal em alto contraste)
- `--taupe`: `#6E585B` (texto secundário inspirado no subtítulo da logo)
- `--chantilly`: `#FFFFFF` (fundo limpo e cartões)
- `--morango`: `#D62839` (acento sazonal)

### Tipografia e Tom de Voz
- **Títulos:** `Fraunces` (serifa acolhedora de confeitaria artesanal).
- **Texto e controles:** `Plus Jakarta Sans` (leitura limpa de preços e descrições).
- **Slogan oficial:** *"O sabor que abraça, o carinho que fica!"*
- **Tom de voz:** acolhedor, afetivo, direto e em português do Brasil com capitalização natural (*sentence case*). Evitar rótulos decorativos em CAIXA ALTA e setas (`→`) em botões.

### Os 5 Pilares da Marca (exibidos na seção de Encomendas)
1. Encomende com antecedência
2. Embalagem exclusiva
3. Feito artesanalmente
4. Ingredientes frescos
5. Retirada ou entrega
