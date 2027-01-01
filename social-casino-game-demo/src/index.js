// Social Casino Game Demo — portfolio template only.
// DEMO ONLY: dummy coins, no real money, no deposits, no withdrawals,
// no prizes and no cash value of any kind.
'use strict';

const DEMO_NOTICE = 'DEMO ONLY — dummy coins, no real money, no prizes, no cash value.';
const SLOT_SYMBOLS = ['🍒', '🍋', '🔔', '⭐', '💎', '7️⃣'];
const SLOT_PAYOUTS = { '🍒': 5, '🍋': 8, '🔔': 12, '⭐': 20, '💎': 40, '7️⃣': 77 };
const RED_NUMBERS = new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
const RANKS = ['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
const SUITS = ['♠','♥','♦','♣'];

function seededRng(seed = 42) {
  let s = seed >>> 0;
  return function next() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function createWallet(startCoins = 10000) {
  if (!Number.isFinite(startCoins) || startCoins < 0) throw new Error('startCoins must be >= 0');
  return { coins: Math.floor(startCoins), currency: 'DUMMY_COINS', realMoney: false, notice: DEMO_NOTICE };
}

function placeBet(wallet, amount) {
  if (!wallet || wallet.realMoney !== false) throw new Error('Demo wallet only');
  if (!Number.isInteger(amount) || amount <= 0) throw new Error('Bet must be a positive whole number of dummy coins');
  if (amount > wallet.coins) throw new Error('Not enough dummy coins');
  wallet.coins -= amount;
  return wallet;
}

function awardCoins(wallet, amount) {
  if (!Number.isInteger(amount) || amount < 0) throw new Error('Award must be >= 0 dummy coins');
  wallet.coins += amount;
  return wallet;
}

function dailyBonus(wallet, alreadyClaimedToday = false) {
  if (alreadyClaimedToday) return { wallet, bonus: 0, message: 'Daily dummy-coin bonus already claimed' };
  awardCoins(wallet, 1000);
  return { wallet, bonus: 1000, message: '+1,000 free dummy coins (no cash value)' };
}

function spinSlots(wallet, bet, rng = Math.random) {
  placeBet(wallet, bet);
  const reels = [0, 1, 2].map(() => SLOT_SYMBOLS[Math.floor(rng() * SLOT_SYMBOLS.length)]);
  let multiplier = 0;
  if (reels[0] === reels[1] && reels[1] === reels[2]) multiplier = SLOT_PAYOUTS[reels[0]];
  else if (reels[0] === reels[1] || reels[1] === reels[2] || reels[0] === reels[2]) multiplier = 2;
  const win = bet * multiplier;
  if (win > 0) awardCoins(wallet, win);
  return { reels, bet, multiplier, win, balance: wallet.coins, notice: DEMO_NOTICE };
}

function rouletteColor(n) {
  if (n === 0) return 'green';
  return RED_NUMBERS.has(n) ? 'red' : 'black';
}

function spinRoulette(wallet, bet, choice, rng = Math.random) {
  // choice: 'red' | 'black' | 'green' | 'even' | 'odd' | number 0-36
  placeBet(wallet, bet);
  const number = Math.floor(rng() * 37);
  const color = rouletteColor(number);
  let multiplier = 0;
  if (typeof choice === 'number') multiplier = choice === number ? 36 : 0;
  else if (choice === 'red' || choice === 'black') multiplier = choice === color ? 2 : 0;
  else if (choice === 'green') multiplier = number === 0 ? 36 : 0;
  else if (choice === 'even') multiplier = number !== 0 && number % 2 === 0 ? 2 : 0;
  else if (choice === 'odd') multiplier = number % 2 === 1 ? 2 : 0;
  else throw new Error('Invalid roulette choice');
  const win = bet * multiplier;
  if (win > 0) awardCoins(wallet, win);
  return { number, color, choice, bet, multiplier, win, balance: wallet.coins, notice: DEMO_NOTICE };
}

function buildDeck() {
  const deck = [];
  for (const suit of SUITS) for (const rank of RANKS) deck.push({ rank, suit, label: rank + suit });
  return deck;
}

function drawCards(count = 5, rng = Math.random) {
  if (!Number.isInteger(count) || count < 1 || count > 52) throw new Error('count must be 1-52');
  const deck = buildDeck();
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck.slice(0, count);
}

function cardValue(rank) {
  if (rank === 'A') return 11;
  if (['K', 'Q', 'J'].includes(rank)) return 10;
  return Number(rank);
}

function handScore(cards) {
  let total = cards.reduce((sum, c) => sum + cardValue(c.rank), 0);
  let aces = cards.filter(c => c.rank === 'A').length;
  while (total > 21 && aces > 0) { total -= 10; aces--; }
  return total;
}

function leaderboard(players) {
  return [...players]
    .map(p => ({ name: String(p.name), coins: Math.floor(p.coins), currency: 'DUMMY_COINS' }))
    .sort((a, b) => b.coins - a.coins)
    .map((p, i) => ({ rank: i + 1, ...p }));
}

function assertDemoOnly(config = {}) {
  const banned = ['realMoney', 'deposits', 'withdrawals', 'cashPrizes', 'payments'];
  for (const key of banned) {
    if (config[key] === true) throw new Error(`Not allowed in demo template: ${key}`);
  }
  return { ok: true, notice: DEMO_NOTICE };
}

module.exports = {
  DEMO_NOTICE, SLOT_SYMBOLS, SLOT_PAYOUTS,
  seededRng, createWallet, placeBet, awardCoins, dailyBonus,
  spinSlots, rouletteColor, spinRoulette,
  buildDeck, drawCards, cardValue, handScore,
  leaderboard, assertDemoOnly,
};
