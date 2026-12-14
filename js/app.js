/**
 * Controlador principal de VladSuo Matchups (estilo Champion Select)
 */
(function () {
  const STORAGE_KEYS = {
    favs: 'vladsuo_favs_v1',
    skins: 'vladsuo_skins_v1',
    ingame: 'vladsuo_ingame_v1'
  };

  const profile = window.VLADSUO_PROFILE;
  const dd = window.VLADSUO_DDRAGON;
  const matchupsDb = window.VLADSUO_MATCHUPS || {};

  function safeParseJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // Ignora si el navegador bloquea storage en modo privado
    }
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const state = {
    champion: 'vladimir',
    enemyId: null,
    search: '',
    laneFilter: 'all',
    diffFilter: 'all',
    sortBy: 'alpha',
    inGameMode: Boolean(safeParseJson(STORAGE_KEYS.ingame, false)),
    favorites: safeParseJson(STORAGE_KEYS.favs, {}),
    skins: safeParseJson(STORAGE_KEYS.skins, {
      vladimir: profile.champions.vladimir.defaultSkin,
      yone: profile.champions.yone.defaultSkin,
      yasuo: profile.champions.yasuo.defaultSkin
    })
  };

  const els = {};

  function cacheElements() {
    els.body = document.body;
    els.splash = document.getElementById('splash-backdrop');
    els.patchBadge = document.getElementById('patch-badge');
    els.champTabs = Array.from(document.querySelectorAll('.champ-tab'));
    els.ingameToggle = document.getElementById('ingame-toggle');
    els.skinsBtn = document.getElementById('skins-btn');
    els.activeTitle = document.getElementById('active-champ-title');
    els.activePlaystyle = document.getElementById('active-champ-playstyle');
    els.activeTags = document.getElementById('active-champ-tags');
    els.rosterCounter = document.getElementById('roster-counter');
    els.sortSelect = document.getElementById('sort-select');
    els.searchInput = document.getElementById('enemy-search');
    els.clearSearch = document.getElementById('clear-search');
    els.lanePills = Array.from(document.querySelectorAll('[data-lane]'));
    els.diffPills = Array.from(document.querySelectorAll('[data-diff]'));
    els.enemyGrid = document.getElementById('enemy-grid');
    els.enemyEmpty = document.getElementById('enemy-empty');
    els.resetFiltersBtn = document.getElementById('reset-filters-btn');
    els.detailPanel = document.getElementById('matchup-detail-panel');
    els.twitchSlot = document.getElementById('twitch-embed-slot');
    els.opggGrid = document.getElementById('opgg-accounts-grid');
    els.multisearchLink = document.getElementById('multisearch-link');
    els.skinModal = document.getElementById('skin-modal');
    els.skinGrid = document.getElementById('skin-grid');
    els.closeSkinModal = document.getElementById('close-skin-modal');
    els.toast = document.getElementById('toast');
  }

  let toastTimer = null;
  function showToast(message) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2400);
  }

  function getMatchupsFor(champKey) {
    return Array.isArray(matchupsDb[champKey]) ? matchupsDb[champKey] : [];
  }

  function getFavKey(champKey, enemyId) {
    return `${champKey}:${enemyId}`;
  }

  function isFavorite(champKey, enemyId) {
    return Boolean(state.favorites[getFavKey(champKey, enemyId)]);
  }

  function toggleFavorite(champKey, enemyId) {
    const key = getFavKey(champKey, enemyId);
    if (state.favorites[key]) {
      delete state.favorites[key];
    } else {
      state.favorites[key] = true;
    }
    saveJson(STORAGE_KEYS.favs, state.favorites);
  }

  function getFilteredMatchups() {
    const list = getMatchupsFor(state.champion).slice();
    const q = state.search.trim().toLowerCase();

    const filtered = list.filter((m) => {
      if (q) {
        const hay = `${m.enemyName} ${m.enemyId} ${m.lane} ${m.summary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      if (state.laneFilter === 'fav') {
        if (!isFavorite(state.champion, m.enemyId)) return false;
      } else if (state.laneFilter !== 'all') {
        if (!String(m.lane).toLowerCase().includes(state.laneFilter.toLowerCase())) {
          return false;
        }
      }

      if (state.diffFilter === 'easy' && m.difficulty > 2) return false;
      if (state.diffFilter === 'skill' && m.difficulty !== 3) return false;
      if (state.diffFilter === 'hard' && m.difficulty < 4) return false;

      return true;
    });

    filtered.sort((a, b) => {
      if (state.sortBy === 'hardest') {
        return b.difficulty - a.difficulty || a.enemyName.localeCompare(b.enemyName, 'es');
      }
      if (state.sortBy === 'easiest') {
        return a.difficulty - b.difficulty || a.enemyName.localeCompare(b.enemyName, 'es');
      }
      return a.enemyName.localeCompare(b.enemyName, 'es');
    });

    return filtered;
  }

  function getActiveMatchup() {
    const all = getMatchupsFor(state.champion);
    if (!all.length) return null;
    const exact = all.find((m) => m.enemyId.toLowerCase() === String(state.enemyId || '').toLowerCase());
    if (exact) return exact;
    const filtered = getFilteredMatchups();
    return filtered[0] || all[0];
  }

  function syncHash() {
    const matchup = getActiveMatchup();
    if (!matchup) return;
    const targetHash = `#${state.champion}/${matchup.enemyId.toLowerCase()}`;
    if (window.location.hash !== targetHash) {
      history.replaceState(null, '', targetHash);
    }
  }

  function applyHashRoute() {
    const raw = (window.location.hash || '').replace(/^#/, '').trim();
    if (!raw) return;
    const parts = raw.split('/');
    const champCandidate = parts[0].toLowerCase();
    if (profile.champions[champCandidate]) {
      state.champion = champCandidate;
    }
    if (parts[1]) {
      const list = getMatchupsFor(state.champion);
      const found = list.find((m) => m.enemyId.toLowerCase() === parts[1].toLowerCase());
      if (found) {
        state.enemyId = found.enemyId;
      }
    }
  }

  function renderHeader() {
    const champMeta = profile.champions[state.champion];
    els.body.setAttribute('data-champion', state.champion);

    const skinNum =
      state.skins[state.champion] != null ? state.skins[state.champion] : champMeta.defaultSkin;
    els.splash.style.backgroundImage = `url('${dd.champSplash(champMeta.id, skinNum)}')`;

    els.champTabs.forEach((btn) => {
      const key = btn.getAttribute('data-champ');
      const isActive = key === state.champion;
      btn.classList.toggle('is-active', isActive);
      const img = document.getElementById(`tab-img-${key}`);
      const cMeta = profile.champions[key];
      if (img && cMeta) {
        img.src = dd.champIcon(cMeta.id);
        img.onerror = function () {
          this.onerror = null;
          this.src = dd.createFallbackSvg(cMeta.name);
        };
      }
      const countEl = document.getElementById(`count-${key}`);
      if (countEl) {
        countEl.textContent = String(getMatchupsFor(key).length);
      }
    });

    els.ingameToggle.setAttribute('aria-pressed', String(state.inGameMode));
    els.ingameToggle.classList.toggle('is-active', state.inGameMode);

    els.activeTitle.textContent = `${champMeta.name} — ${champMeta.title}`;
    els.activePlaystyle.textContent = champMeta.playstyle;
    els.activeTags.innerHTML = champMeta.tags
      .map((tag) => `<span class="identity-tag">${escapeHtml(tag)}</span>`)
      .join('');
  }

  function renderRoster() {
    const filtered = getFilteredMatchups();
    const total = getMatchupsFor(state.champion).length;
    els.rosterCounter.textContent = `Mostrando ${filtered.length} de ${total} matchups`;
    els.clearSearch.hidden = !state.search.trim();

    if (!filtered.length) {
      els.enemyGrid.innerHTML = '';
      els.enemyEmpty.hidden = false;
      return;
    }

    els.enemyEmpty.hidden = true;
    const active = getActiveMatchup();
    const activeEnemyId = active ? active.enemyId : '';

    els.enemyGrid.innerHTML = filtered
      .map((m) => {
        const diffMeta = dd.getDifficultyMeta(m.difficulty);
        const selected = m.enemyId === activeEnemyId;
        const fav = isFavorite(state.champion, m.enemyId);
        const fallback = dd.createFallbackSvg(m.enemyName);
        return `
          <div
            class="enemy-card ${selected ? 'is-selected' : ''}"
            role="option"
            tabindex="0"
            aria-selected="${selected}"
            data-enemy-id="${escapeHtml(m.enemyId)}"
          >
            <div class="enemy-avatar-wrap">
              <img
                src="${dd.champIcon(m.enemyId)}"
                alt="${escapeHtml(m.enemyName)}"
                loading="lazy"
                onerror="this.onerror=null;this.src='${fallback}'"
              />
              <span
                class="enemy-diff-strip"
                style="background: var(--diff-${m.difficulty})"
                title="${escapeHtml(diffMeta.label)}"
              ></span>
              <button
                type="button"
                class="enemy-fav-dot ${fav ? 'is-fav' : ''}"
                data-fav-id="${escapeHtml(m.enemyId)}"
                title="${fav ? 'Quitar de favoritos' : 'Guardar en favoritos'}"
                aria-label="Favorito ${escapeHtml(m.enemyName)}"
              >★</button>
            </div>
            <span class="enemy-card-name">${escapeHtml(m.enemyName)}</span>
            <span class="enemy-card-lane">${escapeHtml(m.lane)}</span>
          </div>
        `;
      })
      .join('');
  }

  function renderItemChips(ids) {
    return (ids || [])
      .map((id) => {
        const name = dd.getItemName(id);
        const fallback = dd.createFallbackSvg(name);
        return `
          <div class="item-chip" title="${escapeHtml(name)}">
            <img
              src="${dd.itemIcon(id)}"
              alt="${escapeHtml(name)}"
              loading="lazy"
              onerror="this.onerror=null;this.src='${fallback}'"
            />
            <span>${escapeHtml(name)}</span>
          </div>
        `;
      })
      .join('');
  }

  function renderRuneRow(runeId, isKeystone) {
    const name = dd.getRuneName(runeId);
    const fallback = dd.createFallbackSvg(name);
    return `
      <div class="rune-row ${isKeystone ? 'is-keystone' : ''}">
        <img
          class="rune-icon"
          src="${dd.runeIcon(runeId)}"
          alt="${escapeHtml(name)}"
          loading="lazy"
          onerror="this.onerror=null;this.src='${fallback}'"
        />
        <span>${escapeHtml(name)}</span>
      </div>
    `;
  }

  function renderDetail() {
    const m = getActiveMatchup();
    if (!m) {
      els.detailPanel.innerHTML =
        '<div class="empty-state"><p>No hay datos de matchup disponibles para este campeón.</p></div>';
      return;
    }

    state.enemyId = m.enemyId;
    syncHash();

    const champMeta = profile.champions[state.champion];
    const diffMeta = dd.getDifficultyMeta(m.difficulty);
    const fav = isFavorite(state.champion, m.enemyId);

    const pipsHtml = [1, 2, 3, 4, 5]
      .map((n) => `<span class="diff-pip ${n <= m.difficulty ? 'is-filled' : ''}"></span>`)
      .join('');

    const spellsHtml = (m.spells || [])
      .map((spId) => {
        const sp = dd.getSpellInfo(spId);
        const fallback = dd.createFallbackSvg(sp.name);
        return `
          <div class="spell-chip" title="${escapeHtml(sp.desc)}">
            <img
              src="${dd.spellIcon(spId)}"
              alt="${escapeHtml(sp.name)}"
              onerror="this.onerror=null;this.src='${fallback}'"
            />
            <span>${escapeHtml(sp.name)}</span>
          </div>
        `;
      })
      .join('');

    const cooldownsHtml = (m.enemyCooldowns || [])
      .map(
        (cd) => `
          <div class="cd-card">
            <div class="cd-top">
              <span class="cd-key">${escapeHtml(cd.key)}</span>
              <span class="cd-time">${escapeHtml(cd.cd)}</span>
            </div>
            <span class="cd-name">${escapeHtml(cd.name)}</span>
            <p class="cd-note">${escapeHtml(cd.note)}</p>
          </div>
        `
      )
      .join('');

    const tipsHtml = (m.explanation.tips || []).map((t) => `<li>${escapeHtml(t)}</li>`).join('');

    const heroHtml = `
      <div class="matchup-hero">
        <div class="matchup-versus">
          <div class="versus-portrait">
            <img
              src="${dd.champIcon(champMeta.id)}"
              alt="${escapeHtml(champMeta.name)}"
              onerror="this.onerror=null;this.src='${dd.createFallbackSvg(champMeta.name)}'"
            />
          </div>
          <span class="versus-badge">VS</span>
          <div class="versus-portrait is-enemy">
            <img
              src="${dd.champIcon(m.enemyId)}"
              alt="${escapeHtml(m.enemyName)}"
              onerror="this.onerror=null;this.src='${dd.createFallbackSvg(m.enemyName)}'"
            />
          </div>
          <div class="matchup-headline">
            <h1>${escapeHtml(champMeta.name)} vs ${escapeHtml(m.enemyName)}</h1>
            <div class="matchup-meta-row">
              <span class="lane-badge">${escapeHtml(m.lane)}</span>
              <span class="diff-meter ${diffMeta.className}">
                <span class="diff-pips" aria-hidden="true">${pipsHtml}</span>
                <span>Dificultad ${m.difficulty}/5 • ${escapeHtml(diffMeta.label)}</span>
              </span>
            </div>
          </div>
        </div>

        <div class="hero-actions">
          <button type="button" id="detail-fav-btn" class="hud-btn ${fav ? 'is-active' : ''}">
            <span>${fav ? '★ En Favoritos' : '☆ Favorito'}</span>
          </button>
          <button type="button" id="share-link-btn" class="hud-btn hud-btn-gold">
            <span>Copiar enlace</span>
          </button>
        </div>
      </div>

      <p class="matchup-summary-banner">${escapeHtml(m.summary)}</p>
    `;

    if (state.inGameMode) {
      els.detailPanel.innerHTML = `
        ${heroHtml}
        <div class="ingame-strip">
          <div>
            <strong>MODO IN-GAME ACTIVO</strong> — Cooldowns reales en niveles tempranos y ventanas de castigo frente a ${escapeHtml(m.enemyName)}.
          </div>
          <div class="spells-row" style="margin:0;padding:0;border:0;">${spellsHtml}</div>
        </div>

        <div class="subcard">
          <h3 class="subcard-title">
            <span>Cooldowns del Rival (${escapeHtml(m.enemyName)})</span>
            <span>Niveles 1 - 6</span>
          </h3>
          <div class="cooldowns-grid">${cooldownsHtml}</div>
        </div>

        <div class="loadout-grid">
          <div class="subcard">
            <h3 class="subcard-title"><span>Inicio & Botas + Core</span></h3>
            <div class="build-stage">
              <span class="build-stage-label">Inicio</span>
              <div class="items-row">${renderItemChips(m.items.start)}</div>
            </div>
            <div class="build-stage">
              <span class="build-stage-label">Botas & Core</span>
              <div class="items-row">${renderItemChips([m.items.boots].concat(m.items.core || []))}</div>
            </div>
          </div>
          <div class="subcard">
            <h3 class="subcard-title"><span>Claves Rápidas</span></h3>
            <ul class="tips-list">${tipsHtml}</ul>
          </div>
        </div>
      `;
    } else {
      const primaryTreeName = dd.getTreeName(m.runes.primaryTree);
      const secondaryTreeName = dd.getTreeName(m.runes.secondaryTree);
      const shardsHtml = (m.runes.shards || [])
        .map((sh) => `<span class="shard-pill">${escapeHtml(sh)}</span>`)
        .join('');

      els.detailPanel.innerHTML = `
        ${heroHtml}

        <div class="loadout-grid">
          <article class="subcard">
            <h3 class="subcard-title">
              <span>Hechizos & Runas</span>
              <span>${escapeHtml(primaryTreeName)} / ${escapeHtml(secondaryTreeName)}</span>
            </h3>
            <div class="spells-row">${spellsHtml}</div>
            <div class="runes-layout">
              <div class="rune-tree-col">
                <div class="tree-header">
                  <img
                    src="${dd.runeIcon(m.runes.primaryTree)}"
                    alt="${escapeHtml(primaryTreeName)}"
                    onerror="this.onerror=null;this.src='${dd.createFallbackSvg('P')}'"
                  />
                  <span>${escapeHtml(primaryTreeName)}</span>
                </div>
                ${renderRuneRow(m.runes.keystone, true)}
                ${(m.runes.primary || []).map((id) => renderRuneRow(id, false)).join('')}
              </div>
              <div class="rune-tree-col">
                <div class="tree-header">
                  <img
                    src="${dd.runeIcon(m.runes.secondaryTree)}"
                    alt="${escapeHtml(secondaryTreeName)}"
                    onerror="this.onerror=null;this.src='${dd.createFallbackSvg('S')}'"
                  />
                  <span>${escapeHtml(secondaryTreeName)}</span>
                </div>
                ${(m.runes.secondary || []).map((id) => renderRuneRow(id, false)).join('')}
              </div>
            </div>
            <div class="shards-row">${shardsHtml}</div>
          </article>

          <article class="subcard">
            <h3 class="subcard-title"><span>Build Recomendada</span></h3>
            <div class="build-stage">
              <span class="build-stage-label">Objetos Iniciales</span>
              <div class="items-row">${renderItemChips(m.items.start)}</div>
            </div>
            <div class="build-stage">
              <span class="build-stage-label">Botas</span>
              <div class="items-row">${renderItemChips([m.items.boots])}</div>
            </div>
            <div class="build-stage">
              <span class="build-stage-label">Core (3 Ítems Clave)</span>
              <div class="items-row">${renderItemChips(m.items.core)}</div>
            </div>
            <div class="build-stage">
              <span class="build-stage-label">Situacionales</span>
              <div class="items-row">${renderItemChips(m.items.situational)}</div>
            </div>
          </article>
        </div>

        <div class="analysis-grid">
          <article class="subcard">
            <h3 class="subcard-title"><span>Fase de Líneas (Niveles 1 - 6)</span></h3>
            <p class="analysis-text">${escapeHtml(m.explanation.laning)}</p>
          </article>
          <article class="subcard">
            <h3 class="subcard-title"><span>Mid / Late Game y Win Condition</span></h3>
            <p class="analysis-text">${escapeHtml(m.explanation.midLate)}</p>
          </article>
        </div>

        <article class="subcard">
          <h3 class="subcard-title"><span>Claves de VladSuo & Cooldowns del Rival</span></h3>
          <ul class="tips-list" style="margin-bottom: 14px;">${tipsHtml}</ul>
          <div class="cooldowns-grid">${cooldownsHtml}</div>
        </article>
      `;
    }

    const detailFavBtn = document.getElementById('detail-fav-btn');
    if (detailFavBtn) {
      detailFavBtn.addEventListener('click', () => {
        toggleFavorite(state.champion, m.enemyId);
        renderRoster();
        renderDetail();
      });
    }

    const shareBtn = document.getElementById('share-link-btn');
    if (shareBtn) {
      shareBtn.addEventListener('click', async () => {
        const url = window.location.href;
        try {
          await navigator.clipboard.writeText(url);
          showToast('Enlace del matchup copiado al portapapeles');
        } catch (_) {
          showToast('URL actualizada en la barra de direcciones');
        }
      });
    }
  }

  function renderCommunityHub() {
    if (els.multisearchLink) {
      els.multisearchLink.href = profile.multisearchLas;
    }

    els.opggGrid.innerHTML = profile.accounts
      .map(
        (acc) => `
          <a class="opgg-card" href="${escapeHtml(acc.url)}" target="_blank" rel="noopener noreferrer">
            <div class="opgg-card-top">
              <span class="region-badge ${acc.region === 'BR' ? 'is-br' : ''}">${escapeHtml(acc.region)}</span>
              <span class="opgg-role">${escapeHtml(acc.role)}</span>
            </div>
            <div class="opgg-summoner">
              ${escapeHtml(acc.name)}<span class="opgg-tag">#${escapeHtml(acc.tag)}</span>
            </div>
            <div class="opgg-champs">
              ${acc.champs.map((c) => `<span class="opgg-champ-pill">${escapeHtml(c)}</span>`).join('')}
            </div>
          </a>
        `
      )
      .join('');

    const isHttp = window.location.protocol === 'http:' || window.location.protocol === 'https:';
    const host = window.location.hostname;
    if (isHttp && host) {
      const iframe = document.createElement('iframe');
      iframe.src = `https://player.twitch.tv/?channel=${encodeURIComponent(
        profile.twitch.username
      )}&parent=${encodeURIComponent(host)}&muted=true`;
      iframe.allowFullscreen = true;
      iframe.title = 'Stream en vivo de VladSuo en Twitch';
      els.twitchSlot.innerHTML = '';
      els.twitchSlot.appendChild(iframe);
    } else {
      els.twitchSlot.innerHTML = `
        <div class="twitch-offline-card">
          <span class="hub-kicker">TWITCH PLAYER</span>
          <h3>twitch.tv/${escapeHtml(profile.twitch.username)}</h3>
          <p>
            El reproductor embebido de Twitch requiere abrir la página desde un dominio web (por ejemplo al publicarla gratis en GitHub Pages). Mientras tanto, puedes abrir el canal directo abajo.
          </p>
          <a
            href="${escapeHtml(profile.twitch.url)}"
            target="_blank"
            rel="noopener noreferrer"
            class="hud-btn hud-btn-twitch"
          >
            Ir al stream de VladSuo ↗
          </a>
        </div>
      `;
    }
  }

  async function openSkinModal() {
    const champMeta = profile.champions[state.champion];
    els.skinModal.hidden = false;
    els.skinGrid.innerHTML = '<p style="color:var(--text-secondary)">Cargando skins...</p>';

    const skins = await dd.fetchChampionSkins(champMeta.id, champMeta.fallbackSkins);
    const activeNum =
      state.skins[state.champion] != null ? state.skins[state.champion] : champMeta.defaultSkin;

    els.skinGrid.innerHTML = skins
      .map(
        (skin) => `
          <button
            type="button"
            class="skin-card ${Number(skin.num) === Number(activeNum) ? 'is-active' : ''}"
            data-skin-num="${skin.num}"
          >
            <img
              src="${dd.champSplash(champMeta.id, skin.num)}"
              alt="${escapeHtml(skin.name)}"
              loading="lazy"
            />
            <div class="skin-card-name">${escapeHtml(skin.name)}</div>
          </button>
        `
      )
      .join('');
  }

  function closeSkinModal() {
    els.skinModal.hidden = true;
  }

  function bindEvents() {
    els.champTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextChamp = btn.getAttribute('data-champ');
        if (!nextChamp || nextChamp === state.champion) return;
        state.champion = nextChamp;
        state.enemyId = null;
        renderHeader();
        renderRoster();
        renderDetail();
      });
    });

    els.ingameToggle.addEventListener('click', () => {
      state.inGameMode = !state.inGameMode;
      saveJson(STORAGE_KEYS.ingame, state.inGameMode);
      renderHeader();
      renderDetail();
    });

    els.searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      renderRoster();
    });

    els.clearSearch.addEventListener('click', () => {
      state.search = '';
      els.searchInput.value = '';
      renderRoster();
      els.searchInput.focus();
    });

    els.sortSelect.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderRoster();
    });

    els.lanePills.forEach((pill) => {
      pill.addEventListener('click', () => {
        state.laneFilter = pill.getAttribute('data-lane');
        els.lanePills.forEach((p) => p.classList.toggle('is-active', p === pill));
        renderRoster();
      });
    });

    els.diffPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        state.diffFilter = pill.getAttribute('data-diff');
        els.diffPills.forEach((p) => p.classList.toggle('is-active', p === pill));
        renderRoster();
      });
    });

    els.resetFiltersBtn.addEventListener('click', () => {
      state.search = '';
      state.laneFilter = 'all';
      state.diffFilter = 'all';
      els.searchInput.value = '';
      els.lanePills.forEach((p) => p.classList.toggle('is-active', p.getAttribute('data-lane') === 'all'));
      els.diffPills.forEach((p) => p.classList.toggle('is-active', p.getAttribute('data-diff') === 'all'));
      renderRoster();
    });

    els.enemyGrid.addEventListener('click', (e) => {
      const favBtn = e.target.closest('[data-fav-id]');
      if (favBtn) {
        e.stopPropagation();
        const favId = favBtn.getAttribute('data-fav-id');
        toggleFavorite(state.champion, favId);
        renderRoster();
        if (state.enemyId === favId) renderDetail();
        return;
      }

      const card = e.target.closest('[data-enemy-id]');
      if (card) {
        state.enemyId = card.getAttribute('data-enemy-id');
        renderRoster();
        renderDetail();
      }
    });

    els.enemyGrid.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('[data-enemy-id]');
        if (card) {
          e.preventDefault();
          state.enemyId = card.getAttribute('data-enemy-id');
          renderRoster();
          renderDetail();
        }
      }
    });

    els.skinsBtn.addEventListener('click', openSkinModal);
    els.closeSkinModal.addEventListener('click', closeSkinModal);
    els.skinModal.addEventListener('click', (e) => {
      if (e.target === els.skinModal) closeSkinModal();
    });

    els.skinGrid.addEventListener('click', (e) => {
      const card = e.target.closest('[data-skin-num]');
      if (!card) return;
      const skinNum = Number(card.getAttribute('data-skin-num'));
      state.skins[state.champion] = skinNum;
      saveJson(STORAGE_KEYS.skins, state.skins);
      renderHeader();
      closeSkinModal();
      showToast('Splash art actualizado');
    });

    window.addEventListener('hashchange', () => {
      applyHashRoute();
      renderHeader();
      renderRoster();
      renderDetail();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement !== els.searchInput && els.skinModal.hidden) {
        e.preventDefault();
        els.searchInput.focus();
      } else if (e.key === 'Escape' && !els.skinModal.hidden) {
        closeSkinModal();
      }
    });
  }

  async function init() {
    cacheElements();
    applyHashRoute();
    // Activa el estado visual inicial del filtro de dificultad
    const defaultDiff = els.diffPills.find((p) => p.getAttribute('data-diff') === 'all');
    if (defaultDiff) defaultDiff.classList.add('is-active');

    renderHeader();
    renderRoster();
    renderDetail();
    renderCommunityHub();
    bindEvents();

    const ver = await dd.initDDragon();
    if (els.patchBadge) {
      const parts = String(ver).split('.');
      els.patchBadge.textContent = `Parche ${parts[0]}.${parts[1] || '1'}`;
    }
    renderHeader();
    renderRoster();
    renderDetail();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
