import type { CharacterCard } from '../engine/types.ts';

export const CATALOG_ENEMIES: readonly CharacterCard[] = [
  {
    "id": "anemo_samachurl",
    "name": "Anemo Samachurl",
    "element": "anemo",
    "weapon": "sword",
    "maxHp": 4,
    "maxEnergy": 2,
    "imageUrl": "/cards/characters/anemo_samachurl.png",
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
    "imageUrl": "/cards/characters/blazing_axe_mitachurl.png",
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
    "imageUrl": "/cards/characters/crackling_axe_mitachurl.png",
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
    "imageUrl": "/cards/characters/cryo_abyss_mage.png",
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
    "imageUrl": "/cards/characters/cryo_hilichurl_shooter.png",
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
    "imageUrl": "/cards/characters/dendro_samachurl.png",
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
    "imageUrl": "/cards/characters/electro_abyss_mage.png",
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
    "imageUrl": "/cards/characters/electro_hilichurl_shooter.png",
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
    "imageUrl": "/cards/characters/electro_slime.png",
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
    "imageUrl": "/cards/characters/fatui_skirmisher_anemoboxer_vanguard.png",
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
    "imageUrl": "/cards/characters/fatui_skirmisher_cryogunner_legionnaire.png",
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
    "imageUrl": "/cards/characters/fatui_skirmisher_electrohammer_vanguard.png",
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
    "imageUrl": "/cards/characters/fatui_skirmisher_geochanter_bracer.png",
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
    "imageUrl": "/cards/characters/fatui_skirmisher_hydrogunner_legionnaire.png",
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
    "imageUrl": "/cards/characters/fatui_skirmisher_pyroslinger_bracer.png",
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
    "imageUrl": "/cards/characters/geo_samachurl.png",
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
    "imageUrl": "/cards/characters/grounded_geoshroom.png",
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
    "imageUrl": "/cards/characters/grounded_hydroshroom.png",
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
    "imageUrl": "/cards/characters/hilichurl_berserker.png",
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
    "imageUrl": "/cards/characters/hilichurl_fighter.png",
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
    "imageUrl": "/cards/characters/hilichurl_shooter.png",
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
    "imageUrl": "/cards/characters/hydro_abyss_mage.png",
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
    "imageUrl": "/cards/characters/hydro_samachurl.png",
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
    "imageUrl": "/cards/characters/hydro_slime.png",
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
    "imageUrl": "/cards/characters/ice_shieldwall_mitachurl.png",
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
    "imageUrl": "/cards/characters/kairagi_dancing_thunder.png",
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
    "imageUrl": "/cards/characters/kairagi_fiery_might.png",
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
    "imageUrl": "/cards/characters/nobushi_hitsukeban.png",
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
    "imageUrl": "/cards/characters/nobushi_jintouban.png",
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
    "imageUrl": "/cards/characters/nobushi_kikouban.png",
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
    "imageUrl": "/cards/characters/pyro_abyss_mage.png",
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
    "imageUrl": "/cards/characters/rock_shieldwall_mitachurl.png",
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
    "imageUrl": "/cards/characters/rockfond_rifthound.png",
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
    "imageUrl": "/cards/characters/winged_cryoshroom.png",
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
    "imageUrl": "/cards/characters/winged_dendroshroom.png",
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
    "imageUrl": "/cards/characters/wooden_shieldwall_mitachurl.png",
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
