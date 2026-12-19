/**
 * Squishys by Juh - Game Data
 * 66 squishys across categories with phases, combos, and rarities
 */

// Sound type mapping for each squishy
const SOUND_TYPES = {
  soft: 'soft',           // queijo, pão, slow-rise fofo
  crunch: 'crunch',       // cookie, capivara, crocante
  melt: 'melt',           // manteiga com cera (hold)
  ice: 'ice',             // cubo de gelo com gel
  pop: 'pop',             // pato, elástico
  gold: 'gold',           // dourados raros
  wax: 'wax',             // cera quebrando
  gel: 'gel',             // vaselina wobbly
  fluff: 'fluff',         // pinguim, coelho
  purr: 'purr',           // gato ronrom
};

// All 66 Squishys Definition
const SQUISHYS = [
  // ========== COMIDAS (20) ==========
  { id: 'cheese', name: 'Queijo Fofinho', emoji: '🧀', category: 'food', phase: 1, taps: 0, unlocked: true, sound: 'soft', img: 'images/image_1.png', desc: 'Som: Queijo Macio', rarity: 'common' },
  { id: 'butter_wax', name: 'Manteiga com Cera', emoji: '🧈', category: 'special', phase: 2, taps: 10, unlocked: false, sound: 'melt', img: 'images/image_2.png', desc: 'Segure para derreter', rarity: 'uncommon', special: 'melt' },
  { id: 'bread', name: 'Pão Fofinho', emoji: '🍞', category: 'food', phase: 3, taps: 30, unlocked: false, sound: 'soft', img: 'images/image_3.png', desc: 'Som: Slow-Rise Fofo', rarity: 'common' },
  { id: 'misto_quente', name: 'Misto Quente', emoji: '🥪', category: 'food', phase: 0, taps: 0, unlocked: false, sound: 'soft', img: 'images/image_4.png', desc: 'Combo: Pão + Manteiga + Queijo', rarity: 'combo', combo: ['bread', 'butter_wax', 'cheese'] },
  { id: 'capybara_crunch', name: 'Capivara Crocante', emoji: '🦫', category: 'animal', phase: 4, taps: 60, unlocked: false, sound: 'crunch', img: 'images/image_5.png', desc: 'Som: Crocante Suave', rarity: 'uncommon' },
  { id: 'gel_ice_cube', name: 'Cubo de Gelo com Gel', emoji: '🧊', category: 'special', phase: 5, taps: 100, unlocked: false, sound: 'ice', img: 'images/image_6.png', desc: 'Som: Gelo Cristalino', rarity: 'uncommon' },
  { id: 'vaseline_cube', name: 'Cubo de Vaselina', emoji: '🫧', category: 'special', phase: 6, taps: 150, unlocked: false, sound: 'gel', img: 'images/image_7.png', desc: 'Som: Cremoso Ultra', rarity: 'rare' },
  { id: 'cookie_creamy', name: 'Cookie Cremoso', emoji: '🍪', category: 'food', phase: 7, taps: 210, unlocked: false, sound: 'soft', img: 'images/image_8.png', desc: 'Som: Slow-Rise Macio', rarity: 'common' },
  { id: 'pancake_butter', name: 'Panqueca com Manteiga', emoji: '🥞', category: 'food', phase: 8, taps: 280, unlocked: false, sound: 'soft', img: 'images/image_9.png', desc: 'Som: Manteiga Derretida', rarity: 'uncommon' },
  { id: 'waffle_honey', name: 'Waffle com Mel', emoji: '🧇', category: 'food', phase: 9, taps: 360, unlocked: false, sound: 'soft', img: 'images/image_10.png', desc: 'Som: Mel Escorrendo', rarity: 'uncommon' },
  { id: 'ice_cream_pastel', name: 'Sorvete Pastel', emoji: '🍦', category: 'food', phase: 10, taps: 450, unlocked: false, sound: 'soft', img: 'images/image_11.png', desc: 'Som: Sorvete Cremoso', rarity: 'rare' },
  { id: 'sushi_kawaii', name: 'Sushi Kawaii', emoji: '🍣', category: 'food', phase: 11, taps: 550, unlocked: false, sound: 'soft', img: 'images/image_12.png', desc: 'Som: Arroz Fofinho', rarity: 'rare' },
  { id: 'onigiri_fofinho', name: 'Onigiri Fofinho', emoji: '🍙', category: 'food', phase: 12, taps: 660, unlocked: false, sound: 'soft', img: 'images/image_13.png', desc: 'Som: Alga Crocante', rarity: 'rare' },
  { id: 'ramen_quentinho', name: 'Lámen Quentinho', emoji: '🍜', category: 'food', phase: 13, taps: 780, unlocked: false, sound: 'soft', img: 'images/image_14.png', desc: 'Som: Caldo Quente', rarity: 'epic' },
  { id: 'donut_glazed', name: 'Donut Glaceado', emoji: '🍩', category: 'food', phase: 14, taps: 910, unlocked: false, sound: 'soft', img: 'images/image_15.png', desc: 'Som: Cobertura Doce', rarity: 'uncommon' },
  { id: 'cupcake_sprinkles', name: 'Cupcake Confete', emoji: '🧁', category: 'food', phase: 15, taps: 1050, unlocked: false, sound: 'soft', img: 'images/image_16.png', desc: 'Som: Confete Crocante', rarity: 'uncommon' },
  { id: 'macaron_pastel', name: 'Macaron Pastel', emoji: '🍡', category: 'food', phase: 16, taps: 1200, unlocked: false, sound: 'soft', img: 'images/image_17.png', desc: 'Som: Amêndoa Macia', rarity: 'rare' },
  { id: 'pudding_caramel', name: 'Pudim Caramelo', emoji: '🍮', category: 'food', phase: 17, taps: 1360, unlocked: false, sound: 'gel', img: 'images/image_18.png', desc: 'Som: Caramelo Viscoso', rarity: 'rare' },
  { id: 'jelly_wobble', name: 'Gelatina Wobble', emoji: '🥄', category: 'special', phase: 18, taps: 1530, unlocked: false, sound: 'gel', img: 'images/image_19.png', desc: 'Som: Gelatina Tremida', rarity: 'epic' },
  { id: 'honey_jar', name: 'Pote de Mel', emoji: '🍯', category: 'food', phase: 19, taps: 1710, unlocked: false, sound: 'soft', img: 'images/image_20.png', desc: 'Som: Mel Escorrendo', rarity: 'epic' },

  // ========== ANIMAIS (18) ==========
  { id: 'duck_squeaky', name: 'Pato Squeaky', emoji: '🦆', category: 'animal', phase: 20, taps: 1900, unlocked: false, sound: 'pop', img: 'images/image_21.png', desc: 'Som: Quack Elástico', rarity: 'common' },
  { id: 'penguin_fluff', name: 'Pinguim Fofinho', emoji: '🐧', category: 'animal', phase: 21, taps: 2100, unlocked: false, sound: 'fluff', img: 'images/image_1.png', desc: 'Som: Pena Macia', rarity: 'uncommon' },
  { id: 'cat_purr', name: 'Gato Ronrom', emoji: '🐱', category: 'animal', phase: 22, taps: 2310, unlocked: false, sound: 'purr', img: 'images/image_2.png', desc: 'Som: Ronronar', rarity: 'rare' },
  { id: 'bunny_velvet', name: 'Coelho Veludo', emoji: '🐰', category: 'animal', phase: 23, taps: 2530, unlocked: false, sound: 'fluff', img: 'images/image_3.png', desc: 'Som: Veludo', rarity: 'rare' },
  { id: 'hamster_cheeks', name: 'Hamster Bochechudo', emoji: '🐹', category: 'animal', phase: 24, taps: 2760, unlocked: false, sound: 'pop', img: 'images/image_4.png', desc: 'Som: Bochecha Pop', rarity: 'epic' },
  { id: 'fox_fluffy', name: 'Raposa Fofa', emoji: '🦊', category: 'animal', phase: 25, taps: 3000, unlocked: false, sound: 'fluff', img: 'images/image_5.png', desc: 'Som: Pelúcia', rarity: 'uncommon' },
  { id: 'bear_honey', name: 'Urso Mel', emoji: '🐻', category: 'animal', phase: 26, taps: 3250, unlocked: false, sound: 'soft', img: 'images/image_6.png', desc: 'Som: Mel & Pelúcia', rarity: 'uncommon' },
  { id: 'panda_bamboo', name: 'Panda Bambu', emoji: '🐼', category: 'animal', phase: 27, taps: 3510, unlocked: false, sound: 'crunch', img: 'images/image_7.png', desc: 'Som: Bambu Crocante', rarity: 'rare' },
  { id: 'koala_eucalyptus', name: 'Coala Eucalipto', emoji: '🐨', category: 'animal', phase: 28, taps: 3780, unlocked: false, sound: 'fluff', img: 'images/image_8.png', desc: 'Som: Folha Macia', rarity: 'rare' },
  { id: 'sloth_slow', name: 'Bicho-Preguiça', emoji: '🦥', category: 'animal', phase: 29, taps: 4060, unlocked: false, sound: 'soft', img: 'images/image_9.png', desc: 'Som: Slow-Rise Extremo', rarity: 'epic' },
  { id: 'otter_clams', name: 'Lontra Conchas', emoji: '🦦', category: 'animal', phase: 30, taps: 4350, unlocked: false, sound: 'crunch', img: 'images/image_10.png', desc: 'Som: Concha Quebrando', rarity: 'epic' },
  { id: 'red_panda', name: 'Panda Vermelho', emoji: '🐾', category: 'animal', phase: 31, taps: 4650, unlocked: false, sound: 'fluff', img: 'images/image_11.png', desc: 'Som: Cauda Fofo', rarity: 'rare' },
  { id: 'alpaca_fluff', name: 'Alpaca Fofa', emoji: '🦙', category: 'animal', phase: 32, taps: 4960, unlocked: false, sound: 'fluff', img: 'images/image_12.png', desc: 'Som: Lã Macia', rarity: 'uncommon' },
  { id: 'seal_blob', name: 'Foca Blob', emoji: '🦭', category: 'animal', phase: 33, taps: 5280, unlocked: false, sound: 'gel', img: 'images/image_13.png', desc: 'Som: Gordura Marinha', rarity: 'epic' },
  { id: 'corgi_butt', name: 'Corgi Bunda', emoji: '🐕', category: 'animal', phase: 34, taps: 5610, unlocked: false, sound: 'soft', img: 'images/image_14.png', desc: 'Som: Pulo Fofo', rarity: 'uncommon' },
  { id: 'shiba_inu', name: 'Shiba Inu', emoji: '🐕', category: 'animal', phase: 35, taps: 5950, unlocked: false, sound: 'pop', img: 'images/image_15.png', desc: 'Som: Boop Nariz', rarity: 'rare' },
  { id: 'axolotl_cute', name: 'Axolote Fofinho', emoji: '🦎', category: 'animal', phase: 36, taps: 6300, unlocked: false, sound: 'fluff', img: 'images/image_16.png', desc: 'Som: Brânquias Macias', rarity: 'rare' },
  { id: 'octopus_pastel', name: 'Polvinho Pastel', emoji: '🐙', category: 'animal', phase: 37, taps: 6660, unlocked: false, sound: 'gel', img: 'images/image_17.png', desc: 'Som: Tentáculos Gel', rarity: 'epic' },

  // ========== GELO & CERA / SLIME (12) ==========
  { id: 'ice_cube_pure', name: 'Cubo de Gelo Puro', emoji: '🧊', category: 'special', phase: 38, taps: 7030, unlocked: false, sound: 'ice', img: 'images/image_18.png', desc: 'Som: Gelo Cristalino', rarity: 'uncommon' },
  { id: 'wax_candle', name: 'Vela de Cera', emoji: '🕯️', category: 'special', phase: 39, taps: 7410, unlocked: false, sound: 'wax', img: 'images/image_19.png', desc: 'Som: Cera Quebrando', rarity: 'rare' },
  { id: 'slime_clear', name: 'Slime Transparente', emoji: '✨', category: 'special', phase: 40, taps: 7800, unlocked: false, sound: 'gel', img: 'images/image_20.png', desc: 'Som: Slime Viscoso', rarity: 'rare' },
  { id: 'slime_glitter', name: 'Slime Glitter', emoji: '✨', category: 'special', phase: 41, taps: 8200, unlocked: false, sound: 'gold', img: 'images/image_21.png', desc: 'Som: Brilho Mágico', rarity: 'epic' },
  { id: 'slime_cloud', name: 'Slime Nuvem', emoji: '☁️', category: 'special', phase: 42, taps: 8610, unlocked: false, sound: 'fluff', img: 'images/image_1.png', desc: 'Som: Nuvem Fofo', rarity: 'epic' },
  { id: 'slime_butter', name: 'Slime Manteiga', emoji: '🧈', category: 'special', phase: 43, taps: 9030, unlocked: false, sound: 'soft', img: 'images/image_2.png', desc: 'Som: Manteiga Cremosa', rarity: 'rare' },
  { id: 'slime_ice', name: 'Slime Gelo', emoji: '🧊', category: 'special', phase: 44, taps: 9460, unlocked: false, sound: 'ice', img: 'images/image_3.png', desc: 'Som: Gelo no Slime', rarity: 'epic' },
  { id: 'slime_honey', name: 'Slime Mel', emoji: '🍯', category: 'special', phase: 45, taps: 9900, unlocked: false, sound: 'gel', img: 'images/image_4.png', desc: 'Som: Mel Viscoso', rarity: 'epic' },
  { id: 'slime_galaxy', name: 'Slime Galáxia', emoji: '🌌', category: 'special', phase: 46, taps: 10350, unlocked: false, sound: 'gold', img: 'images/image_5.png', desc: 'Som: Estrelas Brilhando', rarity: 'legendary' },
  { id: 'slime_rainbow', name: 'Slime Arco-Íris', emoji: '🌈', category: 'special', phase: 47, taps: 10810, unlocked: false, sound: 'gold', img: 'images/image_6.png', desc: 'Som: Cores Cantando', rarity: 'legendary' },
  { id: 'crystal_heart', name: 'Cristal Coração', emoji: '💎', category: 'special', phase: 48, taps: 11280, unlocked: false, sound: 'gold', img: 'images/image_7.png', desc: 'Som: Cristal Puro', rarity: 'legendary' },
  { id: 'pearl_shell', name: 'Concha Pérola', emoji: '🐚', category: 'special', phase: 49, taps: 11760, unlocked: false, sound: 'gold', img: 'images/image_8.png', desc: 'Som: Pérola Mágica', rarity: 'legendary' },

  // ========== 5 SQUISHYS RAROS DOURADOS (QUASE IMPOSSÍVEIS) ==========
  { id: 'golden_cheese', name: 'Queijo Dourado', emoji: '🧀', category: 'gold', phase: 50, taps: 15000, unlocked: false, sound: 'gold', img: 'images/image_9.png', desc: '🌟 LENDÁRIO: Ouro Puro', rarity: 'legendary', vipOnly: true },
  { id: 'golden_butter', name: 'Manteiga Dourada', emoji: '🧈', category: 'gold', phase: 50, taps: 16000, unlocked: false, sound: 'gold', img: 'images/image_10.png', desc: '🌟 LENDÁRIO: Derrete Ouro', rarity: 'legendary', vipOnly: true },
  { id: 'golden_capybara', name: 'Capivara Dourada', emoji: '🦫', category: 'gold', phase: 50, taps: 17000, unlocked: false, sound: 'gold', img: 'images/image_11.png', desc: '🌟 LENDÁRIO: Zen Dourado', rarity: 'legendary', vipOnly: true },
  { id: 'golden_ice', name: 'Gelo Dourado', emoji: '🧊', category: 'gold', phase: 50, taps: 18000, unlocked: false, sound: 'gold', img: 'images/image_12.png', desc: '🌟 LENDÁRIO: Cristal de Ouro', rarity: 'legendary', vipOnly: true },
  { id: 'golden_slime', name: 'Slime Dourado', emoji: '✨', category: 'gold', phase: 51, taps: 20000, unlocked: false, sound: 'gold', img: 'images/image_13.png', desc: '🌟 SUPREMO: O Slime Final', rarity: 'mythic', vipOnly: true },

  // ========== COMBOS SECRETOS (5) - desbloqueados via catálogo ==========
  { id: 'combo_milkshake', name: 'Milkshake Crocante', emoji: '🥤', category: 'food', phase: 0, taps: 0, unlocked: false, sound: 'crunch', img: 'images/image_14.png', desc: 'Combo: Sorvete + Gelo + Cookie', rarity: 'combo', combo: ['ice_cream_pastel', 'gel_ice_cube', 'cookie_creamy'] },
  { id: 'combo_breakfast', name: 'Café da Manhã Real', emoji: '🍽️', category: 'food', phase: 0, taps: 0, unlocked: false, sound: 'soft', img: 'images/image_15.png', desc: 'Combo: Panqueca + Manteiga + Waffle', rarity: 'combo', combo: ['pancake_butter', 'butter_wax', 'waffle_honey'] },
  { id: 'combo_bento', name: 'Bento Kawaii', emoji: '🍱', category: 'food', phase: 0, taps: 0, unlocked: false, sound: 'crunch', img: 'images/image_16.png', desc: 'Combo: Sushi + Onigiri + Lámen', rarity: 'combo', combo: ['sushi_kawaii', 'onigiri_fofinho', 'ramen_quentinho'] },
  { id: 'combo_mermaid', name: 'Sereia Dourada', emoji: '🧜', category: 'special', phase: 0, taps: 0, unlocked: false, sound: 'gold', img: 'images/image_17.png', desc: 'Combo: Concha + Axolote + Polvo', rarity: 'combo', combo: ['pearl_shell', 'axolotl_cute', 'octopus_pastel'] },
  { id: 'combo_galaxy', name: 'Galáxia Secreta', emoji: '🌌', category: 'special', phase: 0, taps: 0, unlocked: false, sound: 'gold', img: 'images/image_18.png', desc: 'Combo: Slime Galáxia + Cristal + Arco-Íris', rarity: 'combo', combo: ['slime_galaxy', 'slime_rainbow', 'crystal_heart'] },
];

// Phase targets (taps needed to reach each phase)
const PHASE_TARGETS = {};
SQUISHYS.forEach(s => {
  if (s.phase > 0 && s.taps > 0) {
    PHASE_TARGETS[s.phase] = s.taps;
  }
});

// Categories for filtering
const CATEGORIES = [
  { id: 'all', name: 'Todos', icon: '✨' },
  { id: 'food', name: 'Comidas', icon: '🍪' },
  { id: 'animal', name: 'Animais', icon: '🦫' },
  { id: 'special', name: 'Gelo & Cera', icon: '🧊' },
  { id: 'gold', name: 'Dourados', icon: '🌟' },
];

// Combo definitions for catalog
const SECRET_COMBOS = [
  { id: 'combo_milkshake', name: 'Milkshake Crocante', emoji: '🥤', ingredients: ['ice_cream_pastel', 'gel_ice_cube', 'cookie_creamy'], desc: 'Sorvete + Gelo + Cookie' },
  { id: 'combo_breakfast', name: 'Café da Manhã Real', emoji: '🍽️', ingredients: ['pancake_butter', 'butter_wax', 'waffle_honey'], desc: 'Panqueca + Manteiga + Waffle' },
  { id: 'combo_bento', name: 'Bento Kawaii', emoji: '🍱', ingredients: ['sushi_kawaii', 'onigiri_fofinho', 'ramen_quentinho'], desc: 'Sushi + Onigiri + Lámen' },
  { id: 'combo_mermaid', name: 'Sereia Dourada', emoji: '🧜', ingredients: ['pearl_shell', 'axolotl_cute', 'octopus_pastel'], desc: 'Concha + Axolote + Polvo' },
  { id: 'combo_galaxy', name: 'Galáxia Secreta', emoji: '🌌', ingredients: ['slime_galaxy', 'slime_rainbow', 'crystal_heart'], desc: 'Galáxia + Arco-Íris + Cristal' },
];

// Rarity colors
const RARITY_STYLES = {
  common: { border: 'var(--color-outline-variant)', bg: 'var(--color-surface-container-lowest)', text: 'var(--color-primary)' },
  uncommon: { border: 'var(--color-primary-container)', bg: 'var(--color-surface-container-lowest)', text: 'var(--color-primary)' },
  rare: { border: 'var(--color-tertiary-container)', bg: 'var(--color-tertiary-container)', text: 'var(--color-tertiary)' },
  epic: { border: 'var(--color-gold-container)', bg: 'var(--color-gold-container)', text: 'var(--color-gold)' },
  legendary: { border: 'var(--color-gold)', bg: 'var(--color-gold-container)', text: 'var(--color-gold)' },
  mythic: { border: 'var(--color-error)', bg: 'var(--color-error-container)', text: 'var(--color-error)' },
  combo: { border: 'var(--color-primary-container)', bg: 'rgba(244,139,177,0.3)', text: 'var(--color-primary)' },
};

window.GameData = {
  SQUISHYS,
  PHASE_TARGETS,
  CATEGORIES,
  SECRET_COMBOS,
  RARITY_STYLES,
  SOUND_TYPES,
};