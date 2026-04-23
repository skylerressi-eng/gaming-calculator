// Requirement calculator.
// Two modes:
//   rate  — target is per-minute production rate; buildings are fractional (round up for builds).
//   craft — target is total items produced; crafts are integer counts.

function findRecipe(game, itemId) {
  return game.recipes.find(r => r.output_item === itemId);
}

function calcNode(game, itemId, need, mode) {
  const isRaw = game.raw.includes(itemId);
  const recipe = isRaw ? null : findRecipe(game, itemId);

  if (!recipe) {
    return { item: itemId, need, raw: true, children: [] };
  }

  const output = recipe.outputs.find(o => o.item === itemId);
  let units; // how many "runs" of the recipe are needed

  if (mode === 'rate') {
    // need is per minute. per-building per-minute = output.qty * (60 / time_s)
    const perMin = output.qty * (60 / recipe.time_s);
    units = need / perMin; // fractional buildings (parallel machines)
  } else {
    // craft mode: need is total count, units = ceil(need / output.qty)
    units = Math.ceil(need / output.qty);
  }

  const children = recipe.inputs.map(inp => {
    const inputNeed = mode === 'rate'
      ? inp.qty * (60 / recipe.time_s) * units
      : inp.qty * units;
    return calcNode(game, inp.item, inputNeed, mode);
  });

  return { item: itemId, need, recipe, units, children };
}

export function calculate(game, itemId, target) {
  const root = calcNode(game, itemId, target, game.type);

  // Aggregate: raw totals, building totals, power, stages by depth
  const raws = {};
  const buildings = {};
  const stages = [];
  let totalPower = 0;

  function walk(node, depth) {
    stages[depth] = stages[depth] || [];
    stages[depth].push(node);

    if (node.raw) {
      raws[node.item] = (raws[node.item] || 0) + node.need;
      return;
    }

    const bKey = node.recipe.building;
    if (!buildings[bKey]) buildings[bKey] = 0;
    buildings[bKey] += node.units;

    const bInfo = game.buildings[bKey];
    if (bInfo && typeof bInfo.power === 'number') {
      totalPower += bInfo.power * node.units;
    }

    node.children.forEach(c => walk(c, depth + 1));
  }
  walk(root, 0);

  return { root, stages, raws, buildings, totalPower };
}
