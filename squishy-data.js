/**
 * Squishys by Juh - Data Definitions
 * All squishy types, categories, sounds, and visual properties
 */

// ========================================
// SQUISHY TYPE DEFINITIONS
// ========================================

const SQUISHY_TYPES = {
    // --- COMIDAS ---
    'manteiga': {
        id: 'manteiga',
        name: 'Manteiga',
        emoji: '🧈',
        category: 'comidas',
        rarity: 'common',
        type: 'slow-rise',
        texture: 'cremoso',
        description: 'Manteiga macia que derrete nos dedos',
        clicksToUnlock: 0,
        levelRequired: 1,
        price: 0,
        clicksPerLevel: 50,
        xpReward: 10,
        gemsReward: 2,
        // Visual properties
        colors: {
            base: '#fff8dc',
            highlight: '#fffacd',
            shadow: '#f0e68c',
            accent: '#ffd700'
        },
        shape: 'rectangle',
        // Sound properties
        soundProfile: 'soft-squish',
        soundParams: {
            baseFreq: 180,
            freqVariation: 40,
            duration: 0.3,
            attack: 0.01,
            decay: 0.25,
            type: 'sine',
            harmonics: [1, 0.3, 0.1],
            noiseAmount: 0.05
        },
        // Particle effects
        particles: {
            type: 'hearts',
            colors: ['#ffd700', '#fff8dc', '#fffacd'],
            count: 5
        },
        // Special properties
        special: null
    },

    'cookie': {
        id: 'cookie',
        name: 'Cookie',
        emoji: '🍪',
        category: 'comidas',
        rarity: 'common',
        type: 'crunchy',
        texture: 'crocante',
        description: 'Cookie com gotas de chocolate que faz croc croc',
        clicksToUnlock: 100,
        levelRequired: 2,
        price: 50,
        clicksPerLevel: 60,
        xpReward: 15,
        gemsReward: 3,
        colors: {
            base: '#d2691e',
            highlight: '#deb887',
            shadow: '#8b4513',
            accent: '#3d2314'
        },
        shape: 'circle',
        soundProfile: 'crunchy',
        soundParams: {
            baseFreq: 800,
            freqVariation: 200,
            duration: 0.15,
            attack: 0.001,
            decay: 0.1,
            type: 'noise',
            harmonics: [],
            noiseAmount: 0.8,
            crackleCount: 5
        },
        particles: {
            type: 'crumbs',
            colors: ['#8b4513', '#d2691e', '#deb887', '#3d2314'],
            count: 8
        },
        special: 'chocolate-chips'
    },

    'queijo': {
        id: 'queijo',
        name: 'Queijo',
        emoji: '🧀',
        category: 'comidas',
        rarity: 'uncommon',
        type: 'slow-rise',
        texture: 'elástico',
        description: 'Queijo suíço com buraquinhos que estica',
        clicksToUnlock: 300,
        levelRequired: 4,
        price: 120,
        clicksPerLevel: 70,
        xpReward: 20,
        gemsReward: 5,
        colors: {
            base: '#ffd700',
            highlight: '#fff8dc',
            shadow: '#daa520',
            accent: '#b8860b'
        },
        shape: 'wedge',
        soundProfile: 'stretchy',
        soundParams: {
            baseFreq: 220,
            freqVariation: 80,
            duration: 0.4,
            attack: 0.05,
            decay: 0.35,
            type: 'sine',
            harmonics: [1, 0.5, 0.25, 0.125],
            noiseAmount: 0.1,
            stretchEffect: true
        },
        particles: {
            type: 'bubbles',
            colors: ['#ffd700', '#fff8dc', '#daa520'],
            count: 6
        },
        special: 'holes'
    },

    'manteiga-cera': {
        id: 'manteiga-cera',
        name: 'Manteiga c/ Cera',
        emoji: '🕯️',
        category: 'comidas',
        rarity: 'rare',
        type: 'breakable',
        texture: 'quebradiço',
        description: 'Manteiga com cera de vela - quebra satisfatoriamente!',
        clicksToUnlock: 800,
        levelRequired: 8,
        price: 300,
        clicksPerLevel: 80,
        xpReward: 35,
        gemsReward: 10,
        colors: {
            base: '#fff8dc',
            highlight: '#fffacd',
            shadow: '#f0e68c',
            accent: '#ff6b9d',
            wax: '#ffb3d1'
        },
        shape: 'rectangle',
        soundProfile: 'crunchy-break',
        soundParams: {
            baseFreq: 600,
            freqVariation: 300,
            duration: 0.5,
            attack: 0.001,
            decay: 0.4,
            type: 'mixed',
            harmonics: [1, 0.5],
            noiseAmount: 0.6,
            breakSound: true,
            shatterCount: 3
        },
        particles: {
            type: 'shards',
            colors: ['#fff8dc', '#ffb3d1', '#fffacd', '#ffd700'],
            count: 15
        },
        special: 'breakable',
        breakThreshold: 0.7
    },

    'vaselina': {
        id: 'vaselina',
        name: 'Cubo de Vaselina',
        emoji: '🧊',
        category: 'comidas',
        rarity: 'epic',
        type: 'gel',
        texture: 'gelatinoso',
        description: 'Cubo de vaselina wobbly - balança como gelatina!',
        clicksToUnlock: 1500,
        levelRequired: 12,
        price: 500,
        clicksPerLevel: 90,
        xpReward: 50,
        gemsReward: 15,
        colors: {
            base: '#e0ffff',
            highlight: '#f0ffff',
            shadow: '#b0e0e6',
            accent: '#87ceeb'
        },
        shape: 'cube',
        soundProfile: 'gel-wobble',
        soundParams: {
            baseFreq: 120,
            freqVariation: 30,
            duration: 0.6,
            attack: 0.1,
            decay: 0.5,
            type: 'sine',
            harmonics: [1, 0.4, 0.2, 0.1],
            noiseAmount: 0.02,
            wobbleEffect: true,
            wobbleFreq: 3
        },
        particles: {
            type: 'drops',
            colors: ['#e0ffff', '#f0ffff', '#87ceeb'],
            count: 7
        },
        special: 'wobble'
    },

    'gelo-gel': {
        id: 'gelo-gel',
        name: 'Cubo de Gelo c/ Gel',
        emoji: '🧊',
        category: 'comidas',
        rarity: 'epic',
        type: 'gel-ice',
        texture: 'gelado',
        description: 'Cubo de gelo com gel interno - crunch + squish!',
        clicksToUnlock: 2000,
        levelRequired: 15,
        price: 700,
        clicksPerLevel: 100,
        xpReward: 60,
        gemsReward: 20,
        colors: {
            base: '#c6f0ff',
            highlight: '#e0ffff',
            shadow: '#87ceeb',
            accent: '#00bfff',
            gel: '#00ffff'
        },
        shape: 'cube',
        soundProfile: 'ice-crunch-gel',
        soundParams: {
            baseFreq: 1000,
            freqVariation: 400,
            duration: 0.4,
            attack: 0.001,
            decay: 0.3,
            type: 'mixed',
            harmonics: [1, 0.3],
            noiseAmount: 0.7,
            gelLayer: true,
            crunchCount: 4
        },
        particles: {
            type: 'ice-shards',
            colors: ['#c6f0ff', '#e0ffff', '#00ffff', '#87ceeb'],
            count: 12
        },
        special: 'dual-layer'
    },

    // --- ANIMAIS ---
    'capivara': {
        id: 'capivara',
        name: 'Capivara Crocante',
        emoji: '🦫',
        category: 'animais',
        rarity: 'uncommon',
        type: 'crunchy',
        texture: 'crocante',
        description: 'Capivara zen com textura crocante de folhas secas',
        clicksToUnlock: 500,
        levelRequired: 6,
        price: 200,
        clicksPerLevel: 75,
        xpReward: 25,
        gemsReward: 7,
        colors: {
            base: '#8b7355',
            highlight: '#a08260',
            shadow: '#5d4e37',
            accent: '#c4a35a'
        },
        shape: 'capsule',
        soundProfile: 'leaf-crunch',
        soundParams: {
            baseFreq: 1200,
            freqVariation: 400,
            duration: 0.2,
            attack: 0.001,
            decay: 0.15,
            type: 'noise',
            harmonics: [],
            noiseAmount: 0.9,
            crunchCount: 6
        },
        particles: {
            type: 'leaves',
            colors: ['#8b7355', '#a08260', '#c4a35a', '#5d4e37'],
            count: 10
        },
        special: 'zen-expression'
    },

    'pato': {
        id: 'pato',
        name: 'Pato de Borracha',
        emoji: '🦆',
        category: 'animais',
        rarity: 'common',
        type: 'squeaky',
        texture: 'borracha',
        description: 'Pato clássico que faz "quack" ao apertar!',
        clicksToUnlock: 150,
        levelRequired: 3,
        price: 80,
        clicksPerLevel: 55,
        xpReward: 12,
        gemsReward: 3,
        colors: {
            base: '#ffd700',
            highlight: '#fff8dc',
            shadow: '#daa520',
            accent: '#ff6b35'
        },
        shape: 'duck',
        soundProfile: 'squeaky-toy',
        soundParams: {
            baseFreq: 880,
            freqVariation: 200,
            duration: 0.25,
            attack: 0.005,
            decay: 0.2,
            type: 'square',
            harmonics: [1, 0.5, 0.33, 0.25],
            noiseAmount: 0.15,
            squeakEffect: true
        },
        particles: {
            type: 'bubbles',
            colors: ['#ffd700', '#fff8dc', '#ff6b35'],
            count: 6
        },
        special: 'squeaker'
    },

    'pinguim': {
        id: 'pinguim',
        name: 'Pinguim Fofinho',
        emoji: '🐧',
        category: 'animais',
        rarity: 'uncommon',
        type: 'slow-rise',
        texture: 'felpudo',
        description: 'Pinguim macio com barriga branquinha',
        clicksToUnlock: 400,
        levelRequired: 5,
        price: 150,
        clicksPerLevel: 65,
        xpReward: 18,
        gemsReward: 5,
        colors: {
            base: '#2c3e50',
            highlight: '#34495e',
            shadow: '#1a252f',
            accent: '#ffffff',
            belly: '#ecf0f1',
            feet: '#ff6b35'
        },
        shape: 'penguin',
        soundProfile: 'soft-fluff',
        soundParams: {
            baseFreq: 160,
            freqVariation: 30,
            duration: 0.35,
            attack: 0.03,
            decay: 0.3,
            type: 'sine',
            harmonics: [1, 0.25, 0.1],
            noiseAmount: 0.03,
            fluffEffect: true
        },
        particles: {
            type: 'snowflakes',
            colors: ['#ffffff', '#ecf0f1', '#bdc3c7'],
            count: 8
        },
        special: 'waddle'
    },

    'gato': {
        id: 'gato',
        name: 'Gatinho Ronrom',
        emoji: '🐱',
        category: 'animais',
        rarity: 'rare',
        type: 'purring',
        texture: 'peludo',
        description: 'Gato que ronrona quando você aperta!',
        clicksToUnlock: 1200,
        levelRequired: 10,
        price: 400,
        clicksPerLevel: 85,
        xpReward: 40,
        gemsReward: 12,
        colors: {
            base: '#ff9ec7',
            highlight: '#ffb3d1',
            shadow: '#ff6b9d',
            accent: '#fff0f5'
        },
        shape: 'cat',
        soundProfile: 'purr',
        soundParams: {
            baseFreq: 25,
            freqVariation: 5,
            duration: 0.8,
            attack: 0.1,
            decay: 0.7,
            type: 'sine',
            harmonics: [1, 0.5, 0.33, 0.25, 0.2],
            noiseAmount: 0.02,
            purrEffect: true,
            purrFreq: 25
        },
        particles: {
            type: 'hearts',
            colors: ['#ff9ec7', '#ffb3d1', '#ff6b9d', '#fff0f5'],
            count: 8
        },
        special: 'purring'
    },

    'coelho': {
        id: 'coelho',
        name: 'Coelho Fofo',
        emoji: '🐰',
        category: 'animais',
        rarity: 'rare',
        type: 'slow-rise',
        texture: 'veludo',
        description: 'Coelho de veludo com orelhas longas',
        clicksToUnlock: 1800,
        levelRequired: 14,
        price: 600,
        clicksPerLevel: 95,
        xpReward: 55,
        gemsReward: 18,
        colors: {
            base: '#e8d5d5',
            highlight: '#f5e6e6',
            shadow: '#d4b8b8',
            accent: '#ffb3d1',
            nose: '#ff6b9d'
        },
        shape: 'bunny',
        soundProfile: 'velvet-squish',
        soundParams: {
            baseFreq: 140,
            freqVariation: 25,
            duration: 0.4,
            attack: 0.04,
            decay: 0.35,
            type: 'sine',
            harmonics: [1, 0.3, 0.15, 0.07],
            noiseAmount: 0.01,
            velvetEffect: true
        },
        particles: {
            type: 'sparkles',
            colors: ['#ffb3d1', '#fff0f5', '#ffe4f0', '#ffffff'],
            count: 10
        },
        special: 'ear-wiggle'
    },

    'hamster': {
        id: 'hamster',
        name: 'Hamster Bochechudo',
        emoji: '🐹',
        category: 'animais',
        rarity: 'epic',
        type: 'expandable',
        texture: 'fofo',
        description: 'Hamster que enche as bochechas ao apertar!',
        clicksToUnlock: 3000,
        levelRequired: 20,
        price: 1000,
        clicksPerLevel: 120,
        xpReward: 80,
        gemsReward: 30,
        colors: {
            base: '#f4d4a0',
            highlight: '#f9e5c0',
            shadow: '#d4b078',
            accent: '#ffb3d1'
        },
        shape: 'hamster',
        soundProfile: 'cheek-pop',
        soundParams: {
            baseFreq: 300,
            freqVariation: 100,
            duration: 0.5,
            attack: 0.02,
            decay: 0.4,
            type: 'sine',
            harmonics: [1, 0.4, 0.2],
            noiseAmount: 0.05,
            popEffect: true
        },
        particles: {
            type: 'seeds',
            colors: ['#d4b078', '#c4a35a', '#8b7355', '#f9e5c0'],
            count: 12
        },
        special: 'cheek-expand'
    },

    // --- FORMAS GEOMÉTRICAS ---
    'esfera': {
        id: 'esfera',
        name: 'Esperinha',
        emoji: '⚪',
        category: 'formas',
        rarity: 'common',
        type: 'slow-rise',
        texture: 'esponja',
        description: 'Esfera clássica de slow rise',
        clicksToUnlock: 0,
        levelRequired: 1,
        price: 0,
        clicksPerLevel: 40,
        xpReward: 8,
        gemsReward: 1,
        colors: {
            base: '#ffb3d1',
            highlight: '#ffcce0',
            shadow: '#ff9ec7',
            accent: '#ff6b9d'
        },
        shape: 'circle',
        soundProfile: 'soft-squish',
        soundParams: {
            baseFreq: 200,
            freqVariation: 50,
            duration: 0.3,
            attack: 0.01,
            decay: 0.25,
            type: 'sine',
            harmonics: [1, 0.3, 0.1],
            noiseAmount: 0.05
        },
        particles: {
            type: 'hearts',
            colors: ['#ffb3d1', '#ffcce0', '#ff9ec7'],
            count: 5
        },
        special: null
    },

    'cubo': {
        id: 'cubo',
        name: 'Cubinho',
        emoji: '🟦',
        category: 'formas',
        rarity: 'common',
        type: 'firm',
        texture: 'firme',
        description: 'Cubo firme que volta rápido',
        clicksToUnlock: 80,
        levelRequired: 2,
        price: 40,
        clicksPerLevel: 45,
        xpReward: 10,
        gemsReward: 2,
        colors: {
            base: '#a8d0ff',
            highlight: '#cce8ff',
            shadow: '#7ab8ff',
            accent: '#4da6ff'
        },
        shape: 'square',
        soundProfile: 'firm-bounce',
        soundParams: {
            baseFreq: 300,
            freqVariation: 80,
            duration: 0.2,
            attack: 0.005,
            decay: 0.15,
            type: 'sine',
            harmonics: [1, 0.4, 0.2],
            noiseAmount: 0.08,
            bounceEffect: true
        },
        particles: {
            type: 'squares',
            colors: ['#a8d0ff', '#cce8ff', '#7ab8ff'],
            count: 6
        },
        special: null
    },

    'estrela': {
        id: 'estrela',
        name: 'Estrelinha',
        emoji: '⭐',
        category: 'formas',
        rarity: 'uncommon',
        type: 'slow-rise',
        texture: 'brilhante',
        description: 'Estrela que brilha ao apertar',
        clicksToUnlock: 250,
        levelRequired: 4,
        price: 100,
        clicksPerLevel: 60,
        xpReward: 15,
        gemsReward: 4,
        colors: {
            base: '#fff3b0',
            highlight: '#ffffcc',
            shadow: '#ffe066',
            accent: '#ffd700'
        },
        shape: 'star',
        soundProfile: 'twinkle',
        soundParams: {
            baseFreq: 1000,
            freqVariation: 300,
            duration: 0.3,
            attack: 0.005,
            decay: 0.25,
            type: 'sine',
            harmonics: [1, 0.5, 0.33, 0.25],
            noiseAmount: 0.02,
            twinkleEffect: true
        },
        particles: {
            type: 'stars',
            colors: ['#fff3b0', '#ffffcc', '#ffd700', '#ffe066'],
            count: 8
        },
        special: 'glow'
    },

    'coracao': {
        id: 'coracao',
        name: 'Coração',
        emoji: '💖',
        category: 'formas',
        rarity: 'uncommon',
        type: 'slow-rise',
        texture: 'amor',
        description: 'Coração que bate quando apertado',
        clicksToUnlock: 350,
        levelRequired: 5,
        price: 130,
        clicksPerLevel: 65,
        xpReward: 18,
        gemsReward: 5,
        colors: {
            base: '#ff6b9d',
            highlight: '#ff9ec7',
            shadow: '#e85588',
            accent: '#ff477e'
        },
        shape: 'heart',
        soundProfile: 'heartbeat',
        soundParams: {
            baseFreq: 180,
            freqVariation: 40,
            duration: 0.5,
            attack: 0.02,
            decay: 0.4,
            type: 'sine',
            harmonics: [1, 0.5, 0.25],
            noiseAmount: 0.03,
            heartbeatEffect: true
        },
        particles: {
            type: 'hearts',
            colors: ['#ff6b9d', '#ff9ec7', '#ffb3d1', '#fff0f5'],
            count: 10
        },
        special: 'beat'
    },

    // --- ESPECIAIS ---
    'slime': {
        id: 'slime',
        name: 'Slime Brilhante',
        emoji: '✨',
        category: 'especiais',
        rarity: 'rare',
        type: 'slime',
        texture: 'viscoso',
        description: 'Slime que estica e brilha',
        clicksToUnlock: 1000,
        levelRequired: 9,
        price: 350,
        clicksPerLevel: 80,
        xpReward: 35,
        gemsReward: 10,
        colors: {
            base: '#b8e5d9',
            highlight: '#d4f0e8',
            shadow: '#9dd9c7',
            accent: '#7fd1b8',
            glitter: '#ffffff'
        },
        shape: 'blob',
        soundProfile: 'slime-stretch',
        soundParams: {
            baseFreq: 100,
            freqVariation: 20,
            duration: 0.6,
            attack: 0.08,
            decay: 0.5,
            type: 'sine',
            harmonics: [1, 0.4, 0.2, 0.1],
            noiseAmount: 0.02,
            stretchEffect: true,
            wetEffect: true
        },
        particles: {
            type: 'glitter',
            colors: ['#ffffff', '#b8e5d9', '#d4f0e8', '#7fd1b8'],
            count: 15
        },
        special: 'stretch-glitter'
    },

    'nuvem': {
        id: 'nuvem',
        name: 'Nuvem Fofa',
        emoji: '☁️',
        category: 'especiais',
        rarity: 'epic',
        type: 'cloud',
        texture: 'algodão',
        description: 'Nuvem que flutua e solta chuva de glitter',
        clicksToUnlock: 2500,
        levelRequired: 18,
        price: 800,
        clicksPerLevel: 110,
        xpReward: 70,
        gemsReward: 25,
        colors: {
            base: '#f0f4ff',
            highlight: '#ffffff',
            shadow: '#dce4f0',
            accent: '#a8d0ff',
            rain: '#b8e5d9'
        },
        shape: 'cloud',
        soundProfile: 'cloud-poof',
        soundParams: {
            baseFreq: 80,
            freqVariation: 20,
            duration: 0.7,
            attack: 0.15,
            decay: 0.55,
            type: 'sine',
            harmonics: [1, 0.3, 0.15, 0.07],
            noiseAmount: 0.01,
            poofEffect: true,
            ambientEffect: true
        },
        particles: {
            type: 'cloud-puffs',
            colors: ['#ffffff', '#f0f4ff', '#a8d0ff', '#b8e5d9'],
            count: 12
        },
        special: 'float-rain'
    },

    'galaxia': {
        id: 'galaxia',
        name: 'Galáxia',
        emoji: '🌌',
        category: 'especiais',
        rarity: 'legendary',
        type: 'cosmic',
        texture: 'cósmico',
        description: 'Squishy do espaço com estrelas internas',
        clicksToUnlock: 5000,
        levelRequired: 30,
        price: 2000,
        clicksPerLevel: 150,
        xpReward: 150,
        gemsReward: 50,
        colors: {
            base: '#1a1a2e',
            highlight: '#2d2d4a',
            shadow: '#0f0f1a',
            accent: '#b8c5ff',
            stars: '#ffffff',
            nebula: '#ff6b9d'
        },
        shape: 'sphere',
        soundProfile: 'cosmic-hum',
        soundParams: {
            baseFreq: 55,
            freqVariation: 15,
            duration: 1.0,
            attack: 0.2,
            decay: 0.8,
            type: 'sine',
            harmonics: [1, 0.5, 0.33, 0.25, 0.2, 0.16],
            noiseAmount: 0.01,
            cosmicEffect: true,
            resonanceEffect: true
        },
        particles: {
            type: 'cosmic',
            colors: ['#ffffff', '#b8c5ff', '#ff6b9d', '#b8e5d9', '#a8d0ff'],
            count: 20
        },
        special: 'orbit-stars'
    }
};

// ========================================
// CATEGORIES
// ========================================

const CATEGORIES = [
    { id: 'all', name: 'Todos', icon: '✨' },
    { id: 'comidas', name: 'Comidas', icon: '🍪' },
    { id: 'animais', name: 'Animais', icon: '🦫' },
    { id: 'formas', name: 'Formas', icon: '⭐' },
    { id: 'especiais', name: 'Especiais', icon: '🌌' }
];

// ========================================
// SHOP ITEMS
// ========================================

const SHOP_ITEMS = [
    {
        id: 'gem-pack-small',
        name: 'Pacote Pequeno',
        description: '50 gemas para desbloquear squishys',
        icon: '💎',
        price: 50,
        currency: 'gems',
        reward: { gems: 50 },
        type: 'gems'
    },
    {
        id: 'gem-pack-medium',
        name: 'Pacote Médio',
        description: '150 gemas + squishy aleatório',
        icon: '💎💎',
        price: 120,
        currency: 'gems',
        reward: { gems: 150, randomSquishy: true },
        type: 'gems'
    },
    {
        id: 'gem-pack-large',
        name: 'Pacote Grande',
        description: '500 gemas + squishy raro garantido',
        icon: '💎💎💎',
        price: 400,
        currency: 'gems',
        reward: { gems: 500, rareSquishy: true },
        type: 'gems'
    },
    {
        id: 'xp-boost',
        name: 'XP Boost 2x',
        description: 'Dobra o XP ganho por 10 minutos',
        icon: '⚡',
        price: 100,
        currency: 'gems',
        reward: { xpMultiplier: 2, duration: 600000 },
        type: 'boost'
    },
    {
        id: 'auto-clicker',
        name: 'Auto-Apertar',
        description: 'Aperta automaticamente por 30 segundos',
        icon: '🤖',
        price: 200,
        currency: 'gems',
        reward: { autoClick: true, duration: 30000 },
        type: 'boost'
    },
    {
        id: 'sound-pack',
        name: 'Pacote de Sons',
        description: 'Desbloqueia sons especiais',
        icon: '🔊',
        price: 300,
        currency: 'gems',
        reward: { soundPack: true },
        type: 'cosmetic'
    }
];

// ========================================
// LEVEL PROGRESSION
// ========================================

const LEVEL_XP_BASE = 100;
const LEVEL_XP_MULTIPLIER = 1.5;

function getXPForLevel(level) {
    return Math.floor(LEVEL_XP_BASE * Math.pow(LEVEL_XP_MULTIPLIER, level - 1));
}

function getLevelFromXP(totalXP) {
    let level = 1;
    let xpNeeded = LEVEL_XP_BASE;
    let remainingXP = totalXP;

    while (remainingXP >= xpNeeded) {
        remainingXP -= xpNeeded;
        level++;
        xpNeeded = Math.floor(LEVEL_XP_BASE * Math.pow(LEVEL_XP_MULTIPLIER, level - 1));
    }

    return { level, currentXP: remainingXP, xpForNext: xpNeeded };
}

// ========================================
// RARITY COLORS
// ========================================

const RARITY_COLORS = {
    common: { bg: '#fff3e0', border: '#ffb3d1', text: '#e85588' },
    uncommon: { bg: '#e8f5e9', border: '#a8d0ff', text: '#2e7d32' },
    rare: { bg: '#f3e5f5', border: '#d8c4f8', text: '#7b1fa2' },
    epic: { bg: '#e3f2fd', border: '#b8e5d9', text: '#1565c0' },
    legendary: { bg: '#fff8e1', border: '#fff3b0', text: '#f57f17' }
};

// ========================================
// EXPORT
// ========================================

window.SQUISHY_DATA = {
    SQUISHY_TYPES,
    CATEGORIES,
    SHOP_ITEMS,
    LEVEL_XP_BASE,
    LEVEL_XP_MULTIPLIER,
    getXPForLevel,
    getLevelFromXP,
    RARITY_COLORS
};