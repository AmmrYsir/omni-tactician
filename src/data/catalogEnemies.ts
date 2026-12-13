import type { CharacterCard } from '../engine/types.ts';

export const CATALOG_ENEMIES: readonly CharacterCard[] = [
  {
    "id": "anemo_samachurl",
    "name": "Anemo Samachurl",
    "element": "anemo",
    "weapon": "sword",
    "maxHp": 4,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3621629/9fe3fe3c023be5a7cc80e5d429982ddc.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "anemo_samachurl_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 1 Physical DMG ."
      },
      {
        "id": "anemo_samachurl_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "anemo",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "anemo",
        "energyGain": 1,
        "summonId": "whirlwind",
        "summonSpec": {
          "id": "whirlwind",
          "name": "Whirlwind",
          "element": "anemo",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 2 Anemo DMG , summons 1 Whirlwind."
      },
      {
        "id": "anemo_samachurl_burst",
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
        "description": "Deals 5 Anemo DMG ."
      }
    ]
  },
  {
    "id": "blazing_axe_mitachurl",
    "name": "Blazing Axe Mitachurl",
    "element": "pyro",
    "weapon": "sword",
    "maxHp": 8,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3621633/23606face3260b1d3d957c6c11508e33.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "blazing_axe_mitachurl_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "element": "pyro",
          "matching": 1,
          "unaligned": 2
        },
        "damage": 2,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Deals 2 Pyro DMG ."
      },
      {
        "id": "blazing_axe_mitachurl_skill",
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
        "id": "blazing_axe_mitachurl_burst",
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
    "id": "crackling_axe_mitachurl",
    "name": "Crackling Axe Mitachurl",
    "element": "electro",
    "weapon": "sword",
    "maxHp": 8,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3621900/9d57746594718ebcddcf4ad05857f9cb.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "crackling_axe_mitachurl_normal",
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
        "id": "crackling_axe_mitachurl_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 3 Physical DMG ."
      },
      {
        "id": "crackling_axe_mitachurl_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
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
    "id": "cryo_abyss_mage",
    "name": "Cryo Abyss Mage",
    "element": "cryo",
    "weapon": "sword",
    "maxHp": 4,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3621637/93cfee88a857092a03f96c1f96ce9ac8.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "cryo_abyss_mage_normal",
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
        "id": "cryo_abyss_mage_skill",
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
        "id": "cryo_abyss_mage_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "cryo",
          "matching": 3,
          "energy": 2
        },
        "damage": 5,
        "damageElement": "cryo",
        "energyGain": 0,
        "description": "Deals 5 Cryo DMG ."
      }
    ]
  },
  {
    "id": "cryo_hilichurl_shooter",
    "name": "Cryo Hilichurl Shooter",
    "element": "cryo",
    "weapon": "sword",
    "maxHp": 3,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3621634/1610532478e74709879e706ef2cb28f4.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "cryo_hilichurl_shooter_normal",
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
        "id": "cryo_hilichurl_shooter_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "cryo",
          "matching": 3,
          "energy": 2
        },
        "damage": 4,
        "damageElement": "cryo",
        "energyGain": 1,
        "description": "Deals 4 Cryo DMG ."
      },
      {
        "id": "cryo_hilichurl_shooter_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "cryo",
          "matching": 3,
          "energy": 2
        },
        "damage": 5,
        "damageElement": "cryo",
        "energyGain": 0,
        "description": "Deals 5 cryo DMG."
      }
    ]
  },
  {
    "id": "dendro_samachurl",
    "name": "Dendro Samachurl",
    "element": "dendro",
    "weapon": "sword",
    "maxHp": 4,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3621632/0f87c79f42ccf5e27b9e9266cdc01122.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "dendro_samachurl_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 1 Physical DMG ."
      },
      {
        "id": "dendro_samachurl_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "dendro",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "dendro",
        "energyGain": 1,
        "description": "Deals 1 Dendro DMG , creates 1 Vines at the opponent's play area."
      },
      {
        "id": "dendro_samachurl_burst",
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
        "description": "Deals 5 Dendro DMG ."
      }
    ]
  },
  {
    "id": "electro_abyss_mage",
    "name": "Electro Abyss Mage",
    "element": "electro",
    "weapon": "sword",
    "maxHp": 4,
    "maxEnergy": 3,
    "imageUrl": "https://img.game8.co/3714042/bf40abeb0d41a1fc40e48518e36c0a44.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "electro_abyss_mage_normal",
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
        "id": "electro_abyss_mage_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Summons 1 Tanglebolt Ring . Special Effect Tanglebolt Ring End Phase: Deal 2 Electro DMG . Usage(s): 2"
      },
      {
        "id": "electro_abyss_mage_burst",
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
        "summonId": "tanglebolt_ring",
        "summonSpec": {
          "id": "tanglebolt_ring",
          "name": "Tanglebolt Ring",
          "element": "electro",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 4 Electro DMG , summons 1 Tanglebolt Ring . Special Effect Tanglebolt Ring End Phase: Deal 2 Electro DMG . Usage(s): 2"
      }
    ]
  },
  {
    "id": "electro_hilichurl_shooter",
    "name": "Electro Hilichurl Shooter",
    "element": "electro",
    "weapon": "sword",
    "maxHp": 3,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3621636/9801000aa6d8b56df8e3ead7be98a1ea.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "electro_hilichurl_shooter_normal",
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
        "id": "electro_hilichurl_shooter_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 3,
          "energy": 3
        },
        "damage": 4,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Deals 4 Electro DMG ."
      },
      {
        "id": "electro_hilichurl_shooter_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 3,
          "energy": 2
        },
        "damage": 5,
        "damageElement": "electro",
        "energyGain": 0,
        "description": "Deals 5 electro DMG."
      }
    ]
  },
  {
    "id": "electro_slime",
    "name": "Electro Slime",
    "element": "electro",
    "weapon": "sword",
    "maxHp": 4,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3621628/bd37ec1a41f080e4f0d803afd89a2c49.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "electro_slime_normal",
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
        "id": "electro_slime_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 3,
          "energy": 2
        },
        "damage": 4,
        "damageElement": "electro",
        "energyGain": 1,
        "description": "Deals 4 Electro DMG ."
      },
      {
        "id": "electro_slime_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 3,
          "energy": 2
        },
        "damage": 5,
        "damageElement": "electro",
        "energyGain": 0,
        "description": "Deals 5 electro DMG."
      }
    ]
  },
  {
    "id": "fatui_skirmisher_anemoboxer_vanguard",
    "name": "Fatui Skirmisher - Anemoboxer Vanguard",
    "element": "anemo",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3621631/8b2a7bd9a0516a01f247d92877c4b903.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "fatui_skirmisher_anemoboxer_vanguard_normal",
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
        "id": "fatui_skirmisher_anemoboxer_vanguard_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "anemo",
          "matching": 3
        },
        "damage": 0,
        "damageElement": "anemo",
        "energyGain": 1,
        "shieldGain": 2,
        "description": "This character gains a Stormwind Barrier and prepares the Skill Avenging Squall . Avenging Squall - Deal 2 Physical DMG . Special Effect Stormwind Barrier Gain 2 Shield Points . If the character to which this is attached receives Elemental DMG , Avenging Squall will be converted to that same element."
      },
      {
        "id": "fatui_skirmisher_anemoboxer_vanguard_burst",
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
        "description": "Deals 3 Anemo DMG . All of your Fatui characters gain 1 Energy point."
      }
    ]
  },
  {
    "id": "fatui_skirmisher_cryogunner_legionnaire",
    "name": "Fatui Skirmisher - Cryogunner Legionnaire",
    "element": "cryo",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "https://img.game8.co/3716649/a2703a6e2ef862ff6e2554908325d62c.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "fatui_skirmisher_cryogunner_legionnaire_normal",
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
        "id": "fatui_skirmisher_cryogunner_legionnaire_skill",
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
        "id": "fatui_skirmisher_cryogunner_legionnaire_burst",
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
        "description": "Deals 3 Cryo DMG . This character gains Cryo Elemental Equipment . Special Effect Cryo Elemental Equipment The character to which this is attached takes -1 DMG and deals +1 DMG . This status will provide 2 instances of Cryo Application (Can be depleted using Elemental Reactions): Once the instances are depleted, this status will be removed, and the character to which this is attached will be unable to use Skills until the end of this Round."
      }
    ]
  },
  {
    "id": "fatui_skirmisher_electrohammer_vanguard",
    "name": "Fatui Skirmisher - Electrohammer Vanguard",
    "element": "electro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "https://img.game8.co/3712373/0694a369f65cde4e79f27774fce4f4f1.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "fatui_skirmisher_electrohammer_vanguard_normal",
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
        "id": "fatui_skirmisher_electrohammer_vanguard_skill",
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
        "id": "fatui_skirmisher_electrohammer_vanguard_burst",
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
        "description": "Deals 3 Electro DMG . This character gains Electro Elemental Equipment . Special Effect Electro Elemental Equipment The character to which this is attached takes -1 DMG and deals +1 DMG . This status will provide 2 instances of Electro Application (Can be depleted using Elemental Reactions): Once the instances are depleted, this status will be removed, and the character to which this is atached will be unable to use Skills until the end of this Round."
      }
    ]
  },
  {
    "id": "fatui_skirmisher_geochanter_bracer",
    "name": "Fatui Skirmisher - Geochanter Bracer",
    "element": "geo",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "https://img.game8.co/3712372/52fa753108cbac5a139033da01519b98.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "fatui_skirmisher_geochanter_bracer_normal",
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
        "id": "fatui_skirmisher_geochanter_bracer_skill",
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
        "id": "fatui_skirmisher_geochanter_bracer_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "geo",
          "matching": 3,
          "energy": 3
        },
        "damage": 3,
        "damageElement": "geo",
        "energyGain": 0,
        "description": "Deals 3 Geo DMG . This character gains Geo Elemental Equipment , creating 1 Crystal Shield . Special Effect Geo Elemental Equipment"
      }
    ]
  },
  {
    "id": "fatui_skirmisher_hydrogunner_legionnaire",
    "name": "Fatui Skirmisher - Hydrogunner Legionnaire",
    "element": "hydro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3621630/5bfb0ad2e61e2498ed35e31bbfc2aebe.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "fatui_skirmisher_hydrogunner_legionnaire_normal",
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
        "id": "fatui_skirmisher_hydrogunner_legionnaire_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Deals 2 Hydro DMG , heals 2 of friendly characters on standby for 1 HP."
      },
      {
        "id": "fatui_skirmisher_hydrogunner_legionnaire_burst",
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
        "description": "Deals 3 Hydro DMG and gains two instances of Hydro Elemental Equipment . Special Effect Hydro Elemental Equipment The character to which this is attached takes -1 DMG and heals 1HP. Once removed, this character will be stunned."
      }
    ]
  },
  {
    "id": "fatui_skirmisher_pyroslinger_bracer",
    "name": "Fatui Skirmisher - Pyroslinger Bracer",
    "element": "pyro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "https://img.game8.co/3712369/22b95de4be7025252cb8a893b3218f1c.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "fatui_skirmisher_pyroslinger_bracer_normal",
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
        "id": "fatui_skirmisher_pyroslinger_bracer_skill",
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
        "id": "fatui_skirmisher_pyroslinger_bracer_burst",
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
        "description": "Deals 3 Pyro DMG . This character gains Pyro Elemental Equipment . Special Effect Pyro Elemental Equipment The character to which this is attached takes -1 DMG and deals +1 DMG . This status will provide 2 instances of Pyro Application (Can be depleted using Elemental Reactions): Once the instances are depleted, this status will be removed, and the character to which this is atached will be unable to use Skills until the end of this Round."
      }
    ]
  },
  {
    "id": "geo_samachurl",
    "name": "Geo Samachurl",
    "element": "geo",
    "weapon": "sword",
    "maxHp": 4,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3714039/e38c3ead3ea506a7749fabb4cbd66a8a.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "geo_samachurl_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 1 Physical DMG ."
      },
      {
        "id": "geo_samachurl_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "geo",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "geo",
        "energyGain": 1,
        "description": "Deals 2 Geo DMG . Creates 1 Rocky Pedestal ."
      },
      {
        "id": "geo_samachurl_burst",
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
    "id": "grounded_geoshroom",
    "name": "Grounded Geoshroom",
    "element": "geo",
    "weapon": "sword",
    "maxHp": 7,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3712371/99f415a7c016255ce881b16f29e25b43.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "grounded_geoshroom_normal",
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
        "id": "grounded_geoshroom_skill",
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
        "id": "grounded_geoshroom_burst",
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
    "id": "grounded_hydroshroom",
    "name": "Grounded Hydroshroom",
    "element": "hydro",
    "weapon": "sword",
    "maxHp": 7,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3712370/693bac674a72dbbcc3432268abf51274.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "grounded_hydroshroom_normal",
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
        "id": "grounded_hydroshroom_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Deals 3 Hydro DMG ."
      },
      {
        "id": "grounded_hydroshroom_burst",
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
    "id": "hilichurl_berserker",
    "name": "Hilichurl Berserker",
    "element": "pyro",
    "weapon": "sword",
    "maxHp": 4,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3623642/2f1174ff4cb5871915811e07fb299a18.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "hilichurl_berserker_normal",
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
        "id": "hilichurl_berserker_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "pyro",
          "matching": 2
        },
        "damage": 2,
        "damageElement": "pyro",
        "energyGain": 1,
        "description": "Deals 2 Pyro DMG ."
      },
      {
        "id": "hilichurl_berserker_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 3,
          "energy": 2
        },
        "damage": 4,
        "damageElement": "pyro",
        "energyGain": 0,
        "description": "Deals 4 Pyro DMG ."
      }
    ]
  },
  {
    "id": "hilichurl_fighter",
    "name": "Hilichurl Fighter",
    "element": "pyro",
    "weapon": "sword",
    "maxHp": 4,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3621635/2ccd9a2e0a863670098559600ffabd70.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "hilichurl_fighter_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 1 Physical DMG ."
      },
      {
        "id": "hilichurl_fighter_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "unaligned": 3
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "hilichurl_fighter_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "unaligned": 3,
          "energy": 2
        },
        "damage": 4,
        "damageElement": "physical",
        "energyGain": 0,
        "description": "Deals 4 Physical DMG ."
      }
    ]
  },
  {
    "id": "hilichurl_shooter",
    "name": "Hilichurl Shooter",
    "element": "pyro",
    "weapon": "sword",
    "maxHp": 3,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3621626/29f884775907ca59c9f8c06f764a77ec.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "hilichurl_shooter_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 1 Physical DMG ."
      },
      {
        "id": "hilichurl_shooter_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "pyro",
          "matching": 3,
          "energy": 2
        },
        "damage": 5,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 5 Physical DMG ."
      },
      {
        "id": "hilichurl_shooter_burst",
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
        "description": "Deals 5 pyro DMG."
      }
    ]
  },
  {
    "id": "hydro_abyss_mage",
    "name": "Hydro Abyss Mage",
    "element": "hydro",
    "weapon": "sword",
    "maxHp": 4,
    "maxEnergy": 3,
    "imageUrl": "https://img.game8.co/3622627/941263572b842d13aaaae46eef1693ec.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "hydro_abyss_mage_normal",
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
        "id": "hydro_abyss_mage_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Deals 1 Hydro DMG . The target character receives Mist Bubble . Special Effect Mist Bubble Status The character cannot use Skills End Phase: Remove this status, deal 1 Hydro DMG to the character to which it is attached."
      },
      {
        "id": "hydro_abyss_mage_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "hydro",
          "matching": 4,
          "energy": 3
        },
        "damage": 4,
        "damageElement": "hydro",
        "energyGain": 0,
        "description": "Deals 4 Hydro DMG . The target receives Mist Bubble . Special Effect Mist Bubble Status The character cannot use Skills End Phase: Remove this status, deal 1 Hydro DMG to the character to which it is attached."
      }
    ]
  },
  {
    "id": "hydro_samachurl",
    "name": "Hydro Samachurl",
    "element": "hydro",
    "weapon": "sword",
    "maxHp": 4,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3622717/7d0b92d11608e171cefbe4431845a047.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "hydro_samachurl_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "unaligned": 2
        },
        "damage": 1,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 1 Physical DMG ."
      },
      {
        "id": "hydro_samachurl_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 3
        },
        "damage": 1,
        "damageElement": "hydro",
        "energyGain": 1,
        "summonId": "healing_rain",
        "summonSpec": {
          "id": "healing_rain",
          "name": "Healing Rain",
          "element": "hydro",
          "damage": 1,
          "usages": 2,
          "maxUsages": 2
        },
        "description": "Deals 1 Hydro DMG , summons 1 Healing Rain . Special Effect Healing Rain End Phase: Heal your active character for 1 HP and grant both sides' active characters Hydro Application."
      },
      {
        "id": "hydro_samachurl_burst",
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
    "id": "hydro_slime",
    "name": "Hydro Slime",
    "element": "hydro",
    "weapon": "sword",
    "maxHp": 4,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3621972/98aba253dfdc99f877ca482ee36f1e5f.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "hydro_slime_normal",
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
        "id": "hydro_slime_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "hydro",
          "matching": 3,
          "energy": 2
        },
        "damage": 4,
        "damageElement": "hydro",
        "energyGain": 1,
        "description": "Deals 4 Hydro DMG ."
      },
      {
        "id": "hydro_slime_burst",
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
        "description": "Deals 5 hydro DMG."
      }
    ]
  },
  {
    "id": "ice_shieldwall_mitachurl",
    "name": "Ice Shieldwall Mitachurl",
    "element": "cryo",
    "weapon": "sword",
    "maxHp": 8,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3621627/fd64ded71ea10bf8c131adfa1c794a9b.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "ice_shieldwall_mitachurl_normal",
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
        "id": "ice_shieldwall_mitachurl_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "cryo",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 3 Physical DMG ."
      },
      {
        "id": "ice_shieldwall_mitachurl_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "cryo",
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
    "id": "kairagi_dancing_thunder",
    "name": "Kairagi - Dancing Thunder",
    "element": "electro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3622715/492339f8954a4bbacacc2df6a7676d13.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "kairagi_dancing_thunder_normal",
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
        "id": "kairagi_dancing_thunder_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "electro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 3 Physical DMG ."
      },
      {
        "id": "kairagi_dancing_thunder_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 3,
          "energy": 2
        },
        "damage": 6,
        "damageElement": "physical",
        "energyGain": 0,
        "description": "This character prepares this Skill: Iai: Stormbreath . Special Effect Iai: Stormbreath (Prepare for 2 turns) Deals 6 Physical DMG ."
      }
    ]
  },
  {
    "id": "kairagi_fiery_might",
    "name": "Kairagi - Fiery Might",
    "element": "pyro",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3622712/e0b6dac0d44cc0352f68a8aad389d57c.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "kairagi_fiery_might_normal",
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
        "id": "kairagi_fiery_might_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "pyro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 3 Physical DMG ."
      },
      {
        "id": "kairagi_fiery_might_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 3,
          "energy": 2
        },
        "damage": 6,
        "damageElement": "physical",
        "energyGain": 0,
        "description": "This character prepares this Skill: Iai: Fiery Wind . Special Effect Iai: Fiery Wind (Prepare for 2 turns) Deals 6 Physical DMG ."
      }
    ]
  },
  {
    "id": "nobushi_hitsukeban",
    "name": "Nobushi - Hitsukeban",
    "element": "pyro",
    "weapon": "sword",
    "maxHp": 6,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3622716/62c5ea9bf40735ac457cf9d5cc2e2263.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "nobushi_hitsukeban_normal",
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
        "id": "nobushi_hitsukeban_skill",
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
        "id": "nobushi_hitsukeban_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 3,
          "energy": 2
        },
        "damage": 6,
        "damageElement": "physical",
        "energyGain": 0,
        "description": "This character prepares this Skill: Iai: Thrust . Special Effect Iai Thrust (Prepare for 2 turns) Deals 6 Physical DMG ."
      }
    ]
  },
  {
    "id": "nobushi_jintouban",
    "name": "Nobushi - Jintouban",
    "element": "pyro",
    "weapon": "sword",
    "maxHp": 6,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3622714/2bc7ddc1c66b6dfc97290b03e4a80adf.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "nobushi_jintouban_normal",
        "name": "Normal Attack",
        "type": "normal",
        "cost": {
          "unaligned": 3
        },
        "damage": 2,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 2 Physical DMG ."
      },
      {
        "id": "nobushi_jintouban_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "pyro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 3 Physical DMG ."
      },
      {
        "id": "nobushi_jintouban_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 3,
          "energy": 2
        },
        "damage": 6,
        "damageElement": "physical",
        "energyGain": 0,
        "description": "This character prepares this Skill: Iai: Thrust . Special Effect Iai Thrust (Prepare for 2 turns) Deals 6 Physical DMG ."
      }
    ]
  },
  {
    "id": "nobushi_kikouban",
    "name": "Nobushi - Kikouban",
    "element": "electro",
    "weapon": "sword",
    "maxHp": 6,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3622713/197c687b3d7fc00cec063c7fcc8891b7.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "nobushi_kikouban_normal",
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
        "id": "nobushi_kikouban_skill",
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
        "id": "nobushi_kikouban_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "electro",
          "matching": 3,
          "energy": 2
        },
        "damage": 6,
        "damageElement": "physical",
        "energyGain": 0,
        "description": "This character prepares this Skill: Iai: Thrust . Special Effect Iai Thrust (Prepare for 2 turns) Deals 6 Physical DMG ."
      }
    ]
  },
  {
    "id": "pyro_abyss_mage",
    "name": "Pyro Abyss Mage",
    "element": "pyro",
    "weapon": "sword",
    "maxHp": 4,
    "maxEnergy": 3,
    "imageUrl": "https://img.game8.co/3621539/08ab6c386272cd1c9df704db6e585957.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "pyro_abyss_mage_normal",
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
        "id": "pyro_abyss_mage_skill",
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
        "id": "pyro_abyss_mage_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "pyro",
          "matching": 4,
          "energy": 3
        },
        "damage": 7,
        "damageElement": "pyro",
        "energyGain": 0,
        "description": "Deals 7 Pyro DMG ."
      }
    ]
  },
  {
    "id": "rock_shieldwall_mitachurl",
    "name": "Rock Shieldwall Mitachurl",
    "element": "geo",
    "weapon": "sword",
    "maxHp": 8,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3714040/cb4bf1c674dd399cafae87b6345c080f.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "rock_shieldwall_mitachurl_normal",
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
        "id": "rock_shieldwall_mitachurl_skill",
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
        "id": "rock_shieldwall_mitachurl_burst",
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
    "id": "rockfond_rifthound",
    "name": "Rockfond Rifthound",
    "element": "geo",
    "weapon": "sword",
    "maxHp": 10,
    "maxEnergy": 3,
    "imageUrl": "https://img.game8.co/3712368/cce3e263646e421f71721813b35d4e1e.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "rockfond_rifthound_normal",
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
        "description": "Deals 1 Geo DMG , creates 1 Corrosion at the opponent's play area. Special Effect Corrosion End Phase: Apart from non-active characters who have no more than 3 HP, all of characters in this play area take 1 Piercing DMG. Usage(s): 1 (Can stack, Max 3 stacks)"
      },
      {
        "id": "rockfond_rifthound_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "geo",
          "matching": 3
        },
        "damage": 2,
        "damageElement": "geo",
        "energyGain": 1,
        "description": "Deals 2 Geo DMG , creates 1 Corrosion at the opponent's play area. Special Effect Corrosion End Phase: Apart from non-active characters who have no more than 3 HP, all of characters in this play area take 1 Piercing DMG. Usage(s): 1 (Can stack, Max 3 stacks)"
      },
      {
        "id": "rockfond_rifthound_burst",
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
        "description": "Deals 6 Geo DMG , creates 1 Corrosion at the opponent's play area. Special Effect Corrosion End Phase: Apart from non-active characters who have no more than 3 HP, all of characters in this play area take 1 Piercing DMG. Usage(s): 1 (Can stack, Max 3 stacks)"
      }
    ]
  },
  {
    "id": "winged_cryoshroom",
    "name": "Winged Cryoshroom",
    "element": "cryo",
    "weapon": "sword",
    "maxHp": 6,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3714041/625e8e67bc7bef042de889a81159afe2.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "winged_cryoshroom_normal",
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
        "id": "winged_cryoshroom_skill",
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
        "id": "winged_cryoshroom_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "cryo",
          "matching": 3,
          "energy": 2
        },
        "damage": 5,
        "damageElement": "cryo",
        "energyGain": 0,
        "description": "Deals 5 Cryo DMG ."
      }
    ]
  },
  {
    "id": "winged_dendroshroom",
    "name": "Winged Dendroshroom",
    "element": "dendro",
    "weapon": "sword",
    "maxHp": 6,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3624674/a153fb40aaa57c58fde66e6dbd107c0f.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "winged_dendroshroom_normal",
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
        "id": "winged_dendroshroom_skill",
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
        "id": "winged_dendroshroom_burst",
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
        "description": "Deals 5 Dendro DMG"
      }
    ]
  },
  {
    "id": "wooden_shieldwall_mitachurl",
    "name": "Wooden Shieldwall Mitachurl",
    "element": "dendro",
    "weapon": "sword",
    "maxHp": 8,
    "maxEnergy": 2,
    "imageUrl": "https://img.game8.co/3714038/19d75ee7b4b824144cd38904161880e3.png/show",
    "isEnemy": true,
    "skills": [
      {
        "id": "wooden_shieldwall_mitachurl_normal",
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
        "id": "wooden_shieldwall_mitachurl_skill",
        "name": "Elemental Skill",
        "type": "skill",
        "cost": {
          "element": "dendro",
          "matching": 3
        },
        "damage": 3,
        "damageElement": "physical",
        "energyGain": 1,
        "description": "Deals 3 Physical DMG ."
      },
      {
        "id": "wooden_shieldwall_mitachurl_burst",
        "name": "Elemental Burst",
        "type": "burst",
        "cost": {
          "element": "dendro",
          "matching": 3,
          "energy": 2
        },
        "damage": 5,
        "damageElement": "physical",
        "energyGain": 0,
        "description": "Deals 5 Physical DMG ."
      }
    ]
  }
];
