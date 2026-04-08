# VGC Draft League Resources — Pokemon Draft League Rules, Formats & Team Building Guide

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Last Commit](https://img.shields.io/github/last-commit/twjojo/vgc-draft-league-resources)
![Stars](https://img.shields.io/github/stars/twjojo/vgc-draft-league-resources)

A comprehensive resource for **Pokémon Draft League** — the growing competitive format where players draft a roster of Pokémon and compete using only their drafted pool. Covers rules, draft strategy, team building within constraints, and community resources.

---

## What Is a Pokémon Draft League?

Draft League is a community-organized competitive format:

1. **Draft Phase:** Players take turns selecting Pokémon from a pool (like fantasy sports)
2. **Season Play:** Each player builds VGC doubles teams using only their drafted Pokémon
3. **Playoffs:** Top players compete in a bracket-style playoff

**Why it's popular:**
- Forces creative team building within constraints
- More accessible than open VGC (no need to breed perfect Pokémon for every meta pick)
- Strong community and social element
- Rewards deep knowledge of underused Pokémon

---

## Draft Formats

### Standard Draft League Format

```
Pool Size:       Typically 10–12 Pokémon drafted per player
Draft Style:     Snake draft (1→N→N→1) or Auction
Battle Format:   VGC Doubles (bring 6, pick 4), Level 50
Season Length:   8–12 weeks of regular season + playoffs
Pokémon Source:  All 1025 Pokémon (may restrict legendaries)
```

### Regulation G Draft Ruleset (Common)

```
Restricted Legendaries: 1 per team OR banned (league decides)
Points System (Auction): Each player gets 100 points, bid on Pokémon
Snake Draft: Reverse order each round
Bans: Typically ban 3–5 broken options per league (Calyrex-Shadow, Zacian common bans)
```

### Point/Tier System (Auction Alternative)

```
S-Tier (25 pts): Koraidon, Miraidon, Kyogre, Calyrex-Shadow
A-Tier (15 pts): Incineroar, Flutter Mane, Iron Hands, Tornadus
B-Tier (10 pts): Amoonguss, Rillaboom, Cresselia, Chien-Pao
C-Tier (5 pts):  Porygon2, Farigiraf, Whimsicott, Dondozo
D-Tier (1 pt):   All remaining Pokémon

Total budget: 100 points per player
```

---

## Draft Strategy Guide

### Picking Order Priorities

**Rounds 1–2 (Foundation):**
- Secure your restricted Pokémon and primary attacker
- Aim for a clear archetype direction (sun, rain, TR, Tailwind)
- Do not over-commit to synergy — flexibility matters more early

**Rounds 3–5 (Support Core):**
- Add Fake Out users (Incineroar, Rillaboom, Weavile)
- Add redirection (Amoonguss, Indeedee)
- Add speed control (Tornadus for Tailwind OR Cresselia for Trick Room)

**Rounds 6–8 (Coverage & Depth):**
- Fill type coverage gaps identified in rounds 1–5
- Add a secondary attacker for flex leads
- Consider weather counter options

**Rounds 9–12 (Flex Picks):**
- Utility Pokémon (Grimmsnarl for screens, Whimsicott for Encore)
- Surprise options your opponents won't expect

---

## Draft Value Chart (Regulation G)

Estimated draft value relative to 100-point auction budget:

```json
[
  { "pokemon": "Koraidon",       "tier": "S", "points": 28, "reason": "Best restricted, sun core, 670 BST" },
  { "pokemon": "Miraidon",       "tier": "S", "points": 26, "reason": "Best restricted, Electric Terrain" },
  { "pokemon": "Kyogre",         "tier": "S", "points": 24, "reason": "Water Spout sweep, permanent rain" },
  { "pokemon": "Calyrex-Shadow", "tier": "S", "points": 25, "reason": "165 SpA sweep potential" },
  { "pokemon": "Incineroar",     "tier": "A", "points": 16, "reason": "Fake Out + Intimidate utility" },
  { "pokemon": "Flutter Mane",   "tier": "A", "points": 14, "reason": "Quark Drive 135 SpA" },
  { "pokemon": "Iron Hands",     "tier": "A", "points": 12, "reason": "154 HP TR abuser, Quark Drive" },
  { "pokemon": "Tornadus",       "tier": "A", "points": 11, "reason": "Tailwind + Prankster support" },
  { "pokemon": "Amoonguss",      "tier": "B", "points": 9,  "reason": "Spore + Rage Powder redirect" },
  { "pokemon": "Rillaboom",      "tier": "B", "points": 8,  "reason": "Grassy Glide priority + Fake Out" },
  { "pokemon": "Cresselia",      "tier": "B", "points": 8,  "reason": "TR setter + Moon Dew recovery" },
  { "pokemon": "Chien-Pao",      "tier": "B", "points": 7,  "reason": "Supreme Overlord + physical sweep" }
]
```

---

## Team Building in Draft League

### Key Difference from Open VGC

In open VGC you have access to any Pokémon. In Draft League:
- **You can only use your drafted Pokémon** — no replacing a bad pick
- **Depth matters** — 10-12 Pokémon needs to cover multiple archetypes
- **Versatility beats specialization** — Pokémon that fit multiple roles are more valuable

### Draft Team Archetypes to Target

```
Tailwind Offense (most flexible):
  Need: Fast Tailwind setter + 2–3 fast attackers + Fake Out user + redirect

Trick Room (high ceiling, harder to draft):
  Need: 2 TR setters + 2–3 slow strong attackers + Fake Out user

Sun Offense (requires restricted slot):
  Need: Koraidon OR Groudon + Fire-type attacker + Tailwind/TR setter

Balanced Bulky:
  Need: Intimidate user + redirect + 2 attackers covering different types
```

---

## Community Resources

| Resource | Description |
|----------|-------------|
| [Victory Road Draft League](https://victoryroadvgc.com) | One of the largest organized VGC Draft Leagues — seasonal format, Discord community |
| [Pokémon Draft League Discord](https://discord.gg/pokemondraftleague) | Community hub for finding leagues, rules discussion, and draft strategy |
| [r/pokemondraftleague](https://www.reddit.com/r/pokemondraftleague/) | Subreddit for Draft League players |
| [Showdown Draft League Room](https://pokemonshowdown.com/rooms/draftleague) | Official PS room for Draft League players |

---

## Hosting Your Own Draft League

### Minimum Requirements
- 6–10 players
- Agreement on ruleset (format, bans, draft style)
- Communication platform (Discord recommended)
- Battle platform (Pokémon Showdown)
- Score tracker (Google Sheets template below)

### Season Tracker Template (Google Sheets)

```
Columns: Player | W | L | Pokémon Drafted | Points For | Points Against | Notes
```

### Draft Order Tools
- [Wheel of Names](https://wheelofnames.com) — Randomize draft order
- [Challonge](https://challonge.com) — Bracket and schedule management

---

## How to Use This Repo

```bash
git clone https://github.com/twjojo/vgc-draft-league-resources
cd vgc-draft-league-resources

# Show draft values for all S-tier picks
node cli.js --tier S

# Simulate a budget recommendation for 100 points
node cli.js --budget 100

# List all Pokémon by tier
node cli.js --all
```

---

## Related Tools

- [VGC competitive strategy guides](https://pokestats.cc/guides) — In-depth guides for top Draft League Pokémon like Incineroar, Koraidon, and Flutter Mane
- [Team weakness analyzer](https://pokestats.cc/pokedex/team-weakness) — Check your drafted roster for type coverage holes before the season starts

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) to add resources, update draft values, or contribute community links.

---

## License

MIT License.
