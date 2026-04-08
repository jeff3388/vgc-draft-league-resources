#!/usr/bin/env node
// VGC Draft League Resources CLI
// Usage: node cli.js [--tier <tier> | --budget <points> | --all]

const draftValues = [
  { pokemon: "Koraidon",       tier: "S", points: 28, reason: "Best restricted, sun core, 670 BST" },
  { pokemon: "Miraidon",       tier: "S", points: 26, reason: "Best restricted, Electric Terrain" },
  { pokemon: "Kyogre",         tier: "S", points: 24, reason: "Water Spout sweep, permanent rain" },
  { pokemon: "Calyrex-Shadow", tier: "S", points: 25, reason: "165 SpA sweep potential" },
  { pokemon: "Incineroar",     tier: "A", points: 16, reason: "Fake Out + Intimidate utility" },
  { pokemon: "Flutter Mane",   tier: "A", points: 14, reason: "Quark Drive 135 SpA" },
  { pokemon: "Iron Hands",     tier: "A", points: 12, reason: "154 HP TR abuser, Quark Drive" },
  { pokemon: "Tornadus",       tier: "A", points: 11, reason: "Tailwind + Prankster support" },
  { pokemon: "Amoonguss",      tier: "B", points: 9,  reason: "Spore + Rage Powder redirect" },
  { pokemon: "Rillaboom",      tier: "B", points: 8,  reason: "Grassy Glide priority + Fake Out" },
  { pokemon: "Cresselia",      tier: "B", points: 8,  reason: "TR setter + Moon Dew recovery" },
  { pokemon: "Chien-Pao",      tier: "B", points: 7,  reason: "Supreme Overlord + physical sweep" },
  { pokemon: "Porygon2",       tier: "C", points: 5,  reason: "Eviolite TR setter, Download boost" },
  { pokemon: "Farigiraf",      tier: "C", points: 5,  reason: "TR setter + Armor Tail priority block" },
  { pokemon: "Whimsicott",     tier: "C", points: 4,  reason: "Prankster Encore/Tailwind" },
  { pokemon: "Dondozo",        tier: "C", points: 4,  reason: "Tatsugiri combo, massive bulk" },
  { pokemon: "Kingambit",      tier: "C", points: 4,  reason: "Supreme Overlord + Sucker Punch" },
  { pokemon: "Urshifu-RS",     tier: "C", points: 5,  reason: "Surging Strikes bypasses Protect" },
  { pokemon: "Landorus-T",     tier: "C", points: 4,  reason: "Intimidate + Rock Slide utility" },
  { pokemon: "Grimmsnarl",     tier: "D", points: 2,  reason: "Screens setter, Prankster" },
  { pokemon: "Murkrow",        tier: "D", points: 1,  reason: "Prankster Tailwind, Perish Song" },
  { pokemon: "Chi-Yu",         tier: "D", points: 3,  reason: "Beads of Ruin drops SpD 25%" },
  { pokemon: "Chien-Pao",      tier: "D", points: 2,  reason: "Budget option without Supreme Overlord stacks" },
];

const args = process.argv.slice(2);

if (args.includes("--tier")) {
  const tier = (args[args.indexOf("--tier") + 1] || "").toUpperCase();
  const filtered = draftValues.filter(p => p.tier === tier);
  if (filtered.length === 0) { console.log(`No Pokémon found in tier ${tier}`); process.exit(1); }
  console.log(`\n=== Tier ${tier} Draft Picks ===\n`);
  filtered.forEach(p => {
    console.log(`  ${p.pokemon.padEnd(18)} ${p.points} pts — ${p.reason}`);
  });

} else if (args.includes("--budget")) {
  const budget = parseInt(args[args.indexOf("--budget") + 1] || "100");
  console.log(`\n=== Budget Allocation for ${budget} Points ===`);
  console.log("\nRecommended distribution:\n");

  const restricted = draftValues.filter(p => p.tier === "S")[0];
  const support1   = draftValues.filter(p => p.tier === "A")[0];
  const support2   = draftValues.filter(p => p.tier === "A")[1];
  const utility1   = draftValues.filter(p => p.tier === "B")[0];
  const utility2   = draftValues.filter(p => p.tier === "B")[1];

  const picks = [restricted, support1, support2, utility1, utility2];
  let spent = picks.reduce((sum, p) => sum + p.points, 0);
  let remaining = budget - spent;

  picks.forEach(p => console.log(`  ${p.pokemon.padEnd(18)} ${p.points} pts`));
  console.log(`  ${"(remaining pool)".padEnd(18)} ${remaining} pts for rounds 6–12`);
  console.log(`\n  Total spent: ${spent}/${budget} | Remaining: ${remaining} pts`);

} else if (args.includes("--all")) {
  console.log("\n=== All Draft Values (Regulation G) ===\n");
  const tiers = ["S", "A", "B", "C", "D"];
  tiers.forEach(tier => {
    const picks = draftValues.filter(p => p.tier === tier);
    if (picks.length) {
      console.log(`--- Tier ${tier} ---`);
      picks.forEach(p => console.log(`  ${p.pokemon.padEnd(18)} ${p.points} pts — ${p.reason}`));
      console.log();
    }
  });

} else {
  console.log(`
VGC Draft League Resources CLI

Usage:
  node cli.js --tier <S|A|B|C|D>   Show all Pokémon in a draft tier
  node cli.js --budget <points>     Simulate budget recommendation
  node cli.js --all                 List all Pokémon by tier

Examples:
  node cli.js --tier S
  node cli.js --budget 100
  node cli.js --all
`);
}
