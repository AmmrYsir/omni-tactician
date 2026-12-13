import type { CharacterCard } from '../engine/types.ts';

export const CATALOG_CHARACTERS: readonly CharacterCard[] = [
  {
    "id": "ororon",
    "name": "Ororon",
    "element": "electro",
    "weapon": "bow",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/ororon.png",
    "skills": [
      {
        "id": "ororon_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "electro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "ororon_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Deals 2 Electro DMG and creates a Spirit Orb ."
      },
      {
        "id": "ororon_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 3,
          "energy": 2
        },
        "damage": 2,
        "damageElement": "electro",
        "energyGain": 0,
        "summonId": "supersonic_oculus",
        "summonSpec": {
          "id": "supersonic_oculus",
          "name": "Supersonic Oculus",
          "element": "electro",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 2 Electro DMG and summons Supersonic Oculus ."
      }
    ]
  },
  {
    "id": "skirk",
    "name": "Skirk",
    "element": "cryo",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/skirk.png",
    "skills": [
      {
        "id": "skirk_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "cryo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "skirk_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "cryo",
          "matching": 2
        },
        "damage": 0,
        "damageElement": "cryo",
        "energyGain": 1,
        "description": "Gains 2 Serpent's Subtlety , then creates 1 Mutual Weapons Mentorship and adds it to your Hand. (Once per Round)"
      },
      {
        "id": "skirk_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "cryo",
          "matching": 3,
          "energy": 2
        },
        "damage": 0,
        "damageElement": "cryo",
        "energyGain": 0,
        "description": "Consumes all Serpent's Subtlety , deals Cryo DMG equal to the Serpent's Subtlety consumed, and deals 2 Piercing DMG to characters on standby. If 7 Serpent's Subtlety are consumed, deal 3 Piercing DMG to characters on standby instead."
      }
    ]
  },
  {
    "id": "consecrated_horned_crocodile",
    "name": "Consecrated Horned Crocodile",
    "element": "hydro",
    "weapon": "sword",
    "maxHp": 11,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/consecrated_horned_crocodile.png",
    "skills": [
      {
        "id": "consecrated_horned_crocodile_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "hydro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "consecrated_horned_crocodile_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Deals 3 Hydro DMG , puts up to 1 card with the highest original Elemental Dice cost in your Hand at the bottom of your deck, then creates 1 Bonecruncher's Energy Block and adds it to your Hand."
      },
      {
        "id": "consecrated_horned_crocodile_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "hydro",
          "matching": 3,
          "energy": 2
        },
        "damage": 4,
        "damageElement": "hydro",
        "energyGain": 0,
        "description": "Deals 4 Hydro DMG , then Discards up to 3 Bonecruncher's Energy Block cards. For each of those cards Discarded, heal the character on your team that has taken the most damage for 1 HP and increase their Max HP by 1."
      }
    ]
  },
  {
    "id": "escoffier",
    "name": "Escoffier",
    "element": "cryo",
    "weapon": "sword",
    "maxHp": 11,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/escoffier.png",
    "skills": [
      {
        "id": "escoffier_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "cryo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "escoffier_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "cryo",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "cryo",
        "energyGain": 1,
        "summonId": "cooking_mek_cold_storage_mode",
        "summonSpec": {
          "id": "cooking_mek_cold_storage_mode",
          "name": "Cooking Mek: Cold Storage Mode",
          "element": "cryo",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 1 Cryo DMG , summons Cooking Mek: Cold Storage Mode ."
      },
      {
        "id": "escoffier_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "cryo",
          "matching": 3,
          "energy": 2
        },
        "damage": 1,
        "damageElement": "cryo",
        "energyGain": 0,
        "healTeam": 2,
        "description": "Deals 1 Cryo DMG , heals all your characters for 2 HP."
      }
    ]
  },
  {
    "id": "gaming",
    "name": "Gaming",
    "element": "pyro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/gaming.png",
    "skills": [
      {
        "id": "gaming_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "pyro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "gaming_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "pyro",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Deals 1 Pyro DMG . Attaches Wushou Arts to self and switches to your next character. Special Effect Wushou Arts Before your character chooses their action, if the character to which this is attached is your active character, use the Skill: Charmed Cloudstrider."
      },
      {
        "id": "gaming_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 3,
          "energy": 3
        },
        "damage": 2,
        "damageElement": "pyro",
        "energyGain": 0,
        "description": "Deals 2 Pyro DMG . Attaches Suanni: Man Chai to self. Special Effect Suanni: Man Chai The attached character's Elemental Skill spends 1 fewer Elemental Die and deals +1 DMG.[nlWhen the attached character uses an Elemental Skill: If their current HP is 5 or higher, they don't spend their Usage(s). Instead, they take 1 Piercing DMG."
      }
    ]
  },
  {
    "id": "black_serpent_knight_rockbreaker_ax",
    "name": "Black Serpent Knight: Rockbreaker Ax",
    "element": "geo",
    "weapon": "sword",
    "maxHp": 12,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/black_serpent_knight_rockbreaker_ax.png",
    "skills": [
      {
        "id": "black_serpent_knight_rockbreaker_ax_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "geo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "black_serpent_knight_rockbreaker_ax_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "geo",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "geo",
        "energyGain": 1,
        "description": "Deals 3 Geo DMG ."
      },
      {
        "id": "black_serpent_knight_rockbreaker_ax_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "geo",
          "matching": 3,
          "energy": 2
        },
        "damage": 0,
        "damageElement": "geo",
        "energyGain": 0,
        "description": "Perform Geo Application on self and prepares the Skill Greataxe Strike , then prepares the skill Master's Strike ."
      }
    ]
  },
  {
    "id": "varesa",
    "name": "Varesa",
    "element": "electro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/varesa.png",
    "skills": [
      {
        "id": "varesa_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "electro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Deals 1 Electro DMG . When the Skill used this time is Plunging Attack : Deal +1 DMG. This character enters Nightsoul's Blessing , and gains 1 Nightsoul point . Special Effect Nightsoul's Blessing The character to which this is attached accumulates Nightsoul points . (Max 2 points) When the character has 0 Nightsoul points, they exit Nightsoul's Blessing ."
      },
      {
        "id": "varesa_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Deals 2 Electro DMG , applies Sudden Onrush to self, enters Nightsoul's Blessing , gains 1 Nightsoul point, then switches to the next character. Special Effect Sudden Onrush Before your next action, switch the character to which this is attached to be the active character."
      },
      {
        "id": "varesa_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 3,
          "energy": 3
        },
        "damage": 3,
        "damageElement": "electro",
        "energyGain": 0,
        "description": "Deals 3 Electro DMG , applies Apex Drive to self. Special Effect Apex Drive After Varesa is switched in to be the Active Character: Prepare Skill: Guardian Vent: Volcano Kablam. Usage(s): 1"
      }
    ]
  },
  {
    "id": "ifa",
    "name": "Ifa",
    "element": "anemo",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/ifa.png",
    "skills": [
      {
        "id": "ifa_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "anemo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "anemo",
        "energyGain": 1,
        "description": "Deals 1 Anemo DMG ."
      },
      {
        "id": "ifa_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "anemo",
          "matching": 2
        },
        "damage": 1,
        "damageElement": "anemo",
        "energyGain": 1,
        "description": "Deals 1 Anemo DMG , enters Nightsoul's Blessing , gains 2 Nightsoul points , and applies Cacucu to self. (This skill cannot be used after the character enters Nightsoul's Blessing.) (Characters with Cacucu attached can use the Technique: Supporting Fire) Special Effect Nightsoul's Blessing The character to which this is attached accumulates Nightsoul points. (Max 2 points) When the character has 0 Nightsoul points, they exit Nightsoul's Blessing."
      },
      {
        "id": "ifa_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "anemo",
          "matching": 3,
          "energy": 2
        },
        "damage": 2,
        "damageElement": "anemo",
        "energyGain": 0,
        "description": "Deals 2 Anemo DMG , heals the character on your team who has taken the most DMG for 2 HP. If this Skill triggers Anemo-Related Reactions , attach a Sedation Mark of the corresponding element to the opponent's active character."
      }
    ]
  },
  {
    "id": "hydro_tulpa",
    "name": "Hydro Tulpa",
    "element": "hydro",
    "weapon": "sword",
    "maxHp": 12,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/hydro_tulpa.png",
    "skills": [
      {
        "id": "hydro_tulpa_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "hydro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Deals 1 Hydro DMG ."
      },
      {
        "id": "hydro_tulpa_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Deals 2 Hydro DMG , and randomly triggers the End Phase effect for 1 of your Summons. If this character's HP is not lower than 2, they will receive 1 Piercing DMG ."
      },
      {
        "id": "hydro_tulpa_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "hydro",
          "matching": 3,
          "energy": 2
        },
        "damage": 4,
        "damageElement": "hydro",
        "energyGain": 0,
        "description": "Deals 4 Hydro DMG , triggers the End Phase effect for all of your Summons."
      }
    ]
  },
  {
    "id": "iansan",
    "name": "Iansan",
    "element": "electro",
    "weapon": "polearm",
    "maxHp": 12,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/iansan.png",
    "skills": [
      {
        "id": "iansan_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "electro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "iansan_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Deals 2 Electro DMG , enters Nightsoul's Blessing , gains 1 Nightsoul point , and creates 1 stack of Agile Switch . Special Effect Agile Switch The next time you perform \"Switch Character\": This switch will be considered a Fast Action instead of a Combat Action."
      },
      {
        "id": "iansan_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 3,
          "energy": 2
        },
        "damage": 3,
        "damageElement": "electro",
        "energyGain": 0,
        "description": "Deals 3 Electro DMG , enters Nightsoul's Blessing, gains 1 Nightsoul point, and creates Kinetic Energy Scale. Special Effect Kinetic Energy Scale When your character deals DMG: Deal +2 DMG for this instance. If Iansan is in Nightsoul's Blessing, Usage(s) is not consumed, but consume 1 of Iansan's Nightsoul points instead."
      }
    ]
  },
  {
    "id": "yumemizuki_mizuki",
    "name": "Yumemizuki Mizuki",
    "element": "anemo",
    "weapon": "catalyst",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/yumemizuki_mizuki.png",
    "skills": [
      {
        "id": "yumemizuki_mizuki_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "anemo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "anemo",
        "energyGain": 1,
        "description": "Deals 1 Anemo DMG ."
      },
      {
        "id": "yumemizuki_mizuki_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "anemo",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "anemo",
        "energyGain": 1,
        "description": "Deals 2 Anemo DMG . Attaches Dreamdrifter to self. Special Effect Dreamdrifter When you declare the end of your Round: Replace the active character with the character to which this is attached, and deal 1 Anemo DMG ."
      },
      {
        "id": "yumemizuki_mizuki_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "anemo",
          "matching": 3,
          "energy": 2
        },
        "damage": 3,
        "damageElement": "anemo",
        "energyGain": 0,
        "summonId": "mini_baku",
        "summonSpec": {
          "id": "mini_baku",
          "name": "Mini Baku",
          "element": "anemo",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 3 Anemo DMG , creates 1 Yumemi Style Special Snacks and places it on top of your deck, and summons Mini Baku."
      }
    ]
  },
  {
    "id": "lord_of_eroded_primal_fire",
    "name": "Lord of Eroded Primal Fire",
    "element": "pyro",
    "weapon": "sword",
    "maxHp": 12,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/lord_of_eroded_primal_fire.png",
    "skills": [
      {
        "id": "lord_of_eroded_primal_fire_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "pyro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "lord_of_eroded_primal_fire_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "pyro",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Deal 3 Pyro DMG and Discard the top 1 card from your deck."
      },
      {
        "id": "lord_of_eroded_primal_fire_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 3,
          "energy": 2
        },
        "damage": 1,
        "damageElement": "pyro",
        "energyGain": 0,
        "description": "Deals 1 Pyro DMG , and deals 1 Piercing DMG to all the opponent's off-field characters. Both sides Discard the top 3 cards from their decks and attach 1 stack of Resentment to themselves. Special Effect Resentment Each stack causes the character to which this is attached to deal +1 DMG and +1 Elemental Burst Piercing DMG. (Can stack, no stacking limit)"
      }
    ]
  },
  {
    "id": "lan_yan",
    "name": "Lan Yan",
    "element": "anemo",
    "weapon": "catalyst",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/lan_yan.png",
    "skills": [
      {
        "id": "lan_yan_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "anemo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "anemo",
        "energyGain": 1,
        "description": "Deals 1 Anemo DMG ."
      },
      {
        "id": "lan_yan_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "anemo",
          "matching": 3,
          "energy": 2
        },
        "damage": 3,
        "damageElement": "anemo",
        "energyGain": 1,
        "description": "Deals 3 Anemo DMG , creates 2 stacks of Swallow-Wisp Shield ."
      },
      {
        "id": "lan_yan_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "anemo",
          "matching": 3,
          "energy": 2
        },
        "damage": 5,
        "damageElement": "anemo",
        "energyGain": 0,
        "description": "Deals 5 anemo DMG."
      }
    ]
  },
  {
    "id": "shikanoin_heizou",
    "name": "Shikanoin Heizou",
    "element": "anemo",
    "weapon": "catalyst",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/shikanoin_heizou.png",
    "skills": [
      {
        "id": "shikanoin_heizou_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "anemo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "anemo",
        "energyGain": 1,
        "description": "Deals 1 Anemo DMG ."
      },
      {
        "id": "shikanoin_heizou_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "anemo",
          "matching": 3,
          "energy": 2
        },
        "damage": 4,
        "damageElement": "anemo",
        "energyGain": 1,
        "description": "Deals 4 Anemo DMG . If this Skill triggers Anemo-Related Reactions , attach a Windmuster Iris of the corresponding element to the opponent's active character."
      },
      {
        "id": "shikanoin_heizou_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "anemo",
          "matching": 3,
          "energy": 2
        },
        "damage": 5,
        "damageElement": "anemo",
        "energyGain": 0,
        "description": "Deals 5 anemo DMG."
      }
    ]
  },
  {
    "id": "gluttonous_yumkasaur_mountain_king",
    "name": "Gluttonous Yumkasaur Mountain King",
    "element": "dendro",
    "weapon": "sword",
    "maxHp": 7,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/gluttonous_yumkasaur_mountain_king.png",
    "skills": [
      {
        "id": "gluttonous_yumkasaur_mountain_king_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "dendro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "gluttonous_yumkasaur_mountain_king_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "dendro",
          "matching": 3,
          "energy": 2
        },
        "damage": 5,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Deals 5 Pyro DMG ."
      },
      {
        "id": "gluttonous_yumkasaur_mountain_king_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "dendro",
          "matching": 3,
          "energy": 2
        },
        "damage": 5,
        "damageElement": "dendro",
        "energyGain": 0,
        "description": "Deals 5 dendro DMG."
      }
    ]
  },
  {
    "id": "chasca",
    "name": "Chasca",
    "element": "anemo",
    "weapon": "bow",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/chasca.png",
    "skills": [
      {
        "id": "chasca_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "anemo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "chasca_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "anemo",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "anemo",
        "energyGain": 1,
        "description": "Deal 1 Anemo DMG and draw 1 card. Attach Soulsniper: Ritual Staff to this character, who then enters Nightsoul's Blessing and gains 2 Nightsoul points . Characters with Soulsniper: Ritual Staff attached can use the Technique: Multitarget Fire . (This skill cannot be used after the character enters Nightsoul's Blessing .) The next 2 times you switch Characters: Draw 1 card. Special Effect Multitarget Fire Consumes 1 Nightsoul point , deals 1 Anemo DMG , then randomly Discard 3 cards from your hand with the highest original Elemental Dice cost."
      },
      {
        "id": "chasca_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "anemo",
          "matching": 3,
          "energy": 2
        },
        "damage": 1,
        "damageElement": "anemo",
        "energyGain": 0,
        "description": "Deals 1 Anemo DMG , deals 1 Piercing DMG to all opposing characters on standby. Draw 3 cards."
      }
    ]
  },
  {
    "id": "citlali",
    "name": "Citlali",
    "element": "cryo",
    "weapon": "catalyst",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/citlali.png",
    "skills": [
      {
        "id": "citlali_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "anemo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "cryo",
        "energyGain": 1,
        "description": "Deals 1 Cryo DMG ."
      },
      {
        "id": "citlali_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "cryo",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "cryo",
        "energyGain": 1,
        "description": "Deals 2 Cryo DMG . Enters Nightsoul's Blessing , gains 1 Nightsoul point , and creates 1 point of Opal Shield and Itzpapa . (This skill cannot be used after the character enters Nightsoul's Blessing .) Opal Shield : Grants 1 Shield point to your active character. (Can stack) Special Effect Itzpapa After your characters take DMG: Deduct 1 Nightsoul point from Citlali and create 1 stack of Opal Shield . When Citlali gains Nightsoul points and her Nightsoul points reach 2, prioritize dealing 1 Cryo DMG to the opponent's active character. Duration (rounds): 2"
      },
      {
        "id": "citlali_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "cryo",
          "matching": 3,
          "energy": 2
        },
        "damage": 2,
        "damageElement": "cryo",
        "energyGain": 0,
        "description": "Deals 2 Cryo DMG , deals 1 Piercing DMG to all opposing characters on standby, and, if possible, gains 2 Nightsoul points ."
      }
    ]
  },
  {
    "id": "mavuika",
    "name": "Mavuika",
    "element": "pyro",
    "weapon": "claymore",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/mavuika.png",
    "skills": [
      {
        "id": "mavuika_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "pyro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "mavuika_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "pyro",
          "matching": 2
        },
        "damage": 0,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "This character enters Nightsoul's Blessing and gains 2 Nightsoul points. Select 1 card from 3 Flamestrider cards to add to your Hand."
      },
      {
        "id": "mavuika_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 4,
          "energy": 3
        },
        "damage": 0,
        "damageElement": "pyro",
        "energyGain": 0,
        "description": "This character enters Nightsoul's Blessing , gains 1 Nightsoul point , and comsumes all of their Fighting Spirit . They then deal Pyro DMG to the opponent's active character equal to the Fighting Spirit consumed. If 6 points of Fighting Spirit are consumed, attach Crucible of Death and Life to this character. Special Effect Crucible of Death and Life All your characters' Skills no longer consume Nightsoul points . All your characters' Normal Attacks deal +1 DMG. Usage(s) : 2"
      }
    ]
  },
  {
    "id": "xilonen",
    "name": "Xilonen",
    "element": "pyro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/xilonen.png",
    "skills": [
      {
        "id": "xilonen_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "geo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG . If Nightsoul's Blessing is attached to self, then regain 1 Nightsoul point."
      },
      {
        "id": "xilonen_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "geo",
          "matching": 2
        },
        "damage": 0,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Attach Combat Blading Gear to this character, then enter Nightsoul's Blessing and gain 1 Nightsoul point (This skill cannot be used after the character enters Nightsoul's Blessing ) (Characters with Combat Blading Gear attached can use the Technique: High-Speed Leap ) Special Effect Combat Blading Gear Equipment Card The character to which this is attached has their Physical DMG dealt converted to Geo DMG . Technique : High-Speed Leap When the attached character has 0 Nightsoul points , discard this card. When this card is discarded, the attached character's Nightsoul's Blessing ends."
      },
      {
        "id": "xilonen_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "geo",
          "matching": 3,
          "energy": 2
        },
        "damage": 2,
        "damageElement": "geo",
        "energyGain": 0,
        "description": "Deals 2 Geo DMG . Draw 1 card and heal the most damaged character on your side for 1 HP. Draw 1 additional card for each stack of Source Sample: Geo and heal 1 additional HP for each stack of Source Sample of another Element"
      }
    ]
  },
  {
    "id": "sethos",
    "name": "Sethos",
    "element": "pyro",
    "weapon": "bow",
    "maxHp": 10,
    "maxEnergy": 4,
    "imageUrl": "/cards/characters/sethos.png",
    "skills": [
      {
        "id": "sethos_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "electro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG"
      },
      {
        "id": "sethos_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 2
        },
        "damage": 0,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "The opposing active character gains Electro Application , and you switch to your next character. Attach Thunder Convergence to self. Special Effect Thunder Convergence Status : After your characters trigger Electro-Related Reactions : The attached character gains 1 Energy . Usage(s) : 1"
      },
      {
        "id": "sethos_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 3,
          "energy": 4
        },
        "damage": 3,
        "damageElement": "electro",
        "energyGain": 0,
        "description": "Deals 3 Electro DMG. Attaches Twilight Meditation to self Special Effect Twilight Meditation Status : When the character to which this is attached used a Normal Attack: Physical DMG dealt is converted to Electro DMG . DMG +1, Unaligned Element cost -1, and deal 1 Piercing DMG to the opposing character with the lowest HP. Duration (Rounds) : 2"
      }
    ]
  },
  {
    "id": "emilie",
    "name": "Emilie",
    "element": "dendro",
    "weapon": "polearm",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/emilie.png",
    "skills": [
      {
        "id": "emilie_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "dendro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "emilie_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "dendro",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "dendro",
        "energyGain": 1,
        "description": "Summons 1 Lumidouce Case: Level 1 . Special Effect Lumidouce Case: Level 1 Summon End Phase: Deal 1 Dendro DMG . After you deal Burning reaction DMG . This card levels up to become Lumidouce Case: Level 2 . Usage(s): 3 (Can stack. Max 6 stacks.) Lumidouce Case: Level 2 Summon End Phase: Deal 2 Dendro DMG . Usage(s): 3 (Can stack. Max 6 stacks.)\""
      },
      {
        "id": "emilie_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "dendro",
          "matching": 3,
          "energy": 2
        },
        "damage": 1,
        "damageElement": "dendro",
        "energyGain": 0,
        "summonId": "lumidouce_case_level_3",
        "summonSpec": {
          "id": "lumidouce_case_level_3",
          "name": "Lumidouce Case: Level 3",
          "element": "dendro",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 1 Dendro DMG , summons Lumidouce Case: Level 3 . Special Effect Lumidouce Case: Level 3 Summon End Phase: Deal 1 Dendro DMG to all opponents. Usage(s): 1"
      }
    ]
  },
  {
    "id": "kachina",
    "name": "Kachina",
    "element": "geo",
    "weapon": "polearm",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/kachina.png",
    "skills": [
      {
        "id": "kachina_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "geo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG."
      },
      {
        "id": "kachina_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "geo",
          "matching": 2
        },
        "damage": 0,
        "damageElement": "geo",
        "energyGain": 1,
        "summonId": "turbo_twirly_let_it_rip",
        "summonSpec": {
          "id": "turbo_twirly_let_it_rip",
          "name": "Turbo Twirly: Let It Rip",
          "element": "geo",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Attach Turbo Twirly to self, enter Nightsoul's Blessing , and then gain 2 \"Nightsoul points.\" (This skill cannot be used after the character enters Nightsoul's Blessing) Special Effect Turbo Twirly Equipment Card When the character to which this is attached is switched out : Consume 1 Nightsoul point, and summon 1 Turbo Twirly: Let It Rip . Turbo Twirly: Let It Rip Summon End Phase : Deal 1 Geo DMG , deal 1 Piercing DMG to the next opposing character on standby. Usage(s) : 1"
      },
      {
        "id": "kachina_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "geo",
          "matching": 3,
          "energy": 3
        },
        "damage": 0,
        "damageElement": "geo",
        "energyGain": 0,
        "description": "Deal 3 Geo DMG and create 1 Turbo Drill Field. Special Effect Turbo Drill Field Combat Status Your Turbo Twirly deals Geo DMG +1, and deals Piercing DMG +1. Usage(s) : 3"
      }
    ]
  },
  {
    "id": "mualani",
    "name": "Mualani",
    "element": "hydro",
    "weapon": "catalyst",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/mualani.png",
    "skills": [
      {
        "id": "mualani_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "hydro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Deals 1 Hydro DMG"
      },
      {
        "id": "mualani_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 2
        },
        "damage": 0,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Attach Bitey Shark to self, then enter Nightsoul's Blessing and gain 2 Nightsoul points. (This skill cannot be used after the character enters Nightsoul's Blessing ) (Characters with Bitey Shark attached can use the Technique: Sharky Surfboard ) Special Effect Bitey Shark Equipment Card After either side switches characters, and Mualani is the active character: Spend 1 Nightsoul point to apply Bite Target to the opposing active character. When the character to which this is attached has 0 Nightsoul points, discard this card. When this card is discarded, the attached character's Nightsoul's Blessing ends."
      },
      {
        "id": "mualani_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "hydro",
          "matching": 3,
          "energy": 2
        },
        "damage": 2,
        "damageElement": "hydro",
        "energyGain": 0,
        "summonId": "shark_missile",
        "summonSpec": {
          "id": "shark_missile",
          "name": "Shark Missile",
          "element": "hydro",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 2 Hydro DMG , summons Shark Missile . Special Effect Shark Missile Summon End Phase : Deal 2 Hydro DMG Usage(s) : 2 (Can stack, no stack limit)"
      }
    ]
  },
  {
    "id": "clorinde",
    "name": "Clorinde",
    "element": "electro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/clorinde.png",
    "skills": [
      {
        "id": "clorinde_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "electro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 1 Physical DMG . If this character has Night Vigil attached, this Skill costs 1 less Unaligned Element . Special Effect Night Vigil Status : When a character receives healing apart from Hunter's Vigil , it is replaced by an equivalent amount of Bond of Life . After the character to which this is attached uses a Normal Attack: The Physical DMG dealt is converted to Electro DMG , and said character gains 2 stacks of Bond of Life . Duration (Rounds): 1"
      },
      {
        "id": "clorinde_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 2
        },
        "damage": 0,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Attach Night Vigil to self, then remove all of your Bond of Life . Based on the number of stacks removed, deal Electro DMG and heal yourself. (DMG and healing are capped at 4 points.)"
      },
      {
        "id": "clorinde_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 3,
          "energy": 2
        },
        "damage": 3,
        "damageElement": "electro",
        "energyGain": 0,
        "description": "Deals 3 Electro DMG and attaches 4 stacks of Bond of Life to self."
      }
    ]
  },
  {
    "id": "golden_wolflord",
    "name": "Golden Wolflord",
    "element": "geo",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/golden_wolflord.png",
    "skills": [
      {
        "id": "golden_wolflord_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "geo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "golden_wolflord_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "geo",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "geo",
        "energyGain": 1,
        "summonId": "rifthound_skull",
        "summonSpec": {
          "id": "rifthound_skull",
          "name": "Rifthound Skull",
          "element": "geo",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 1 Geo DMG , attaches 2 stacks of Golden Corrosion to target character, and summons Rifthound Skull ."
      },
      {
        "id": "golden_wolflord_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "geo",
          "matching": 3,
          "energy": 2
        },
        "damage": 3,
        "damageElement": "geo",
        "energyGain": 0,
        "description": "Deals 3 Geo DMG , deals 1 Piercing DMG to all opposing characters on standby, then attaches Golden Corrosion to all opposing characters."
      }
    ]
  },
  {
    "id": "sigewinne",
    "name": "Sigewinne",
    "element": "hydro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/sigewinne.png",
    "skills": [
      {
        "id": "sigewinne_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "hydro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "sigewinne_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Create 1 Large Bolstering Bubblebalm and insert as the third card from the top of your deck. This character gains 3 stacks of Bond of Life . (After the Large Bolstering Bubblebalm effect is triggered, create a Medium Bolstering Bubblebalm and place in your opponent's deck. After the Medium Bolstering Bubblebalm effect is triggered, create a Small Bolstering Bubblebalm and place in your deck.)"
      },
      {
        "id": "sigewinne_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "hydro",
          "matching": 3,
          "energy": 2
        },
        "damage": 2,
        "damageElement": "hydro",
        "energyGain": 0,
        "description": "Deals 2 Hydro DMG , then performs \"Prepare Skill\" for Medical Intervention of Pure Intention . Special Effect Medical Intervention of Pure Intention Deals 2 Hydro DMG ."
      }
    ]
  },
  {
    "id": "rosaria",
    "name": "Rosaria",
    "element": "cryo",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/rosaria.png",
    "skills": [
      {
        "id": "rosaria_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "cryo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "rosaria_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "cryo",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "cryo",
        "energyGain": 1,
        "description": "Deals 1 Cryo DMG , creates 2 stacks of Scope Out Soft Spots . (When the Scope Out Soft Spots effect is triggered, creates Strike Where It Hurts .)"
      },
      {
        "id": "rosaria_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "cryo",
          "matching": 3,
          "energy": 2
        },
        "damage": 1,
        "damageElement": "cryo",
        "energyGain": 0,
        "summonId": "evercold_frostlance",
        "summonSpec": {
          "id": "evercold_frostlance",
          "name": "Evercold Frostlance",
          "element": "cryo",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 1 Cryo DMG , creates 2 stacks of Scope Out Soft Spots , and summons Evercold Frostlance . Special Effect Evercold Frostlance End Phase: Deal 1 Cryo DMG , create 1 stack of Scope Out Soft Spots . Usage(s): 2"
      }
    ]
  },
  {
    "id": "abyss_lector_violet_lightning",
    "name": "Abyss Lector: Violet Lightning",
    "element": "electro",
    "weapon": "sword",
    "maxHp": 8,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/abyss_lector_violet_lightning.png",
    "skills": [
      {
        "id": "abyss_lector_violet_lightning_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "electro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "abyss_lector_violet_lightning_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Deals 3 Electro DMG . If the target is already affected by Electro, steal 1 Energy from them. (If this character's Energy is already full, then the stolen Energy will be given to the next character who does not have full Energy)"
      },
      {
        "id": "abyss_lector_violet_lightning_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 3,
          "energy": 2
        },
        "damage": 3,
        "damageElement": "electro",
        "energyGain": 0,
        "description": "Deals 3 Electro DMG . If the target has no more than 1 Energy, deals +2 DMG."
      }
    ]
  },
  {
    "id": "eremite_floral_ring_dancer",
    "name": "Eremite Floral Ring-Dancer",
    "element": "dendro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/eremite_floral_ring_dancer.png",
    "skills": [
      {
        "id": "eremite_floral_ring_dancer_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "dendro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "eremite_floral_ring_dancer_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "dendro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "dendro",
        "energyGain": 1,
        "description": "Deals 3 Dendro DMG , creates 1 stack of Spirit-Serpent's Blessing . Special Effect Spirit-Serpent's Blessing When your Spirit of Omen: Dendro Spirit-Serpent uses Technique: The DMG dealt by this Technique +1, and does not consume Usage(s) of Spirit of Omen: Dendro Spirit-Serpent. Usage(s): 1 (Can stack, no limit)"
      },
      {
        "id": "eremite_floral_ring_dancer_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "dendro",
          "matching": 3,
          "energy": 2
        },
        "damage": 4,
        "damageElement": "dendro",
        "energyGain": 0,
        "description": "Deals 4 Dendro DMG . Once each Match, add 1 Spirit of Omen: Dendro Spirit-Serpent card to your Hand. (Characters with Spirit of Omen: Dendro Spirit-Serpent equipped can use the Technique: Viny Razorscale ) Special Effect Viny Razorscale Deals 1 Dendro DMG ."
      }
    ]
  },
  {
    "id": "chiori",
    "name": "Chiori",
    "element": "geo",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/chiori.png",
    "skills": [
      {
        "id": "chiori_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "geo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "chiori_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "geo",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "geo",
        "energyGain": 1,
        "description": "Select 1 Summon from 3 Chiori's Automaton Dolls . Special Effect Chiori's Automaton Dolls Varied humanoid automatons of Chiori's that can not only attack autonomously but also provide varied buffs."
      },
      {
        "id": "chiori_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "geo",
          "matching": 3,
          "energy": 2
        },
        "damage": 5,
        "damageElement": "geo",
        "energyGain": 0,
        "description": "Deals 5 Geo DMG ."
      }
    ]
  },
  {
    "id": "hydro_hilichurl_rogue",
    "name": "Hydro Hilichurl Rogue",
    "element": "hydro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/hydro_hilichurl_rogue.png",
    "skills": [
      {
        "id": "hydro_hilichurl_rogue_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "hydro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "hydro_hilichurl_rogue_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Deals 3 Hydro DMG . If an opposing character has Frozen or Mist Bubble Prison attached, this character gains 1 Energy. (Once per Round)"
      },
      {
        "id": "hydro_hilichurl_rogue_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "hydro",
          "matching": 3,
          "energy": 2
        },
        "damage": 3,
        "damageElement": "hydro",
        "energyGain": 0,
        "description": "Deals 3 Hydro DMG . Creates 1 Mist Bubble Slime in your Hand. (Characters with Mist Bubble Slime equipped can use the Technique: undefined) Special Effect Mist Bubble Slime Technique : Bubble Battle Tactics Usage(s): 2 (A character can only equip 1 Technique at a time)"
      }
    ]
  },
  {
    "id": "freminet",
    "name": "Freminet",
    "element": "cryo",
    "weapon": "claymore",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/freminet.png",
    "skills": [
      {
        "id": "freminet_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "cryo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "freminet_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "cryo",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "cryo",
        "energyGain": 1,
        "description": "Deals 2 Cryo DMG . If this character has not yet gained Pers Timer, they will gain Pers Timer. Special Effect Pers Timer For every 1 card you draw : This card will gain 1 Pressure Level . When the attached character uses Pressurized Floe : If Pressure Level is at least 2, cancel this effect, and the Skill costs 1 less Elemental Die. If, after the Skill is finalized, the Pressure Level is at least 4, deal 2 additional Physical DMG."
      },
      {
        "id": "freminet_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "cryo",
          "matching": 3,
          "energy": 2
        },
        "damage": 4,
        "damageElement": "cryo",
        "energyGain": 0,
        "description": "Deals 4 Cryo DMG. Attaches Subnautical Hunter Mode to this character. Special Effect Subnautical Hunter Mode After you draw 3 cards : Grants 1 Shield point to defend the attached character. (Can stack. Max 2 points.) After the attached character uses a Normal Attack or Elemental Skill : Place up to 2 cards with the highest Elemental Dice Cost in your Hand at the bottom of your deck, then draw the same number of cards. Duration (Rounds): 2"
      }
    ]
  },
  {
    "id": "xianyun",
    "name": "Xianyun",
    "element": "anemo",
    "weapon": "catalyst",
    "maxHp": 9,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/xianyun.png",
    "skills": [
      {
        "id": "xianyun_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "anemo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "anemo",
        "energyGain": 1,
        "description": "Deals 1 Anemo DMG ."
      },
      {
        "id": "xianyun_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "anemo",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "anemo",
        "energyGain": 1,
        "description": "Deals 2 Anemo DMG . Creates Skyladder . This character gains Driftcloud Wave . Special Effect Skyladder When you perform \"Switch Character\": Spend 1 less Elemental Die."
      },
      {
        "id": "xianyun_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "anemo",
          "matching": 3,
          "energy": 2
        },
        "damage": 1,
        "damageElement": "anemo",
        "energyGain": 0,
        "description": "Deals 1 Anemo DMG . Heals all allied characters for 1 HP. Creates 1 Starwicker in your Hand. (Characters with Starwicker equipped can use the Technique: Adeptal Assistance) Special Effect Starwicker Technique : Adeptal Assistance Usage(s): 2"
      }
    ]
  },
  {
    "id": "chevreuse",
    "name": "Chevreuse",
    "element": "pyro",
    "weapon": "polearm",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/chevreuse.png",
    "skills": [
      {
        "id": "chevreuse_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "pyro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "chevreuse_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "pyro",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Deals 2 Pyro DMG . After the Skill finalizes: If your hand has Overcharged Ball: Discard 1 of them and heal the character on your team that has taken the most damage for 1 HP. Special Effect Overcharged Ball Combat Action: Deal 1 Pyro DMG to the opponent's active character."
      },
      {
        "id": "chevreuse_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 3,
          "energy": 2
        },
        "damage": 2,
        "damageElement": "pyro",
        "energyGain": 0,
        "description": "Deals 2 Pyro DMG , creates 1 Secondary Explosive Shells on the opponent's side of the field. Special Effect Secondary Explosive Shells After a character switch takes place on this side of the field: Deal 1 Pyro DMG to the character switched to."
      }
    ]
  },
  {
    "id": "navia",
    "name": "Navia",
    "element": "geo",
    "weapon": "claymore",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/navia.png",
    "skills": [
      {
        "id": "navia_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "geo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "navia_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "geo",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "geo",
        "energyGain": 1,
        "description": "Deals 3 Geo DMG , attaches Geo Infusion to this character. Discard up to 5 Crystal Shrapnel from your Hand. Each card you discard causes this to deal +1 DMG, and you draw 1 card. Special Effect Crystal Shrapnel Deal 1 Physical DMG to the opponent's active character and draw 1 card."
      },
      {
        "id": "navia_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "geo",
          "matching": 3,
          "energy": 2
        },
        "damage": 1,
        "damageElement": "geo",
        "energyGain": 0,
        "description": "Deals 1 Geo DMG , deals 1 Piercing DMG to all opposing characters on standby. Summons 1 Rosula Dorata Salute and creates 1 Crystal Shrapnel card before adding it to your hand. Special Effect Rosula Dorata Salute End Phase: Deal 1 Geo DMG , draw 1 Crystal Shrapnel card. Usage(s): 2"
      }
    ]
  },
  {
    "id": "frost_operative",
    "name": "Frost Operative",
    "element": "cryo",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/frost_operative.png",
    "skills": [
      {
        "id": "frost_operative_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "cryo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "frost_operative_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "cryo",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "cryo",
        "energyGain": 1,
        "description": "Deals 3 Cryo DMG ."
      },
      {
        "id": "frost_operative_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "cryo",
          "matching": 3,
          "energy": 2
        },
        "damage": 4,
        "damageElement": "cryo",
        "energyGain": 0,
        "description": "Deals 4 Cryo DMG . Attaches Onslaught Stance to this character. Special Effect Onslaught Stance End Phase: Deals 1 Piercing DMG to all opposing characters affected by Bond of Life ."
      }
    ]
  },
  {
    "id": "guardian_of_apeps_oasis",
    "name": "Guardian of Apep's Oasis",
    "element": "dendro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/guardian_of_apeps_oasis.png",
    "skills": [
      {
        "id": "guardian_of_apeps_oasis_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "dendro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "guardian_of_apeps_oasis_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "dendro",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "dendro",
        "energyGain": 1,
        "description": "Deals 2 Dendro DMG , draw 1 Awaken, My Kindred card and create 1 stack of Oasis Nourishment."
      },
      {
        "id": "guardian_of_apeps_oasis_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "dendro",
          "matching": 3,
          "energy": 2
        },
        "damage": 4,
        "damageElement": "dendro",
        "energyGain": 0,
        "description": "Deals 4 Dendro DMG , draw 1 Awaken, My Kindred card and create 2 stacks of Oasis Nourishment."
      }
    ]
  },
  {
    "id": "consecrated_flying_serpent",
    "name": "Consecrated Flying Serpent",
    "element": "anemo",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/consecrated_flying_serpent.png",
    "skills": [
      {
        "id": "consecrated_flying_serpent_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "anemo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "consecrated_flying_serpent_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "anemo",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "anemo",
        "energyGain": 1,
        "description": "Deal 3 Anemo DMG and draw 1 card. Special Effect Bonecruncher's Energy Block Randomly Discard 1 card from your Hand whose original Elemental Dice Cost is the highest and create 1 Elemental Die of the same Type as your active character. (Can play 1 such card per Round)"
      },
      {
        "id": "consecrated_flying_serpent_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "anemo",
          "matching": 3,
          "energy": 2
        },
        "damage": 1,
        "damageElement": "anemo",
        "energyGain": 0,
        "description": "Deals 1 Anemo DMG . Discard all Bonecruncher's Energy Block cards in your Hand. Double the DMG dealt once for every 2 cards you Discard."
      }
    ]
  },
  {
    "id": "consecrated_scorpion",
    "name": "Consecrated Scorpion",
    "element": "electro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/consecrated_scorpion.png",
    "skills": [
      {
        "id": "consecrated_scorpion_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "electro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "consecrated_scorpion_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Deals 3 Electro DMG . Create 1 Bonecruncher's Energy Block card and randomly place it within the top 2 cards of your deck. Special Effect Bonecruncher's Energy Block Randomly Discard 1 card from your Hand whose original Elemental Dice Cost is the highest and create 1 Elemental Die of the same Type as your active character. (Can play 1 such card per Round)"
      },
      {
        "id": "consecrated_scorpion_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 3,
          "energy": 2
        },
        "damage": 3,
        "damageElement": "electro",
        "energyGain": 0,
        "description": "Deals 3 Electro DMG . Discard up to 3 Bonecruncher's Energy Block cards from your Hand, and create 1 Thunderbore Trap on the opposing side of the field. Special Effect Thunderbore Trap After a character on this side of the field uses a Skill: Deals 2 Electro DMG to their team's active character. Usage(s): Initial amount equal to the number of Bonecruncher's Energy Block discarded when created. (Max 3 stacks)"
      }
    ]
  },
  {
    "id": "all_devouring_narwhal",
    "name": "All-Devouring Narwhal",
    "element": "hydro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/all_devouring_narwhal.png",
    "skills": [
      {
        "id": "all_devouring_narwhal_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "hydro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "all_devouring_narwhal_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Deals 1 Hydro DMG . This character deals +1 DMG for every 3 extra max HP provided by Insatiable Appetite (Max +4). After this, Discard 1 card with the highest original Elemental Dice Cost in your Hand."
      },
      {
        "id": "all_devouring_narwhal_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "hydro",
          "matching": 3,
          "energy": 2
        },
        "damage": 1,
        "damageElement": "hydro",
        "energyGain": 0,
        "description": "Deals 1 Hydro DMG , deals 1 Piercing DMG to all opposing characters on standby. Summons 1 Dark Shadow. Special Effect Dark Shadow When played: Gain \"Attack Power\" equal to the Elemental Dice Cost of the devoured card with the highest Cost, and gain Usage(s) based on the number of devoured Cards with said Cost. End Phase and when you declare the end of your Round: Deals Electro DMG equal to \"Attack Power.\""
      }
    ]
  },
  {
    "id": "kaveh",
    "name": "Kaveh",
    "element": "dendro",
    "weapon": "claymore",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/kaveh.png",
    "skills": [
      {
        "id": "kaveh_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "dendro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "kaveh_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "dendro",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "dendro",
        "energyGain": 1,
        "description": "Deals 2 Dendro DMG , creates 1 Burst Scan. Special Effect Burst Scan Before either side chooses their action: If your side has Dendro Cores or Bountiful Cores, -1 to their Usage(s), and Discard the card at the top of your deck. After this, deal Dendro DMG equal to the original Elemental Dice Cost of the card you Discard."
      },
      {
        "id": "kaveh_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "dendro",
          "matching": 3,
          "energy": 2
        },
        "damage": 3,
        "damageElement": "dendro",
        "energyGain": 0,
        "description": "Deals 3 Dendro DMG . This character gains Mehrak's Assistance, creating 2 stacks of Burst Scan. Special Effect Mehrak's Assistance The character's Normal Attack deal +1 DMG, and the Physical DMG they deal is converted to Dendro DMG. After the character uses a Normal Attack: Create a Burst Scan."
      }
    ]
  },
  {
    "id": "yun_jin",
    "name": "Yun Jin",
    "element": "geo",
    "weapon": "polearm",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/yun_jin.png",
    "skills": [
      {
        "id": "yun_jin_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "geo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "yun_jin_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "geo",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "geo",
        "energyGain": 1,
        "description": "Creates 1 Flying Cloud Flag Formation, attaches Shield of Swirling Clouds to this character and Prepare Skill: Spear Flourish."
      },
      {
        "id": "yun_jin_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "geo",
          "matching": 3,
          "energy": 2
        },
        "damage": 0,
        "damageElement": "geo",
        "energyGain": 0,
        "description": "Delas 2 Geo DMG , creates 3 stacks of Flying Cloud Flag Formation. Special Effect Flying Cloud Flag Formation If you have more than 1 card in your Hand, this Skill Costs 1 less Elemental Die."
      }
    ]
  },
  {
    "id": "xinyan",
    "name": "Xinyan",
    "element": "pyro",
    "weapon": "claymore",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/xinyan.png",
    "skills": [
      {
        "id": "xinyan_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "pyro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "xinyan_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "pyro",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Deals 2 **Pyro DMG, randomly Discard 1 card with the highest original Elemental Dice Cost in your Hand, and creates 1 Shield of Passion. Special Effect Shield of Passion Grants 2 Shield points to your active character."
      },
      {
        "id": "xinyan_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 3,
          "energy": 2
        },
        "damage": 0,
        "damageElement": "pyro",
        "energyGain": 0,
        "description": "Deals 3 **Physical DMG, deals 2 Piercing DMG to all opposing characters on standby; Discard all cards in your Hand, creates 1 Festive Fires. Special Effect Festive Fires When you declare the end of your Round: If your Hand has no more than 1 card, deal 1 Pyro DMG."
      }
    ]
  },
  {
    "id": "furina_pneuma",
    "name": "Furina (Pneuma)",
    "element": "hydro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/furina_pneuma.png",
    "skills": [
      {
        "id": "furina_pneuma_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "hydro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG . Once per Round: If you do not have Seats Sacred and Secular in your Hand, create 1 Seats Sacred and Secular card in your Hand. Special Effect Seats Sacred and Secular When in Arkhe: Pneuma or Arkhe: Ousia states, switch Furina's state. If you have Salon Members or Singer of Many Waters on the field, change their state as well."
      },
      {
        "id": "furina_pneuma_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "hydro",
        "energyGain": 1,
        "healTeam": 1,
        "description": "Furina is currently in the Arkhe: Pneuma state. Summons Singer of Many Waters . Special Effect Singer of Many Waters End Phase: Heal all your characters for 1 HP . If your side has characters with no more than 5 HP , heal the most injured character for an additional 1 HP . Usage(s): 2 (Can stack. Max 4 stacks)"
      },
      {
        "id": "furina_pneuma_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "hydro",
          "matching": 3,
          "energy": 2
        },
        "damage": 0,
        "damageElement": "hydro",
        "energyGain": 0,
        "description": "Furina is currently in the Arkhe: Ousia state. Summons Salon Members . Special Effect Salon Members End Phase: Deal 1 Hydro DMG . If your side has characters with at least 6 HP, deal 1 Piercing DMG to your character who has taken the least DMG, and deal another 1 Hydro DMG . Usage(s): 2 (Can stack. Max 4 stacks)"
      }
    ]
  },
  {
    "id": "furina_ousia",
    "name": "Furina (Ousia)",
    "element": "hydro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/furina_ousia.png",
    "skills": [
      {
        "id": "furina_ousia_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "hydro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG . Once per Round: If you do not have Seats Sacred and Secular in your Hand, create 1 Seats Sacred and Secular card in your Hand. Special Effect Seats Sacred and Secular When in Arkhe: Pneuma or Arkhe: Ousia states, switch Furina's state. If you have Salon Members or Singer of Many Waters on the field, change their state as well."
      },
      {
        "id": "furina_ousia_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "hydro",
        "energyGain": 1,
        "healTeam": 1,
        "description": "Furina is currently in the Arkhe: Pneuma state. Summons Singer of Many Waters . Special Effect Singer of Many Waters End Phase: Heal all your characters for 1 HP . If your side has characters with no more than 5 HP , heal the most injured character for an additional 1 HP . Usage(s): 2 (Can stack. Max 4 stacks)"
      },
      {
        "id": "furina_ousia_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "hydro",
          "matching": 3,
          "energy": 2
        },
        "damage": 0,
        "damageElement": "hydro",
        "energyGain": 0,
        "description": "Furina is currently in the Arkhe: Ousia state. Summons Salon Members . Special Effect Salon Members End Phase: Deal 1 Hydro DMG . If your side has characters with at least 6 HP, deal 1 Piercing DMG to your character who has taken the least DMG, and deal another 1 Hydro DMG . Usage(s): 2 (Can stack. Max 4 stacks)"
      }
    ]
  },
  {
    "id": "wriothesley",
    "name": "Wriothesley",
    "element": "cryo",
    "weapon": "catalyst",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/wriothesley.png",
    "skills": [
      {
        "id": "wriothesley_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "cryo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "cryo",
        "energyGain": 1,
        "description": "Deals 1 Cryo DMG"
      },
      {
        "id": "wriothesley_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "cryo",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "cryo",
        "energyGain": 1,
        "description": "Deals 2 Cryo DMG . This character gains Chilling Penalty . Special Effect Chilling Penalty When the character uses a Normal Attack: If this character has at least 6 HP remaining, this skill costs 1 less Cryo Die, deals +1 DMG, and deals 1 Piercing DMG to themselves. If the character has no more than 5 HP, deals +1 DMG and heals the character for 2 HP. Usage(s) : 2"
      },
      {
        "id": "wriothesley_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "cryo",
          "matching": 3,
          "energy": 3
        },
        "damage": 2,
        "damageElement": "cryo",
        "energyGain": 0,
        "description": "Deals 2 Cryo DMG , creates 1 Lingering Icicles. When this character takes DMG or is healed 2 times in total this Round: This Skill costs 1 less Elemental Die (Cost can be reduced by up to 2). Special Effect Lingering Icicles Before you choose your action: Deal 2 Cryo DMG ."
      }
    ]
  },
  {
    "id": "kuki_shinobu",
    "name": "Kuki Shinobu",
    "element": "electro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/kuki_shinobu.png",
    "skills": [
      {
        "id": "kuki_shinobu_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "electro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "kuki_shinobu_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Summons a Grass Ring of Sanctification . If this character has at least 6 HP, then she deals 2 Piercing DMG to herself. Special Effect Grass Ring of Sanctification After you switch characters : [nl Deal 1 Electro DMG , heal the character on your team that has taken the most damage for 1 HP. (Once per Round) Usages : 3"
      },
      {
        "id": "kuki_shinobu_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 3,
          "energy": 2
        },
        "damage": 4,
        "damageElement": "electro",
        "energyGain": 0,
        "healActive": 2,
        "description": "Deals 4 Electro DMG , heals this character for 2 HP."
      }
    ]
  },
  {
    "id": "faruzan",
    "name": "Faruzan",
    "element": "anemo",
    "weapon": "bow",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/faruzan.png",
    "skills": [
      {
        "id": "faruzan_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "anemo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "faruzan_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "anemo",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "anemo",
        "energyGain": 1,
        "description": "Deals 3 Anemo DMG . This character gains Manifest Gale . When the character this is attached to uses a Charged Attack: Spend 1 less Unaligned Element, Physical DMG becomes Anemo DMG , and attaches Pressurized Collapse . Usage(s): 1 Special Effect Pressurized Collapse End Phase: Switch the character to which this is attached to be the Active Character. Usage(s): 1"
      },
      {
        "id": "faruzan_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "anemo",
          "matching": 3,
          "energy": 2
        },
        "damage": 1,
        "damageElement": "anemo",
        "energyGain": 0,
        "summonId": "dazzling_polyhedron",
        "summonSpec": {
          "id": "dazzling_polyhedron",
          "name": "Dazzling Polyhedron",
          "element": "anemo",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 1 Anemo DMG , summons 1 Dazzling Polyhedron . Special Effect Dazzling Polyhedron End Phase: Deal 1 Anemo DMG . Usage(s): 3 When this Summon is on the field: Opposing character(s) take +1 Anemo DMG ."
      }
    ]
  },
  {
    "id": "abyss_herald_wicked_torrents",
    "name": "Abyss Herald: Wicked Torrents",
    "element": "hydro",
    "weapon": "sword",
    "maxHp": 6,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/abyss_herald_wicked_torrents.png",
    "skills": [
      {
        "id": "abyss_herald_wicked_torrents_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "hydro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "abyss_herald_wicked_torrents_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Deals 2 Hydro DMG , then performs \"Prepare Skill\" for Rippling Blades . Special Effect Rippling Blades Deals 1 Hydro DMG ."
      },
      {
        "id": "abyss_herald_wicked_torrents_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "hydro",
          "matching": 3,
          "energy": 2
        },
        "damage": 3,
        "damageElement": "hydro",
        "energyGain": 0,
        "description": "Deals 3 Hydro DMG . Creates 1 Curse of the Undercurrent on the opponent's side of the field."
      }
    ]
  },
  {
    "id": "emperor_of_fire_and_iron",
    "name": "Emperor of Fire and Iron",
    "element": "pyro",
    "weapon": "sword",
    "maxHp": 6,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/emperor_of_fire_and_iron.png",
    "skills": [
      {
        "id": "emperor_of_fire_and_iron_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "pyro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "emperor_of_fire_and_iron_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "pyro",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Deals 1 Pyro DMG . If this character has at least 7 Armored Crab Carapace stacks, this DMG +1 . After that, this character gains 2 Armored Crab Carapace stacks."
      },
      {
        "id": "emperor_of_fire_and_iron_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 3,
          "energy": 2
        },
        "damage": 1,
        "damageElement": "pyro",
        "energyGain": 0,
        "description": "Prepare Skill: Searing Blast. Special Effect Searing Blast (Prepare for 1 turn) Deals 1 Pyro DMG , deals 2 Piercing DMG to all opposing standby characters. This skill deals +1 Pyro DMG for every 2 Armored Crab Carapace stacks this character has."
      }
    ]
  },
  {
    "id": "fatui_electro_cicin_mage",
    "name": "Fatui Electro Cicin Mage",
    "element": "electro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/fatui_electro_cicin_mage.png",
    "skills": [
      {
        "id": "fatui_electro_cicin_mage_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "electro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Deals 1 Electro DMG ."
      },
      {
        "id": "fatui_electro_cicin_mage_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Summons 1 Electro Cicin . Special Effect Electro Cicin End Phase : Deals 1 Electro DMG . After your opponent plays a total of 3 Action Cards: This card gains 1 Usage. (Max 3 stacks) After Fatui Electro Cicin Mage takes Elemental Reaction DMG: This card loses 1 Usage."
      },
      {
        "id": "fatui_electro_cicin_mage_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 3,
          "energy": 2
        },
        "damage": 1,
        "damageElement": "electro",
        "energyGain": 0,
        "shieldGain": 1,
        "description": "Deals 1 Electro DMG , applies Electro to this character, creates 1 Electro Cicin Shield and prepares Surging Thunder . Special Effect Electro Cicin Shield Electro Cicin Shield Provides 1 Shield point for your active character. When created: If you have Electro Cicin on the field, additionally increase Shield(s) by the amount of Usage(s) it has. (Adds a maximum of 3 additional Shields)"
      }
    ]
  },
  {
    "id": "kirara",
    "name": "Kirara",
    "element": "dendro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/kirara.png",
    "skills": [
      {
        "id": "kirara_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "dendro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "kirara_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "dendro",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "dendro",
        "energyGain": 1,
        "description": "Creates 1 Urgent Neko Parcel and Shield of Safe Transport . Special Effect Urgent Neko Parcel When Kirara is your active character, after you switch characters: Deal 1 Dendro DMG and draw 1 card.[nl:]Usage(s): 1 (Can stack. Max 2 stacks.)"
      },
      {
        "id": "kirara_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "dendro",
          "matching": 3,
          "energy": 2
        },
        "damage": 4,
        "damageElement": "dendro",
        "energyGain": 0,
        "description": "Deals 4 Dendro DMG , creates 1 Cat Grass Cardamom on the opponent's side of the field. Special Effect Cat Grass Cardamom After the side of the field that this card is on has played 2 Action Cards: Deal 1 Dendro DMG to the active character on that side. Usage(s): 2"
      }
    ]
  },
  {
    "id": "neuvillette",
    "name": "Neuvillette",
    "element": "hydro",
    "weapon": "catalyst",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/neuvillette.png",
    "skills": [
      {
        "id": "neuvillette_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "hydro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Deals 1 Hydro DMG ."
      },
      {
        "id": "neuvillette_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Deals 2 Hydro DMG , creates 1 Sourcewater Droplet . Special Effect Sourcewater Droplet After Neuvillette uses a Normal Attack: Heals the character for 2 HP. After this, Prepare Skill : Equitable Judgment . Usage(s): 1 (Can stack. Max 3 stacks.)"
      },
      {
        "id": "neuvillette_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "hydro",
          "matching": 3,
          "energy": 2
        },
        "damage": 2,
        "damageElement": "hydro",
        "energyGain": 0,
        "description": "Deals 2 Hydro DMG , deals 1 Piercing DMG to all opposing characters on standby, then creates a Sourcewater Droplet with 2 Usages."
      }
    ]
  },
  {
    "id": "charlotte",
    "name": "Charlotte",
    "element": "cryo",
    "weapon": "catalyst",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/charlotte.png",
    "skills": [
      {
        "id": "charlotte_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "cryo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "cryo",
        "energyGain": 1,
        "description": "Deals 1 Cryo DMG ."
      },
      {
        "id": "charlotte_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "cryo",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "cryo",
        "energyGain": 1,
        "description": "Deals 1 Cryo DMG . Attach Snappy Silhouette to the target. Special Effect Snappy Silhouette End Phase: Deals 1 Cryo DMG to the character(s) to which this is attached. If only 1 Usage is remaining and the attached character is affected by Cryo , this instance of DMG +1. Usage(s): 2"
      },
      {
        "id": "charlotte_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "cryo",
          "matching": 3,
          "energy": 2
        },
        "damage": 1,
        "damageElement": "cryo",
        "energyGain": 0,
        "healTeam": 1,
        "summonId": "newsflash_field",
        "summonSpec": {
          "id": "newsflash_field",
          "name": "Newsflash Field",
          "element": "cryo",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 1 Cryo DMG , heals all your characters for 1 HP, summons 1 Newsflash Field . Special Effect Newsflash Field End Phase: Deal 1 Cryo DMG , heal your active character for 1 HP. Usage(s): 2"
      }
    ]
  },
  {
    "id": "thoma",
    "name": "Thoma",
    "element": "pyro",
    "weapon": "polearm",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/thoma.png",
    "skills": [
      {
        "id": "thoma_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "pyro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "thoma_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "pyro",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Deals 2 Pyro DMG , creates 1 Blazing Barrier. Special Effect Blazing Barrier Grants 1 Shield point to your active character. (Can stack up to 3 points)"
      },
      {
        "id": "thoma_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 3,
          "energy": 2
        },
        "damage": 2,
        "damageElement": "pyro",
        "energyGain": 0,
        "description": "Deals 2 Pyro DMG , creates 1 Blazing Barrier, and Scorching Ooyoroi. Special Effect Scorching Ooyoroi After your character uses a Normal Attack, deal 1 Pyro DMG , and create a Blazing Barrier. Usage(s): 2"
      }
    ]
  },
  {
    "id": "sayu",
    "name": "Sayu",
    "element": "anemo",
    "weapon": "claymore",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/sayu.png",
    "skills": [
      {
        "id": "sayu_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "anemo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "sayu_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "anemo",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "anemo",
        "energyGain": 1,
        "description": "Deals 1 Anemo DMG , and this character prepares Fuufuu Whirlwind Kick . If this skill triggers Swirl, Fuufuu Whirlwind Kick is converted to DMG of the Swirled Element. Special Effect Fuufuu Whirlwind Kick Deals 2 Anemo DMG (or the Swirled Element's DMG)"
      },
      {
        "id": "sayu_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "anemo",
          "matching": 3,
          "energy": 2
        },
        "damage": 1,
        "damageElement": "anemo",
        "energyGain": 0,
        "summonId": "muji_muji_daruma",
        "summonSpec": {
          "id": "muji_muji_daruma",
          "name": "Muji-Muji Daruma",
          "element": "anemo",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 1 Anemo DMG , summons 1 Muji-Muji Daruma. Special Effect Muji-Muji Daruma End Phase: Deal 1 Anemo DMG, heal the character on your team that has taken the most damage for 2 HP."
      }
    ]
  },
  {
    "id": "cryo_hypostasis",
    "name": "Cryo Hypostasis",
    "element": "cryo",
    "weapon": "sword",
    "maxHp": 8,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/cryo_hypostasis.png",
    "skills": [
      {
        "id": "cryo_hypostasis_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "cryo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "cryo",
        "energyGain": 1,
        "description": "Deals 1 Cryo DMG ."
      },
      {
        "id": "cryo_hypostasis_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "cryo",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "cryo",
        "energyGain": 1,
        "description": "Deals 3 Cryo DMG . This character gains Overwhelming Ice. Special Effect Overwhelming Ice When the character uses a Normal Attack: Deal 1 Piercing DMG to all opposing characters on standby."
      },
      {
        "id": "cryo_hypostasis_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "cryo",
          "matching": 3,
          "energy": 2
        },
        "damage": 2,
        "damageElement": "cryo",
        "energyGain": 0,
        "summonId": "piercing_iceridge",
        "summonSpec": {
          "id": "piercing_iceridge",
          "name": "Piercing Iceridge",
          "element": "cryo",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 2 Cryo DMG , deals 1 Piercing DMG to all opposing characters on standby, summons 1 Piercing Iceridge. Special Effect Piercing Iceridge End Phase: Deal 1 Cryo DMG to the opposing character closest to your current active character. Usage(s): 2"
      }
    ]
  },
  {
    "id": "millennial_pearl_seahorse",
    "name": "Millennial Pearl Seahorse",
    "element": "electro",
    "weapon": "sword",
    "maxHp": 8,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/millennial_pearl_seahorse.png",
    "skills": [
      {
        "id": "millennial_pearl_seahorse_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "electro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "millennial_pearl_seahorse_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Deals 3 Electro DMG . Once per Round: If this character has Fontemer Pearl attached, that usage(s) +1. Special Effect Fontemer Pearl When this character takes DMG: Negate 1 DMG. Once per round, usage(s) will not be uses when negating DMG from Summons. Usage(s): 2 When you declare the end of your Round: If the character to which this is attached is the active character, draw 1 card."
      },
      {
        "id": "millennial_pearl_seahorse_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 3,
          "energy": 2
        },
        "damage": 1,
        "damageElement": "electro",
        "energyGain": 0,
        "summonId": "resonant_coral_orb",
        "summonSpec": {
          "id": "resonant_coral_orb",
          "name": "Resonant Coral Orb",
          "element": "electro",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 1 Electro DMG , attackes Fontemer Pearl to this character, and summons 1 Resonant Coral Orb. Special Effect Resonant Coral Orb End Phase: Deal 1 Electro DMG."
      }
    ]
  },
  {
    "id": "crimson_witch_of_embers",
    "name": "Crimson Witch of Embers",
    "element": "pyro",
    "weapon": "catalyst",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/crimson_witch_of_embers.png",
    "skills": [
      {
        "id": "crimson_witch_of_embers_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "pyro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Deals 1 Pyro DMG ."
      },
      {
        "id": "crimson_witch_of_embers_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "pyro",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Deals 2 Pyro DMG . The target character receives Blazing Heat . Special Effect Blazing Heat End Phase: Deals 1 Pyro DMG to attached character. Usage(s): 1 When attached character has Sheer Cold attached, remove this effect."
      },
      {
        "id": "crimson_witch_of_embers_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 3,
          "energy": 2
        },
        "damage": 6,
        "damageElement": "pyro",
        "energyGain": 0,
        "description": "Deals 6 Pyro DMG ."
      }
    ]
  },
  {
    "id": "signora",
    "name": "Signora",
    "element": "cryo",
    "weapon": "catalyst",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/signora.png",
    "skills": [
      {
        "id": "signora_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "cryo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "cryo",
        "energyGain": 1,
        "description": "Deals 1 Cryo DMG ."
      },
      {
        "id": "signora_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "cryo",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "cryo",
        "energyGain": 1,
        "description": "Deals 2 Cryo DMG . The target character receives Sheer Cold . Special Effect Sheer Cold End Phase: Deals 1 Cryo DMG to attached character. Usage(s): 1 When attached character has Blazing Heat attached, remove this effect."
      },
      {
        "id": "signora_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "cryo",
          "matching": 3,
          "energy": 2
        },
        "damage": 4,
        "damageElement": "cryo",
        "energyGain": 0,
        "description": "Deals 4 Cryo DMG , heals the character for 2 HP. Removes Ice-Sealed Crimson Witch of Embers . This character permanently switches to Crimson Wtich of Embers state. Special Effect Ice-Sealed Crimson Witch of Embers When the Action Phase starts: If the attached character has no more than 4 HP, remove this effect. When attached character is defeated: Remove this effect, ensure that character will not be defeated and heal them to 1 HP. When this effect is removed: Attached character will transform into the Crimson Witch of Embers state."
      }
    ]
  },
  {
    "id": "azhdaha",
    "name": "Azhdaha",
    "element": "geo",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/azhdaha.png",
    "skills": [
      {
        "id": "azhdaha_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "geo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "azhdaha_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "geo",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "geo",
        "energyGain": 1,
        "description": "Deals 3 Geo DMG . If a Crystallize reaction occurs, then this character will perform Elemental Absorption . If during the usage of this skill, the character hasn't absorbed an element's power yet, then Stone Facets: Elemental Crystallization will be attached. Special Effect Stone Facets: Elemental Crystallization After this character takes Cryo/Hydro/Pyro/Electro DMG: If this character currently has not absorbed the power of this element, remove this effect, and then this character performs Elemental Absorption ."
      },
      {
        "id": "azhdaha_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "geo",
          "matching": 3,
          "energy": 2
        },
        "damage": 4,
        "damageElement": "geo",
        "energyGain": 0,
        "description": "Deals 4 Geo DMG . Dmg +1 for each element previously absorbed."
      }
    ]
  },
  {
    "id": "layla",
    "name": "Layla",
    "element": "cryo",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/layla.png",
    "skills": [
      {
        "id": "layla_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "cryo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "layla_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "cryo",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "cryo",
        "energyGain": 1,
        "description": "Creats Curtain of Slumber Shield and Shooting Star , and collects 1 Night Star for Shooting Star. Special Effect Curtain of Slumber Shield Provides 2 points of Shield to your active character."
      },
      {
        "id": "layla_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "cryo",
          "matching": 3,
          "energy": 2
        },
        "damage": 3,
        "damageElement": "cryo",
        "energyGain": 0,
        "summonId": "celestial_dreamsphere",
        "summonSpec": {
          "id": "celestial_dreamsphere",
          "name": "Celestial Dreamsphere",
          "element": "cryo",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 3 Cryo DMG , summons 1 Celestial Dreamsphere. Special Effect Celestial Dreamsphere End Phase: Deal 1 Cryo DMG . If Shooting Star is in play, it will gain 1 Night Star . Usage(s): 2"
      }
    ]
  },
  {
    "id": "yelan",
    "name": "Yelan",
    "element": "hydro",
    "weapon": "bow",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/yelan.png",
    "skills": [
      {
        "id": "yelan_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "hydro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "yelan_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Deals 3 Hydro DMG . This character gains 2 Breakthrough stacks. Special Effect Breakthrough This state starts with 1 Breakthrough stack. When re-attached, add 1 stack. Breakthrough can have a maximum of 3 stacks. End Phase: Gain 1 Breakthrough Stack. When the character to which Breakthrough is attached uses a Normal Attack: If possible, consume 2 stacks to convert Physical DMG to Hydro, and draw 1 Card."
      },
      {
        "id": "yelan_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "hydro",
          "matching": 3,
          "energy": 3
        },
        "damage": 1,
        "damageElement": "hydro",
        "energyGain": 0,
        "description": "Deals 1 Hydro DMG , creates 1 Exquisite Throw. Special Effect Exquisite Throw After your character uses a Normal Attack: Deal 2 Hydro DMG . Duration: 2 Rounds"
      }
    ]
  },
  {
    "id": "lyney",
    "name": "Lyney",
    "element": "pyro",
    "weapon": "bow",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/lyney.png",
    "skills": [
      {
        "id": "lyney_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "pyro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "lyney_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "pyro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Deals 3 Pyro DMG ."
      },
      {
        "id": "lyney_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 3,
          "energy": 2
        },
        "damage": 3,
        "damageElement": "pyro",
        "energyGain": 0,
        "summonId": "grim_malkin_hat",
        "summonSpec": {
          "id": "grim_malkin_hat",
          "name": "Grim-Malkin Hat",
          "element": "pyro",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 3 Pyro DMG , summons 1 Grim-Malkin Hat, adds 1 stack of Prop Surplus ."
      }
    ]
  },
  {
    "id": "lynette",
    "name": "Lynette",
    "element": "anemo",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/lynette.png",
    "skills": [
      {
        "id": "lynette_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "anemo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "lynette_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "anemo",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "anemo",
        "energyGain": 1,
        "description": "Deals 3 Anemo DMG . The first time this Skill is used this Round, heal the user for 2 HP if they have no more than 8 HP, but apply Overawing Assault to the character. Special Effect Overawing Assault End Phase: If this character's HP is at least 6 HP, they will take 2 Piercing DMG."
      },
      {
        "id": "lynette_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "anemo",
          "matching": 3,
          "energy": 2
        },
        "damage": 2,
        "damageElement": "anemo",
        "energyGain": 0,
        "summonId": "bogglecat_box",
        "summonSpec": {
          "id": "bogglecat_box",
          "name": "Bogglecat Box",
          "element": "anemo",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 2 Anemo DMG , summons 1 Bogglecat Box . Special Effect Bogglecat Box End Phase: Deal 1 Anemo DMG Usages: 2 When your active character takes damage, decrease DMG taken by 1 (Once per round). When your character(s) take Cryo/Hydro/Pyro/Electro DMG, change the Elemental type of this card to the elemental damage taken. (Once before leaving play)"
      }
    ]
  },
  {
    "id": "gorou",
    "name": "Gorou",
    "element": "geo",
    "weapon": "bow",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/gorou.png",
    "skills": [
      {
        "id": "gorou_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "geo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "gorou_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "geo",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "geo",
        "energyGain": 1,
        "description": "Deals 2 Geo DMG , creates 1 General's War Banner . Special Effect General's War Banner Your party's characters deal +1 Geo DMG . Duration: 2 Rounds (can stack till 3 Rounds)"
      },
      {
        "id": "gorou_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "geo",
          "matching": 3,
          "energy": 2
        },
        "damage": 2,
        "damageElement": "geo",
        "energyGain": 0,
        "summonId": "generals_glory",
        "summonSpec": {
          "id": "generals_glory",
          "name": "General's Glory",
          "element": "geo",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 2 Geo DMG , creates 1 General's War Banner, summons General's Glory . Special Effect General's Glory End Phase: Deal 1 Geo DMG . If your party has 2 Geo characters, create 1 Crystal. Usages: 2"
      }
    ]
  },
  {
    "id": "alhaitham",
    "name": "Alhaitham",
    "element": "dendro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/alhaitham.png",
    "skills": [
      {
        "id": "alhaitham_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "dendro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "alhaitham_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "dendro",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "dendro",
        "energyGain": 1,
        "description": "Deals 2 Dendro DMG . This character gains Chisel-Light Mirror . Special Effect Chisel-Light Mirror Physical DMG dealt by the character is converted to Dendro DMG . After this character performs a Normal Attack, deal 1 Dendro DMG. If this is skill is a Charged Attack, this stage's duration's (Rounds) +1. Duration (Rounds): 2 (Can stack. Max 3 rounds)"
      },
      {
        "id": "alhaitham_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "dendro",
          "matching": 3,
          "energy": 2
        },
        "damage": 4,
        "damageElement": "dendro",
        "energyGain": 0,
        "description": "Deals 4 Dendro DMG , consumes Chisel-Light Mirror , with the DMG bonus based on Chisel-Light Mirror's duration consumed. If Chisel-Light Mirror Duration (Rounds) consumed is 0/1/2, then apply Chisel-Light Mirror with 3/2/1 duration to this character."
      }
    ]
  },
  {
    "id": "eremite_scorching_loremaster",
    "name": "Eremite Scorching Loremaster",
    "element": "pyro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/eremite_scorching_loremaster.png",
    "skills": [
      {
        "id": "eremite_scorching_loremaster_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "pyro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Deals 1 Pyro DMG ."
      },
      {
        "id": "eremite_scorching_loremaster_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "pyro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Deals 3 Pyro DMG ."
      },
      {
        "id": "eremite_scorching_loremaster_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 3,
          "energy": 2
        },
        "damage": 2,
        "damageElement": "pyro",
        "energyGain": 0,
        "summonId": "spirit_of_oment_pyro_scorpion",
        "summonSpec": {
          "id": "spirit_of_oment_pyro_scorpion",
          "name": "Spirit of Oment: Pyro Scorpion",
          "element": "pyro",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 2 Pyro DMG , summons 1 Spirit of Oment: Pyro Scorpion . Special Effect Spirit of Omen: Pyro Scorpion End Phase: Deal 1 Pyro DMG. Usages: 2 When the Action Phase starts: Equips Pyro Scorpion: Guardian Stance to your Eremite Scorching Loremaster. (When Spirit of Omen: Pyro Scorpion is in play, the character will take 1 less DMG, once per Round)."
      }
    ]
  },
  {
    "id": "thunder_manifestation",
    "name": "Thunder Manifestation",
    "element": "electro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/thunder_manifestation.png",
    "skills": [
      {
        "id": "thunder_manifestation_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "electro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Deals 1 Electro DMG ."
      },
      {
        "id": "thunder_manifestation_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Deals 3 Electro DMG to opposing characters affected by Lightning Rod . (If there are no eligible opposing characters, deals DMG to the active character instead) Special Effect Lightning Rod When the attached character takes DMG from Thunder Manifestation or its summons : Remove this state, cause this DMG instance to increase by 1."
      },
      {
        "id": "thunder_manifestation_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 3,
          "energy": 2
        },
        "damage": 2,
        "damageElement": "electro",
        "energyGain": 0,
        "summonId": "thundering_shackles",
        "summonSpec": {
          "id": "thundering_shackles",
          "name": "Thundering Shackles",
          "element": "electro",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 2 Electro DMG , summons 1 Thundering Shackles . Special Effect Thundering Shackles End Phase: Deals 3 Electro DMG to opposing characters affected by Lightning Rod. (if there are no eligible opposing characters, deals DMG to the active character instead) Usage: 1"
      }
    ]
  },
  {
    "id": "dvalin",
    "name": "Dvalin",
    "element": "anemo",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/dvalin.png",
    "skills": [
      {
        "id": "dvalin_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "anemo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "dvalin_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "anemo",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "anemo",
        "energyGain": 1,
        "description": "Deals 2 Anemo DMG . The target character receives Total Collapse . Special Effect Total Collapse Physical DMG or Anemo DMG taken by the affected character increased by 2. Usage: 1"
      },
      {
        "id": "dvalin_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "anemo",
          "matching": 4,
          "energy": 2
        },
        "damage": 5,
        "damageElement": "anemo",
        "energyGain": 0,
        "description": "Deals 5 Anemo DMG . Applies Total Collapse to all opposing standby characters."
      }
    ]
  },
  {
    "id": "nilou",
    "name": "Nilou",
    "element": "hydro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/nilou.png",
    "skills": [
      {
        "id": "nilou_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "hydro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 0,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical Damage"
      },
      {
        "id": "nilou_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "hydro",
        "energyGain": 1,
        "summonId": "bountiful_cores",
        "summonSpec": {
          "id": "bountiful_cores",
          "name": "Bountiful Cores",
          "element": "hydro",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 3 Hydro Damage , if the party includes Hydro Characters and Dendro Characters and characters from no other Elements, create 1 Golden Chalice's Bounty. Special Effect Golden Chalice's Bounty After opponent's characters are affected by the Bloom reaction: Your team no longer generates Dendro Cores, but instead summons Bountiful Cores."
      },
      {
        "id": "nilou_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "hydro",
          "matching": 3,
          "energy": 2
        },
        "damage": 2,
        "damageElement": "hydro",
        "energyGain": 0,
        "description": "Deals 2 Hydro DMG . The target character receives Lingering Aeon. Special Effect Lingering Aeon End Phase : Deal 3 Hydro DMG to affected character. Usage(s): 1"
      }
    ]
  },
  {
    "id": "dori",
    "name": "Dori",
    "element": "electro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/dori.png",
    "skills": [
      {
        "id": "dori_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "electro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 0,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical Damage"
      },
      {
        "id": "dori_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "electro",
        "energyGain": 1,
        "summonId": "after_sales_service_rounds",
        "summonSpec": {
          "id": "after_sales_service_rounds",
          "name": "After-Sales Service Rounds",
          "element": "electro",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 2 Electro DMG , summons 1 After-Sales Service Rounds. Special Effect After-Sales Service Rounds End Phase : Deal 1 Electro DMG . Usage(s): 1"
      },
      {
        "id": "dori_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 3,
          "energy": 2
        },
        "damage": 1,
        "damageElement": "electro",
        "energyGain": 0,
        "summonId": "jinni",
        "summonSpec": {
          "id": "jinni",
          "name": "Jinni",
          "element": "electro",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 1 Electro DMG , summons 1 Jinni. Special Effect Jinni End Phase : Heal your active character for 2 HP and that character gains 1 Energy. Usage(s): 2"
      }
    ]
  },
  {
    "id": "baizhu",
    "name": "Baizhu",
    "element": "dendro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/baizhu.png",
    "skills": [
      {
        "id": "baizhu_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "dendro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 0,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Dendro Damage"
      },
      {
        "id": "baizhu_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "dendro",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "dendro",
        "energyGain": 1,
        "summonId": "gossamer_sprite",
        "summonSpec": {
          "id": "gossamer_sprite",
          "name": "Gossamer Sprite",
          "element": "dendro",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 1 Dendro DMG , summons 1 Gossamer Sprite. Special Effect Gossamer Sprite End Phase : Deal 1 Dendro DMG , heal your active character for 1 HP. Usage(s): 1"
      },
      {
        "id": "baizhu_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "dendro",
          "matching": 4,
          "energy": 2
        },
        "damage": 0,
        "damageElement": "dendro",
        "energyGain": 0,
        "description": "Creates 1 Pulsing Clarity and Seamless Shield . Special Effect Pulsing Clarity When Action Phase begins : Create Seamless Shield. Usage(s): 2"
      }
    ]
  },
  {
    "id": "yaoyao",
    "name": "Yaoyao",
    "element": "dendro",
    "weapon": "polearm",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/yaoyao.png",
    "skills": [
      {
        "id": "yaoyao_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "dendro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 0,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical Damage"
      },
      {
        "id": "yaoyao_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "dendro",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "dendro",
        "energyGain": 1,
        "description": "Summons Yuegui: Throwing Mode Special Effect Yuegui: Throwing Mode End Phase: Deal 1 Dendro Damage , heal the character on your team that has taken the most damage for 1 HP. Usage(s): 2"
      },
      {
        "id": "yaoyao_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "dendro",
          "matching": 4,
          "energy": 2
        },
        "damage": 0,
        "damageElement": "dendro",
        "energyGain": 0,
        "description": "Deals 1 Dendro Damage , creates Adeptal Legacy . Special Effect Adeptal Legacy After you switch characters: Deal 1 Dendro Damage , heal your active character for 1 HP. Usage(s): 3"
      }
    ]
  },
  {
    "id": "dehya",
    "name": "Dehya",
    "element": "pyro",
    "weapon": "claymore",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/dehya.png",
    "skills": [
      {
        "id": "dehya_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "pyro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 0,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical Damage"
      },
      {
        "id": "dehya_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "pyro",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Summons Fiery Sanctum Field . If Fiery Sanctum Field already exists, then first deal 1 Pyro Damage . Special Effect Fiery Sanctum Field End Phase : Deal 1 Pyro Damage . When this Summon is on the field and Dehya is on standby : Decrease damage taken by active character by 1, and deal 1 Piercing Damage to Dehya if she has at least 7 HP. (Once per round)"
      },
      {
        "id": "dehya_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 4,
          "energy": 2
        },
        "damage": 0,
        "damageElement": "pyro",
        "energyGain": 0,
        "description": "Deals 3 Pyro Damage , then performs Prepare Skill for Incineration Drive . Special Effect Incineration Drive Elemental Burst deals 3 Pyro Damage ."
      }
    ]
  },
  {
    "id": "wanderer",
    "name": "Wanderer",
    "element": "anemo",
    "weapon": "catalyst",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/wanderer.png",
    "skills": [
      {
        "id": "wanderer_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "anemo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 0,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 1 Anemo Damage"
      },
      {
        "id": "wanderer_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "anemo",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "anemo",
        "energyGain": 1,
        "description": "Deals 2 Anemo Damage . Wanderer gains Windfavored . Special Effect Windfavored When the character to which this is attached performs a Normal Attack : DMG dealt +2. If the opponent has characters on standby, then this Skill will deal damage to the next opposing character on standby instead.[n] Usage(s): 2"
      },
      {
        "id": "wanderer_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "anemo",
          "matching": 3,
          "energy": 3
        },
        "damage": 7,
        "damageElement": "anemo",
        "energyGain": 0,
        "description": "Deals 7 Anemo DMG . If the character has Windfavored attached, then remove it and increase DMG by 1."
      }
    ]
  },
  {
    "id": "lisa",
    "name": "Lisa",
    "element": "electro",
    "weapon": "catalyst",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/lisa.png",
    "skills": [
      {
        "id": "lisa_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "electro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Deals 1 Electro DMG . Special Effect Conductive This status starts with 2 stacks of Conductive . When attached repeatedly, Conductive stack +1. Conductive can be stacked to a max of 4 stacks. End Phase: Accumulate 1 stack of Conductive. Remove this status and DMG +1 for each stack of Conductive when hit by Violet Arc."
      },
      {
        "id": "lisa_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Deals 2 Electro DMG . If Conducive is not attached to the opponent's active character, Conducive will be attached."
      },
      {
        "id": "lisa_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 3,
          "energy": 2
        },
        "damage": 2,
        "damageElement": "electro",
        "energyGain": 0,
        "description": "Deals 2 Electro DMG , summons Lightning Rose and attach Conductive to the opponent's active character. Special Effect Lightning Rose End Phase: Deals 2 Electro DMG . Usage(s): 2"
      }
    ]
  },
  {
    "id": "albedo",
    "name": "Albedo",
    "element": "geo",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/albedo.png",
    "skills": [
      {
        "id": "albedo_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "geo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "albedo_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "geo",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "geo",
        "energyGain": 1,
        "description": "Summons Solar Isotoma . Special Effect Solar Isotoma End Phase: Deals 1 Geo DMG . When you perform \"Switch Character\" and this Summon is on the field: This switch is considered a Fast Action instead of a Combat Action (Once per Round) Usage(s): 3"
      },
      {
        "id": "albedo_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "geo",
          "matching": 3,
          "energy": 2
        },
        "damage": 4,
        "damageElement": "geo",
        "energyGain": 0,
        "description": "Deals 4 Geo DMG . If Solar Isotoma is on the field, deals +2 DMG."
      }
    ]
  },
  {
    "id": "qiqi",
    "name": "Qiqi",
    "element": "cryo",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/qiqi.png",
    "skills": [
      {
        "id": "qiqi_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "cryo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "qiqi_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "cryo",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "cryo",
        "energyGain": 1,
        "description": "Summons Herald of Frost . Special Effect Herald of Frost Deals 1 Cryo DMG . When this Summon is on the field, after Qiqi uses Normal Attack: Heals your character that took the most DMG for 1 HP. Usage(s): 3"
      },
      {
        "id": "qiqi_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "cryo",
          "matching": 3,
          "energy": 3
        },
        "damage": 3,
        "damageElement": "cryo",
        "energyGain": 0,
        "description": "Deals 3 Cryo DMG ., creates 1 Fortune-Preserving Talisman . Special Effect Fortune-Preserving Talisman After your character uses a Skill: If that character does not have full HP, heal that character for 2 HP. Usage(s): 3"
      }
    ]
  },
  {
    "id": "candace",
    "name": "Candace",
    "element": "hydro",
    "weapon": "polearm",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/candace.png",
    "skills": [
      {
        "id": "candace_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "hydro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "candace_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Attaches a Heron Shield to character and use Prepare Skill: Heron Strike . Special Effect Heron Shield The next time this character acts, they will immediately use the Skill Heron Strike . While preparing this skill, grant 2 Shield points to the character to which this is attached."
      },
      {
        "id": "candace_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "hydro",
          "matching": 3,
          "energy": 2
        },
        "damage": 2,
        "damageElement": "hydro",
        "energyGain": 0,
        "description": "Deals 2 Hydro DMG and create Prayer of the Crimson Crown . Special Effect Prayer of the Crimson Crown Your characters' Normal Attacks deal +1 DMG. Your Sword, Claymore, and Polearm-wielding characters' Physical DMG is converted to Hydro DMG . After you switch characters , you deal 1 Hydro DMG . (Once per Round). Duration (Rounds): 2"
      }
    ]
  },
  {
    "id": "yanfei",
    "name": "Yanfei",
    "element": "pyro",
    "weapon": "catalyst",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/yanfei.png",
    "skills": [
      {
        "id": "yanfei_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "pyro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Deals 1 Pyro DMG ."
      },
      {
        "id": "yanfei_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "pyro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Deals 3 Pyro DMG and attach Scarlet Seal to this character. Special Effect Scarlet Seal When the character uses a Charged Attack: Damage dealt +2. Usage(s): 1"
      },
      {
        "id": "yanfei_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 3,
          "energy": 2
        },
        "damage": 3,
        "damageElement": "pyro",
        "energyGain": 0,
        "description": "Deals 3 Pyro DMG , attach Scarlet Seal and Brilliance to your character. Special Effect Brilliance When the character uses a Charged Attack: Use 1 less Pyro . (Once every round). End Phase: Attach Scarlet Seal to this character. Duration (Rounds): 2."
      }
    ]
  },
  {
    "id": "kaedehara_kazuha",
    "name": "Kaedehara Kazuha",
    "element": "anemo",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/kaedehara_kazuha.png",
    "skills": [
      {
        "id": "kaedehara_kazuha_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "anemo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "kaedehara_kazuha_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "anemo",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "anemo",
        "energyGain": 1,
        "description": "Deals 1 Anemo DMG , attach Midare Ranzan to your character. If the skill triggers Swirl, Midare Ranzan is converted to the Swirled Element. After the skill DMG is finalized: Your team switches to the next character. Special Effect Midare Ranzan The next time you use Switch Character to switch to the character to which this is attached: It is considered a Fast Action rather than a Combat Action. Before you choose an action: The character to which this is attached immediately uses a Normal Attack whose damage is converted to Anemo DMG."
      },
      {
        "id": "kaedehara_kazuha_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "anemo",
          "matching": 3,
          "energy": 2
        },
        "damage": 1,
        "damageElement": "anemo",
        "energyGain": 0,
        "summonId": "autumn_whirlwind",
        "summonSpec": {
          "id": "autumn_whirlwind",
          "name": "Autumn Whirlwind",
          "element": "anemo",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 1 Anemo DMG and summons Autumn Whirlwind . Special Effect Autumn Whirlwind End Phase : Deal 1 Anemo DMG . Usage(s): 3 **After your character or Summon triggers a Swirl reaction: Convert the Elemental Type of this card and change its DMG dealt to the element Swirled. (Can only be converted once before leaving the field)."
      }
    ]
  },
  {
    "id": "shenhe",
    "name": "Shenhe",
    "element": "cryo",
    "weapon": "polearm",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/shenhe.png",
    "skills": [
      {
        "id": "shenhe_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "cryo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "shenhe_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "cryo",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "cryo",
        "energyGain": 1,
        "description": "Deals 2 Cryo DMG , creates 1 Icy Quill . Special Effect Icy Quill Your character deals 1 increased Cryo DMG (Includes the DMG triggered by Cryo-infused Swirl reactions). Usage(s): 3"
      },
      {
        "id": "shenhe_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "cryo",
          "matching": 3,
          "energy": 2
        },
        "damage": 1,
        "damageElement": "cryo",
        "energyGain": 0,
        "summonId": "talisman_spirit",
        "summonSpec": {
          "id": "talisman_spirit",
          "name": "Talisman Spirit",
          "element": "cryo",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 1 Cryo DMG , summons 1 Talisman Spirit . Special Effect Talisman Spirit End Phase : Deal 1 Cryo DMG . Usage(s): 2 When this Summon is on the field : Opposing character(s) take +1 Cryo DMG and Physical DMG ."
      }
    ]
  },
  {
    "id": "tartaglia",
    "name": "Tartaglia",
    "element": "hydro",
    "weapon": "bow",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/tartaglia.png",
    "skills": [
      {
        "id": "tartaglia_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "hydro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "tartaglia_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Switches to Melee Stance and deals 2 Hydro DMG . Special Effect Melee Stance Physical DMG dealt by character is converted to Hydro DMG . After the character uses Charged Attack : Apply Riptide to target character. Character deals +1 DMG to target characters with Riptide attached. After Skills are used against characters affected by Riptide : Deal 1 Piercing DMG to the next opposing off-field character. (Twice per Round) Duration (Rounds): 2"
      },
      {
        "id": "tartaglia_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "hydro",
          "matching": 3,
          "energy": 3
        },
        "damage": 0,
        "damageElement": "hydro",
        "energyGain": 0,
        "description": "Performs different attacks based on the current stance that Tartaglia is in. Ranged Stance - Deal 4 Hydro DMG , reclaim 2 Energy , and apply Riptide to the target character. Melee Stance - Deal 7 Hydro DMG . Special Effect Riptide When the character to which this is attached is defeated : Apply Riptide to active character. (When Tartaglia is in Melee Stance , he will deal additional DMG when attacking the character to which this is attached) Duration (Rounds): 2"
      }
    ]
  },
  {
    "id": "amber",
    "name": "Amber",
    "element": "pyro",
    "weapon": "bow",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/amber.png",
    "skills": [
      {
        "id": "amber_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "pyro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "amber_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "pyro",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Summons 1 Baron Bunny . Special Effect Baron Bunny When your active character takes DMG : Decrease DMG taken by 2. Usage(s): 1. When the Usages are depleted, this card will not be discarded. At the End Phase, if Usage(s) have been depleted : Discard this card to deal 2 Pyro DMG ."
      },
      {
        "id": "amber_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 3,
          "energy": 2
        },
        "damage": 2,
        "damageElement": "pyro",
        "energyGain": 0,
        "description": "Deals 2 Pyro DMG , deals 2 Piercing DMG to all opposing characters on standby."
      }
    ]
  },
  {
    "id": "hu_tao",
    "name": "Hu Tao",
    "element": "pyro",
    "weapon": "polearm",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/hu_tao.png",
    "skills": [
      {
        "id": "hu_tao_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "pyro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "hu_tao_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "pyro",
          "matching": 2
        },
        "damage": 0,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "This character gains Paramita Papilio . Special Effect Paramita Papilio The character to which this is attached has their Physical DMG dealt converted to Pyro DMG , and they will deal +1 Pyro DMG . When the character to which this is attached uses a Charged Attack : Apply Blood Blossom to target character. Duration (Rounds): 2 Blood Blossom End Phase : Deal 1 Pyro DMG to the character to which this is attached. Usage(s):1"
      },
      {
        "id": "hu_tao_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 3,
          "energy": 3
        },
        "damage": 4,
        "damageElement": "pyro",
        "energyGain": 0,
        "description": "Deals 4 Pyro DMG , heals herself for 2 HP. If this character's HP is no more than 6, +1 DMG dealt and healing."
      }
    ]
  },
  {
    "id": "raiden_shogun",
    "name": "Raiden Shogun",
    "element": "electro",
    "weapon": "polearm",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/raiden_shogun.png",
    "skills": [
      {
        "id": "raiden_shogun_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "electro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "raiden_shogun_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Summons 1 Eye of Stormy Judgment . Special Effect Eye of Stormy Judgement End Phase : Deal 1 Electro DMG . Usage(s): 3 When this Summon is on the field : Your characters' Elemental Bursts deal +1 DMG."
      },
      {
        "id": "raiden_shogun_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 4,
          "energy": 2
        },
        "damage": 3,
        "damageElement": "electro",
        "energyGain": 0,
        "description": "Deals 3 Electro DMG . All of your other characters gain 2 Energy."
      }
    ]
  },
  {
    "id": "yae_miko",
    "name": "Yae Miko",
    "element": "electro",
    "weapon": "catalyst",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/yae_miko.png",
    "skills": [
      {
        "id": "yae_miko_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "electro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Deals 1 Electro DMG ."
      },
      {
        "id": "yae_miko_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Summons 1 Sesshou Sakura . Special Effect Sesshou Sakura End Phase : Deal 1 Electro DMG . Usage(s): 3 (Can stack, max 6 stacks) When you declare the end of your Round : If this summon has at least 4 Usage(s) remaining, deal 1 Electro DMG . (Consumes Usage(s))"
      },
      {
        "id": "yae_miko_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 3,
          "energy": 2
        },
        "damage": 4,
        "damageElement": "electro",
        "energyGain": 0,
        "description": "Deals 4 Electro DMG . If your side of the field has any Sesshou Sakura , destroy them and create Tenko Thunderbolts. Special Effect Tenko Thunderbolts Before you choose your action : Deal 3 Electro DMG . Usage(s): 1"
      }
    ]
  },
  {
    "id": "venti",
    "name": "Venti",
    "element": "anemo",
    "weapon": "bow",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/venti.png",
    "skills": [
      {
        "id": "venti_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "anemo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "venti_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "anemo",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "anemo",
        "energyGain": 1,
        "description": "Deals 2 Anemo DMG , creates 1 Stormzone . Special Effect Stormzone When you perform \"Switch Character\" : Spend 1 less Elemental Die. Usage(s): 2"
      },
      {
        "id": "venti_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "anemo",
          "matching": 3,
          "energy": 2
        },
        "damage": 2,
        "damageElement": "anemo",
        "energyGain": 0,
        "summonId": "stormeye",
        "summonSpec": {
          "id": "stormeye",
          "name": "Stormeye",
          "element": "anemo",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 2 Anemo DMG , summons 1 Stormeye . Special Effect Stormeye End Phase : Deal 2 Anemo DMG . Your opponent switches to: Character Closest to Your Current Active Character . Usage(s): 2 After your character or Summon triggers a Swirl reaction : Convert the Elemental Type of this card and change its DMG dealt to the element Swirled. (Can only be converted once before leaving the field)"
      }
    ]
  },
  {
    "id": "xiao",
    "name": "Xiao",
    "element": "anemo",
    "weapon": "polearm",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/xiao.png",
    "skills": [
      {
        "id": "xiao_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "anemo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "xiao_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "anemo",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "anemo",
        "energyGain": 1,
        "description": "Deals 3 Anemo DMG ."
      },
      {
        "id": "xiao_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "anemo",
          "matching": 3,
          "energy": 2
        },
        "damage": 4,
        "damageElement": "anemo",
        "energyGain": 0,
        "description": "Deals 4 Anemo DMG . This character gains Yaksha's Mask . Special Effect Yaksha Mask The character to which this is attached has their Physical DMG dealt converted to Anemo DMG , and they will deal +1 Anemo DMG . When the character to which this is attached uses a Plunging Attack : +2 additional DMG. If the character this card is attached to is the active character, when you perform \"Switch Character\" : Spend 1 less Elemental Die. (Once per Round) Duration (Rounds): 2"
      }
    ]
  },
  {
    "id": "zhongli",
    "name": "Zhongli",
    "element": "geo",
    "weapon": "polearm",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/zhongli.png",
    "skills": [
      {
        "id": "zhongli_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "geo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "zhongli_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "geo",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "geo",
        "energyGain": 1,
        "summonId": "stone_steele",
        "summonSpec": {
          "id": "stone_steele",
          "name": "Stone Steele",
          "element": "geo",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 1 Geo DMG , summons 1 Stone Steele . Special Effect Stone Steele End Phase: Deal 1 Geo DMG. Usage(s): 2**"
      },
      {
        "id": "zhongli_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "geo",
          "matching": 3,
          "energy": 3
        },
        "damage": 4,
        "damageElement": "geo",
        "energyGain": 0,
        "description": "Deals 4 Geo DMG . The target character receives Petrification . Special Effect Petrification Character cannot use Skills. (Lasts until the end of this Round)"
      }
    ]
  },
  {
    "id": "nahida",
    "name": "Nahida",
    "element": "dendro",
    "weapon": "catalyst",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/nahida.png",
    "skills": [
      {
        "id": "nahida_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "dendro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "dendro",
        "energyGain": 1,
        "description": "Deals 1 Dendro DMG ."
      },
      {
        "id": "nahida_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "dendro",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "dendro",
        "energyGain": 1,
        "description": "Deals 2 Dendro DMG , applies Seed of Skandha to target character. If the target character already has Seed of Skandha applied to them, then apply Seed of Skandha to all opposing characters instead. Special Effect Seed of Skandha After any character who has a Seed of Skandha takes Elemental Reaction DMG: Deals 1 Piercing DMG to the character(s) to which the Seed of Skandha is attached on the same side of the field. Usage(s): 2"
      },
      {
        "id": "nahida_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "dendro",
          "matching": 3,
          "energy": 2
        },
        "damage": 4,
        "damageElement": "dendro",
        "energyGain": 0,
        "description": "Deals 4 Dendro DMG , creates 1 Shrine of Maya . Special Effect Shrine of Maya When your character triggers an Elemental Reaction : +1 additional DMG. Duration (Rounds): 2"
      }
    ]
  },
  {
    "id": "fatui_cryo_cicin_mage",
    "name": "Fatui Cryo Cicin Mage",
    "element": "cryo",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/fatui_cryo_cicin_mage.png",
    "skills": [
      {
        "id": "fatui_cryo_cicin_mage_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "cryo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "cryo",
        "energyGain": 1,
        "description": "Deals 1 Cryo DMG ."
      },
      {
        "id": "fatui_cryo_cicin_mage_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "cryo",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "cryo",
        "energyGain": 1,
        "summonId": "cryo_cicins",
        "summonSpec": {
          "id": "cryo_cicins",
          "name": "Cryo Cicins",
          "element": "cryo",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 1 Cryo DMG , summons Cryo Cicins . Special Effect Cryo Cicins End Phase : Deal 1 Cryo DMG Usage(s): 2 (Can stack, max 3 stacks) After Fatui Cryo Cicin Mage performs a Normal Attack : This card gains 1 Usage(s) . After your character takes Elemental Reaction DMG:This card loses 1 Usage(s) ."
      },
      {
        "id": "fatui_cryo_cicin_mage_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "cryo",
          "matching": 3,
          "energy": 3
        },
        "damage": 5,
        "damageElement": "cryo",
        "energyGain": 0,
        "shieldGain": 1,
        "description": "Deals 5 Cryo DMG , grants this character Cryo Application , creates 1 Flowing Cicin Shield . Special Effect Flowing Cicin Shield Provides 1 Shield point for your active character. When created : If you have Cryo Cicins on the field, additionally increase Shield by the amount of Usage(s) it has. (Adds a maximum of 3 additional Shield )"
      }
    ]
  },
  {
    "id": "abyss_lector_fathomless_flames",
    "name": "Abyss Lector: Fathomless Flames",
    "element": "pyro",
    "weapon": "sword",
    "maxHp": 6,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/abyss_lector_fathomless_flames.png",
    "skills": [
      {
        "id": "abyss_lector_fathomless_flames_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "pyro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Deals 1 Pyro DMG ."
      },
      {
        "id": "abyss_lector_fathomless_flames_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "pyro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Deals 3 Pyro DMG."
      },
      {
        "id": "abyss_lector_fathomless_flames_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 4,
          "energy": 2
        },
        "damage": 3,
        "damageElement": "pyro",
        "energyGain": 0,
        "summonId": "darkfire_furnace",
        "summonSpec": {
          "id": "darkfire_furnace",
          "name": "Darkfire Furnace",
          "element": "pyro",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 3 Pyro DMG , summons 1 Darkfire Furnace . Special Effect Darkfire Furnace End Phase : Deal 1 Pyro DMG , deal 1 Piercing DMG to all opposing characters on standby. Usage(s): 2"
      }
    ]
  },
  {
    "id": "electro_hypostasis",
    "name": "Electro Hypostasis",
    "element": "electro",
    "weapon": "sword",
    "maxHp": 8,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/electro_hypostasis.png",
    "skills": [
      {
        "id": "electro_hypostasis_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "electro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Deals 1 Electro DMG ."
      },
      {
        "id": "electro_hypostasis_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 5
        },
        "damage": 2,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Deals 2 Electro DMG and then separately performs \"Prepare Skill\" for Rock-Paper-Scissors Combo: Scissors and Rock-Paper-Scissors Combo: Paper ."
      },
      {
        "id": "electro_hypostasis_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 3,
          "energy": 2
        },
        "damage": 2,
        "damageElement": "electro",
        "energyGain": 0,
        "summonId": "chains_of_warding_thunder",
        "summonSpec": {
          "id": "chains_of_warding_thunder",
          "name": "Chains of Warding Thunder",
          "element": "electro",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 2 Electro DMG , summons Chains of Warding Thunder . Special Effect Chains of Warding Thunder End Phase : Deal 1 Electro DMG. Usage(s): 2 When this Summon is on the field: Your opponent will have to spend 1 additional Elemental Die when performing \"Switch Character.\" (Once per Round)"
      }
    ]
  },
  {
    "id": "tighnari",
    "name": "Tighnari",
    "element": "dendro",
    "weapon": "bow",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/tighnari.png",
    "skills": [
      {
        "id": "tighnari_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "dendro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "tighnari_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "dendro",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "dendro",
        "energyGain": 1,
        "summonId": "clusterbloom_arrow",
        "summonSpec": {
          "id": "clusterbloom_arrow",
          "name": "Clusterbloom Arrow",
          "element": "dendro",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 2 Dendro DMG. This character gains Vijnana Suffusion . Special Effect Vijnana Suffusion Status When the character to which this is attached uses a Charged Attack: Their Physical DMG dealt will be converted to Dendro DMG and after the Skill DMG is finalized, summon 1 Clusterbloom Arrow . Usage(s): 2 Clusterbloom Arrow End Phase: Deal 1 Dendro DMG . Usage(s): 1 (Can stack. Max 2 stacks.)"
      },
      {
        "id": "tighnari_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "dendro",
          "matching": 3,
          "energy": 2
        },
        "damage": 4,
        "damageElement": "dendro",
        "energyGain": 0,
        "description": "Deals 4 Dendro DMG , deals 1 Piercing DMG to all opposing characters on standby."
      }
    ]
  },
  {
    "id": "arataki_itto",
    "name": "Arataki Itto",
    "element": "geo",
    "weapon": "claymore",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/arataki_itto.png",
    "skills": [
      {
        "id": "arataki_itto_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "geo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "arataki_itto_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "geo",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "geo",
        "energyGain": 1,
        "description": "Deals 1 Geo DMG . Summons Ushi . This character gains Superlative Superstrength . Special Effect Ushi Summon Active characters will receive 1 less DMG. Usage(s): 1. When the Usage is depleted, this card won't be discarded. Can be triggered once while this is present: When your character takes DMG, Arataki Itto gains Superlative Superstrength . End Phase: Discard this, deal 1 Geo DMG . Superlative Superstrength Status When Itto uses a Charged Attack, Deal +1 DMG. If the Usage is no less than 2, expend 1 less Unaligned. Usage: 1 (Max 3 stacks.)"
      },
      {
        "id": "arataki_itto_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "geo",
          "matching": 3,
          "energy": 3
        },
        "damage": 5,
        "damageElement": "geo",
        "energyGain": 0,
        "description": "Deals 5 Geo DMG . This character gains Raging Oni King . Special Effect Raging Oni King Status The character to which this is attached has their Normal Attacks deal +2 DMG, and their Physical DMG dealt converted to Geo DMG. Duration (Rounds): 2 After the character to which this is attached uses a Normal Attack: Gains Superlative Superstrength. (Once per Round)"
      }
    ]
  },
  {
    "id": "kamisato_ayato",
    "name": "Kamisato Ayato",
    "element": "hydro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/kamisato_ayato.png",
    "skills": [
      {
        "id": "kamisato_ayato_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "hydro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "kamisato_ayato_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Deals 2 Hydro DMG . This character gains Takimeguri Kanka . Special Effect Takimeguri Kanka The character to which this is attached has their Normal Attacks deal +1 DMG, and their Physical DMG dealt converted to Hydro DMG ."
      },
      {
        "id": "kamisato_ayato_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "hydro",
          "matching": 3,
          "energy": 3
        },
        "damage": 3,
        "damageElement": "hydro",
        "energyGain": 0,
        "summonId": "garden_of_purity",
        "summonSpec": {
          "id": "garden_of_purity",
          "name": "Garden of Purity",
          "element": "hydro",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 3 Hydro DMG , summons 1 Garden of Purity . Special Effect Garden of Purity Summon : End Phase: Deal 2 Hydro DMG Usage(s): 2 When this summon is on the field: Your characters' Normal Attacks deal +1 DMG."
      }
    ]
  },
  {
    "id": "kujou_sara",
    "name": "Kujou Sara",
    "element": "electro",
    "weapon": "bow",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/kujou_sara.png",
    "skills": [
      {
        "id": "kujou_sara_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "electro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "kujou_sara_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "electro",
        "energyGain": 1,
        "summonId": "tengu_juurai_ambush",
        "summonSpec": {
          "id": "tengu_juurai_ambush",
          "name": "Tengu Juurai: Ambush",
          "element": "electro",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 1 Electro DMG , summons 1 Tengu Juurai: Ambush . Special Effect Tengu Juurai: Ambush Summon End Phase: Deal 1 Electro DMG , applies Crowfeather Cover to friendly active character. Has 1 usages. Crowfeather Cover: The character with this attached deals +1 Elemental Skill and Elemental Burst DMG. Usage(s): 2"
      },
      {
        "id": "kujou_sara_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 4,
          "energy": 2
        },
        "damage": 1,
        "damageElement": "electro",
        "energyGain": 0,
        "summonId": "tengu_juurai_stormcluster",
        "summonSpec": {
          "id": "tengu_juurai_stormcluster",
          "name": "Tengu Juurai: Stormcluster",
          "element": "electro",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 1 Electro DMG , summons 1 Tengu Juurai: Stormcluster . Special Effect Tengu Juurai: Stormcluster Summon : End Phase: Deal 2 Electro DMG , applies Crowfeather Cover to friendly active character. Usage(s): 2"
      }
    ]
  },
  {
    "id": "kokomi",
    "name": "Kokomi",
    "element": "hydro",
    "weapon": "catalyst",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/kokomi.png",
    "skills": [
      {
        "id": "kokomi_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "hydro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Deals 1 Hydro DMG ."
      },
      {
        "id": "kokomi_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "hydro",
        "energyGain": 1,
        "summonId": "bake_kurage",
        "summonSpec": {
          "id": "bake_kurage",
          "name": "Bake-Kurage",
          "element": "hydro",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "This character gains Hydro Application and summons 1 Bake-Kurage . Special Effect Bake-Kurage Summon End Phase: Deal 1 Hydro DMG , heal your active character for 1 HP . Usage(s): 2"
      },
      {
        "id": "kokomi_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "hydro",
          "matching": 3,
          "energy": 2
        },
        "damage": 2,
        "damageElement": "hydro",
        "energyGain": 0,
        "description": "Deals 2 Hydro DMG . Heals all allied characters for 1 point. This character gains Ceremonial Garment . Special Effect Ceremonial Garment Status The character to which this is attached has their Normal Attack deal +1 DMG. After the character to which this is attached uses a Normal Attack: Heal 1 HP for all your characters. Duration (Rounds): 2"
      }
    ]
  },
  {
    "id": "eula",
    "name": "Eula",
    "element": "cryo",
    "weapon": "claymore",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/eula.png",
    "skills": [
      {
        "id": "eula_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "cryo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "eula_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "cryo",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "cryo",
        "energyGain": 1,
        "description": "Deals 2 Cryo DMG . If this character has not yet gained Grimheart , they will gain Grimheart . Special Effect Grimheart Status After the character to which this is attached uses Icetide Vortex : Remove this status, DMG +3 for this instance."
      },
      {
        "id": "eula_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "cryo",
          "matching": 3,
          "energy": 2
        },
        "damage": 2,
        "damageElement": "cryo",
        "energyGain": 0,
        "summonId": "lightfall_sword",
        "summonSpec": {
          "id": "lightfall_sword",
          "name": "Lightfall Sword",
          "element": "cryo",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 2 Cryo DMG , summons 1 Lightfall Sword . Special Effect Lightfall Sword Summon When Eula uses a Normal Attack or Elemental Skill , this card will accumulate 2 Zeal stacks, but Eula will not gain Energy. End Phase: Discard this card and deal 3 Physical DMG . Each Zeal stack adds 1 DMG to this damage instance. (Effects on this card's Usage will apply to Zeal.)"
      }
    ]
  },
  {
    "id": "beidou",
    "name": "Beidou",
    "element": "electro",
    "weapon": "claymore",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/beidou.png",
    "skills": [
      {
        "id": "beidou_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "electro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "beidou_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "This character gains a Tidecaller: Surf Embrace and Prepare Skill: Wavestrider Special Effect Tidecaller: Surf Embrace Status The next time this character acts, they will immediately use the Skill: Waverider . While preparing this Skill: Grant 2 Shield points to the character to which this is attached. Wavestrider: Deals 3 Electro DMG ."
      },
      {
        "id": "beidou_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 3,
          "energy": 3
        },
        "damage": 2,
        "damageElement": "electro",
        "energyGain": 0,
        "description": "Deals 2 Electro DMG , creates 1 Thunderbeast's Targe . Special Effect Thunderbeast's Targe Combat Status: After your character uses a Normal Attack: Deal 1 Electro DMG. When your character receives at least 3 DMG: Decrease DMG taken by 1. Duration (Rounds): 2"
      }
    ]
  },
  {
    "id": "klee",
    "name": "Klee",
    "element": "pyro",
    "weapon": "catalyst",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/klee.png",
    "skills": [
      {
        "id": "klee_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "pyro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Deals 1 Pyro DMG ."
      },
      {
        "id": "klee_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "pyro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Deals 3 Pyro DMG . This character gains Explosive Spark . Special Effect Explosive Spark Status When the character to which this is attached to uses a Charged Attack: Spend 1 less Pyro die and deal +1 DMG. Usage(s): 1"
      },
      {
        "id": "klee_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 3,
          "energy": 3
        },
        "damage": 3,
        "damageElement": "pyro",
        "energyGain": 0,
        "description": "Deals 3 Pyro DMG , creates 1 Sparks 'n' Splash at the opponent's play area. Special Effect Sparks 'n' Splash Combat Status After a character to which Sparks 'n' Splash is attached uses a Skill: Deals 2 Pyro DMG to their team's active character. Usage(s): 2"
      }
    ]
  },
  {
    "id": "keqing",
    "name": "Keqing",
    "element": "electro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/keqing.png",
    "skills": [
      {
        "id": "keqing_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "electro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "keqing_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Deals 3 Electro DMG , creates 1 Lightning Stiletto . Special Effect Lightning Stiletto Event Card Switch your Keqing as your active character and grants herself Electro Infusion. Costs 3 Electro Dice."
      },
      {
        "id": "keqing_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 4,
          "energy": 3
        },
        "damage": 4,
        "damageElement": "electro",
        "energyGain": 0,
        "description": "Deals 4 Electro DMG , deals 3 Piercing DMG to all opposing characters on standby."
      }
    ]
  },
  {
    "id": "ganyu",
    "name": "Ganyu",
    "element": "cryo",
    "weapon": "bow",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/ganyu.png",
    "skills": [
      {
        "id": "ganyu_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "cryo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "ganyu_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "cryo",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "cryo",
        "energyGain": 1,
        "description": "Deals 1 Cryo DMG , creates 1 Ice Lotus . Special Effect Ice Lotus Combat Status When your active character receives DMG, decreases DMG taken by 1. Has 2 usages."
      },
      {
        "id": "ganyu_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "cryo",
          "matching": 3,
          "energy": 3
        },
        "damage": 2,
        "damageElement": "cryo",
        "energyGain": 0,
        "summonId": "sacred_cryo_pearl",
        "summonSpec": {
          "id": "sacred_cryo_pearl",
          "name": "Sacred Cryo Pearl",
          "element": "cryo",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 2 Cryo DMG , deals 1 Piercing DMG to all opposing characters on standby, summons 1 Sacred Cryo Pearl . Special Effect Sacred Cryo Pearl Summon After the End Phase, deal 1 Cryo DMG, deal 1 Piercing DMG to all opposing characters on standby. Has 2 usages."
      }
    ]
  },
  {
    "id": "diona",
    "name": "Diona",
    "element": "cryo",
    "weapon": "bow",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/diona.png",
    "skills": [
      {
        "id": "diona_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "cryo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "diona_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "cryo",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "cryo",
        "energyGain": 1,
        "description": "Deals 2 Cryo DMG , creates 1 Cat-Claw Shield . Special Effect Cat-Claw Shield Combat Status Grants 1 Shield point for your active character."
      },
      {
        "id": "diona_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "cryo",
          "matching": 3,
          "energy": 3
        },
        "damage": 1,
        "damageElement": "cryo",
        "energyGain": 0,
        "healActive": 2,
        "summonId": "drunken_mist",
        "summonSpec": {
          "id": "drunken_mist",
          "name": "Drunken Mist",
          "element": "cryo",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 1 Cryo DMG , heals this character for 2 HP, summons 1 Drunken Mist . Special Effect Drunken Mist Summon After the End Phase, deal 1 Cryo DMG, heal your active character for 2 HP. Has 2 usages."
      }
    ]
  },
  {
    "id": "chongyun",
    "name": "Chongyun",
    "element": "cryo",
    "weapon": "claymore",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/chongyun.png",
    "skills": [
      {
        "id": "chongyun_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "cryo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "chongyun_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "cryo",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "cryo",
        "energyGain": 1,
        "description": "Deals 3 Cryo DMG , creates 1 Chonghua Frost Field . Special Effect Chonghua Frost Field Combat Status Your Sword, Claymore, and Polearm-wielding characters' Physical DMG is converted to Cryo DMG. Lasts for 2 Rounds."
      },
      {
        "id": "chongyun_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "cryo",
          "matching": 3,
          "energy": 3
        },
        "damage": 7,
        "damageElement": "cryo",
        "energyGain": 0,
        "description": "Deals 7 Cryo DMG ."
      }
    ]
  },
  {
    "id": "kamisato_ayaka",
    "name": "Kamisato Ayaka",
    "element": "cryo",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/kamisato_ayaka.png",
    "skills": [
      {
        "id": "kamisato_ayaka_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "cryo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "kamisato_ayaka_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "cryo",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "cryo",
        "energyGain": 1,
        "description": "Deals 3 Cryo DMG ."
      },
      {
        "id": "kamisato_ayaka_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "cryo",
          "matching": 3,
          "energy": 3
        },
        "damage": 4,
        "damageElement": "cryo",
        "energyGain": 0,
        "summonId": "frostflake_seki_no_to",
        "summonSpec": {
          "id": "frostflake_seki_no_to",
          "name": "Frostflake Seki no To",
          "element": "cryo",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 4 Cryo DMG , summons 1 Frostflake Seki no To. Special Effect Frostflake Seki no To Summon After the End Phase, deal 2 Cryo DMG. Has 2 usages."
      }
    ]
  },
  {
    "id": "barbara",
    "name": "Barbara",
    "element": "hydro",
    "weapon": "catalyst",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/barbara.png",
    "skills": [
      {
        "id": "barbara_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "hydro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Deals 1 Hydro DMG ."
      },
      {
        "id": "barbara_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "hydro",
        "energyGain": 1,
        "healTeam": 1,
        "summonId": "melody_loop",
        "summonSpec": {
          "id": "melody_loop",
          "name": "Melody Loop",
          "element": "hydro",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 1 Hydro DMG , summons 1 Melody Loop . Special Effect Melody Loop Summon After the End Phase, heal all your characters for 1 HP and your active character gains Hydro Application. Has 2 usages."
      },
      {
        "id": "barbara_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "hydro",
          "matching": 3,
          "energy": 3
        },
        "damage": 0,
        "damageElement": "hydro",
        "energyGain": 0,
        "description": "Heals all of your characters for 4 HP."
      }
    ]
  },
  {
    "id": "xingqiu",
    "name": "Xingqiu",
    "element": "hydro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/xingqiu.png",
    "skills": [
      {
        "id": "xingqiu_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "hydro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "xingqiu_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Deals 2 Hydro DMG , grants this character Hydro Application , creates 1 Rain Sword . Special Effect Rain Sword Combat Status When your active character receives at least 3 DMG, decrease DMG taken by 1. Has 2 usages."
      },
      {
        "id": "xingqiu_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "hydro",
          "matching": 3,
          "energy": 2
        },
        "damage": 1,
        "damageElement": "hydro",
        "energyGain": 0,
        "description": "Deals 1 Hydro DMG , grants this character Hydro Application , creates 1 Rainbow Bladework . Special Effect Rainbow Bladework Combat Status After your character uses a Normal Attack, deal 1 Hydro DMG. Has 2 usages."
      }
    ]
  },
  {
    "id": "mona",
    "name": "Mona",
    "element": "hydro",
    "weapon": "catalyst",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/mona.png",
    "skills": [
      {
        "id": "mona_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "hydro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Deals 1 Hydro DMG ."
      },
      {
        "id": "mona_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "hydro",
        "energyGain": 1,
        "summonId": "reflection",
        "summonSpec": {
          "id": "reflection",
          "name": "Reflection",
          "element": "hydro",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 1 Hydro DMG , summons 1 Reflection . Special Effect Reflection Summon When your active character receives DMG, decreases DMG taken by 1. Has 1 usage. When the Usage is depleted, this card will not be discarded. After the End Phase, discard this card to deal 1 Hydro DMG."
      },
      {
        "id": "mona_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "hydro",
          "matching": 3,
          "energy": 3
        },
        "damage": 4,
        "damageElement": "hydro",
        "energyGain": 0,
        "description": "Deals 4 Hydro DMG , creates 1 Illusory Bubble . Special Effect Illusory Bubble Combat Status When dealing skill DMG, remove this status and double the DMG dealt for this instance."
      }
    ]
  },
  {
    "id": "xiangling",
    "name": "Xiangling",
    "element": "pyro",
    "weapon": "polearm",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/xiangling.png",
    "skills": [
      {
        "id": "xiangling_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "pyro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "xiangling_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "pyro",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Summons 1 Guoba . Special Effect Guoba Summon After the End Phase, deal 2 Pyro DMG. Has 2 usages."
      },
      {
        "id": "xiangling_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 4,
          "energy": 2
        },
        "damage": 3,
        "damageElement": "pyro",
        "energyGain": 0,
        "description": "Deals 3 Pyro DMG , creates 1 Pyronado . Special Effect Pyronado Combat Status After your character uses a skill: Deals 2 Pyro DMG. Has 2 usages."
      }
    ]
  },
  {
    "id": "yoimiya",
    "name": "Yoimiya",
    "element": "pyro",
    "weapon": "bow",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/yoimiya.png",
    "skills": [
      {
        "id": "yoimiya_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "pyro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "yoimiya_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "pyro",
          "matching": 1
        },
        "damage": 0,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "This character gains Niwabi Enshou . (This Skill does not grant Energy) Special Effect Niwabi Enshou Status The character to which this is attached has their Normal Attacks deal +1 DMG, and their Physical DMG dealt converted to Pyro DMG. Has 2 usages."
      },
      {
        "id": "yoimiya_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 3,
          "energy": 3
        },
        "damage": 3,
        "damageElement": "pyro",
        "energyGain": 0,
        "description": "Deals 3 Pyro DMG , creates 1 Aurous Blaze. Special Effect Aurous Blaze Combat Status After your character other than Yoimiya uses a skill, deal 1 Pyro DMG. Lasts for 2 Rounds."
      }
    ]
  },
  {
    "id": "fischl",
    "name": "Fischl",
    "element": "electro",
    "weapon": "bow",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/fischl.png",
    "skills": [
      {
        "id": "fischl_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "electro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "fischl_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "electro",
        "energyGain": 1,
        "summonId": "oz",
        "summonSpec": {
          "id": "oz",
          "name": "Oz",
          "element": "electro",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 1 Electro DMG , summons 1 Oz . Special Effect Oz Summon After the End Phase, deal 1 Electro DMG. Has 2 usages."
      },
      {
        "id": "fischl_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 3,
          "energy": 3
        },
        "damage": 4,
        "damageElement": "electro",
        "energyGain": 0,
        "description": "Deals 4 Electro DMG , deals 2 Piercing DMG to all opposing characters on standby."
      }
    ]
  },
  {
    "id": "razor",
    "name": "Razor",
    "element": "electro",
    "weapon": "claymore",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/razor.png",
    "skills": [
      {
        "id": "razor_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "electro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "razor_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Deals 3 Electro DMG ."
      },
      {
        "id": "razor_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 3,
          "energy": 2
        },
        "damage": 3,
        "damageElement": "electro",
        "energyGain": 0,
        "description": "Deals 3 Electro DMG . This character gains The Wolf Within . Special Effect The Wolf Within Status After the character to which this is attached uses a Normal Attack or an Elemental Skill, Deal 2 Electro DMG. Lasts for 2 Rounds."
      }
    ]
  },
  {
    "id": "cyno",
    "name": "Cyno",
    "element": "electro",
    "weapon": "polearm",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/cyno.png",
    "skills": [
      {
        "id": "cyno_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "electro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "cyno_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Deals 3 Electro DMG ."
      },
      {
        "id": "cyno_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 4,
          "energy": 2
        },
        "damage": 4,
        "damageElement": "electro",
        "energyGain": 0,
        "description": "Deals 4 Electro DMG . Pactsworn Pathclearer 's Indwelling Level +2."
      }
    ]
  },
  {
    "id": "jean",
    "name": "Jean",
    "element": "anemo",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/jean.png",
    "skills": [
      {
        "id": "jean_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "anemo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "jean_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "anemo",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "anemo",
        "energyGain": 1,
        "description": "Deals 3 Anemo DMG , the target is forcibly switched to the previous character."
      },
      {
        "id": "jean_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "anemo",
          "matching": 4,
          "energy": 3
        },
        "damage": 0,
        "damageElement": "anemo",
        "energyGain": 0,
        "healTeam": 2,
        "summonId": "dandelion_field",
        "summonSpec": {
          "id": "dandelion_field",
          "name": "Dandelion Field",
          "element": "anemo",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Heals all your characters for 2 HP, summons 1 Dandelion Field . Special Effect Dandelion Field Summon After the End Phase, deal 2 Anemo DMG, heal your active character for 1 HP. Has 2 usages."
      }
    ]
  },
  {
    "id": "noelle",
    "name": "Noelle",
    "element": "geo",
    "weapon": "claymore",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/noelle.png",
    "skills": [
      {
        "id": "noelle_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "geo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "noelle_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "geo",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "geo",
        "energyGain": 1,
        "description": "Deals 1 Geo DMG , creates 1 Full Plate . Special Effect Full Plate Combat Status Grant 2 Shield points to your active character. Before this Shield is fully consumed, the Physical DMG you take is halved. (The figure will be rounded up)"
      },
      {
        "id": "noelle_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "geo",
          "matching": 4,
          "energy": 2
        },
        "damage": 4,
        "damageElement": "geo",
        "energyGain": 0,
        "description": "Deals 4 Geo DMG . This character gains Sweeping Time . Special Effect Sweeping Time Status When your character uses a Normal Attack, consume 1 less Geo Die. Lasts for 2 Rounds."
      }
    ]
  },
  {
    "id": "collei",
    "name": "Collei",
    "element": "dendro",
    "weapon": "bow",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/collei.png",
    "skills": [
      {
        "id": "collei_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "dendro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "collei_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "dendro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "dendro",
        "energyGain": 1,
        "description": "Deals 3 Dendro DMG ."
      },
      {
        "id": "collei_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "dendro",
          "matching": 3,
          "energy": 2
        },
        "damage": 2,
        "damageElement": "dendro",
        "energyGain": 0,
        "summonId": "cuilein_anbar",
        "summonSpec": {
          "id": "cuilein_anbar",
          "name": "Cuilein-Anbar",
          "element": "dendro",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 2 Dendro DMG , summons 1 Cuilein-Anbar . Special Effect Cuilein-Anbar Summon After the End Phase, deal 2 Dendro DMG. Has 2 usages."
      }
    ]
  },
  {
    "id": "ningguang",
    "name": "Ningguang",
    "element": "geo",
    "weapon": "catalyst",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/ningguang.png",
    "skills": [
      {
        "id": "ningguang_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "geo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "geo",
        "energyGain": 1,
        "description": "Deals 1 Geo DMG ."
      },
      {
        "id": "ningguang_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "geo",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "geo",
        "energyGain": 1,
        "description": "Deals 2 Geo DMG , creates 1 Jade Screen . Special Effect Jade Screen Combat Status When your active character receives at least 2 DMG, decreases DMG taken by 1. Has 2 usages."
      },
      {
        "id": "ningguang_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "geo",
          "matching": 3,
          "energy": 3
        },
        "damage": 6,
        "damageElement": "geo",
        "energyGain": 0,
        "description": "Deals 6 Geo DMG . If Jade Screen is on the field, deals +2 DMG."
      }
    ]
  },
  {
    "id": "fatui_pyro_agent",
    "name": "Fatui Pyro Agent",
    "element": "pyro",
    "weapon": "sword",
    "maxHp": 9,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/fatui_pyro_agent.png",
    "skills": [
      {
        "id": "fatui_pyro_agent_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "pyro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "fatui_pyro_agent_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "pyro",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Deals 1 Pyro DMG . This character gains Stealth . Special Effect Stealth Status The character to which this is attached takes -1 DMG and deals +1 DMG. Has 2 usages."
      },
      {
        "id": "fatui_pyro_agent_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 3,
          "energy": 2
        },
        "damage": 5,
        "damageElement": "pyro",
        "energyGain": 0,
        "description": "Deals 5 Pyro DMG ."
      }
    ]
  },
  {
    "id": "rhodeia_of_loch",
    "name": "Rhodeia of Loch",
    "element": "hydro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/rhodeia_of_loch.png",
    "skills": [
      {
        "id": "rhodeia_of_loch_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "hydro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Deals 1 Hydro DMG ."
      },
      {
        "id": "rhodeia_of_loch_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "hydro",
        "energyGain": 1,
        "summonId": "oceanid_mimic",
        "summonSpec": {
          "id": "oceanid_mimic",
          "name": "Oceanid Mimic",
          "element": "hydro",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Randomly summons 1 Oceanid Mimic (Prioritizes summoning a different type from preexisting ones). Only two Hydro Mimics can exist simultaneously on the field. Special Effect Oceanid Mimic Summon Ferret : Deal 2 Hydro DMG at the End Phase. 2 Uses. Raptor : Deal 1 Hydro DMG at the End Phase. 3 Uses. Frog : Can block 2 DMG. Once this effect is depleted deal 2 Hydro DMG."
      },
      {
        "id": "rhodeia_of_loch_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "hydro",
          "matching": 3,
          "energy": 3
        },
        "damage": 2,
        "damageElement": "hydro",
        "energyGain": 0,
        "description": "Deals 2 Hydro DMG . For each friendly Summon on the field, deals +2 additional DMG."
      }
    ]
  },
  {
    "id": "maguu_kenki",
    "name": "Maguu Kenki",
    "element": "anemo",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/maguu_kenki.png",
    "skills": [
      {
        "id": "maguu_kenki_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "anemo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "maguu_kenki_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "anemo",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "anemo",
        "energyGain": 1,
        "description": "Summons 1 Shadowsword: Lone Gale . Special Effect Shadowsword: Lone Gale Summon Deal 1 Anemo DMG after the end phase. Has 2 usages."
      },
      {
        "id": "maguu_kenki_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "anemo",
          "matching": 3,
          "energy": 3
        },
        "damage": 4,
        "damageElement": "anemo",
        "energyGain": 0,
        "description": "Deals 4 Anemo DMG , triggers the effect(s) of all your Shadowsword Summon(s). (Does not consume their Usages)"
      }
    ]
  },
  {
    "id": "stonehide_lawachurl",
    "name": "Stonehide Lawachurl",
    "element": "geo",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/stonehide_lawachurl.png",
    "skills": [
      {
        "id": "stonehide_lawachurl_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "geo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "stonehide_lawachurl_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "geo",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 3 Physical DMG ."
      },
      {
        "id": "stonehide_lawachurl_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "geo",
          "matching": 3,
          "energy": 2
        },
        "damage": 5,
        "damageElement": "physical",
        "energyGain": 0,
        "description": "Deals 5 Physical DMG ."
      }
    ]
  },
  {
    "id": "mirror_maiden",
    "name": "Mirror Maiden",
    "element": "hydro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/mirror_maiden.png",
    "skills": [
      {
        "id": "mirror_maiden_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "hydro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Deals 1 Hydro DMG ."
      },
      {
        "id": "mirror_maiden_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Deals 2 Hydro DMG . The target character receives Refraction . Special Effect Refraction Status When the character to which this card is attached switches to another character: Elemental Dice Cost +1. Lasts for 2 rounds (Only one such status can be applied on the same side at a time)"
      },
      {
        "id": "mirror_maiden_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "hydro",
          "matching": 3,
          "energy": 2
        },
        "damage": 5,
        "damageElement": "hydro",
        "energyGain": 0,
        "description": "Deals 5 Hydro DMG ."
      }
    ]
  },
  {
    "id": "kaeya",
    "name": "Kaeya",
    "element": "cryo",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/kaeya.png",
    "skills": [
      {
        "id": "kaeya_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "cryo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "kaeya_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "cryo",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "cryo",
        "energyGain": 1,
        "description": "Deals 3 Cryo DMG ."
      },
      {
        "id": "kaeya_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "cryo",
          "matching": 4,
          "energy": 2
        },
        "damage": 1,
        "damageElement": "cryo",
        "energyGain": 0,
        "description": "Deals 1 Cryo DMG , creates 1 Icicle . Special Effect Icicle Combat Status After you switch characters: Deal 2 Cryo DMG. Has 2 usages."
      }
    ]
  },
  {
    "id": "sucrose",
    "name": "Sucrose",
    "element": "anemo",
    "weapon": "catalyst",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/sucrose.png",
    "skills": [
      {
        "id": "sucrose_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "anemo",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "anemo",
        "energyGain": 1,
        "description": "Deals 1 Anemo DMG ."
      },
      {
        "id": "sucrose_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "anemo",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "anemo",
        "energyGain": 1,
        "description": "Deals 3 Anemo DMG , the target is forcibly switched to the previous character."
      },
      {
        "id": "sucrose_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "anemo",
          "matching": 3,
          "energy": 2
        },
        "damage": 1,
        "damageElement": "anemo",
        "energyGain": 0,
        "summonId": "large_wind_spirit",
        "summonSpec": {
          "id": "large_wind_spirit",
          "name": "Large Wind Spirit",
          "element": "anemo",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 1 Anemo DMG , summons 1 Large Wind Spirit . Special Effect Large Wind Spirit Summon After the End Phase, deal 2 Anemo DMG. Has 3 usages."
      }
    ]
  },
  {
    "id": "bennett",
    "name": "Bennett",
    "element": "pyro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/bennett.png",
    "skills": [
      {
        "id": "bennett_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "pyro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "bennett_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "pyro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Deals 3 Pyro DMG ."
      },
      {
        "id": "bennett_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 4,
          "energy": 2
        },
        "damage": 2,
        "damageElement": "pyro",
        "energyGain": 0,
        "healActive": 2,
        "description": "Deals 2 Pyro DMG , creates 1 Inspiration Field . Special Effect Inspiration Field Combat Status When your character uses a skill, if this character has at least 7 HP, deal +2 additional DMG for this instance. After the skill DMG is finalized, if this character's HP is not greater than 6, heal this character for 2 HP. Lasts for 2 Rounds."
      }
    ]
  },
  {
    "id": "jadeplume_terrorshroom",
    "name": "Jadeplume Terrorshroom",
    "element": "dendro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/jadeplume_terrorshroom.png",
    "skills": [
      {
        "id": "jadeplume_terrorshroom_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "dendro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "jadeplume_terrorshroom_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "dendro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "dendro",
        "energyGain": 1,
        "description": "Deals 3 Dendro DMG ."
      },
      {
        "id": "jadeplume_terrorshroom_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "dendro",
          "matching": 3,
          "energy": 2
        },
        "damage": 4,
        "damageElement": "dendro",
        "energyGain": 0,
        "description": "Deals 4 Dendro DMG , then consumes all Radical Vitality stacks. For each stack consumed, this instance deals +1 DMG. Special Effect Radical Vitality Status When this character deals or takes Elemental DMG, gain 1 stack of Radical Vitality. (Max 3 stacks). After the End Phase, if Radical Vitality stacks reach maximum, they will be cleared and the character will lose all Energy."
      }
    ]
  },
  {
    "id": "diluc",
    "name": "Diluc",
    "element": "pyro",
    "weapon": "claymore",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "/cards/characters/diluc.png",
    "skills": [
      {
        "id": "diluc_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "pyro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "diluc_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "pyro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Deals 3 Pyro DMG . For the the third use of this Skill each Round, deals +2 DMG."
      },
      {
        "id": "diluc_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 4,
          "energy": 3
        },
        "damage": 8,
        "damageElement": "pyro",
        "energyGain": 0,
        "description": "Deals 8 Pyro DMG . This character gains Pyro Infusion . Special Effect Pyro Infusion Status The character to which this is attached has their Physical DMG dealt converted to Pyro DMG. Lasts for 2 Rounds."
      }
    ]
  }
];
