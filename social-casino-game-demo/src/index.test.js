'use strict';
const assert = require('assert');
const {
  DEMO_NOTICE, seededRng, createWallet, placeBet, dailyBonus,
  spinSlots, rouletteColor, spinRoulette, buildDeck, drawCards,
  handScore, leaderboard, assertDemoOnly,
} = require('./index');

let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }

test('demo notice says no real money', () => {
  assert.ok(DEMO_NOTICE.includes('no real money'));
  assert.ok(DEMO_NOTICE.includes('dummy coins'));
});
test('wallet is dummy coins only', () => {
  const w = createWallet(5000);
  assert.strictEqual(w.coins, 5000);
  assert.strictEqual(w.realMoney, false);
  assert.strictEqual(w.currency, 'DUMMY_COINS');
});
test('bet deducts dummy coins and blocks over-bet', () => {
  const w = createWallet(100);
  placeBet(w, 40);
  assert.strictEqual(w.coins, 60);
  assert.throws(() => placeBet(w, 61), /Not enough dummy coins/);
  assert.throws(() => placeBet(w, 0), /positive/);
});
test('daily bonus gives free dummy coins once', () => {
  const w = createWallet(0);
  assert.strictEqual(dailyBonus(w, false).bonus, 1000);
  assert.strictEqual(dailyBonus(w, true).bonus, 0);
  assert.strictEqual(w.coins, 1000);
});
test('slots spin returns 3 reels and settles balance', () => {
  const w = createWallet(10000);
  const r = spinSlots(w, 100, seededRng(7));
  assert.strictEqual(r.reels.length, 3);
  assert.strictEqual(r.balance, 10000 - 100 + r.win);
  assert.strictEqual(w.coins, r.balance);
});
test('slots triple pays symbol multiplier', () => {
  const w = createWallet(1000);
  const alwaysFirst = () => 0; // always 🍒
  const r = spinSlots(w, 10, alwaysFirst);
  assert.deepStrictEqual(r.reels, ['🍒', '🍒', '🍒']);
  assert.strictEqual(r.win, 50);
});
test('roulette colours are correct', () => {
  assert.strictEqual(rouletteColor(0), 'green');
  assert.strictEqual(rouletteColor(1), 'red');
  assert.strictEqual(rouletteColor(2), 'black');
  assert.strictEqual(rouletteColor(36), 'red');
});
test('roulette spin settles dummy coins', () => {
  const w = createWallet(1000);
  const r = spinRoulette(w, 50, 'red', () => 0.03); // floor(1.11)=1 red
  assert.strictEqual(r.number, 1);
  assert.strictEqual(r.win, 100);
  assert.strictEqual(w.coins, 1050);
});
test('deck has 52 unique cards', () => {
  const deck = buildDeck();
  assert.strictEqual(deck.length, 52);
  assert.strictEqual(new Set(deck.map(c => c.label)).size, 52);
});
test('draw cards returns requested unique cards', () => {
  const cards = drawCards(5, seededRng(3));
  assert.strictEqual(cards.length, 5);
  assert.strictEqual(new Set(cards.map(c => c.label)).size, 5);
});
test('hand score handles aces', () => {
  assert.strictEqual(handScore([{ rank: 'A' }, { rank: 'K' }]), 21);
  assert.strictEqual(handScore([{ rank: 'A' }, { rank: '9' }, { rank: '5' }]), 15);
});
test('leaderboard sorts by dummy coins with ranks', () => {
  const board = leaderboard([
    { name: 'Ali', coins: 500 }, { name: 'Sara', coins: 9000 }, { name: 'John', coins: 2000 },
  ]);
  assert.deepStrictEqual(board.map(p => p.name), ['Sara', 'John', 'Ali']);
  assert.deepStrictEqual(board.map(p => p.rank), [1, 2, 3]);
  assert.ok(board.every(p => p.currency === 'DUMMY_COINS'));
});
test('real-money features are rejected by demo guard', () => {
  assert.strictEqual(assertDemoOnly({}).ok, true);
  assert.throws(() => assertDemoOnly({ realMoney: true }), /Not allowed/);
  assert.throws(() => assertDemoOnly({ deposits: true }), /Not allowed/);
  assert.throws(() => assertDemoOnly({ withdrawals: true }), /Not allowed/);
});

console.log(`\n${passed}/13 tests pass`);
