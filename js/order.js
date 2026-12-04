const BRL_FORMATTER = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

export function formatBRL(value) {
  return BRL_FORMATTER.format(Number(value) || 0);
}

export function normalizeText(text) {
  return String(text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function filterMenuItems(items, category = 'todos', query = '') {
  const normalizedQuery = normalizeText(query);
  return items.filter((item) => {
    const matchesCategory = category === 'todos' || item.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    const haystack = normalizeText(`${item.name} ${item.description} ${item.badge || ''}`);
    return haystack.includes(normalizedQuery);
  });
}

// ponytail: fixed UTC-3 Bahia offset (Bahia does not observe DST) avoids Intl/timezone polyfill overhead
function getBahiaClock(date = new Date()) {
  const bahiaMs = date.getTime() - 3 * 60 * 60 * 1000;
  const shifted = new Date(bahiaMs);
  return {
    day: shifted.getUTCDay(), // 0 = Sun, 1 = Mon ... 6 = Sat
    hour: shifted.getUTCHours(),
    minute: shifted.getUTCMinutes(),
  };
}

export function getStoreStatus(date = new Date()) {
  const { day, hour, minute } = getBahiaClock(date);
  const minutesNow = hour * 60 + minute;
  const closeMinutes = 19 * 60;

  if (day === 1) {
    return {
      isOpen: false,
      label: 'Fechado hoje',
      detail: 'Abriremos Terça às 13:00',
    };
  }

  const openMinutes = day === 0 ? 12 * 60 : 13 * 60;
  if (minutesNow >= openMinutes && minutesNow < closeMinutes) {
    return {
      isOpen: true,
      label: 'Aberto agora',
      detail: 'Hoje até 19:00',
    };
  }

  if (minutesNow < openMinutes) {
    const openLabel = day === 0 ? '12:00' : '13:00';
    return {
      isOpen: false,
      label: 'Abre hoje',
      detail: `Hoje a partir das ${openLabel}`,
    };
  }

  // After 19:00: Sunday closes until Tuesday; Saturday closes until Sunday 12:00; Tue-Fri until tomorrow 13:00
  if (day === 0) {
    return {
      isOpen: false,
      label: 'Fechado agora',
      detail: 'Abriremos Terça às 13:00',
    };
  }
  if (day === 6) {
    return {
      isOpen: false,
      label: 'Fechado agora',
      detail: 'Amanhã (Domingo) às 12:00',
    };
  }
  return {
    isOpen: false,
    label: 'Fechado agora',
    detail: 'Amanhã às 13:00',
  };
}

export function formatDateBR(isoDate) {
  if (!isoDate || typeof isoDate !== 'string') return '';
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return '';
  const [, year, month, day] = match;
  return `${day}/${month}/${year}`;
}

export function buildCustomOrderMessage(order = {}) {
  const lines = [
    'Olá, equipe Aninha & Milly Confeitaria! Gostaria de fazer uma encomenda:',
    '',
    `• Produto: ${order.type || 'Bolo Decorado'}`,
    `• Tamanho / Porção: ${order.size || 'A combinar'}`,
    `• Sabor / Recheio: ${order.flavor || 'A combinar'}`,
    `• Recebimento: ${order.deliveryMode || 'Retirada na Casa Rosa'}`,
  ];

  const formattedDate = formatDateBR(order.date);
  if (formattedDate) {
    lines.push(`• Data desejada: ${formattedDate}`);
  }

  const cleanName = String(order.customerName || '').trim();
  if (cleanName) {
    lines.push(`• Nome: ${cleanName}`);
  }

  const cleanNotes = String(order.notes || '').trim();
  if (cleanNotes) {
    lines.push(`• Observações: ${cleanNotes}`);
  }

  lines.push('', 'Podemos confirmar disponibilidade e valores?');
  return lines.join('\n');
}

export function buildWhatsAppUrl(phone, message) {
  const digits = String(phone || '').replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
