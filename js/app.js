import { GAMES, GAME_LIST } from './games-data.js';
import { calculate } from './calculator.js';
import { BLUEPRINTS } from './blueprints.js';

const view = document.getElementById('view');

// ---------- utils ----------
function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) el.setAttribute(k, v);
  }
  for (const c of children.flat()) {
    if (c == null || c === false) continue;
    el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  }
  return el;
}

function fmt(n) {
  if (!isFinite(n)) return '∞';
  if (n >= 100) return n.toFixed(0);
  if (n >= 10)  return n.toFixed(1);
  return n.toFixed(2);
}

function itemLabel(game, id) {
  const it = game.items[id];
  if (!it) return id;
  return `${it.emoji ? it.emoji + ' ' : ''}${it.name}`;
}

// ---------- home ----------
function renderHome() {
  const searchInput = h('input', { type: 'search', placeholder: 'Search a game… (satisfactory, minecraft, anno 117…)' });
  const grid = h('div', { class: 'game-grid' });

  function paint(query) {
    grid.innerHTML = '';
    const q = query.trim().toLowerCase();
    const matches = GAME_LIST.filter(g =>
      !q ||
      g.name.toLowerCase().includes(q) ||
      g.tagline.toLowerCase().includes(q) ||
      g.tags.some(t => t.toLowerCase().includes(q))
    );
    if (matches.length === 0) {
      grid.appendChild(h('div', { class: 'empty' }, `No games match "${query}" yet. More are coming — try satisfactory, minecraft, or anno 117.`));
      return;
    }
    for (const g of matches) {
      grid.appendChild(
        h('a', { class: 'game-card', href: `#/game/${g.id}` },
          h('span', { class: 'emoji' }, g.emoji),
          h('h3', {}, g.name),
          h('p', {}, g.tagline),
          h('div', { class: 'tags' }, ...g.tags.map(t => h('span', { class: 'tag' }, t))),
        )
      );
    }
  }

  searchInput.addEventListener('input', e => paint(e.target.value));

  view.innerHTML = '';
  view.appendChild(
    h('section', { class: 'hero' },
      h('h1', { html: 'Plan any factory. <span class="accent">Any game.</span>' }),
      h('p', {},
        'Tell Factory Forge what you want to produce and at what rate — it figures out ' +
        'every building, raw resource, and power draw. Browse community blueprints too.'),
      h('div', { class: 'search' }, searchInput),
    )
  );
  view.appendChild(grid);
  paint('');
  searchInput.focus();
}

// ---------- game page ----------
function renderGame(gameId) {
  const game = GAMES[gameId];
  if (!game) {
    view.innerHTML = '';
    view.appendChild(h('p', {}, 'Unknown game. ',
      h('a', { href: '#/' }, 'Back to home.')));
    return;
  }

  // item picker options: sort by name, exclude raws from the output dropdown
  // (you can't "produce" raw from nothing — but we'll still allow for completeness)
  const produceable = Object.entries(game.items)
    .filter(([id]) => !game.raw.includes(id) || game.recipes.some(r => r.output_item === id))
    .sort((a, b) => a[1].name.localeCompare(b[1].name));

  const defaultItem = produceable[0]?.[0];

  // UI elements
  const itemSel = h('select');
  for (const [id, it] of produceable) {
    itemSel.appendChild(h('option', { value: id }, `${it.emoji || ''} ${it.name}`));
  }

  const qtyInput = h('input', {
    type: 'number', min: '0.01', step: '0.1', value: game.type === 'rate' ? '60' : '16'
  });

  const powerBudget = h('input', {
    type: 'number', min: '0', step: '10', placeholder: 'optional',
  });

  const results = h('div');

  function run() {
    const itemId = itemSel.value;
    const target = parseFloat(qtyInput.value);
    if (!itemId || !(target > 0)) {
      results.innerHTML = '';
      return;
    }
    const result = calculate(game, itemId, target);
    renderResults(game, result, results, powerBudget.value);
  }

  itemSel.addEventListener('change', run);
  qtyInput.addEventListener('input', run);
  powerBudget.addEventListener('input', run);

  if (defaultItem) itemSel.value = defaultItem;

  view.innerHTML = '';
  view.appendChild(
    h('div', { class: 'game-header' },
      h('div', {},
        h('h1', {}, h('span', { class: 'emoji' }, game.emoji), game.name),
        h('div', { class: 'sub' }, game.tagline),
      ),
      h('a', { class: 'btn', href: `#/blueprints#${game.id}` }, 'Blueprints for this game →'),
    )
  );

  if (game.notice) {
    view.appendChild(h('div', { class: 'notice' }, game.notice));
  }

  view.appendChild(
    h('section', { class: 'builder' },
      h('div', {},
        h('label', {}, 'What do you want to produce?'),
        itemSel,
      ),
      h('div', {},
        h('label', {}, game.type === 'rate'
          ? `Target rate (${game.rateUnit})`
          : `How many do you want?`),
        qtyInput,
      ),
      h('div', { class: 'specs' },
        h('div', {},
          h('label', {}, game.powerUnit
            ? `Power/worker budget (${game.powerUnit}) — optional`
            : 'Budget — optional'),
          powerBudget,
        ),
      ),
    )
  );

  view.appendChild(results);
  run();
}

function renderResults(game, result, container, powerBudgetRaw) {
  container.innerHTML = '';
  const panels = h('div', { class: 'panels' });

  // ---- left: stages (one block per recipe depth)
  const stagesPanel = h('section', { class: 'panel' },
    h('h2', {}, 'Rough design — production stages'),
  );

  const stagesWrap = h('div', { class: 'stages' });
  // deepest stage is closest to raw — reverse so raws appear first (left-to-right flow)
  const reversed = [...result.stages].reverse();
  reversed.forEach((nodes, i) => {
    const stage = h('div', { class: 'stage' },
      h('div', { class: 'stage-label' }, `Stage ${i + 1}${i === 0 ? ' — raw intake' : i === reversed.length - 1 ? ' — final output' : ''}`),
    );
    for (const node of nodes) {
      stage.appendChild(renderNode(game, node));
    }
    stagesWrap.appendChild(stage);
  });
  stagesPanel.appendChild(stagesWrap);

  // ---- right: summary
  const summaryPanel = h('section', { class: 'panel' },
    h('h2', {}, 'Totals'),
  );

  // Raw resources
  const rawEntries = Object.entries(result.raws).sort((a, b) => b[1] - a[1]);
  summaryPanel.appendChild(h('div', { class: 'summary-row' },
    h('span', { class: 'k' }, 'Raw resources'), h('span', {}, '')));
  for (const [id, n] of rawEntries) {
    summaryPanel.appendChild(
      h('div', { class: 'summary-row' },
        h('span', { class: 'k' }, itemLabel(game, id)),
        h('span', { class: 'v accent' },
          game.type === 'rate' ? `${fmt(n)} ${game.rateUnit}` : `${Math.ceil(n)}`),
      )
    );
  }

  // Buildings
  const buildingEntries = Object.entries(result.buildings).sort((a, b) => b[1] - a[1]);
  if (buildingEntries.length) {
    summaryPanel.appendChild(h('div', { class: 'summary-row' },
      h('span', { class: 'k' }, 'Buildings'), h('span', {}, '')));
    for (const [name, n] of buildingEntries) {
      summaryPanel.appendChild(
        h('div', { class: 'summary-row' },
          h('span', { class: 'k' }, name),
          h('span', { class: 'v' },
            game.type === 'rate' ? `${fmt(n)}  →  build ${Math.ceil(n)}` : `${n} craft${n === 1 ? '' : 's'}`),
        )
      );
    }
  }

  // Power
  if (game.powerUnit && result.totalPower > 0) {
    const budget = parseFloat(powerBudgetRaw);
    const over = budget > 0 && result.totalPower > budget;
    summaryPanel.appendChild(
      h('div', { class: 'summary-row' },
        h('span', { class: 'k' }, `Total ${game.powerUnit}`),
        h('span', { class: 'v', style: over ? 'color:var(--warn)' : 'color:var(--ok)' },
          `${fmt(result.totalPower)} ${game.powerUnit}${budget > 0 ? ` / ${budget} budget` : ''}`),
      )
    );
    if (over) {
      summaryPanel.appendChild(h('div', { class: 'notice' },
        `Over budget by ${fmt(result.totalPower - budget)} ${game.powerUnit}. Consider alternate recipes or a lower target rate.`));
    }
  }

  panels.appendChild(stagesPanel);
  panels.appendChild(summaryPanel);
  container.appendChild(panels);
}

function renderNode(game, node) {
  const item = game.items[node.item] || { name: node.item };
  if (node.raw) {
    return h('div', { class: 'node raw' },
      h('div', { class: 'title' }, h('span', { class: 'emoji' }, item.emoji || ''), item.name),
      h('div', { class: 'rate' },
        game.type === 'rate' ? `${fmt(node.need)} ${game.rateUnit}` : `${Math.ceil(node.need)} total`),
      h('div', { class: 'meta' }, 'Raw — mine / gather / import'),
    );
  }
  const bName = node.recipe.building;
  const perBuilding = node.recipe.outputs.find(o => o.item === node.item).qty
    * (game.type === 'rate' ? (60 / node.recipe.time_s) : 1);

  return h('div', { class: 'node' },
    h('div', { class: 'title' }, h('span', { class: 'emoji' }, item.emoji || ''), item.name),
    h('div', { class: 'rate' },
      game.type === 'rate' ? `${fmt(node.need)} ${game.rateUnit}` : `${Math.ceil(node.need)} total`),
    h('div', { class: 'building', html:
      game.type === 'rate'
        ? `${bName} × <b>${fmt(node.units)}</b> (build ${Math.ceil(node.units)})`
        : `${bName} × <b>${node.units}</b> craft${node.units === 1 ? '' : 's'}`
    }),
    h('div', { class: 'meta' },
      game.type === 'rate'
        ? `Each ${bName.toLowerCase()} makes ${fmt(perBuilding)} ${game.rateUnit}`
        : `Recipe yields ${node.recipe.outputs.find(o => o.item === node.item).qty} per craft`),
  );
}

// ---------- blueprints page ----------
function renderBlueprints() {
  view.innerHTML = '';
  view.appendChild(
    h('section', {},
      h('h1', {}, '📐 Blueprints & Schematics'),
      h('p', { style: 'color:var(--muted);max-width:680px' },
        'Curated links to reputable community blueprint libraries. Entries marked ',
        h('b', {}, 'Direct download'),
        ' will let you grab files from the source site; others are browsable hubs where ' +
        'the community shares layouts. We link rather than mirror so authors keep control and credit.'),
    )
  );

  for (const game of GAME_LIST) {
    const list = BLUEPRINTS[game.id] || [];
    const section = h('section', { class: 'panel', id: game.id, style: 'margin-bottom:20px' },
      h('h2', {}, `${game.emoji}  ${game.name}`),
    );
    const ul = h('ul', { class: 'bp-list' });
    for (const bp of list) {
      ul.appendChild(
        h('li', {},
          h('div', {},
            h('a', { href: bp.url, target: '_blank', rel: 'noopener' }, bp.title),
            bp.direct ? h('span', { style: 'color:var(--ok);font-size:12px;margin-left:8px' }, '• Direct download')
                      : h('span', { style: 'color:var(--muted);font-size:12px;margin-left:8px' }, '• Browse hub'),
          ),
          h('div', { class: 'src' }, bp.source, ' — ', bp.desc),
        )
      );
    }
    section.appendChild(ul);
    view.appendChild(section);
  }
}

// ---------- about ----------
function renderAbout() {
  view.innerHTML = '';
  view.appendChild(
    h('section', { class: 'about' },
      h('h1', {}, 'About Factory Forge'),
      h('p', {},
        'An advanced, game-agnostic production calculator. You tell it what you want to make — ' +
        'and how many (or per minute) — and it figures out:'),
      h('ul', {},
        h('li', {}, 'Every recipe in the chain, grouped by production stage'),
        h('li', {}, 'How many of each building to place'),
        h('li', {}, 'Raw resource intake totals'),
        h('li', {}, 'Power / worker draw (where applicable), checked against an optional budget'),
      ),
      h('h3', {}, 'Games included'),
      h('p', {}, 'Satisfactory, Minecraft, Anno 117: Pax Romana. Adding a game means editing one data file — ',
        h('code', {}, 'js/games-data.js'), ' — with the game\'s items, recipes, and buildings.'),
      h('h3', {}, 'Blueprints'),
      h('p', {}, 'Factory Forge links out to community blueprint repos rather than mirroring them locally. That keeps downloads current, respects authors, and avoids hosting files we can\'t maintain. See the Blueprints tab.'),
      h('h3', {}, 'Known caveats'),
      h('ul', {},
        h('li', {}, 'Anno 117 recipe ratios are community-estimated and should be tuned against live game values.'),
        h('li', {}, 'Satisfactory alternate recipes are not modelled yet — the default recipe is used.'),
        h('li', {}, 'Minecraft mode reports total crafts, not per-minute rates, because it\'s a manual-crafting game.'),
      ),
    )
  );
}

// ---------- router ----------
function route() {
  const hash = location.hash || '#/';
  if (hash.startsWith('#/game/')) {
    return renderGame(hash.slice('#/game/'.length));
  }
  if (hash.startsWith('#/blueprints')) return renderBlueprints();
  if (hash.startsWith('#/about')) return renderAbout();
  return renderHome();
}

window.addEventListener('hashchange', route);
route();
