/**
 * Riot Data Dragon CDN helper + catálogos estáticos de respaldo en español
 */
(function () {
  const DEFAULT_VERSION = '15.1.1';

  const TREES = {
    8000: {
      name: 'Precisión',
      icon: 'perk-images/Styles/7201_Precision.png'
    },
    8100: {
      name: 'Dominación',
      icon: 'perk-images/Styles/7200_Domination.png'
    },
    8200: {
      name: 'Brujería',
      icon: 'perk-images/Styles/7202_Sorcery.png'
    },
    8300: {
      name: 'Inspiración',
      icon: 'perk-images/Styles/7203_Whimsy.png'
    },
    8400: {
      name: 'Valor',
      icon: 'perk-images/Styles/7204_Resolve.png'
    }
  };

  const RUNES_FALLBACK = {
    // Precisión
    8005: { name: 'Ataque Intensificado', icon: 'perk-images/Styles/Precision/PressTheAttack/PressTheAttack.png' },
    8008: { name: 'Compás Letal', icon: 'perk-images/Styles/Precision/LethalTempo/LethalTempoTemp.png' },
    8010: { name: 'Conquistador', icon: 'perk-images/Styles/Precision/Conqueror/Conqueror.png' },
    8021: { name: 'Sobre la Marcha', icon: 'perk-images/Styles/Precision/FleetFootwork/FleetFootwork.png' },
    9101: { name: 'Absorber Vida', icon: 'perk-images/Styles/Precision/AbsorbLife/AbsorbLife.png' },
    9111: { name: 'Triunfo', icon: 'perk-images/Styles/Precision/Triumph.png' },
    8009: { name: 'Claridad Mental', icon: 'perk-images/Styles/Precision/PresenceOfMind/PresenceOfMind.png' },
    9104: { name: 'Leyenda: Celeridad', icon: 'perk-images/Styles/Precision/LegendAlacrity/LegendAlacrity.png' },
    9105: { name: 'Leyenda: Aceleración', icon: 'perk-images/Styles/Precision/LegendHaste/LegendHaste.png' },
    9103: { name: 'Leyenda: Linaje', icon: 'perk-images/Styles/Precision/LegendBloodline/LegendBloodline.png' },
    8014: { name: 'Golpe de Gracia', icon: 'perk-images/Styles/Precision/CoupDeGrace/CoupDeGrace.png' },
    8017: { name: 'Corte', icon: 'perk-images/Styles/Precision/CutDown/CutDown.png' },
    8299: { name: 'Último Esfuerzo', icon: 'perk-images/Styles/Sorcery/LastStand/LastStand.png' },

    // Brujería
    8214: { name: 'Invocación: Aery', icon: 'perk-images/Styles/Sorcery/SummonAery/SummonAery.png' },
    8229: { name: 'Cometa Arcano', icon: 'perk-images/Styles/Sorcery/ArcaneComet/ArcaneComet.png' },
    8230: { name: 'Fase Veloz', icon: 'perk-images/Styles/Sorcery/PhaseRush/PhaseRush.png' },
    8224: { name: 'Arcanista del Axioma', icon: 'perk-images/Styles/Sorcery/NullifyingOrb/AxiomArcanist.png' },
    8226: { name: 'Anillo de Flujo de Maná', icon: 'perk-images/Styles/Sorcery/ManaflowBand/ManaflowBand.png' },
    8275: { name: 'Capa del Nimbo', icon: 'perk-images/Styles/Sorcery/NimbusCloak/6361.png' },
    8210: { name: 'Trascendencia', icon: 'perk-images/Styles/Sorcery/Transcendence/Transcendence.png' },
    8234: { name: 'Celeridad', icon: 'perk-images/Styles/Sorcery/Celerity/CelerityTemp.png' },
    8233: { name: 'Concentración Absoluta', icon: 'perk-images/Styles/Sorcery/AbsoluteFocus/AbsoluteFocus.png' },
    8237: { name: 'Quemadura', icon: 'perk-images/Styles/Sorcery/Scorch/Scorch.png' },
    8232: { name: 'Caminata sobre Agua', icon: 'perk-images/Styles/Sorcery/Waterwalking/Waterwalking.png' },
    8236: { name: 'Tormenta Creciente', icon: 'perk-images/Styles/Sorcery/GatheringStorm/GatheringStorm.png' },

    // Valor
    8437: { name: 'Garras del Inmortal', icon: 'perk-images/Styles/Resolve/GraspOfTheUndying/GraspOfTheUndying.png' },
    8446: { name: 'Demolición', icon: 'perk-images/Styles/Resolve/Demolish/Demolish.png' },
    8463: { name: 'Fuente de Vida', icon: 'perk-images/Styles/Resolve/FontOfLife/FontOfLife.png' },
    8473: { name: 'Coraza Ósea', icon: 'perk-images/Styles/Resolve/BonePlating/BonePlating.png' },
    8444: { name: 'Segundo Aire', icon: 'perk-images/Styles/Resolve/SecondWind/SecondWind.png' },
    8429: { name: 'Acondicionamiento', icon: 'perk-images/Styles/Resolve/Conditioning/Conditioning.png' },
    8451: { name: 'Crecimiento Excesivo', icon: 'perk-images/Styles/Resolve/Overgrowth/Overgrowth.png' },
    8453: { name: 'Revitalizar', icon: 'perk-images/Styles/Resolve/Revitalize/Revitalize.png' },
    8242: { name: 'Inquebrantable', icon: 'perk-images/Styles/Sorcery/Unflinching/Unflinching.png' },

    // Inspiración
    8304: { name: 'Calzado Mágico', icon: 'perk-images/Styles/Inspiration/MagicalFootwear/MagicalFootwear.png' },
    8321: { name: 'Reembolso', icon: 'perk-images/Styles/Inspiration/CashBack/CashBack2.png' },
    8345: { name: 'Entrega de Galletas', icon: 'perk-images/Styles/Inspiration/BiscuitDelivery/BiscuitDelivery.png' },
    8313: { name: 'Tónico Triple', icon: 'perk-images/Styles/Inspiration/PerfectTiming/AlchemistCabinet.png' },
    8347: { name: 'Perspicacia Cósmica', icon: 'perk-images/Styles/Inspiration/CosmicInsight/CosmicInsight.png' },
    8410: { name: 'Velocidad de Aproximación', icon: 'perk-images/Styles/Resolve/ApproachVelocity/ApproachVelocity.png' },

    // Dominación
    8112: { name: 'Electrocutar', icon: 'perk-images/Styles/Domination/Electrocute/Electrocute.png' },
    8128: { name: 'Cosecha Oscura', icon: 'perk-images/Styles/Domination/DarkHarvest/DarkHarvest.png' },
    8139: { name: 'Sabor a Sangre', icon: 'perk-images/Styles/Domination/TasteOfBlood/GreenTerror_TasteOfBlood.png' },
    8143: { name: 'Impacto Súbito', icon: 'perk-images/Styles/Domination/SuddenImpact/SuddenImpact.png' },
    8138: { name: 'Recuerdo Macabro', icon: 'perk-images/Styles/Domination/GrislyMementos/GrislyMementos.png' },
    8135: { name: 'Cazador de Tesoros', icon: 'perk-images/Styles/Domination/TreasureHunter/TreasureHunter.png' },
    8106: { name: 'Cazador Definitivo', icon: 'perk-images/Styles/Domination/UltimateHunter/UltimateHunter.png' },
    8105: { name: 'Cazador Implacable', icon: 'perk-images/Styles/Domination/RelentlessHunter/RelentlessHunter.png' }
  };

  const SPELLS = {
    SummonerFlash: { name: 'Destello', desc: 'Teletransporte instantáneo corto para esquivar o hacer combos.' },
    SummonerDot: { name: 'Ignición', desc: 'Daño verdadero prolongado y Heridas Graves para asegurar kills.' },
    SummonerHaste: { name: 'Fantasmal', desc: 'Velocidad de movimiento explosiva para kiting y teamfights.' },
    SummonerTeleport: { name: 'Teleportación', desc: 'Control de oleada, presión en sidelane y presencia global.' },
    SummonerExhaust: { name: 'Extenuación', desc: 'Reduce un 35% el daño enemigo y ralentiza contra asesinos.' },
    SummonerBarrier: { name: 'Barrera', desc: 'Escudo inmediato en duelos cerrados de línea.' },
    SummonerBoost: { name: 'Limpiar', desc: 'Elimina aturdimientos e ignición frente a CC letal.' }
  };

  const ITEMS = {
    // Iniciales
    1055: 'Espada de Doran',
    1054: 'Escudo de Doran',
    1056: 'Anillo de Doran',
    1082: 'Sello Oscuro',
    1083: 'Sacrificio',
    2003: 'Poción de Vida',
    2031: 'Poción Reutilizable',

    // Botas
    3006: 'Grebas de Berserker',
    3158: 'Botas Jonias de la Lucidez',
    3020: 'Botas del Hechicero',
    3111: 'Botas de Mercurio',
    3047: 'Punteras de Acero Revestidas',
    3009: 'Botas de Rapidez',

    // AD / Crítico / Bruiser
    3153: 'Espada del Rey Arruinado',
    3032: 'Flechas Salvajes de Yun Tal',
    6672: 'Matakrakens',
    3031: 'Filo del Infinito',
    6673: 'Arcoescudo Inmortal',
    6333: 'Baile de la Muerte',
    3026: 'Ángel Guardián',
    3091: 'Final del Ingenio',
    3033: 'Recordatorio Letal',
    3036: 'Recuerdos de Lord Dominik',
    3139: 'Cimitarra Mercurial',
    3156: 'Fauces de Malmortius',
    3072: 'Sanguinaria',
    3046: 'Bailarín Espectral',
    3065: 'Apariencia Espiritual',
    3143: 'Presagio de Randuin',
    3742: 'Coraza del Muerto',

    // AP / Mago
    4629: 'Impulso Cósmico',
    3152: 'Cinturón Cohete Hextech',
    4633: 'Agrietador',
    3089: 'Sombrero Mortífero de Rabadon',
    3157: 'Reloj de Arena de Zhonya',
    3135: 'Báculo del Vacío',
    3137: 'Flor de la Cripta',
    4645: 'Llamasombría',
    3102: 'Velo de la Banshee',
    3041: 'Robaalmas de Mejai',
    3165: 'Morellonomicón',
    6653: 'Tormento de Liandry',
    4646: 'Sobrecarga Tormentosa'
  };

  const DIFFICULTY_META = {
    1: { label: 'Muy Fácil', className: 'diff-1', short: 'Fácil+' },
    2: { label: 'Fácil', className: 'diff-2', short: 'Fácil' },
    3: { label: 'Skill Matchup', className: 'diff-3', short: 'Skill' },
    4: { label: 'Difícil', className: 'diff-4', short: 'Difícil' },
    5: { label: 'Extrema / Ban', className: 'diff-5', short: 'Extrema' }
  };

  let currentVersion = DEFAULT_VERSION;
  const liveRunes = Object.assign({}, RUNES_FALLBACK);
  const liveTrees = Object.assign({}, TREES);
  const liveItems = Object.assign({}, ITEMS);
  const skinsCache = {};

  function createFallbackSvg(text) {
    const safe = String(text || '?').slice(0, 3).toUpperCase();
    return (
      'data:image/svg+xml;utf8,' +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="8" fill="#131826"/><rect x="2" y="2" width="60" height="60" rx="6" fill="none" stroke="#C89B3C" stroke-width="2"/><text x="32" y="39" text-anchor="middle" fill="#F0E6D2" font-family="sans-serif" font-size="18" font-weight="700">${safe}</text></svg>`
      )
    );
  }

  function champIcon(id) {
    return `https://ddragon.leagueoflegends.com/cdn/${currentVersion}/img/champion/${id}.png`;
  }

  function champSplash(id, skinNum) {
    const num = Number.isFinite(Number(skinNum)) ? Number(skinNum) : 0;
    return `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${id}_${num}.jpg`;
  }

  function itemIcon(id) {
    return `https://ddragon.leagueoflegends.com/cdn/${currentVersion}/img/item/${id}.png`;
  }

  function spellIcon(id) {
    return `https://ddragon.leagueoflegends.com/cdn/${currentVersion}/img/spell/${id}.png`;
  }

  function runeIcon(id) {
    const info = liveRunes[id] || liveTrees[id];
    if (!info || !info.icon) return createFallbackSvg('R');
    return `https://ddragon.leagueoflegends.com/cdn/img/${info.icon}`;
  }

  function getRuneName(id) {
    return (liveRunes[id] && liveRunes[id].name) || (liveTrees[id] && liveTrees[id].name) || `Runa ${id}`;
  }

  function getTreeName(id) {
    return (liveTrees[id] && liveTrees[id].name) || `Rama ${id}`;
  }

  function getItemName(id) {
    return liveItems[id] || `Ítem #${id}`;
  }

  function getSpellInfo(id) {
    return SPELLS[id] || { name: id.replace('Summoner', ''), desc: '' };
  }

  function getDifficultyMeta(level) {
    return DIFFICULTY_META[level] || DIFFICULTY_META[3];
  }

  async function initDDragon() {
    try {
      const verRes = await fetch('https://ddragon.leagueoflegends.com/api/versions.json');
      if (!verRes.ok) return currentVersion;
      const versions = await verRes.json();
      if (Array.isArray(versions) && versions.length > 0) {
        currentVersion = versions[0];
      }

      // Cargar runas actualizadas en español
      try {
        const runesRes = await fetch(
          `https://ddragon.leagueoflegends.com/cdn/${currentVersion}/data/es_MX/runesReforged.json`
        );
        if (runesRes.ok) {
          const trees = await runesRes.json();
          trees.forEach((tree) => {
            liveTrees[tree.id] = { name: tree.name, icon: tree.icon };
            (tree.slots || []).forEach((slot) => {
              (slot.runes || []).forEach((r) => {
                liveRunes[r.id] = { name: r.name, icon: r.icon };
              });
            });
          });
        }
      } catch (_) {
        // Mantiene respaldo local
      }

      // Cargar nombres de ítems actualizados en español
      try {
        const itemRes = await fetch(
          `https://ddragon.leagueoflegends.com/cdn/${currentVersion}/data/es_MX/item.json`
        );
        if (itemRes.ok) {
          const itemPayload = await itemRes.json();
          const data = itemPayload.data || {};
          Object.keys(data).forEach((itemId) => {
            if (data[itemId] && data[itemId].name) {
              liveItems[Number(itemId)] = data[itemId].name;
            }
          });
        }
      } catch (_) {
        // Mantiene respaldo local
      }
    } catch (_) {
      // Mantiene versión por defecto si está sin conexión
    }
    return currentVersion;
  }

  async function fetchChampionSkins(champId, fallbackSkins) {
    if (skinsCache[champId]) return skinsCache[champId];
    try {
      const res = await fetch(
        `https://ddragon.leagueoflegends.com/cdn/${currentVersion}/data/es_MX/champion/${champId}.json`
      );
      if (res.ok) {
        const json = await res.json();
        const champData = json.data && json.data[champId];
        if (champData && Array.isArray(champData.skins)) {
          const parsed = champData.skins.map((s) => ({
            num: s.num,
            name: s.name === 'default' ? `${champData.name} Clásico` : s.name
          }));
          skinsCache[champId] = parsed;
          return parsed;
        }
      }
    } catch (_) {
      // Usa lista de respaldo
    }
    skinsCache[champId] = fallbackSkins || [{ num: 0, name: `${champId} Clásico` }];
    return skinsCache[champId];
  }

  window.VLADSUO_DDRAGON = {
    getVersion: () => currentVersion,
    TREES: liveTrees,
    RUNES: liveRunes,
    SPELLS,
    ITEMS: liveItems,
    DIFFICULTY_META,
    champIcon,
    champSplash,
    itemIcon,
    spellIcon,
    runeIcon,
    getRuneName,
    getTreeName,
    getItemName,
    getSpellInfo,
    getDifficultyMeta,
    createFallbackSvg,
    initDDragon,
    fetchChampionSkins
  };
})();
