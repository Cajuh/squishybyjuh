/**
 * Squishys by Juh - Main Game Logic
 * Handles state, localStorage, UI, Mercado Pago integration
 */

// ========================================
// STATE MANAGEMENT
// ========================================
const STORAGE_KEY = 'squishys_by_juh_state';
const VIP_CODE_PREFIX = 'SQ-VIP-';

let state = {
  // Core progress
  currentPhase: 1,
  totalTaps: 0,
  phaseTaps: 0,
  combo: 1,
  lastTapTime: 0,

  // Collection
  unlockedSquishys: ['cheese'], // start with cheese
  currentSquishyId: 'cheese',
  discoveredCombos: [],

  // VIP
  isVip: false,
  vipCode: null,

  // Settings
  soundEnabled: true,
  vibrationEnabled: true,

  // Session
  sessionStart: Date.now(),
};

// ========================================
// DOM ELEMENTS
// ========================================
const els = {};

// Screens
els.screenGame = document.getElementById('screen-game');
els.screenCatalog = document.getElementById('screen-catalog');
els.screenSettings = document.getElementById('screen-settings');

// Game screen elements
els.badgePhase = document.getElementById('badge-phase');
els.textNextUnlock = document.getElementById('text-next-unlock');
els.badgeCombo = document.getElementById('badge-combo');
els.textCombo = document.getElementById('combo-text') || document.getElementById('badge-combo');
els.progressFill = document.getElementById('progress-fill');
els.textTapHint = document.getElementById('text-tap-hint');
els.textTapCount = document.getElementById('text-tap-count');
els.btnSquishy = document.getElementById('btn-squishy');
els.imgSquishy = document.getElementById('img-squishy');
els.squishyName = document.getElementById('squishy-name');
els.squishySoundLabel = document.getElementById('squishy-sound-label');
els.meltPuddle = document.getElementById('melt-puddle');
els.floatingFeedback = document.getElementById('floating-feedback');
els.btnSoundToggle = document.getElementById('btn-sound-toggle');
els.iconSound = document.getElementById('icon-sound');

// Catalog screen elements
els.badgeCollectionCount = document.getElementById('badge-collection-count');
els.gridSquishys = document.getElementById('grid-squishys');
els.gridSecretCombos = document.getElementById('grid-secret-combos');
els.cardComboMisto = document.getElementById('card-combo-misto');
els.textComboMistoStatus = document.getElementById('text-combo-misto-status');
els.btnCombineMisto = document.getElementById('btn-combine-misto');
els.tabs = document.querySelectorAll('.tab');
els.btnVipCatalog = document.getElementById('btn-vip-catalog');
els.btnVipBanner = document.getElementById('btn-vip-banner');
els.btnVipHeader = document.getElementById('btn-vip-header');

// Settings elements
els.settingSound = document.getElementById('setting-sound');
els.settingVibration = document.getElementById('setting-vibration');
els.btnResetProgress = document.getElementById('btn-reset-progress');

// Modals
els.modalPix = document.getElementById('modal-pix');
els.modalConfirmed = document.getElementById('modal-confirmed');
els.modalRestore = document.getElementById('modal-restore');
els.pixLoading = document.getElementById('pix-loading');
els.pixResult = document.getElementById('pix-result');
els.textareaPixCode = document.getElementById('textarea-pix-code');
els.textPixStatus = document.getElementById('text-pix-status');
els.textPixId = document.getElementById('text-pix-id');
els.btnCopyPix = document.getElementById('btn-copy-pix');
els.btnModalPixClose = document.getElementById('btn-modal-pix-close');
els.btnModalPixCancel = document.getElementById('btn-modal-pix-cancel');
els.btnModalConfirmedClose = document.getElementById('btn-modal-confirmed-close');
els.btnModalRestoreClose = document.getElementById('btn-modal-restore-close');
els.btnModalRestoreCancel = document.getElementById('btn-modal-restore-cancel');
els.btnModalRestoreSubmit = document.getElementById('btn-modal-restore-submit');
els.inputVipCode = document.getElementById('input-vip-code');
els.textRestoreError = document.getElementById('text-restore-error');
els.textVipCode = document.getElementById('text-vip-code');
els.btnCopyVip = document.getElementById('btn-copy-vip');

// Toast container
els.toastContainer = document.getElementById('toast-container');

// Navigation
els.navItems = document.querySelectorAll('.nav__item');

// ========================================
// UTILITY FUNCTIONS
// ========================================
function $(sel) { return document.querySelector(sel); }
function $$(sel) { return document.querySelectorAll(sel); }

function showScreen(screenId) {
  $$('.screen').forEach(s => { s.classList.remove('screen--active'); s.hidden = true; });
  const screen = $('#screen-' + screenId);
  if (screen) { screen.classList.add('screen--active'); screen.hidden = false; }
  $$('.nav__item').forEach(n => n.classList.remove('nav__item--active'));
  const navItem = $(`.nav__item[data-screen="${screenId}"]`);
  if (navItem) navItem.classList.add('nav__item--active');
  window.scrollTo(0, 0);
}

function showModal(modalEl) {
  modalEl.hidden = false;
  document.body.style.overflow = 'hidden';
  // Focus trap
  const focusable = modalEl.querySelector('button, input, textarea, [tabindex]:not([tabindex="-1"])');
  if (focusable) setTimeout(() => focusable.focus(), 100);
}

function hideModal(modalEl) {
  modalEl.hidden = true;
  document.body.style.overflow = '';
}

function toast(message, type = 'info', duration = 3000) {
  const el = document.createElement('div');
  el.className = `toast toast--${type}`;
  el.textContent = message;
  els.toastContainer.appendChild(el);
  setTimeout(() => { el.style.animation = 'toastIn 300ms ease-in reverse'; setTimeout(() => el.remove(), 300); }, duration);
}

function vibrate(pattern = [30]) {
  if (state.vibrationEnabled && navigator.vibrate) {
    navigator.vibrate(pattern);
  }
}

function generateVipCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = VIP_CODE_PREFIX;
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

function validateVipCode(code) {
  return code && code.startsWith(VIP_CODE_PREFIX) && code.length === 14;
}

// ========================================
// PERSISTENCE
// ========================================
function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      state = { ...state, ...parsed };
      // Ensure arrays exist
      state.unlockedSquishys = state.unlockedSquishys || ['cheese'];
      state.discoveredCombos = state.discoveredCombos || [];
    }
  } catch (e) {
    console.error('Failed to load state:', e);
  }
  applySettings();
  updateAllUI();
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save state:', e);
  }
}

function applySettings() {
  if (window.AudioEngine) {
    window.AudioEngine.setEnabled(state.soundEnabled);
  }
  els.settingSound.checked = state.soundEnabled;
  els.settingVibration.checked = state.vibrationEnabled;
  updateSoundIcon();
}

function resetProgress() {
  state = {
    currentPhase: 1,
    totalTaps: 0,
    phaseTaps: 0,
    combo: 1,
    lastTapTime: 0,
    unlockedSquishys: ['cheese'],
    currentSquishyId: 'cheese',
    discoveredCombos: [],
    isVip: false,
    vipCode: null,
    soundEnabled: state.soundEnabled,
    vibrationEnabled: state.vibrationEnabled,
    sessionStart: Date.now(),
  };
  saveState();
  updateAllUI();
  toast('Progresso resetado! 🧈', 'info');
}

// ========================================
// GAME LOGIC
// ========================================
function getCurrentSquishy() {
  return GameData.SQUISHYS.find(s => s.id === state.currentSquishyId) || GameData.SQUISHYS[0];
}

function getNextUnlock() {
  const current = getCurrentSquishy();
  const currentPhase = current.phase || 1;
  const next = GameData.SQUISHYS.find(s => s.phase === currentPhase + 1);
  return next ? next.name : 'Máximo!';
}

function getPhaseTarget(phase) {
  return GameData.PHASE_TARGETS[phase] || 10;
}

function getPhaseProgress() {
  const target = getPhaseTarget(state.currentPhase);
  return Math.min(100, (state.phaseTaps / target) * 100);
}

function checkPhaseUp() {
  const target = getPhaseTarget(state.currentPhase);
  if (state.phaseTaps >= target) {
    // Find next phase squishy
    const nextPhase = state.currentPhase + 1;
    const nextSquishy = GameData.SQUISHYS.find(s => s.phase === nextPhase);
    if (nextSquishy) {
      state.currentPhase = nextPhase;
      state.phaseTaps = 0;
      unlockSquishy(nextSquishy.id);
      selectSquishy(nextSquishy.id);
      window.AudioEngine.playLevelUp();
      toast(`Fase ${nextPhase}! ${nextSquishy.name} desbloqueado! ✨`, 'success');
      vibrate([50, 30, 50]);
      return true;
    }
  }
  return false;
}

function unlockSquishy(id) {
  if (!state.unlockedSquishys.includes(id)) {
    state.unlockedSquishys.push(id);
    saveState();
    checkCombos();
  }
}

function selectSquishy(id) {
  state.currentSquishyId = id;
  const squishy = getCurrentSquishy();
  els.imgSquishy.src = squishy.img;
  els.imgSquishy.alt = squishy.name;
  els.squishyName.textContent = squishy.name;
  els.squishySoundLabel.textContent = squishy.desc;
  saveState();
}

function addTap() {
  const now = Date.now();
  const timeSinceLastTap = now - state.lastTapTime;

  // Combo system
  if (timeSinceLastTap < 800) {
    state.combo = Math.min(10, state.combo + 1);
  } else {
    state.combo = 1;
  }
  state.lastTapTime = now;

  // Add taps
  const tapsToAdd = state.combo;
  state.totalTaps += tapsToAdd;
  state.phaseTaps += tapsToAdd;

  // Play sound
  const squishy = getCurrentSquishy();
  window.AudioEngine.playSquishSound(squishy.sound);
  vibrate([15]);

  // Floating feedback
  showFloatingFeedback(tapsToAdd, squishy.sound);

  // Visual squish
  els.btnSquishy.classList.add('is-squished');
  setTimeout(() => els.btnSquishy.classList.remove('is-squished'), 120);

  // Special: Manteiga com Cera - hold to melt
  if (squishy.special === 'melt') {
    // Melt effect handled by pointerdown/up
  }

  // Check phase up
  checkPhaseUp();

  saveState();
  updateGameUI();
}

function showFloatingFeedback(taps, soundType) {
  const texts = {
    soft: ['CREMOSO!', 'MACIO!', 'FOFINHO!'],
    crunch: ['CROCANTE!', 'CRUNCH!', 'CROC CROC!'],
    melt: ['DERRETENDO!', 'MANTEIGA!'],
    ice: ['GELADO!', 'CRISTALINO!', 'ICE!'],
    pop: ['POP!', 'QUACK!', 'ELÁSTICO!'],
    gold: ['DOURADO!', '✨ BRILHO!', 'LENDÁRIO!'],
    wax: ['CERA QUEBRANDO!', 'CRACK!'],
    gel: ['WOBBLE!', 'GELATINOSO!'],
    fluff: ['FELPUDO!', 'FOFO!'],
    purr: ['RONRON!', '😺'],
  };
  const pool = texts[soundType] || texts.soft;
  const text = pool[Math.floor(Math.random() * pool.length)];

  const el = document.createElement('div');
  el.className = 'float-pop';
  el.textContent = `+${taps} ${text}`;
  el.style.left = `${50 + (Math.random() - 0.5) * 20}%`;
  el.style.top = '50%';
  els.floatingFeedback.appendChild(el);
  setTimeout(() => el.remove(), 500);
}

function checkCombos() {
  // Check Misto Quente
  const mistoIngredients = ['bread', 'butter_wax', 'cheese'];
  const hasMisto = mistoIngredients.every(id => state.unlockedSquishys.includes(id));
  if (hasMisto && !state.unlockedSquishys.includes('misto_quente')) {
    unlockSquishy('misto_quente');
    toast('🎉 Combo descoberto: Misto Quente!', 'success');
  }

  // Check secret combos
  GameData.SECRET_COMBOS.forEach(combo => {
    if (!state.discoveredCombos.includes(combo.id)) {
      const hasAll = combo.ingredients.every(id => state.unlockedSquishys.includes(id));
      if (hasAll) {
        state.discoveredCombos.push(combo.id);
        unlockSquishy(combo.id);
        saveState();
        toast(`🎉 Combo secreto: ${combo.name}!`, 'success');
        updateCatalogUI();
      }
    }
  });
}

// ========================================
// MELT MECHANIC (Manteiga com Cera)
// ========================================
let meltTimer = null;
let isMelting = false;

els.btnSquishy.addEventListener('pointerdown', (e) => {
  const squishy = getCurrentSquishy();
  if (squishy.special === 'melt') {
    isMelting = true;
    meltTimer = setTimeout(() => {
      triggerMelt();
    }, 800); // Hold 800ms to melt
  }
});

els.btnSquishy.addEventListener('pointerup', () => {
  if (meltTimer) clearTimeout(meltTimer);
  if (isMelting) resetMelt();
  isMelting = false;
});

els.btnSquishy.addEventListener('pointerleave', () => {
  if (meltTimer) clearTimeout(meltTimer);
  if (isMelting) resetMelt();
  isMelting = false;
});

function triggerMelt() {
  if (!isMelting) return;
  const squishy = getCurrentSquishy();
  els.btnSquishy.classList.add('is-melting');
  els.meltPuddle.classList.add('is-active');
  window.AudioEngine.playSquishSound('melt');
  vibrate([100, 50, 100]);
  toast('🧈 Manteiga derretendo...', 'info');

  setTimeout(() => {
    resetMelt();
    // Bonus taps for melting
    state.phaseTaps += 5;
    state.totalTaps += 5;
    saveState();
    updateGameUI();
    checkPhaseUp();
  }, 2000);
}

function resetMelt() {
  els.btnSquishy.classList.remove('is-melting');
  els.meltPuddle.classList.remove('is-active');
  isMelting = false;
}

// ========================================
// UI UPDATES
// ========================================
function updateGameUI() {
  const squishy = getCurrentSquishy();
  const progress = getPhaseProgress();
  const target = getPhaseTarget(state.currentPhase);

  els.badgePhase.textContent = `Fase ${state.currentPhase}`;
  els.textNextUnlock.textContent = `Próximo: ${getNextUnlock()}`;
  els.badgeCombo.textContent = `Combo x${state.combo}`;
  els.progressFill.style.width = `${progress}%`;
  els.textTapCount.textContent = `${state.phaseTaps} / ${target}`;

  // Tap hint
  if (squishy.special === 'melt') {
    els.textTapHint.textContent = 'Segure para derreter a manteiga! 🧈';
  } else if (state.combo > 1) {
    els.textTapHint.textContent = `Combo x${state.combo}! Continue!`;
  } else {
    els.textTapHint.textContent = `Toque no ${squishy.name} para apertar!`;
  }
}

function updateCatalogUI() {
  // Collection count
  const total = GameData.SQUISHYS.filter(s => !s.vipOnly || state.isVip).length;
  const unlocked = state.unlockedSquishys.filter(id => {
    const s = GameData.SQUISHYS.find(sq => sq.id === id);
    return s && (!s.vipOnly || state.isVip);
  }).length;
  els.badgeCollectionCount.textContent = `${unlocked} / ${total}`;

  // Misto Quente card
  const mistoIngredients = ['bread', 'butter_wax', 'cheese'];
  const hasMisto = mistoIngredients.every(id => state.unlockedSquishys.includes(id));
  const mistoUnlocked = state.unlockedSquishys.includes('misto_quente');

  if (mistoUnlocked) {
    els.textComboMistoStatus.textContent = 'Desbloqueado! 🎉';
    els.btnCombineMisto.disabled = true;
    els.btnCombineMisto.textContent = 'Já desbloqueado';
  } else if (hasMisto) {
    els.textComboMistoStatus.textContent = 'Pronto para combinar! 🥪';
    els.btnCombineMisto.disabled = false;
    els.btnCombineMisto.textContent = 'Combar Misto Quente';
  } else {
    const missing = mistoIngredients.filter(id => !state.unlockedSquishys.includes(id));
    const names = missing.map(id => GameData.SQUISHYS.find(s => s.id === id)?.name).join(', ');
    els.textComboMistoStatus.textContent = `Faltam: ${names}`;
    els.btnCombineMisto.disabled = true;
    els.btnCombineMisto.textContent = 'Combar Misto Quente';
  }

  // Secret combos grid
  renderSecretCombos();

  // Squishy grid
  renderSquishyGrid('all');
}

function renderSecretCombos() {
  els.gridSecretCombos.innerHTML = '';
  GameData.SECRET_COMBOS.forEach(combo => {
    const hasAll = combo.ingredients.every(id => state.unlockedSquishys.includes(id));
    const unlocked = state.unlockedSquishys.includes(combo.id);
    const isGold = combo.id === 'combo_mermaid' || combo.id === 'combo_galaxy';

    const card = document.createElement('article');
    card.className = `secret-combo-card${isGold ? ' secret-combo-card--gold' : ''}`;
    card.innerHTML = `
      <div>
        <h4 class="text-title-md">${combo.emoji} ${combo.name}</h4>
        <p id="status-${combo.id}" class="text-label-sm ${unlocked ? 'text-tertiary' : (hasAll ? 'text-primary' : 'text-on-surface-variant')}">
          ${unlocked ? 'Desbloqueado! 🎉' : (hasAll ? 'Toque em Combar!' : combo.desc)}
        </p>
      </div>
      <button type="button" class="secret-combo-btn${isGold ? ' secret-combo-btn--gold' : ''}" data-combo="${combo.id}" ${unlocked || !hasAll ? 'disabled' : ''}>
        ${unlocked ? '✓ Desbloqueado' : 'Combar'}
      </button>
    `;
    els.gridSecretCombos.appendChild(card);
  });

  // Add event listeners
  $$('#grid-secret-combos .secret-combo-btn:not(:disabled)').forEach(btn => {
    btn.addEventListener('click', () => combineSecretCombo(btn.dataset.combo));
  });
}

function combineSecretCombo(comboId) {
  const combo = GameData.SECRET_COMBOS.find(c => c.id === comboId);
  if (!combo) return;

  state.discoveredCombos.push(comboId);
  unlockSquishy(comboId);
  selectSquishy(comboId);
  showScreen('game');
  window.AudioEngine.playUnlock();
  vibrate([100, 50, 100, 50, 100]);
  toast(`🎉 ${combo.name} criado!`, 'success');
  updateCatalogUI();
}

function renderSquishyGrid(filter = 'all') {
  els.gridSquishys.innerHTML = '';

  let squishysToShow = GameData.SQUISHYS.filter(s => {
    if (s.vipOnly && !state.isVip) return false;
    if (filter === 'all') return true;
    if (filter === 'food') return s.category === 'food';
    if (filter === 'animal') return s.category === 'animal';
    if (filter === 'special') return s.category === 'special';
    if (filter === 'gold') return s.category === 'gold';
    return true;
  });

  squishysToShow.forEach(squishy => {
    const unlocked = state.unlockedSquishys.includes(squishy.id);
    const isCombo = squishy.rarity === 'combo';
    const isLocked = !unlocked;
    const style = GameData.RARITY_STYLES[squishy.rarity] || GameData.RARITY_STYLES.common;

    const card = document.createElement(unlocked ? 'a' : 'article');
    if (unlocked) {
      card.href = '#game';
      card.dataset.squishyId = squishy.id;
    }
    card.className = `squishy-card${isCombo ? ' squishy-card--combo' : ''}${isLocked ? ' squishy-card--locked' : ''}`;
    card.style.borderColor = style.border;
    card.style.background = style.bg;

    const badgeText = squishy.phase > 0 ? `Fase ${squishy.phase}` : (isCombo ? 'Combo' : 'VIP');
    const badgeClass = squishy.phase > 0 ? 'primary' : (isCombo ? 'primary-container' : 'gold-container');

    card.innerHTML = `
      <div class="flex flex-col gap-3">
        <div class="relative w-full aspect-square rounded-md overflow-hidden bg-surface-container-low">
          <img src="${squishy.img}" alt="${squishy.name}" class="squishy-card__img${isLocked ? ' squishy-card__img--locked' : ''}">
          ${!isLocked && squishy.phase > 0 ? `
            <span class="squishy-card__badge bg-${badgeClass}">${badgeText}</span>
          ` : ''}
          ${isLocked && !squishy.vipOnly ? `
            <span class="squishy-card__lock"><span class="material-symbols-outlined">lock</span></span>
          ` : ''}
          ${isLocked && squishy.vipOnly ? `
            <span class="squishy-card__lock" style="background: var(--color-gold-container); color: var(--color-gold);">
              <span class="material-symbols-outlined">auto_awesome</span>
            </span>
          ` : ''}
        </div>
        <div>
          <h3 class="text-title-md">${squishy.emoji} ${squishy.name}</h3>
          <p class="text-label-sm text-on-surface-variant">${squishy.desc}</p>
        </div>
      </div>
      ${unlocked ? `
        <span class="inline-flex items-center gap-2 text-tertiary">
          <span class="material-symbols-outlined text-body-md">check_circle</span>
          <span class="text-label-sm">Desbloqueado</span>
        </span>
      ` : `
        <span class="text-mono-sm text-primary tabular-nums">${squishy.phase > 0 ? `Fase ${squishy.phase} • ${squishy.taps} apertos` : 'Exclusivo VIP'}</span>
      `}
    `;

    if (unlocked) {
      card.addEventListener('click', (e) => {
        e.preventDefault();
        selectSquishy(squishy.id);
        showScreen('game');
        window.AudioEngine.playClick();
      });
    }

    els.gridSquishys.appendChild(card);
  });
}

// Category tabs
els.tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    els.tabs.forEach(t => { t.setAttribute('aria-selected', 'false'); t.classList.remove('tab--active'); });
    tab.setAttribute('aria-selected', 'true');
    tab.classList.add('tab--active');
    renderSquishyGrid(tab.dataset.filter);
  });
});

// ========================================
// MERCADO PAGO INTEGRATION
// ========================================
let currentPaymentId = null;
let paymentPollInterval = null;

async function openPixModal() {
  showModal(els.modalPix);
  els.pixLoading.hidden = false;
  els.pixResult.hidden = true;
  els.textPixStatus.textContent = 'Aguardando pagamento...';
  els.textPixStatus.className = 'text-body-md text-center text-primary';

  try {
    const response = await fetch('/api/payments/create-pix', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ externalReference: `player_${Date.now()}` })
    });
    const data = await response.json();

    if (!data.success) throw new Error(data.message || 'Erro ao criar pagamento');

    currentPaymentId = data.paymentId;
    els.textareaPixCode.value = data.pixCode;
    els.textPixId.textContent = `ID do pedido: ${data.paymentId}`;

    els.pixLoading.hidden = true;
    els.pixResult.hidden = false;

    // Start polling
    startPaymentPolling();

  } catch (error) {
    console.error('Pix creation error:', error);
    els.pixLoading.hidden = true;
    els.pixResult.hidden = false;
    els.textareaPixCode.value = 'Erro ao gerar código. Tente novamente.';
    els.textPixStatus.textContent = 'Erro ao conectar com Mercado Pago';
    els.textPixStatus.className = 'text-body-md text-center text-error';
  }
}

function startPaymentPolling() {
  if (paymentPollInterval) clearInterval(paymentPollInterval);

  paymentPollInterval = setInterval(async () => {
    if (!currentPaymentId) return;

    try {
      const response = await fetch(`/api/payments/status/${currentPaymentId}`);
      const data = await response.json();

      if (data.success && data.isApproved) {
        clearInterval(paymentPollInterval);
        paymentPollInterval = null;
        handlePaymentApproved(data);
      }
    } catch (e) {
      console.error('Polling error:', e);
    }
  }, 2000); // Check every 2 seconds

  // Stop after 10 minutes
  setTimeout(() => {
    if (paymentPollInterval) {
      clearInterval(paymentPollInterval);
      paymentPollInterval = null;
      if (!els.modalPix.hidden) {
        els.textPixStatus.textContent = 'Tempo esgotado. Tente novamente.';
        els.textPixStatus.className = 'text-body-md text-center text-error';
      }
    }
  }, 10 * 60 * 1000);
}

async function handlePaymentApproved(data) {
  // Grant VIP
  state.isVip = true;
  state.vipCode = generateVipCode();

  // Unlock all squishys (including golden)
  GameData.SQUISHYS.forEach(s => {
    if (!state.unlockedSquishys.includes(s.id)) {
      state.unlockedSquishys.push(s.id);
    }
  });
  state.discoveredCombos = GameData.SECRET_COMBOS.map(c => c.id);

  // Select first golden squishy
  const golden = GameData.SQUISHYS.find(s => s.category === 'gold');
  if (golden) selectSquishy(golden.id);

  saveState();
  updateAllUI();

  // Show confirmation modal
  hideModal(els.modalPix);
  showModal(els.modalConfirmed);
  els.textVipCode.textContent = state.vipCode;
  window.AudioEngine.playUnlock();
  vibrate([200, 100, 200, 100, 300]);
  toast('🎉 VIP ativado! Todos os squishys liberados!', 'success');
}

async function copyPixCode() {
  await navigator.clipboard.writeText(els.textareaPixCode.value);
  toast('Código Pix copiado! 📋', 'success');
}

async function copyVipCode() {
  await navigator.clipboard.writeText(state.vipCode);
  toast('Código VIP copiado! Guarde com carinho 💎', 'success');
}

async function restoreVip() {
  const code = els.inputVipCode.value.trim().toUpperCase();
  if (!validateVipCode(code)) {
    els.textRestoreError.hidden = false;
    els.inputVipCode.style.borderColor = 'var(--color-error)';
    return;
  }

  // In a real app, validate against server database
  // For now, accept any valid format code
  state.isVip = true;
  state.vipCode = code;

  GameData.SQUISHYS.forEach(s => {
    if (!state.unlockedSquishys.includes(s.id)) {
      state.unlockedSquishys.push(s.id);
    }
  });
  state.discoveredCombos = GameData.SECRET_COMBOS.map(c => c.id);

  saveState();
  updateAllUI();
  hideModal(els.modalRestore);
  toast('🎉 VIP restaurado com sucesso!', 'success');
  window.AudioEngine.playUnlock();
}

// ========================================
// EVENT LISTENERS
// ========================================
// Main squishy button
els.btnSquishy.addEventListener('click', (e) => {
  // Don't trigger on hold (melt)
  if (!isMelting) {
    addTap();
  }
});

// Sound toggle
els.btnSoundToggle.addEventListener('click', () => {
  state.soundEnabled = !state.soundEnabled;
  applySettings();
  saveState();
  window.AudioEngine.playClick();
});

function updateSoundIcon() {
  els.iconSound.textContent = state.soundEnabled ? 'volume_up' : 'volume_off';
}

// Navigation
els.navItems.forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    const screen = item.dataset.screen;
    if (screen) {
      showScreen(screen);
      window.AudioEngine.playClick();
    }
  });
});

// Hash navigation
window.addEventListener('hashchange', () => {
  const hash = window.location.hash.slice(1);
  if (hash) showScreen(hash);
});

// Initial hash
if (window.location.hash) {
  showScreen(window.location.hash.slice(1));
}

// VIP buttons
[els.btnVipHeader, els.btnVipCatalog, els.btnVipBanner].forEach(btn => {
  if (btn) {
    btn.addEventListener('click', () => {
      window.AudioEngine.playClick();
      openPixModal();
    });
  }
});

// Misto Quente combine
els.btnCombineMisto.addEventListener('click', () => {
  window.AudioEngine.playClick();
  combineSecretCombo('misto_quente'); // reuse for misto
  // Actually misto is handled differently - unlock directly
  unlockSquishy('misto_quente');
  selectSquishy('misto_quente');
  showScreen('game');
  window.AudioEngine.playUnlock();
  toast('🎉 Misto Quente desbloqueado!', 'success');
  updateCatalogUI();
});

// Modal close buttons
els.btnModalPixClose.addEventListener('click', () => {
  if (paymentPollInterval) { clearInterval(paymentPollInterval); paymentPollInterval = null; }
  hideModal(els.modalPix);
  window.AudioEngine.playClick();
});
els.btnModalPixCancel.addEventListener('click', () => {
  if (paymentPollInterval) { clearInterval(paymentPollInterval); paymentPollInterval = null; }
  hideModal(els.modalPix);
  window.AudioEngine.playClick();
});
els.btnModalConfirmedClose.addEventListener('click', () => {
  hideModal(els.modalConfirmed);
  window.AudioEngine.playClick();
});
els.btnModalRestoreClose.addEventListener('click', () => {
  hideModal(els.modalRestore);
  window.AudioEngine.playClick();
});
els.btnModalRestoreCancel.addEventListener('click', () => {
  hideModal(els.modalRestore);
  window.AudioEngine.playClick();
});
els.btnModalRestoreSubmit.addEventListener('click', () => {
  window.AudioEngine.playClick();
  restoreVip();
});

// Copy buttons
els.btnCopyPix.addEventListener('click', () => {
  window.AudioEngine.playClick();
  copyPixCode();
});
els.btnCopyVip.addEventListener('click', () => {
  window.AudioEngine.playClick();
  copyVipCode();
});

// Settings
els.settingSound.addEventListener('change', () => {
  state.soundEnabled = els.settingSound.checked;
  applySettings();
  saveState();
  window.AudioEngine.playClick();
});
els.settingVibration.addEventListener('change', () => {
  state.vibrationEnabled = els.settingVibration.checked;
  saveState();
  window.AudioEngine.playClick();
});
els.btnResetProgress.addEventListener('click', () => {
  if (confirm('Tem certeza? Isso apaga TODO seu progresso! 😱')) {
    window.AudioEngine.playClick();
    resetProgress();
  }
});

// VIP Restore (long press on VIP button in header)
let vipPressTimer = null;
els.btnVipHeader.addEventListener('pointerdown', () => {
  vipPressTimer = setTimeout(() => {
    showModal(els.modalRestore);
    window.AudioEngine.playClick();
  }, 1000);
});
els.btnVipHeader.addEventListener('pointerup', () => clearTimeout(vipPressTimer));
els.btnVipHeader.addEventListener('pointerleave', () => clearTimeout(vipPressTimer));

// Input formatting for VIP code
els.inputVipCode.addEventListener('input', (e) => {
  e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9-]/g, '');
  els.textRestoreError.hidden = true;
  els.inputVipCode.style.borderColor = '';
});

// Close modals on backdrop click
$$('.modal__backdrop').forEach(bg => {
  bg.addEventListener('click', () => {
    const modal = bg.closest('.modal');
    if (modal && modal.id === 'modal-pix' && paymentPollInterval) {
      clearInterval(paymentPollInterval);
      paymentPollInterval = null;
    }
    hideModal(modal);
  });
});

// Keyboard support
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    $$('.modal:not([hidden])').forEach(m => {
      if (m.id === 'modal-pix' && paymentPollInterval) {
        clearInterval(paymentPollInterval);
        paymentPollInterval = null;
      }
      hideModal(m);
    });
  }
});

// ========================================
// INITIALIZATION
// ========================================
function updateAllUI() {
  updateGameUI();
  updateCatalogUI();
  applySettings();
}

async function init() {
  // Initialize audio on first user interaction
  document.body.addEventListener('pointerdown', async () => {
    if (window.AudioEngine && !window.AudioEngine.initialized) {
      await window.AudioEngine.init();
    }
  }, { once: true });

  loadState();

  // Register service worker for PWA
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }

  console.log('🧈 Squishys by Juh initialized!');
  console.log('Phase:', state.currentPhase, '| Taps:', state.totalTaps, '| VIP:', state.isVip);
}

// Start
init();

// Export for debugging
window.GameState = state;
window.GameFunctions = {
  addTap,
  unlockSquishy,
  openPixModal,
  restoreVip,
  resetProgress,
};