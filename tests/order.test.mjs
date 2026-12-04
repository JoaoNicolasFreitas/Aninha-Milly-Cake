import test from 'node:test';
import assert from 'node:assert/strict';

import { MENU_ITEMS, STORE_INFO } from '../js/catalog.js';
import {
  formatBRL,
  normalizeText,
  filterMenuItems,
  getStoreStatus,
  formatDateBR,
  buildCustomOrderMessage,
  buildWhatsAppUrl,
} from '../js/order.js';

test('formatBRL formats numeric prices in pt-BR currency', () => {
  assert.equal(formatBRL(16).replace(/\u00a0/g, ' '), 'R$ 16,00');
  assert.equal(formatBRL(7.5).replace(/\u00a0/g, ' '), 'R$ 7,50');
  assert.equal(formatBRL(0).replace(/\u00a0/g, ' '), 'R$ 0,00');
});

test('normalizeText strips accents and lowercases strings', () => {
  assert.equal(normalizeText('Empadão Gratinado'), 'empadao gratinado');
  assert.equal(normalizeText('Mine Vulcão Ninho'), 'mine vulcao ninho');
});

test('filterMenuItems filters by category and accent-insensitive search query', () => {
  const miniVulcoes = filterMenuItems(MENU_ITEMS, 'mini-vulcao');
  assert.equal(miniVulcoes.length, 4);
  assert.ok(miniVulcoes.every((item) => item.category === 'mini-vulcao'));

  const empadaoSearch = filterMenuItems(MENU_ITEMS, 'todos', 'empadao');
  assert.equal(empadaoSearch.length, 1);
  assert.equal(empadaoSearch[0].name, 'Empadão Gratinado');

  const maracujaSearch = filterMenuItems(MENU_ITEMS, 'mini-vulcao', 'maracuja');
  assert.equal(maracujaSearch.length, 1);
  assert.match(maracujaSearch[0].name, /Maracujá/);
});

test('getStoreStatus respects Bahia schedule boundaries (Mon closed, Tue-Sat 13-19, Sun 12-19)', () => {
  // Monday 15:00 BRT (18:00 UTC) -> closed all day
  const monday = new Date('2026-12-07T18:00:00Z');
  assert.equal(getStoreStatus(monday).isOpen, false);
  assert.match(getStoreStatus(monday).detail, /Terça/i);

  // Tuesday 12:59 BRT (15:59 UTC) -> closed (opens at 13:00)
  const tueBefore = new Date('2026-12-08T15:59:00Z');
  assert.equal(getStoreStatus(tueBefore).isOpen, false);

  // Tuesday 13:00 BRT (16:00 UTC) -> open
  const tueOpen = new Date('2026-12-08T16:00:00Z');
  assert.equal(getStoreStatus(tueOpen).isOpen, true);

  // Saturday 18:59 BRT (21:59 UTC) -> open
  const satLate = new Date('2026-12-12T21:59:00Z');
  assert.equal(getStoreStatus(satLate).isOpen, true);

  // Saturday 19:00 BRT (22:00 UTC) -> closed
  const satClosed = new Date('2026-12-12T22:00:00Z');
  assert.equal(getStoreStatus(satClosed).isOpen, false);

  // Sunday 12:00 BRT (15:00 UTC) -> open (earlier Sunday opening)
  const sunNoon = new Date('2026-12-13T15:00:00Z');
  assert.equal(getStoreStatus(sunNoon).isOpen, true);

  // Sunday 19:00 BRT (22:00 UTC) -> closed (reopens Tuesday)
  const sunClosed = new Date('2026-12-13T22:00:00Z');
  assert.equal(getStoreStatus(sunClosed).isOpen, false);
  assert.match(getStoreStatus(sunClosed).detail, /Terça/i);
});

test('formatDateBR converts ISO YYYY-MM-DD to DD/MM/YYYY safely', () => {
  assert.equal(formatDateBR('2026-12-20'), '20/12/2026');
  assert.equal(formatDateBR(''), '');
  assert.equal(formatDateBR('invalid'), '');
});

test('buildCustomOrderMessage handles full order and missing optional fields cleanly', () => {
  const full = buildCustomOrderMessage({
    type: 'Bolo Decorado',
    size: '20 a 25 pessoas',
    flavor: 'Ninho com Nutella',
    deliveryMode: 'Retirada na Casa Rosa',
    date: '2026-12-20',
    customerName: 'Mariana',
    notes: 'Tema floral rosa & dourado',
  });
  assert.match(full, /Aninha & Milly/);
  assert.match(full, /Bolo Decorado/);
  assert.match(full, /20 a 25 pessoas/);
  assert.match(full, /Ninho com Nutella/);
  assert.match(full, /20\/12\/2026/);
  assert.match(full, /Mariana/);
  assert.match(full, /Tema floral rosa & dourado/);

  const minimal = buildCustomOrderMessage({
    type: 'Cesta Comemorativa',
    size: 'Presente completo',
    flavor: 'Misto / A combinar',
    deliveryMode: 'Delivery em Conceição do Jacuípe',
    date: '',
    customerName: '',
    notes: '',
  });
  assert.match(minimal, /Cesta Comemorativa/);
  assert.doesNotMatch(minimal, /undefined|null/);
  assert.doesNotMatch(minimal, /Observações:/);
});

test('buildWhatsAppUrl safely URL-encodes special characters and strips non-digits from phone', () => {
  const url = buildWhatsAppUrl(STORE_INFO.whatsappPhone, 'Olá! Quero 1 bolo & 2 doces #rosa');
  assert.ok(url.startsWith('https://wa.me/5575981045406?text='));
  assert.ok(url.includes('%26'));
  assert.ok(url.includes('%23rosa'));
});
