import type { ActionCard } from '../engine/types.ts';

export const CATALOG_ACTIONS: readonly ActionCard[] = [
  {
    "id": "edict_of_absolution",
    "name": "Edict of Absolution",
    "category": "weapon",
    "cost": {},
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "In this Round, the target character is immune to Frozen, Stun, Petrification, and other effects that prevent the use of Skills. Also, if this character is the active character, they will not be switched out due to effects. (Only one \"Arcane Legend\" card can be played per match. This card will be in your starting hand.)",
    "imageUrl": "https://img.game8.co/3980670/62b940e3ec6324b752aa6227a36a8c72.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "passing_of_judgment",
    "name": "Passing of Judgment",
    "category": "weapon",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "3 Event Cards played by your opponent in this Round will take no effect. (Only one Arcane Legend card can be played per match. This card will be in your starting hand.)",
    "imageUrl": "https://img.game8.co/3809959/68c9a9fed1093ee7eb531ed609956722.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "adventurers_bandana",
    "name": "Adventurer's Bandana",
    "category": "artifact",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "After a character uses a Normal Attack: Heal self for 1 HP . (Max 3 times per Round) (A character can equip a maximum of 1 Artifact )",
    "imageUrl": "https://img.game8.co/3621082/986559f8052405cc7af0270b8e374bfc.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "amethyst_crown",
    "name": "Amethyst Crown",
    "category": "artifact",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "After an opponent takes Dendro DMG when the character to which this is attached is the active character: Gain 1 Crowning Crystal. If your Crowning Crystal count is equal to or higher than the number of cards in your Hand, create 1 random basic Elemental Die.",
    "imageUrl": "https://img.game8.co/3871775/b47adad70458fd0f67516488b0d0c050.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "archaic_petra",
    "name": "Archaic Petra",
    "category": "artifact",
    "cost": {
      "unaligned": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When a character uses a Skill or equips a Talent : Spend 1 less Geo Die. (Once per Round) Roll Phase: 2 of the starting Elemental Dice you roll are always guaranteed to be Geo Dice . (A character can equip a maximum of 1 Artifact )",
    "imageUrl": "https://img.game8.co/3621085/042a06cd4ab8c13ce9c82d6ae5bf7292.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "blizzard_strayer",
    "name": "Blizzard Strayer",
    "category": "artifact",
    "cost": {
      "unaligned": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When a character uses a Skill or equips a Talent : Spend 1 less Cryo Die . (Once per Round) (A character can equip a maximum of 1 Artifact )",
    "imageUrl": "https://img.game8.co/3621015/b9f7061a49b22ef62e2ff5c1bf526538.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "broken_rimes_echo",
    "name": "Broken Rime's Echo",
    "category": "artifact",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When a character uses a Skill or equips a Talent : Spend 1 less Cryo Die . (Once per Round) Roll Phase: 2 of the starting Elemental Dice you roll are always guaranteed to be Cryo Dice . (A character can equip a maximum of 1 Artifact )",
    "imageUrl": "https://img.game8.co/3621088/6624b041e6bef78b47e349ce5b16b858.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "capricious_visage",
    "name": "Capricious Visage",
    "category": "artifact",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When the character uses an Elemental Skill or equips a Talent : Spend 1 less Elemental Die. (Once per Round) (A character can equip a maximum of 1 Artifact)",
    "imageUrl": "https://img.game8.co/3705977/46813720747ddf0f02756651c80c78b6.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "conductors_top_hat",
    "name": "Conductor's Top Hat",
    "category": "artifact",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "After you switch to the character to which this is attached: Discard the card with the highest original Elemental Dice cost in your Hand and change 2 Elemental Dice into Omni Dice, and spend 1 less Elemental Die the next time the character uses a Skill or plays a Talent. (Once per Round) (A character can equip a maximum of 1 Artifact)",
    "imageUrl": "https://img.game8.co/4062883/361f06fe1c52464dfa21a111736add3c.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "crimson_witch_of_flames",
    "name": "Crimson Witch of Flames",
    "category": "artifact",
    "cost": {
      "unaligned": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When a character uses a Skill or equips a Talent : Spend 1 less Pyro Die. (Once per Round) Roll Phase: 2 of the starting Elemental Dice you roll are always guaranteed to be Pyro Dice . (A character can equip a maximum of 1 Artifact )",
    "imageUrl": "https://img.game8.co/3621076/92b2177a51626065d6a66201e024ab1d.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "crown_of_the_saints",
    "name": "Crown of the Saints",
    "category": "artifact",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "After the character to which this is attached consumes Nightsoul points : The character's next Skill or Technique deals +1 DMG. (Twice per Round)",
    "imageUrl": "https://img.game8.co/4211180/d94cf99de2a540be526fbec92b8e6023.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "crown_of_watatsumi",
    "name": "Crown of Watatsumi",
    "category": "artifact",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "For every 3 HP of healing your characters receive, this card accumulates 1 Sea-Dyed Foam (maximum of 2). When this character deals DMG: Consume all Sea-Dyed Foam. DMG is increased by 1 for each Sea-Dyed Foam consumed.",
    "imageUrl": "https://img.game8.co/3769105/082437a65219677afeb27beda7a26ae3.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "crownless_crown",
    "name": "Crownless Crown",
    "category": "artifact",
    "cost": {},
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "After you trigger Burning : The opponent's current active character will receive +1 DMG the next time they take DMG. (Once per Round)",
    "imageUrl": "https://img.game8.co/4244900/29bdaba142c09a0c068da4a6517578bc.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "deepwood_memories",
    "name": "Deepwood Memories",
    "category": "artifact",
    "cost": {
      "unaligned": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When a character uses a Skill or equips a Talent : Spend 1 less Dendro Die. (Once per Round) Roll Phase: 2 of the starting Elemental Dice you roll are always guaranteed to be Dendro Dice . (A character can equip a maximum of 1 Artifact )",
    "imageUrl": "https://img.game8.co/3621084/9f71afa6e35409dfe1837cef921cbe0f.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "demon_warriors_feather_mask",
    "name": "Demon-Warrior's Feather Mask",
    "category": "artifact",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "description": "After the attached character uses a Technique : Gain 1 Energy. (Once per Round) (A character can equip a maximum of 1 Artifact)",
    "imageUrl": "https://img.game8.co/4080291/a00fa9d8767df2e1c302d2129461baed.png/show",
    "effect": {
      "type": "energyGain",
      "amount": 1,
      "target": "active"
    }
  },
  {
    "id": "dyed_tassel",
    "name": "Dyed Tassel",
    "category": "artifact",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When the character to which this is attached uses a Charged Attack: Deals +1 DMG. (Once per Round) After the attached character uses a Plunging Attack: Create 1 stack of Efficient Switch. (Once per Round)",
    "imageUrl": "https://img.game8.co/4388034/a55461b4a3b0c9e712da0a2299b1648b.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "echoes_of_an_offering",
    "name": "Echoes of an Offering",
    "category": "artifact",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "After this character uses Normal Attack: Draw 1 card. (Once per Round) After this character uses a Skill: If you do not have more Elemental Dice than cards in your Hand, you will gain 1 Elemental Die of the attached character's Type. (Once per Round)",
    "imageUrl": "https://img.game8.co/3809956/7d9cf7b2f1eb35f56db8c744c5e4add8.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "emblem_of_severed_fate",
    "name": "Emblem of Severed Fate",
    "category": "artifact",
    "cost": {
      "unaligned": 3
    },
    "isFastAction": true,
    "description": "After another character of yours uses an Elemental Burst : The character to which this is attached gains 1 Energy . The DMG dealt by the character's Elemental Bursts is increased by 2. (A character can equip a maximum of 1 Artifact)",
    "imageUrl": "https://img.game8.co/3706012/02b7ba7e161f97393c2c8f03cd748d18.png/show",
    "effect": {
      "type": "energyGain",
      "amount": 1,
      "target": "active"
    }
  },
  {
    "id": "exiles_circlet",
    "name": "Exile's Circlet",
    "category": "artifact",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "description": "After a character uses an Elemental Burst: All your characters standby gain 1 Energy . (Once per Round) (A character can equip a maximum of 1 Artifact )",
    "imageUrl": "https://img.game8.co/3621077/105835f90c0cdb73a7ba7e7dca904a9d.png/show",
    "effect": {
      "type": "energyGain",
      "amount": 1,
      "target": "active"
    }
  },
  {
    "id": "fell_dragons_monocle",
    "name": "Fell Dragon's Monocle",
    "category": "artifact",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "After the character to which this is attached uses an Elemental Skill: Adventure: Once (Once per Round)",
    "imageUrl": "https://img.game8.co/4331688/416b7d17e9a0a6f76de0ea4e163d2466.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "flower_of_paradise_lost",
    "name": "Flower of Paradise Lost",
    "category": "artifact",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "After an opponent takes DMG when the character to which this is attached is the active character: If this DMG is Dendro DMG or triggers Dendro-Related Reactions, Gain 2 Crowning Crystals. If your Crowning Crystal count is equal to or higher than the number of cards in your Hand, create 1 Omni Element. (Max 2 per Round)",
    "imageUrl": "https://img.game8.co/3897314/9334ed0262333ce228ce382db76141f6.png/show",
    "effect": {
      "type": "gainOmni",
      "count": 1
    }
  },
  {
    "id": "flowing_rings",
    "name": "Flowing Rings",
    "category": "artifact",
    "cost": {},
    "isFastAction": true,
    "description": "After the character uses a Normal Attack: Draw 1 card. (Once per Round)",
    "imageUrl": "https://img.game8.co/3809971/c1d315e71384a2310f72fbe56e30a8bc.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "fragment_of_harmonic_whimsy",
    "name": "Fragment of Harmonic Whimsy",
    "category": "artifact",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "After the character to which this is attached uses a Skill: All your characters gain 1 stack of Bond of Life, and you consume 1 fewer Elemental Dice the next time your character uses a Skill. (Once per Round) (A character can equip a maximum of 1 Artifact)",
    "imageUrl": "https://img.game8.co/4283704/d19388476dc70deb9b91689a1d97739c.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "gamblers_earrings",
    "name": "Gambler's Earrings",
    "category": "artifact",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "After an opposing character is defeated: If the character this card is attached to is the active character, create Omni Element x2. (Can happen 3 times per match) (A character can equip a maximum of 1 Artifact )",
    "imageUrl": "https://img.game8.co/3620979/1399f12d369c3366f668218ec4c58811.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "generals_ancient_helm",
    "name": "General's Ancient Helm",
    "category": "artifact",
    "cost": {},
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "Genshin Impact Version 3.5 Release Date March 1, 2023",
    "imageUrl": "https://img.game8.co/3652042/c8087c131f5a85763cde3d6437df13f9.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "gilded_dreams",
    "name": "Gilded Dreams",
    "category": "artifact",
    "cost": {
      "unaligned": 3
    },
    "isFastAction": true,
    "description": "When played: Generate 1 Die of the same Element as the attached character. If you have 3 different Elemental Types in your party, generate 1 Omni Element in addition to this. **When the character to which this card is attached is your active character, then when an opposing character takes Elemental Reaction DMG: Draw 1 card. (Up to twice per Round)",
    "imageUrl": "https://img.game8.co/3809957/eb2b64722dafc9a2f89ffd20326886f2.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "gladiators_triumphus",
    "name": "Gladiator's Triumphus",
    "category": "artifact",
    "cost": {},
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When the character uses a Normal Attack: Spend 1 less Elemental Die if you have no more than 2 cards in your Hand. (Once per Round) (A character can equip a maximum of 1 Artifact)",
    "imageUrl": "https://img.game8.co/3937770/878e1192b13c8bd13bedfa3550341fd9.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "golden_troupe",
    "name": "Golden Troupe",
    "category": "artifact",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "End Phase: If the character to which this is attached is on standby, this card gains 2 \"Recompense\" point. (Max 4 points) When you play a Talent card or a Character uses an Elemental Skill: For each \"Recompense\" point this card has, consume it to spend 1 less Elemental Die.",
    "imageUrl": "https://img.game8.co/3897340/a61a60482b6ac701dca7f61309029a1d.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "golden_troupes_reward",
    "name": "Golden Troupe's Reward",
    "category": "artifact",
    "cost": {},
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "End Phase: If the character to which this is attached is on standby, this card gains 1 \"Recompense\" point. (Max 2 points) When you play a Talent card or a Character uses an Elemental Skill: For each \"Recompense\" point this card has, consume it to spend 1 less Elemental Die.",
    "imageUrl": "https://img.game8.co/3853679/5b64d2d9a75e51661894c36cbe6af054.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "heart_of_depth",
    "name": "Heart of Depth",
    "category": "artifact",
    "cost": {
      "unaligned": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When a character uses a Skill or equips a Talent : Spend 1 less Hydro Die. (Once per Round) Roll Phase: 2 of the starting Elemental Dice you roll are always guaranteed to be Hydro Dice . (A character can equip a maximum of 1 Artifact )",
    "imageUrl": "https://img.game8.co/3621016/39bdfef8df5a90ae81022124093fecc7.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "heart_of_khvarenas_brilliance",
    "name": "Heart of Khvarena's Brilliance",
    "category": "artifact",
    "cost": {},
    "isFastAction": true,
    "description": "After this character takes DMG: If the character to which this is attached is the active character, then draw 1 card. (Once per Round)",
    "imageUrl": "https://img.game8.co/3809962/ea13f61339ab6cc6779a86316e74ee84.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "instructors_cap",
    "name": "Instructor's Cap",
    "category": "artifact",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "After a character triggers an Elemental Reaction: Create 1 Elemental Die that matches this Character's Elemental Type. (Max 3 times per Round) (A character can equip a maximum of **1 Artifact)",
    "imageUrl": "https://img.game8.co/3621079/44e059fc0fe122246e94894a77f359ce.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "laurel_coronet",
    "name": "Laurel Coronet",
    "category": "artifact",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When a character uses a Skill or equips a Talent : Spend 1 less Dendro Die . (Once per Round) (A character can equip a maximum of 1 Artifact )",
    "imageUrl": "https://img.game8.co/3620976/2c63e637e7c747c9e060842a4efc77c5.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "lucky_dogs_silver_circlet",
    "name": "Lucky Dog's Silver Circlet",
    "category": "artifact",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "After the character uses an Elemental Skill : Heal self for 2 HP . (Once per Round) (A character can equip a maximum of 1 Artifact )",
    "imageUrl": "https://img.game8.co/3621086/f52d069f5e14545b8a02ba99ed01d1f4.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "maidens_fading_beauty",
    "name": "Maiden's Fading Beauty",
    "category": "artifact",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "After the character to which this is attached receives healing from a source other than an Artifact: Heal the most damaged character on your side for 1 HP (Can be triggered up to twice per Round)",
    "imageUrl": "https://img.game8.co/4062881/4be6828f52673e4dec63295e92bad6ed.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "marechaussee_hunter",
    "name": "Marechaussee Hunter",
    "category": "artifact",
    "cost": {
      "unaligned": 3
    },
    "isFastAction": true,
    "description": "After the character takes DMG or is healed: Based on the number of times this effect has been triggered this Round, the effects will be different. First Trigger: Create 1 Elemental Die of this character's Elemental Type. Second Trigger: Draw 1 card. Fourth Trigger: Create 1 Elemental Die of this character's Elemental Type.",
    "imageUrl": "https://img.game8.co/3897332/48c0a63d33a690a1b22a2ca43b1fb400.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "mask_of_solitude_basalt",
    "name": "Mask of Solitude Basalt",
    "category": "artifact",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When a character uses a Skill or equips a Talent : Spend 1 less Geo Die . (Once per Round) (A character can equip a maximum of 1 Artifact )",
    "imageUrl": "https://img.game8.co/3620977/3faad66762b89a4cca73cf31291ed909.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "noblesse_oblige",
    "name": "Noblesse Oblige",
    "category": "artifact",
    "cost": {
      "unaligned": 3
    },
    "isFastAction": true,
    "description": "When played: The character to which this is attached gains 1 Energy. After the character to which this is attached uses an Elemental Burst: Your characters deal +1 DMG the next 3 times they deal DMG.",
    "imageUrl": "https://img.game8.co/4331682/3fda5007af4ab650736e8c0c602cbd11.png/show",
    "effect": {
      "type": "energyGain",
      "amount": 1,
      "target": "active"
    }
  },
  {
    "id": "nymphs_dream",
    "name": "Nymph's Dream",
    "category": "artifact",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When the attached character uses a Skill: Starts an Adventure. (Twice per Round) If you have completed an Adventure, the attached character deals +1 DMG.",
    "imageUrl": "https://img.game8.co/4378317/dd40ee6b45d58e1f1c8fcb6c2c7c2e4d.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "ocean_hued_clam",
    "name": "Ocean-Hued Clam",
    "category": "artifact",
    "cost": {
      "unaligned": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When played : Heal the attached character for 2 HP. For every 3 HP of healing your characters receive, this card accumulates 1 Sea-Dyed Foam (maximum of 2). When this character deals DMG: Consume all Sea-Dyed Foam. DMG is increased by 1 for each Sea-Dyed Foam consumed.",
    "imageUrl": "https://img.game8.co/3790420/80d926b191901156838cc3ff4ac677d2.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "ornate_kabuto",
    "name": "Ornate Kabuto",
    "category": "artifact",
    "cost": {},
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "Genshin Impact Version 3.5 Release Date March 1, 2023",
    "imageUrl": "https://img.game8.co/3652043/04f549d710ed48f1b8c322393a7994d1.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "royal_masque",
    "name": "Royal Masque",
    "category": "artifact",
    "cost": {},
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "After the character to which this is attached uses an Elemental Burst: Your next character deals +1 DMG during this Round. (Once per Round) (A character can equip a maximum of 1 Artifact)",
    "imageUrl": "https://img.game8.co/4283709/a75057405be303256986cc8b87cf9821.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "scroll_of_the_hero_of_cinder_city",
    "name": "Scroll of the Hero of Cinder City",
    "category": "artifact",
    "cost": {
      "unaligned": 3
    },
    "isFastAction": true,
    "description": "After the character to which this is attached consumes Nightsoul points : One of your characters without maximum Energy gains 1 Energy . Repeats once. (Once per Round)",
    "imageUrl": "https://img.game8.co/4211174/c290e3d31b19486de3ee4bc46e9486bb.png/show",
    "effect": {
      "type": "energyGain",
      "amount": 1,
      "target": "active"
    }
  },
  {
    "id": "shadow_of_the_sand_king",
    "name": "Shadow of the Sand King",
    "category": "artifact",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When played : Draw a card. When the character to which this card is attached is your active character, then when an opposing character takes Elemental Reaction DMG : Draw a card. (Once per Round)",
    "imageUrl": "https://img.game8.co/3790419/01ddda25c2c5fd43edc8a6246c51e126.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "shimenawas_reminiscence",
    "name": "Shimenawa's Reminiscence",
    "category": "artifact",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When the character uses an Elemental Skill or equips a Talent : Spend 1 less Elemental Die. (Once per Round) If the character has at least 2 Energy , this character's Normal Attacks and Elemental Skills will deal +1 DMG. (A character can equip a maximum of 1 Artifact)",
    "imageUrl": "https://img.game8.co/3705961/0dab803c577cf6fdd60febc01d42d644.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "tenacity_of_the_millelith",
    "name": "Tenacity of the Millelith",
    "category": "artifact",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When Action Phase begins : The character to which this is attached gains Unmovable Mountain that provides 2 Shield points. After this character takes DMG : If the character this card is attached to is the active character, create 1 Elemental Die matching this character's Elemental Type. (Once per Round) (A character can equip a maximum of 1 Artifact)",
    "imageUrl": "https://img.game8.co/3705965/9f737e8c114db9ee04e0d95b80078758.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "thunder_summoners_crown",
    "name": "Thunder Summoner's Crown",
    "category": "artifact",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When a character uses a Skill or equips a Talent : Spend 1 less Electro Die . (Once per Round) (A character can equip a maximum of 1 Artifact )",
    "imageUrl": "https://img.game8.co/3621022/2cad97ff96ee45774582fd4b883b6ce6.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "thundering_fury",
    "name": "Thundering Fury",
    "category": "artifact",
    "cost": {
      "unaligned": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When a character uses a Skill or equips a Talent : Spend 1 less Electro Die. (Once per Round) Roll Phase: 2 of the starting Elemental Dice you roll are always guaranteed to be Electro Dice . (A character can equip a maximum of 1 Artifact )",
    "imageUrl": "https://img.game8.co/3621027/526e515bf84d832df2e5af1c8e253ed2.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "thundering_poise",
    "name": "Thundering Poise",
    "category": "artifact",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When the character uses a Normal Attack or equips a Talent:* Spend 1 less Elemental Die. (Once per Round) (A character can equip a maximum of 1 Artifact)",
    "imageUrl": "https://img.game8.co/3705986/d4ffdb0b44060c73b31fce4ed40f43c9.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "traveling_doctors_handkerchief",
    "name": "Traveling Doctor's Handkerchief",
    "category": "artifact",
    "cost": {
      "unaligned": 1
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "After a character uses an Elemental Burst: Heal all your characters for 1 HP . (Once per Round) (A character can equip a maximum of 1 Artifact )",
    "imageUrl": "https://img.game8.co/3621053/361816a9b976058bc48b9d4d3a53739d.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "unfinished_reverie",
    "name": "Unfinished Reverie",
    "category": "artifact",
    "cost": {},
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "Your Burning Flame and Burning reactions deal +1 DMG. (Twice per Round) (A character can equip a maximum of 1 Artifact)",
    "imageUrl": "https://img.game8.co/4283700/bee63ca8ad6f3bef09026d40e7459c20.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "vermillion_hereafter",
    "name": "Vermillion Hereafter",
    "category": "artifact",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When the character uses a Normal Attack or equips a Talent : Spend 1 less Elemental Die. (Once per Round) After a character is switched to the active character : During this Round, character deals +1 Normal Attack DMG. (A character can equip a maximum of 1 Artifact)",
    "imageUrl": "https://img.game8.co/3705968/cfe87c0e447e80545e8452a52d38dbb0.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "veterans_visage",
    "name": "Veteran's Visage",
    "category": "artifact",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "description": "After this character takes DMG or is healed: Based on the number of times this effect has been triggered this Round, the effects will be different. First trigger: Create 1 Elemental Die of the character's Elemental Type. Second Trigger: Draw 1 card.",
    "imageUrl": "https://img.game8.co/3829063/b7273ae9619f98c2313766b0c8faa4b9.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "viridescent_venerer",
    "name": "Viridescent Venerer",
    "category": "artifact",
    "cost": {
      "unaligned": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When a character uses a Skill or equips a Talent : Spend 1 less Anemo Die. (Once per Round) Roll Phase: 2 of the starting Elemental Dice you roll are always guaranteed to be Anemo Dice . (A character can equip a maximum of 1 Artifact )",
    "imageUrl": "https://img.game8.co/3621021/653062ccc120d6200b1689d66cfe8cd9.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "viridescent_venerers_diadem",
    "name": "Viridescent Venerer's Diadem",
    "category": "artifact",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When a character uses a Skill or equips a Talent : Spend 1 less Anemo Die . (Once per Round) (A character can equip a maximum of 1 Artifact )",
    "imageUrl": "https://img.game8.co/3621020/43dc3f08f5fc41897c8b21de4a71c054.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "vourukashas_glow",
    "name": "Vourukasha's Glow",
    "category": "artifact",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "After this character takes DMG: If the character to which this is attached is the active character, then draw 1 card. (Once per Round) End Phase: If the draw effect was triggered in this round, heal the attached character for 1 HP.",
    "imageUrl": "https://img.game8.co/3809963/ecc0db5455659bb0eb2e9414cdc68f0a.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "whimsical_dance_of_the_withered",
    "name": "Whimsical Dance of the Withered",
    "category": "artifact",
    "cost": {},
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "After the character to which this is attached uses a Skill : Both sides' active characters gain 1 stack of Bond of Life . (Once per Round)",
    "imageUrl": "https://img.game8.co/4244893/899bc39dd254fcf53224f6b9e77d3226.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "wine_stained_tricorne",
    "name": "Wine-Stained Tricorne",
    "category": "artifact",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When a character uses a Skill or equips a Talent : Spend 1 less Hydro Die . (Once per Round) (A character can equip a maximum of 1 Artifact )",
    "imageUrl": "https://img.game8.co/3620975/ad33047e76caebfcc4b7e78e7ffe4be8.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "witchs_scorching_hat",
    "name": "Witch's Scorching Hat",
    "category": "artifact",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When a character uses a Skill or equips a Talent : Spend 1 less Pyro Die . (Once per Round) (A character can equip a maximum of 1 Artifact )",
    "imageUrl": "https://img.game8.co/3620978/6bd327ddf08fe6387375676310ddda04.png/show",
    "effect": {
      "type": "artifactDiscount",
      "skillDiscount": 1,
      "oncePerRound": true
    }
  },
  {
    "id": "atea",
    "name": "Atea",
    "category": "weapon",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When you use a Technique : Spend 1 less When you use a Elemental Die. (Once per Round)",
    "imageUrl": "https://img.game8.co/3980657/8a9c2bede263b30f262108d96a2deb24.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "mamere",
    "name": "Mamere",
    "category": "weapon",
    "cost": {},
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "After you play a Food/Location/Companion/Item Action Card other than Mamere: Randomly create 1 Food/Location/Companion/Item Action Card other than Mamere, and add it to your hand. (Once per Round). Usage(s): 3",
    "imageUrl": "https://img.game8.co/3809961/3a2a440c1c065fa150fe5df02d790433.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "memento_lens",
    "name": "Memento Lens",
    "category": "weapon",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When you play a Weapon, Artifact, Location, or Companion card: If you have played a card with the same name previously during this match, spend 2 less Elemental Dice to play it. (Once per Round) Usage(s): 2",
    "imageUrl": "https://img.game8.co/3809960/3e916287ea552ee4c2c49275f3d3af8c.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "seed_dispensary",
    "name": "Seed Dispensary",
    "category": "weapon",
    "cost": {},
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When you play an Equipment or Support Card with an original cost of 1 Elemental Die: Spend 1 less Elemental Die. (Once per Round) Usage(s): 2",
    "imageUrl": "https://img.game8.co/3809964/6aa0e4bc3755ee102bd1e2d5e5d60c37.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "opera_epiclese",
    "name": "Opera Epiclese",
    "category": "weapon",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "Before you choose an action: If the original Elemental Dice cost of the cards equipped to your characters is not less than that of the opposing side, create 1 Elemental Die of your active character's element. (Once per Round) Usage(s): 3",
    "imageUrl": "https://img.game8.co/3809970/e76fbfa5ccc0e45cf768c3b92f6e63af.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "stadium_of_the_sacred_flame",
    "name": "Stadium of the Sacred Flame",
    "category": "weapon",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "After you use a skill or Technique : This card gains 1 Contending Fire . Contending Fire reaches 2: Create 1 random basic Elemental Die. When it reaches 4: Heal your active character for 2 HP. When it reaches 6: Discard this card, your current active character deals +1 DMG for 2 Rounds.",
    "imageUrl": "https://img.game8.co/3980671/448b2dd68cd73267483081080ad7cc23.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "weeping_willow_of_the_lake",
    "name": "Weeping Willow of the Lake",
    "category": "weapon",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "End Phase: If your Hand has no more than 2 cards, draw 2 cards. Usage(s): 2",
    "imageUrl": "https://img.game8.co/3809972/11c8428ee831d12f64e51445181ddc95.png/show",
    "effect": {
      "type": "draw",
      "count": 2
    }
  },
  {
    "id": "humanitys_name_unfettered",
    "name": "\"Humanity's Name\" Unfettered",
    "category": "talent",
    "cost": {
      "anySame": 1
    },
    "isFastAction": false,
    "description": "Select 1 card from 3 Flamestrider cards to add to your Hand. After you play a Technique card: If possible, Mavuika recovers 1 Nightsoul point . (Once per Round)",
    "imageUrl": "https://img.game8.co/4211168/879f487105785c446bd98c63a278df05.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "once_stood_against_the_tide_of_dark_waters_like_bedrock",
    "name": "\"Once Stood Against the Tide of Dark Waters Like Bedrock...\"",
    "category": "talent",
    "cost": {
      "anySame": 1
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Black Serpent Knight: Rockbreaker Ax, equip this card. When this card is played or the Action Phase begins: Black Serpent Knight: Rockbreaker Ax perform Geo Application.",
    "imageUrl": "https://img.game8.co/4378319/3315ba0efafceef32ac3ae2706f2a512.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "hear_me_let_us_raise_the_chalice_of_love",
    "name": "\"Hear Me — Let Us Raise the Chalice of Love!\"",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Furina, equip this card. After Furina equips this card, immediately use Salon Solitaire once. When Furina, who has this card equipped, uses Salon Solitaire, she will apply Center of Attention to herself. (Normal Attack will trigger different effects depending on state)",
    "imageUrl": "https://img.game8.co/3897321/3649e752a8e34608e1852478995a2c6e.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "a_cold_blade_like_a_shadow",
    "name": "A Cold Blade Like a Shadow",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Lynette, equip this card. After Lynette equips this card, immediately use Enigmatic Feint once. After your Lynette, who has this card equipped, uses Enigmatic Feint for the second time this Round: deals +2 DMG and forces your opponent to switch to their previous character.",
    "imageUrl": "https://img.game8.co/3811359/e2aa4c601bb8ec93843d4a218b428865.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 2,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "a_hero_of_justices_triumph",
    "name": "A Hero of Justice's Triumph",
    "category": "talent",
    "cost": {
      "anySame": 1
    },
    "isFastAction": false,
    "description": "Fast Action : Equip this to your Varesa. After Varesa triggers Tag-Team Triple Jump!: Gain 1 Energy. Elemental Bursts from Varesa, who has this card equipped, deal +1 DMG. (You must have Varesa in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/4331687/f0e758fa4195a024a943d3c2d83b76c7.png/show",
    "effect": {
      "type": "energyGain",
      "amount": 1,
      "target": "active"
    }
  },
  {
    "id": "a_subordinates_skills",
    "name": "A Subordinate's Skills",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Thoma, equip this card. After Thoma equips this card, immediately use Crimson Ooyoroi once. When thoma creates a Scorching Ooyoroi while equipped with this card, its starting usage(s) +1.",
    "imageUrl": "https://img.game8.co/3829075/833dd8b7c7aead31bc9fd4d39f4ca01a.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "a_summation_of_interest",
    "name": "A Summation of Interest",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Charlotte , equip this card. After Charlotte equips this card, immediately use Framing: Freezing Point Composition once. When your Charlotte, who has this card equipped, is on the field, and after any of your characters uses a Normal Attack: If your opponent has a character on the field with Snappy Silhouette attached, heal your active character for 2 HP.",
    "imageUrl": "https://img.game8.co/3853683/152ea5a6665984b4ef91cfde393ca6f9.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "a_thousand_young",
    "name": "A Thousand Young",
    "category": "talent",
    "cost": {
      "anySame": 2
    },
    "isFastAction": false,
    "description": "When played: Create 4 Awaken, My Kindred cards and randomly place them in your deck. When your Guardian of Apep's Oasis, who has this card equipped, is on the field: Your Proliferated Organism deals +1 DMG.",
    "imageUrl": "https://img.game8.co/3897344/488d37cde01966d3be2bb23eae8a78cc.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "absorbing_prism",
    "name": "Absorbing Prism",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action : When your active character is Electro Hypostasis , heal that character for 3 HP and attach the Electro Crystal Core to them. (You must have Electro Hypostasis in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3705960/c010e9fa87168f82a50e0dbe7cfe63ae.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "abyssal_mayhem_hydrospout",
    "name": "Abyssal Mayhem: Hydrospout",
    "category": "talent",
    "cost": {
      "anySame": 4
    },
    "isFastAction": false,
    "description": "Combat Action : When your active character is Tartaglia , equip this card. After Tartaglia equips this card, immediately use Foul Legacy: Raging Tide once. End Phase : Deals 1 Piercing DMG to all opposing characters affected by Riptide . (You must have Tartaglia in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3705963/4c88d50ce56701a37af64bd4e0e5ae11.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "all_things_are_of_the_earth",
    "name": "All Things Are of the Earth",
    "category": "talent",
    "cost": {
      "anySame": 4
    },
    "isFastAction": false,
    "description": "Combat Action : When your active character is Baizhu, equip this card. After Baizhu equips this card, immediately use Holistic Revivification once. When your Baizhu, who has this card equipped, is on the field, when Seamless Shield activates a healing effect, generate 1 Elemental Dice of the same type as your active character.",
    "imageUrl": "https://img.game8.co/3790425/360dedc558779f2dbd43f9e94b7327c5.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "arataki_ichiban",
    "name": "Arataki Ichiban",
    "category": "talent",
    "cost": {
      "anySame": 1
    },
    "isFastAction": false,
    "description": "Combat Action : When your active character is Arataki Itto, equip this card. After Arataki Itto equips this card, immediately use Fight Club Legend once. After your Arataki Itto, who has this card equipped, uses Fight Club Legend for the second time or more in one Round: If Superlative Superstrength is triggered, deal +1 additional DMG. (You must have Arataki Itto in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3672696/e0fd4b95b1132e678920f33ee3ba7aed.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "awakening",
    "name": "Awakening",
    "category": "talent",
    "cost": {
      "anySame": 4
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Razor , equip this card. After Razor equips this card, immediately use Claw and Thunder once. After your Razor, who has this card equipped, uses Claw and Thunder: 1 of your Electro characters gains 1 Energy. (Active Character prioritized) (You must have Razor in your deck to add this card)",
    "imageUrl": "https://img.game8.co/3621112/2103e744c6c692e4b571172f18333a80.png/show",
    "effect": {
      "type": "energyGain",
      "amount": 1,
      "target": "active"
    }
  },
  {
    "id": "beastly_corrosion",
    "name": "Beastly Corrosion",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "When your active character is Golden Wolflord , equip this card. After Golden Wolflord equips this card, immediately use Howling Riftcall . When there is Golden Wolflord on the field who has this card equipped, your opponent's Golden Corrosion can stack up to 5 times. This will affect them even if they are on the field.",
    "imageUrl": "https://img.game8.co/4062890/5f84981d4650e28bd9619e489624405b.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "beneficent",
    "name": "Beneficent",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat action: When your active character is Yaoyao, equip this card. After Yaoyao equips this card, immediately use Raphanus Sky Cluster once. When Yuegui: Throwing Mode is created by your Yaoyao, who has this card equipped, and it has only 1 Usage remaining, it deals +1 DMG and healing is increased by 1.",
    "imageUrl": "https://img.game8.co/3769096/23563e1add501f4c2448dafc626c474b.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "bringer_of_blessing",
    "name": "Bringer of Blessing",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Gaming, equip this card. After Gaming equips this card, immediately use Suanni's Gilded Dance once. When the attached character uses a Plunging Attack: Deals an additional +1 DMG. When the attached character uses an Elemental Skill: Heal the attached character for 2 HP. (Once per Round)",
    "imageUrl": "https://img.game8.co/4378322/e0b56966e1364325813de2e2c8601ae7.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "bullet_trick",
    "name": "Bullet Trick",
    "category": "talent",
    "cost": {
      "anySame": 1
    },
    "isFastAction": false,
    "description": "Fast Action : When your Chasca is on the field, play this card on them. Add 1 **Shadowhunt Shell!! to your Hand.",
    "imageUrl": "https://img.game8.co/4211178/6d2b8601d291002742b86a42403bf469.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "bunny_triggered",
    "name": "Bunny Triggered",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action : When your active character is Amber , equip this card. After Amber equips this card, immediately use Explosive Puppet once. After you use a Normal Attack : If this card and Baron Bunny are still on the field, then Baron Bunny explodes and deals 3 Pyro DMG . (You must have Amber in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3705970/7a8117a58aba0e1268685abc45f2c7a6.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "chain_lightning_cascade",
    "name": "Chain Lightning Cascade",
    "category": "talent",
    "cost": {
      "anySame": 1
    },
    "isFastAction": false,
    "description": "If Abyss Lector: Violet Lightning, who has this card equipped, has already triggered Electric Rebirth, cause the opponent's active character to lose 1 Energy. When Abyss Lector: Violet Lightning, who has this card equipped, triggers Electric Rebirth or is defeated: Discard this card, and cause the opponent's active character to lose 1 Energy.",
    "imageUrl": "https://img.game8.co/4062903/f1cf48a1e33cc7163f3f0bf96669d97f.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "chaotic_entropy",
    "name": "Chaotic Entropy",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Sucrose , equip this card. After Sucrose equips this card, immediately use Forbidden Creation - Isomer 75 / Type II once. After the Large Wind Spirit created by your Sucrose, who had this card equipped, has converted to another Elemental Type: Deal +1 DMG of this Elemental Type. (You must have Sucrose in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3621023/123078fb7203b5f57ccbfa5d5312a4bb.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "cicins_cold_glare",
    "name": "Cicin's Cold Glare",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action : When your active character is Fatui Cryo Cicin Mage , equip this card. After Fatui Cryo Cicin Mage equips this card, immediately use Misty Summons once. After your Fatui Cryo Cicin Mage, who has this card equipped, uses a Skill: If Cryo Cicins' Usage(s) have exceeded their upper limit, deal 2 Cryo DMG . (You must have Fatui Cryo Cicin Mage in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3705978/8d76e74f385d90422b6efee7c7a66b4b.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "cold_blooded_strike",
    "name": "Cold-Blooded Strike",
    "category": "talent",
    "cost": {
      "anySame": 4
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Kaeya , equip this card. After Kaeya equips this card, immediately use Frostgnaw once. After your Kaeya, who has this card equipped, uses Frostgnaw , he heals himself for 2HP. (Once per Round) (You must have Kaeya in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3621108/30e508b9671472c9c06c424857320ab8.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "conclusive_ovation",
    "name": "Conclusive Ovation",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Lyney, equip this card. After Lyney equips this card, immediately use Prop Arrow . When Lyney is on the field and has this card equipped, the damage dealt by Lyney and your Grin-Malkin Hat will deal +2 DMG to characters affected by 2103_BuffPyro. (Once per Round)",
    "imageUrl": "https://img.game8.co/3811369/dc531802fcbaf881ad7ab2e914a99ac5.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 2,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "conqueror_of_evil_guardian_yaksha",
    "name": "Conqueror of Evil: Guardian Yaksha",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action : When your active character is Xiao , equip this card. After Xiao equips this card, immediately use Bane of All Evil once. While your Xiao has Yaksha's Mask attached, your use of Lemniscatic Wind Cycling will cost 1 less Anemo Die . (Every attachment of Yaksha's Mask allows the effect to be triggered twice) (You must have Xiao in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3705952/7a6995bbe008cfc136ac65dd4912911e.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "countless_sights_to_see",
    "name": "Countless Sights to See",
    "category": "talent",
    "cost": {},
    "isFastAction": false,
    "description": "When your active character is Kirara , equip this card. After Kirara equips this card, immediately use Meow-teor Kick once. When your Kirara who has this card equipped is the active character, spend 1 less Elemental Die when switching characters.",
    "imageUrl": "https://img.game8.co/3853676/5c2f7948f3dccaf859d184d6a66ece19.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "crossfire",
    "name": "Crossfire",
    "category": "talent",
    "cost": {
      "anySame": 4
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Xiangling, equip this card. After Xiangling equips this card, immediately use Guoba Attack once. When your Xiangling, who has this card equipped, uses Guoba Attack, she will also deal 1 Pyro DMG**. (You must have Xiangling in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3620983/69e848748398c60305961c97eae4fb2a.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "curious_casefiles",
    "name": "Curious Casefiles",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "After Shikanoin Heizou equips this card, immediately use Heartstopper Strike once. The DMG increased by Declension is further increased by 1.",
    "imageUrl": "https://img.game8.co/4244891/dc25a3b1f0daa03a127a64c12689a1ad.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "dance_vestments_billow_like_rainbow_jade",
    "name": "Dance Vestments Billow Like Rainbow Jade",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "After Lan Yan equips this card, immediately use Swallow-Wisp Pinion Dance once. When Lan Yan, who has this card equipped, is on the field and your character uses a Normal Attack : Gain 1 stack of Swallow-Wisp Shield . (Once per Round)",
    "imageUrl": "https://img.game8.co/4244896/7e723c97d547390256aaeb8a3d901265.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "dark_shattering_flame",
    "name": "Dark-Shattering Flame",
    "category": "talent",
    "cost": {
      "anySame": 2
    },
    "isFastAction": false,
    "description": "When your active character is Clorinde , equip this card. After Clorinde equips this card, immediately use Hunter's Vigil once. After you trigger Electro-Related Reactions , +1 to the next instance of DMG Clorinde deals this round. (Up to 3 stacks, +3 DMG total)",
    "imageUrl": "https://img.game8.co/4080293/f7a8651c77cc37c73d0b08a5a75c9f68.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "deathly_cyclone",
    "name": "Deathly Cyclone",
    "category": "talent",
    "cost": {
      "anySame": 1
    },
    "isFastAction": false,
    "description": "When played: Create 1 Bonecruncher's Energy Block and place it into your Hand. When your Consecrated Flying Serpent, who has this card equipped, is on the field and after you play Bonecruncher's Energy Block: The next time you switch characters this Round, create 1 Elemental Die of your active character's Elemental Type.",
    "imageUrl": "https://img.game8.co/3897312/e4afccc89d79167e7284ee07c4d64f3d.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "decorous_harmony",
    "name": "Decorous Harmony",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When Yun Jin, who has this card equipped, is on the field, and you trigger Flying Cloud Flag Formation: If you have no cards in your Hand, this Skill deals +2 additional DMG.",
    "imageUrl": "https://img.game8.co/3897313/3b6f1d0296644b6e402e6ce7e18b9e80.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "descent_of_divinity",
    "name": "Descent of Divinity",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat action: When Albedo is your active character, equip this card. After Albedo equips this card, immediately use Abiogenesis: Solar Isotoma . When there is Albedo on the field who has this card equipped, then your characters' Plunging Attack costs 1 less Unaligned Element.",
    "imageUrl": "https://img.game8.co/3749242/f5af7ea835bfa82874115259804c7a40.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "discretionary_supplement",
    "name": "Discretionary Supplement",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action : When your active character is Dori, equip this card. After Dori equips this card, immediately use Alcazarzaray's Exactitude once. The Jinni summoned by your Dori who has this card equipped heals 1 more HP when healing characters with no more than 6 HP, and increases the amount of Energy gained by characters with no Energy by 1 when Energy is gained.",
    "imageUrl": "https://img.game8.co/3790429/c4660fc318b7b07367b3e506f072174c.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "divine_retribution",
    "name": "Divine Retribution",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "When your active character is Rosaria , equip this card. After Rosaria equips this card, immediately use Ravaging Confession once. When your Rosaria, who has this card equipped, is on the field: Uses Ravaging Confession, or after you generate Strike Where It Hurts, create 1 Changing Shifts card in your Hand. (Once per Round)",
    "imageUrl": "https://img.game8.co/4062884/30f27f964faa2ca96a87b959cdaec1c4.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "dominance_of_earth",
    "name": "Dominance of Earth",
    "category": "talent",
    "cost": {
      "anySame": 5
    },
    "isFastAction": false,
    "description": "Combat Action : When your active character is Zhongli , equip this card. After Zhongli equips this card, immediately use Dominus Lapidis: Striking Stone once. When your Zhongli, who has this card equipped, has at least 7 HP, the DMG dealt by Zhongli and the Geo DMG from your Summons +1.",
    "imageUrl": "https://img.game8.co/3705989/470083ebdfe5d1841653c4b3b595bc6f.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "electro_cicins_gleam",
    "name": "Electro Cicin's Gleam",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "When your active character is Fatui Electro Cicin Mage , equip this card. After Fatui Electro Cicin Mage equips this card, immediately use Misty Call once. If your Fatui Electro Cicin Mage who has this card equipped is on the field, before you choose an action: If Electro Cicin 's Usage(s) is at least 3, then Electro Cicin will immediately deal 1 Electro DMG . (Usage(s) will be consumed, once per Round)",
    "imageUrl": "https://img.game8.co/3853681/dbcf3af06de0d2bb87119847bdc1629c.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "embers_rekindled",
    "name": "Embers Rekindled",
    "category": "talent",
    "cost": {
      "anySame": 2
    },
    "isFastAction": false,
    "description": "When played : If Abyss Lector: Fathomless Flames , who equips this card, has already triggered Fiery Rebirth , immediately discard this card and apply Aegis of Abyssal Flame to the character. When Abyss Lector: Fathomless Flames, who has this card equipped, triggers Fiery Rebirth : discard this card and apply Aegis of Abyssal Flame to the character. (You must have Abyss Lector: Fathomless Flames in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3705994/77581a12ee9e284ed45839187f8d7cef.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "embrace_of_winds",
    "name": "Embrace of Winds",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action : When your active character is Venti , equip this card. After Venti equips this card, immediately use Skyward Sonnet once. After a Stormzone created by your Venti, who has this card equipped, is triggered, the next Normal Attack performed by your character in this Round will cost 1 less Unaligned Element . (You must have Venti in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3705975/ee0cb4c32abd64165bfaf58574f1848b.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "fatal_fulmination",
    "name": "Fatal Fulmination",
    "category": "talent",
    "cost": {
      "anySame": 1
    },
    "isFastAction": false,
    "description": "When played: Create 1 Bonecruncher's Energy Block and place it into your Hand. When your Consecrated Scorpion, who has this card equipped, is on the field and after you play Bonecruncher's Energy Block: Draw 1 card, then create 1 Bonecruncher's Energy Block and randomly place it into your deck.",
    "imageUrl": "https://img.game8.co/3897319/e56887f08e89e7ce6e4cd2860783069d.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "featherfall_judgement",
    "name": "Featherfall Judgement",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combact Action: When your Cyno, who has this card equipped, uses Secret Rite: Chasmic Soulfarer while having at least 2 levels of Pactsworn Pathclearer's Indwelling effect, deal +2 DMG.(Once per Round).",
    "imageUrl": "https://img.game8.co/3620989/099a45fc8815aa5d5c177c385a41576b.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 2,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "featherweight_foam",
    "name": "Featherweight Foam",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Hydro Hilichurl Rogue , equip this card. After Hydro Hilichurl Rogue equips this card, immediately use Slash of Surging Tides once. When your Hydro Hilichurl Rogue, who has this card equipped, is on the field, spend 1 less Elemental Die when using a Technique. (Once per Round)",
    "imageUrl": "https://img.game8.co/3980667/59d8a1d2eb1deb4c866a2969adf2e9fb.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "floral_sidewinder",
    "name": "Floral Sidewinder",
    "category": "talent",
    "cost": {},
    "isFastAction": false,
    "description": "Version Patch Notes 3.4 Elemental Dice required was raised from 3 Dendro Dice to 4 .",
    "imageUrl": "https://img.game8.co/3621113/97f9980912e7dba23540470ba04ce814.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "flow_convergence",
    "name": "Flow Convergence",
    "category": "talent",
    "cost": {
      "anySame": 2
    },
    "isFastAction": false,
    "description": "Fast Action : Equip this to your Hydro Tulpa to attach Elemental Lifeform: Hydro to them. When your Hydro Tulpa, who has this card equipped, is on the field, after you declare the end of your round, if the attached character's HP is not less than 3, they will receive 2 Piercing DMG and summon 1 independent Half-Tulpa. (You must have Hydro Tulpa in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/4331693/cb9f13c8a08cd1b8933705da3442f8eb.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "flowing_flame",
    "name": "Flowing Flame",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Diluc , equip this card. After Diluc equips this card, immediately use Searing Onslaught once. When your Diluc, who has this card equipped, uses Searing Onslaught for the second time in one Round, spend 1 less Pyro Die . (You must have Diluc in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3620974/6b00c219d7dab4076be90465d7e1ba06.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "gales_of_reverie",
    "name": "Gales of Reverie",
    "category": "talent",
    "cost": {
      "anySame": 4
    },
    "isFastAction": false,
    "description": "Combat action : When your active character is Wanderer, equip this card. After Wanderer equips this card, immediately use Hanega: Song of the Wind once. When your Wanderer, who has this card equipped, is in Windfavored state and after using Charged Attack: You will spend 1 less Elemental Die the next time you use \"Switch Character\" and deal 1 Anemo Damage .",
    "imageUrl": "https://img.game8.co/3769104/391079c41f3b8893b210d28715ca3be0.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "glorious_season",
    "name": "Glorious Season",
    "category": "talent",
    "cost": {
      "anySame": 4
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Barbara , equip this card. After Barbara equips this card, immediately use Let the Show Begin once. When your Barbaram who has this card equipped, is on the field, Melody Loop will allow you to spend 1 less Elemental Die the next time you use \"Switch Character\". (Once per Round) (You must have Barbara in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3621018/a641660bdedd5f4ab4b94eefa24f2c48.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "grand_expectation",
    "name": "Grand Expectation",
    "category": "talent",
    "cost": {
      "anySame": 4
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Bennett, equip this card. After Bennett equips this card, immediately use Fantastic Voyage once. When your Bennett, who has this card equipped, creates an Inspiration Field , its DMG Bonus is now always active and will no longer have an HP restriction. (You must have Bennett in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3620971/2b068b3cdcbe8d65aa0869e5eec26db2.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "grieving_echo",
    "name": "Grieving Echo",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "When Thunder Manifestation, with this card equipped, is in play, when opponents with Lightning Rod attached take DMG: You draw 1 card (Once per Round) After Thundering Manifestation equips this card, immediately use Striteful Lightning once.",
    "imageUrl": "https://img.game8.co/3811366/a27213505ce51ae305b3f9c562295f50.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "heir_to_the_ancient_seas_authority",
    "name": "Heir to the Ancient Sea's Authority",
    "category": "talent",
    "cost": {
      "anySame": 1
    },
    "isFastAction": false,
    "description": "When your active character is Neuvillette , equip this card. After Neuvillette equips this card, immediately use As Water Seeks Equilibrium once. After your characters trigger Hydro- Related Reactions : Neuvillette, who has this card equipped, deals +1 DMG for the next 2 instances.",
    "imageUrl": "https://img.game8.co/3853686/fc55b5a879eea7b9077b0e36d40bb8e4.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "i_got_your_back",
    "name": "I Got Your Back",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When you active character is Noelle , equip this card. After Noelle equips this card, immediately use Breastplate once. After Noelle uses a Normal Attack: If this card and Full Plate are both still in play, heal all your characters for 1 HP. (Once per Round) (You must have Noelle in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3620973/472dd735f1ba24fe5926503f3bf728f9.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "in_five_colors_dyed",
    "name": "In Five Colors Dyed",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "When your active character is Chiori, equip this card. After Chiori equips this card, immediately use Fluttering Hasode once. When your Chiori, who has this equipped, uses Fluttering Hasode: Summon 1 additional Tranquilly Taking Ten Tamoto , and select 1 of 4 Chiori's Automaton Dolls before also summoning it.",
    "imageUrl": "https://img.game8.co/4062880/fcdabf4d3a10f5d015beb674a1a2c8a7.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "kanten_senmyou_blessing",
    "name": "Kanten Senmyou Blessing",
    "category": "talent",
    "cost": {
      "anySame": 2
    },
    "isFastAction": false,
    "description": "The Cryo Elemental Infusion created by your Kamisato Ayaka , who has thsi card equipped, allows the character to which it is attached to deal +1 Cryo DMG . When you switch to Kamisato Ayaka, who has this card equipped: Spend 1 less Elemental Die. (Once per Round) (You must have Kamisato Ayaka in your deck to add this card to your deck)",
    "imageUrl": "https://img.game8.co/3621109/e2ed20728973c145db40f7321d2e9713.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "keen_sight",
    "name": "Keen Sight",
    "category": "talent",
    "cost": {
      "anySame": 4
    },
    "isFastAction": false,
    "description": "Combat Action : When your active character is Tighnari, equip this card. After Tighnari equips this card, immediately use Vijnana-Phala Mine once. When your Tighnari, who has this card equipped, is affected by Vijnana Suffusion , the character's Charged Attack costs 1 less Unaligned Element . (You must have Tighnari in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3672695/f215ec7fdff0a1748d728e4c6e695479.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "kyouka_fuushi",
    "name": "Kyouka Fuushi",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action : When your active character is Kamisato Ayato, equip this card. After Kamisato Ayato equips this card, immediately use Kamisato Art: Kyouka once. When your Kamisato Ayato, who has this card equipped, triggers the effects of Takimeguri Kanka , deal +1 additional DMG if the target's remaining HP is equal to or less than 6. (You must have Kamisato Ayato in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3672692/2828f65dcbff36f87ebae82b4a44867c.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "lands_of_dandelion",
    "name": "Lands of Dandelion",
    "category": "talent",
    "cost": {
      "anySame": 4
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Jean , equip this card. After Jean equips this card, immediately use Dandelion Breeze once. When your Jean, who has this card equipped, is on the field, Dandelion Field will cause you to deal +1 Anemo DMG . (You must have Jean in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3621058/9c4ec612182791a2be270f42fff25c08.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "lights_remit",
    "name": "Light's Remit",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Layla, equip this card. After Layla equips this card, immediately use Nights of Formal Focus. When Layla is on the field and has this card equipped, every time Shooting Star deals DMG, draw 1 card. (You must have Layla in your deck to add this card to your deck.) Nights of Formal Focus: Creates Curtain of Slumber Shield and Shooting Star, and collects 1 Night Star for Shooting Star. (If Shooting Star already exists, then collect an extra 2 Night Stars) Shooting Star: After one of your characters uses a Skill: Gain 1 Night Star. If possible, consume 4 Night Stars to deal 1 Cryo DMG",
    "imageUrl": "https://img.game8.co/3811360/0e3567c663f9996036c24c3fcc2d2baf.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "lightless_feeding",
    "name": "Lightless Feeding",
    "category": "talent",
    "cost": {
      "anySame": 4
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is All-Devouring Narwhal, equip this card. After All-Devouring Narwhal equips this card, immediately use Starfall Shower once. After your All-Devouring Narwhal, who has this card equipped, uses Starfall Shower to Discard 1 card: Heal this character for that card's Elemental Dice Cost (Once per Round)",
    "imageUrl": "https://img.game8.co/3897331/99609e1a265e7421ffa655da0cd2950e.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "lightning_storm",
    "name": "Lightning Storm",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Beidou, equip this card. After Beidou equips this card, immediately use Tidecaller once. When Beidou, who has this card equipped, uses Wavestrider: if DMG is taken while Prepare Skill is active, Beidou's Normal Attacks this Round will cost 1 less Unaligned Element . (Can be triggered 2 times)",
    "imageUrl": "https://img.game8.co/3631107/78e70809e9923bd519b876c21550da56.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "lunar_cycles_unending",
    "name": "Lunar Cycles Unending",
    "category": "talent",
    "cost": {
      "anySame": 2
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Azhdaha, play this card on them. Attach Stone Facets: Elemental Crystallization to Azhdaha, then create 1 Elemental Die for each Elemental Type your characters have.",
    "imageUrl": "https://img.game8.co/3811362/3dde2d3123c27ae8b6acbc8853f21182.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "mamaloacos_frigid_rain",
    "name": "Mamaloaco's Frigid Rain",
    "category": "talent",
    "cost": {
      "anySame": 1
    },
    "isFastAction": false,
    "description": "After your opponent takes DMG from Frozen or Melt: +1 to your next 2 instances of Hydro DMG and Pyro DMG dealt, and Citlali gains 1 Nightsoul point . (Once per round)",
    "imageUrl": "https://img.game8.co/4211169/46bd56d153747f9509192e35c73855a1.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "marcotte_sillage",
    "name": "Marcotte Sillage",
    "category": "talent",
    "cost": {
      "anySame": 1
    },
    "isFastAction": false,
    "description": "The character to which this is attached has their Physical DMG dealt converted to Dendro DMG . After Emilie , who has this card equipped, uses her Normal Attack : Your highest level Lumidouce Case can immediately take action 1 time. (Once per Round)",
    "imageUrl": "https://img.game8.co/4151027/d2b9fbd94e9379a3eb4f0d204b0ab632.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "mirror_cage",
    "name": "Mirror Cage",
    "category": "talent",
    "cost": {
      "anySame": 4
    },
    "isFastAction": false,
    "description": "Combact Action: When your active character is Mirror Maiden , equip this card. After Mirror Maiden equips this card, immediately use Influx Blast once. When your Mirror Maiden, who has this card equipped, creates a Refraction , it will have the following effects: Starting Duration (Round) +1: The character to which this is attached takes +1 Hydro DMG.. (You must have Mirror Maiden in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3620986/1137db7359dce3d2d8b040001032da5e.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "molten_mail",
    "name": "Molten Mail",
    "category": "talent",
    "cost": {
      "anySame": 1
    },
    "isFastAction": false,
    "description": "When played: Apply Pyro to the Emperor of Fire and Iron with this card equipped. After your Shield Status other than Armored Crab Carapace or Shield Combat Status is removed: The Emperor of Fire and Iron with this card equipped gains 2 stacks of Armored Crab Carapace. (Once per Round)",
    "imageUrl": "https://img.game8.co/3871872/77002b2d4d762577e11806f7965f0b98.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "moment_of_waking_and_resolve",
    "name": "Moment of Waking and Resolve",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Freminet*, equip this card. After Freminet equips this card, immediately use Pressurized* Floe once. After your Freminet, who has this card equipped, uses a Skill: Draw 1 card. (Twice per Round)",
    "imageUrl": "https://img.game8.co/3980665/00abf13e399a25a955fab01d44a27e9e.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "mystical_abandon",
    "name": "Mystical Abandon",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action : When your active character is Shenhe , equip this card. After Shenhe equips this card, immediately use Spring Spirit Summoning once. When the Icy Quill created by your Shenhe, who has this card equipped, is triggered by your characters' Normal Attacks , its Usages will not decrease. (Once per Round) (You must have Shenhe in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3705962/1c9fe0c65f84ae2a2d76957e2cf8c20c.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "naganohara_meteor_swarm",
    "name": "Naganohara Meteor Swarm",
    "category": "talent",
    "cost": {
      "anySame": 2
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Yoimiya , equip this card. After Yoimiya equips this card, immediately use Niwabi Fire-Dance once. After your Yoimiya, who has this card equipped, triggers Niwabi Enshou: Deal 1 additional Pyro DMG. (You must have Yoimiya in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3621044/255efbe2c486877d75b993c75b6da21a.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "night_realms_gift_crests_and_troughs",
    "name": "Night Realm's Gift: Crests and Troughs",
    "category": "talent",
    "cost": {
      "anySame": 1
    },
    "isFastAction": false,
    "description": "When Mualani, who has this card equipped, switches to be the Active Character : Trigger the End Phase effect of a random Summon on your side. (Once per Round)",
    "imageUrl": "https://img.game8.co/4080290/0c7d609f877297a715797a6b06224aa0.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "night_realms_gift_heart_of_unity",
    "name": "Night Realm's Gift: Heart of Unity",
    "category": "talent",
    "cost": {
      "anySame": 1
    },
    "isFastAction": false,
    "description": "When Turbo Twirly or Turbo Twirly: Let It Rip is triggered, draw 1 card. (Twice per Round)",
    "imageUrl": "https://img.game8.co/4151025/2b788671f39145d98d0d6e02f138cb8a.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "paid_in_full",
    "name": "Paid in Full",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Fatui Pyro Agent , equip this card. After Fatui Pyro Agent equips this card, immediately use Prowl once. When your Fatui Pyro Agent, who has this card equipped, creates a Stealth , it will have the following effects: Starting Usage(s) +1, the Physical DMG the attached character deals will be converted to Pyro DMG . (You must have Fatui Pyro Agent in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3620985/889a529076f719d84f608a01871d7805.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "pain_for_pain",
    "name": "Pain for Pain",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Can only be played if your active character is Signora: When entering play, generate 3 Elemental Dice of the same Type as Signora. When this character takes at least 3 DMG: Negates 1 DMG, then apply Sheer Cold or Blazing Heat to the opposing active character based on Signora's state. (Once per Round)",
    "imageUrl": "https://img.game8.co/3811365/b271356c51d1c1a49b781bed3bbe2bf8.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "pearl_solidification",
    "name": "Pearl Solidification",
    "category": "talent",
    "cost": {},
    "isFastAction": false,
    "description": "Can only be played if your active character is Millennial Pearl Seahorse: When entering play, Millennial Pearl Seahorse will have Fontemer Pearl with 1 Usage attached to them. If they already Fontemer Pearl attached, add another Usage instead. When the Fontemer Pearl attached to Millennial Pearl Seahorse negates DMG from Summons, change to Usage(s) not being consumed twice per Round.",
    "imageUrl": "https://img.game8.co/3829068/f5d902286028b37c99af7379d8be1220.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "poetics_of_fuubutsu",
    "name": "Poetics of Fuubutsu",
    "category": "talent",
    "cost": {
      "anySame": 1
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Kaedahara Kazuha, equip this card. After Kaedahara Kazuha equips this card, he will immediately use Chihayaburu once. When Kaedahara Kazuha triggers Swirl with this card equipped: For the next 2 instances, your Characters and Summons will deal +1 DMG for the Elemental Type Swirled. (Each Elemental Type is counted independently)",
    "imageUrl": "https://img.game8.co/3730800/915c33c6adf080ee4f98f5a923c91f03.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "pounding_surprise",
    "name": "Pounding Surprise",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Klee, equip this card. After Klee equips this card, immediately use Jumpty Dumpty once. When Klee, who has this card equipped, creates an Explosive Spark , its Usage +1. (You must have Klee in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3631108/52755f3a58693111b23ad19e4d42fee9.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "proliferating_spores",
    "name": "Proliferating Spores",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Jadeplume Terrorshroom , equip this card. After Jadeplume Terrorshroom equips this card, immediately use Volatile Spore Cloud once. Your Jadeplume Terrorshroom, who has this card equipped, can accumulate 1 more stack of Radical Vitality. (You must have Jadeplume Terrorshroom in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3621114/492d5aa04607599ad8c83798c16b24c4.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "prophecy_of_submersion",
    "name": "Prophecy of Submersion",
    "category": "talent",
    "cost": {
      "anySame": 4
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Mona , equip this card. When Mona equips this card, immediately use Stellaris Phantasm once. When your Mona, who has this card equipped, is the active character, the Hydro-Related Reactions you trigger deal +2 additional DMG. (You must have Mona in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3621105/da68e5590e7ecad0f413d3c50d0b09e4.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "pulsating_witch",
    "name": "Pulsating Witch",
    "category": "talent",
    "cost": {
      "anySame": 1
    },
    "isFastAction": false,
    "description": "After you switch to Lisa, who has this card equipped: Attach Conductive to the opposing active character. (Once per Round)",
    "imageUrl": "https://img.game8.co/3749236/660c48ea9d3d0d5cb55617bbd9858c81.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "rending_vortex",
    "name": "Rending Vortex",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Dvalin, equip this card. After Dvalin equips this card, immediately use Tempestuous Barrage once. When your Dvalin, who has this card equipped, is on the field, when Total Collapse attached to an opposing active character is removed: Apply Total Collapse to the next opposing standby character. (Once per Round)",
    "imageUrl": "https://img.game8.co/3811367/92755f1c670434add6b39890583e595e.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "requires_appropriate_rest",
    "name": "Requires Appropriate Rest",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "When your active character is Sigewinne , equip this card. After Sigewinne equips this card, immediately use Rebound Hydrotherapy once. After your Sigewinne, who has this card equipped, uses Rebound Hydrotherapy: Your next 2 instances of Elemental Skill or Summon DMG deal +1 DMG.",
    "imageUrl": "https://img.game8.co/4062897/635db3b46e86d6b2e49367101b3752be.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "right_of_final_interpretation",
    "name": "Right of Final Interpretation",
    "category": "talent",
    "cost": {
      "anySame": 1
    },
    "isFastAction": false,
    "description": "Combat Action: When Yanfei is your active character, equip this card. After Yanfei equips this card, she will immediately use Seal of Approval once. When Yanfei uses a Charged Attack with this card equpped: Deal +1 DMG to enemies with 6 or less HP.",
    "imageUrl": "https://img.game8.co/3730781/700997fcabdb63af3b06ad5067f42c66.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "rimeflow_rapier",
    "name": "Rimeflow Rapier",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: Equip this card when your active character is Frost Operative . After equipping this card, immediately use Frosty Interjection once. After triggering Blood-Bonded Shadow: Cases the Bond of Life stacks the opponent's active character has to double.",
    "imageUrl": "https://img.game8.co/3937782/c52fc33913a4a248657823de0f735d0e.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "rite_of_resurrection",
    "name": "Rite of Resurrection",
    "category": "talent",
    "cost": {
      "anySame": 5
    },
    "isFastAction": false,
    "description": "Combat action: When your active character is Qiqi, equip this card. After Qiqi equips this card, immediately use Adeptus ArtL Preserver of Fortune once. After your Qiqi, who has this card equipped, uses Adeptus Art: Preserver of Fortune, she revives all your fallen characters and heals them for 2 HP. (Can happen 2 times per match)",
    "imageUrl": "https://img.game8.co/3749238/42c987bf6d56674ccc6bdbeae8bcf627.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "rockin_in_a_flaming_world",
    "name": "Rockin' in a Flaming World",
    "category": "talent",
    "cost": {
      "anySame": 1
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Xinyan, equip this card. After Xinyan equips this card, immediately use Dance on Fire. When Xinyan, who has this card equipped, uses a Skill: If you have no more than 1 card in your Hand, deal +2 DMG. (Once per Round)",
    "imageUrl": "https://img.game8.co/3897341/0d541f1d21403ab6b58b66a192d54310.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 2,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "rushing_hound_swift_as_the_wind",
    "name": "Rushing Hound: Swift as the Wind",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Gorou, equip this card. After Gorou equips this card, immediately use Inuzaka All-Round Defense once. When your Gorou, who has this card equipped, is on the field, and after any of your characters deals 2 Geo DMG : If General's War Banner is in play, draw 1 card. (Once per Round)",
    "imageUrl": "https://img.game8.co/3811363/c0d83713bcdf2e57c3f2b46d882368fe.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "sanguine_rouge",
    "name": "Sanguine Rouge",
    "category": "talent",
    "cost": {
      "anySame": 2
    },
    "isFastAction": false,
    "description": "Combat Action : When your active character is Hu Tao , equip this card. After Hu Tao equips this card, immediately use Guide to Afterlife once. When your Hu Tao, who has this card equipped, has no more than 6 HP, Pyro DMG dealt +1. (You must have Hu Tao in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3705988/7d8addf3399a0f5a12f4097dd97b3020.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "scorpocalypse",
    "name": "Scorpocalypse",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Eremite Scorching Loremaster, equip this card. After Eremite Scorching Loremaster equips this card, immediately use Spirit of Omen's Awakening: Pyro Scorpion once. Spirit of Omen: Pyro Scorpion created by Eremite Scorching Loremaster with this card equipped will deal +1 DMG in Rounds when Eremite Scorching Loremaster has used a Normal Attack or Elemental Skill. Spirit of Omen: Pyro Scorpion's DMG reduction effect can now be triggered twice per Round.",
    "imageUrl": "https://img.game8.co/3811368/b6b70d76f2b6606fecb2db5547c97968.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "shaken_not_purred",
    "name": "Shaken, Not Purred",
    "category": "talent",
    "cost": {
      "anySame": 4
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Diona , equip this card. After Diona equips this card, immediately use Icy Paws once. When your Diona, who has this card equipped, creates a Cat-Claw Shield , its Shield points +1. (You must have Diona in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3621017/715935eba4477d7216087073a7e425ef.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "sin_of_pride",
    "name": "Sin of Pride",
    "category": "talent",
    "cost": {
      "anySame": 4
    },
    "isFastAction": false,
    "description": "Combat Action : When Kujou Sara is active and has this card equipped, all allied Electro characters with Crowfeather Cover will deal +1 additional Elemental Skill and Elemental Burst DMG. (You must have Kujou Sara in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3652061/f85769c8315028c52534c712c9bcaa4f.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "skiving_new_and_improved",
    "name": "Skiving: New and Improved",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Sayu, equip this card. When Sayu equips this card, immediately use Yoohoo ArtL Fuuin Dash once. When Sayu who has this equipped is the active character, draw 2 cards when you trigger a Swirl reaction. (Once per Round).",
    "imageUrl": "https://img.game8.co/3829067/75b0ff21df03124e6d7b4de089082300.png/show",
    "effect": {
      "type": "draw",
      "count": 2
    }
  },
  {
    "id": "spirit_serpents_swirl",
    "name": "Spirit Serpent's Swirl",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "When your active character is Eremite Floral Ring-Dancer, equip this card. After Eremite Floral Ring-Dancer equips this card, immediately use Spiraling Whirl once. When your Eremite Floral Ring-Dancer, who has this card equipped, is on the field, when you switch your active character to one with Spirit of Omen: Dendro Spirit-Serpent equipped: Deal 1 Dendro DMG. (Once per Round)",
    "imageUrl": "https://img.game8.co/4062902/1bedae8db1dfe4e41c159c5092fac260.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "stalwart_and_true",
    "name": "Stalwart and True",
    "category": "talent",
    "cost": {
      "anySame": 4
    },
    "isFastAction": false,
    "description": "Combat action: When your active character is Dehya, equip this card. After Dehya equips this card, immediately use Molten Inferno once. End Phase : If your Dehya, who has this card equipped, has no more than 6 HP, heal that character for 2 HP.",
    "imageUrl": "https://img.game8.co/3769101/3353330b332992c20d2152a8d926b771.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "steady_breathing",
    "name": "Steady Breathing",
    "category": "talent",
    "cost": {
      "anySame": 4
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Chongyun , equip this card. After Chongyun equips this card, immediately use Chongua's Layered Frost once. When your Chongyun, who has this card equipped, creates a Chongua Frost Field , it will have the following effects: Starting Duration (Rounds) +1 , will cause your Sword, Claymore, and Polearm-wielding characters' Normal Attacks to deal +1 DMG. (You must have Chongyun in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3620981/65848705a460d955a3147f70434d30ed.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "stellar_predator",
    "name": "Stellar Predator",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Fischl, equip this card. After Fischl equips this card, immediately use Nightrider once. When your Fischl, who has this card equipped, creates an Oz , and after Fischl uses a Normal Attack: Deal 2 Electro DMG . (Consumes Usage(s)) (You must have Fischl in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3620984/1783d62361d4a3b51d309375e5eaa5e8.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "sternfrost_prism",
    "name": "Sternfrost Prism",
    "category": "talent",
    "cost": {},
    "isFastAction": false,
    "description": "Can only be played if your active character is Cryo Hypostasis: Attach Cryocrystal Core to them. After Cryo Hypostasis, who has this card equipped, triggers Cryocrystal Core: Attach Sheer Cold to the opposing active character.",
    "imageUrl": "https://img.game8.co/3829061/a225d3f5576030141bc2e35a300974bd.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "stonehide_reforged",
    "name": "Stonehide Reforged",
    "category": "talent",
    "cost": {
      "anySame": 4
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Stonehide Lawachurl , equip this card. After Stonehide Lawachurl equips this card, immediately use Upa Shato once. When your Stonehide Lawachurl, who has this card equipped, defeats an opposing character: Stonehide Lawachurl will re-attach Stonehide and Stone Force . (You must have Stonehide Lawachurl in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3621110/e9b6fca13ba91b4893a9d8975426d31a.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "strategic_reserve",
    "name": "Strategic Reserve",
    "category": "talent",
    "cost": {
      "anySame": 4
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Ningguang , equip this card. After Ningguang equips this card, immediately use Jade Screen once. When you Ningguang, who has this card equipped, is on the field Jade Screen will case you to deal +1 Geo DMG. (You must have Ningguang in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3621111/95f63932abcc4d26a0903953782e8d4b.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "streaming_surge",
    "name": "Streaming Surge",
    "category": "talent",
    "cost": {
      "anySame": 4
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Rhodeia of Loch , equip this card. After Rhodeia of Loch equips this card, immediately use Tide and Torrent once. When your Rhodeia of Loch, who has this card equipped, uses Tide and Torrent, all of your Summon(s) gain +1 Usage(s). (You must have Rhodeia of Loch in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3621107/7928b61b612f15e5c15102b898022a37.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "structuration",
    "name": "Structuration",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Alhaitham, equip this card. After Alhaitham equips this card, immediately use Particular Field: Fetters of Phenomena once. When your Alhaitham, who has this card equipped, uses Particular Field: Fetters of Phenomena , if you expended at least 1 Duration (Rounds) of Chisel-Light Mirror, attach Chisel-Light Mirror with 3 Duration (Rounds) and draw 1 card.",
    "imageUrl": "https://img.game8.co/3811361/47eefc5848fc370bef56253964f89c8b.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "surging_undercurrent",
    "name": "Surging Undercurrent",
    "category": "talent",
    "cost": {
      "anySame": 1
    },
    "isFastAction": false,
    "description": "When played: If Abyss Herald: Wicked Torrents , who has this card equipped, has already triggered Watery Rebirth , then create 1 Curse of the Undercurrent on the opposing playing field. When Abyss Herald: Wicked Torrents, who has this card equipped, is defeated or triggers Watery Rebirth: Create 1 Curse of the Undercurrent on the opposing playing field.",
    "imageUrl": "https://img.game8.co/3871937/4d57f53efc15be503505235ef8b02b64.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "tactical_warm_compress_bandaging",
    "name": "Tactical Warm Compress Bandaging",
    "category": "talent",
    "cost": {
      "anySame": 1
    },
    "isFastAction": false,
    "description": "Fast Action : Equip this to your Ifa to heal the character on your team who has taken the most DMG for 1 HP. When your Ifa, who has this card equipped, is on the field and you trigger Anemo-Related Reactions or Electro-Charged, heal the character on your team who has taken the most DMG for 1 HP. (Twice per Round) (You must have Ifa in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/4331692/35b8bdaff86393e7208befc9f90ed276.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "tamakushi_casket",
    "name": "Tamakushi Casket",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action : When your active character is Sangonomiya Kokomi, equip this card. After Sangonomiya Kokomi equips this card, immediately use Nereid's Ascension once. When your Sangonomiya Kokomi, who has this card equipped, uses Nereid's Ascension: If Bake-Kurage is on the field, its Usage(s) will be refreshed. While Ceremonial Garment exists, Bake-Kurage deals +1 DMG. (You must have Sangonomiya Kokomi in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3652072/c8ed14abadff17439689e9c1887759b5.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "tea_parties_bursting_with_color",
    "name": "Tea Parties Bursting With Color",
    "category": "talent",
    "cost": {
      "anySame": 4
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Escoffier, equip this card. After Escoffier equips this card, immediately use Low-Temperature Cooking once. When your other character uses a Normal Attack: Triggers your Cooking Mek: Cold Storage Mode's End Phase effect. (Its Usages will not decrease, once per Round)",
    "imageUrl": "https://img.game8.co/4378323/296be93c8c1ac73e1c82a3dc9bcc56b6.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "teachings_of_the_collective_of_plenty",
    "name": "Teachings of the Collective of Plenty",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action : When your active character is Iansan, equip this card. After Iansan equips this card, immediately use The Three Principles of Power once. When your Iansan, who has this card equipped, creates a Kinetic Energy Scale, its starting Usage(s) +1.",
    "imageUrl": "https://img.game8.co/4283703/0b6be37d44a1f286ff6f6d323e00106a.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "terror_for_the_evildoers",
    "name": "Terror for the Evildoers",
    "category": "talent",
    "cost": {
      "anySame": 1
    },
    "isFastAction": false,
    "description": "Combat Action: When Wriothesley is your active character, equip this card. After Wriothesley equips this card, immediately use Forceful Fists of Frost once. When Wriothesley, who has this card equipped, takes DMG or is healed, accumulate 1 \"Penalty\" point. When Wriothesley, with this card equipped, uses a Skill: If there are 3 \"Penalty\" points, consume 3 points to cause this Skill to deal +1 DMG.",
    "imageUrl": "https://img.game8.co/3897322/64a1a524596c71c4630310f22b6fa22f.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "the_all_devourer",
    "name": "The All-Devourer",
    "category": "talent",
    "cost": {
      "anySame": 1
    },
    "isFastAction": false,
    "description": "Fast Action : Equip this to your Gluttonous Yumkasaur Mountain King . Your opponent draws 1 card, then you steal 1 card from your opponent's Hand with the highest original Elemental Dice Cost. When you play a card whose name was not in the initial deck at the start of the match : Trigger Gluttonous Rex once. (Once per Round)",
    "imageUrl": "https://img.game8.co/4244903/f6941431b32812fafb9bf1c7c586de6c.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "the_art_of_budgeting",
    "name": "The Art of Budgeting",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Kaveh, equip this card. After Kaveh equips this card, immediately use Artistic Ingenuity once. When Kaveh, who has this card equipped, is on the field, and after you trigger Burst Scan's effects: Add 1 copy of the Discarded card into your Hand. If this card is a Location Card, then the next Location Card you play this Round will cost 2 less Elemental Dice. (Once per Round)",
    "imageUrl": "https://img.game8.co/3897326/c4837a46b34e9f71a05771626992aa14.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "the_overflow",
    "name": "The Overflow",
    "category": "talent",
    "cost": {
      "anySame": 4
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Candace, equip this card. After Candace equips this card, she will immediately use Sacred Rite: Wagtail's Tide once. When this card is equipped by Candace, her Prayer of the Crimson Crown has the following extra effect: After your character uses a Normal Attack: Deal 1 Hydro DMG . (Once per Round)",
    "imageUrl": "https://img.game8.co/3730782/a588ee987c38da2c78c4d9e58535730f.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "the_scent_remained",
    "name": "The Scent Remained",
    "category": "talent",
    "cost": {
      "anySame": 4
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Xingqiu , equip this card. After Xingqiu equips this card, immediately use Fatal Rainscreen once. When your Xingqiu, who has this equipped, creates a Rain Sword , its starting **Usage(s) +1. (You must have Xingqiu in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3620972/c26ffa6300318889e55be269e752eb63.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "the_seed_of_stored_knowledge",
    "name": "The Seed of Stored Knowledge",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action : When your active character is Nahida , equip this card. After Nahida equips this card, immediately use Illusory Heart once. When your Nahida, who has this card equipped, is on the field, the following effects will take place based on your party's Elemental Types: Pyro : When the Shrine of Maya is on the field, opposing characters who trigger the Seed of Skandha due to Elemental Reactions they are affected by will have the Piercing DMG they take from the Seed of Skandha converted to Dendro DMG . Electro : When the Shrine of Maya enters the field, the Seed of Skandha currently present of the opposition will gain 1 Usage(s) . Hydro : After your Nahida, who has this card equipped unleashes Shrine of Maya, Duration (Rounds) +1. (You must have Nahida in your deck to add this deck to your deck.)\"",
    "imageUrl": "https://img.game8.co/3705969/0898c76e9deed388786e4e47f1db52d7.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "the_shrines_sacred_shade",
    "name": "The Shrine's Sacred Shade",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action : When your active character is Yae Miko , equip this card. After Yae Miko equips this card, immediately use Great Secret Art: Tenko Kenshin once. After your Yae Miko, who has this card equipped, destroys a Sesshou Sakura through Great Secret Art: Tenko Kenshin , the next use of Yakan Evocation: Sesshou Sakura this Round will cost 2 less Elemental Dice. (You must have Yae Miko in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3705746/178253475b78dc9b578f0ae9e0f67de6.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "the_starry_skies_their_flowers_rain",
    "name": "The Starry Skies Their Flowers Rain",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action : When your active character is Nilou , equip this card. After Nilou equips this card, immediately use Dance of Haftkarsvar . When there is Nilou on the field who has this card equipped, the damage dealt by your Bountiful Cores is increased by 1.",
    "imageUrl": "https://img.game8.co/3790427/19ad69bbb76e4400504fcb6f5df615d4.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "the_wondrous_path_of_truth",
    "name": "The Wondrous Path of Truth",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "When your active character is Faruzan , equip this card. After Faruzan equips this card, immediately use The Wind's Secret Ways once. When the Dazzling Polyhedron created by Faruzan who has this card equipped enters play and when the Action Phase begins: Create 1 Anemo Die .",
    "imageUrl": "https://img.game8.co/3871874/0e37d3676285806a9b2e28fc887f5c6a.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "they_call_her_cloud_retainer",
    "name": "They Call Her Cloud Retainer",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action : When your active character is Xianyun , equip this card. After Xianyun equips this card, immediately use White Clouds at Dawn once. When you switch characters, this card gains 1 Storm Pinion stack. (Max 2 stacks gained per Round) When your Xianyun, who has this card equipped, uses Word of Wind and Flower , consume all Storm Pinion stacks. Each consumed stack increases DMG dealt by 1.",
    "imageUrl": "https://img.game8.co/3980664/239dcf2bdb2639c55d448c6268d3aa43.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "thundering_penance",
    "name": "Thundering Penance",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Keqing , equip this card. After Keqing equips in this card, immediately use Stellar Restoration once. When your Keqing, who has this card, equipped, creates an Electro Elemental Infusion , it will have the following effects: Starting Duration (Rounds) +1, Electro DMG dealth by the attached character +1. (You must have Keqing in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3621106/06cb8accfdca8222d3434b87f33e5044.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "to_ward_weakness",
    "name": "To Ward Weakness",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "When your active character is Kuki Shinobu, equip this card. After Kuki Shinobu equips this card, immediately use Gyoei Narukami Kariyama Rite once. When Kuki Shinobu, who has this card equipped, is defeated, she will not be defeated but will instead heal herself to 1 HP. (Once per Round) If Kuki Shinobu , who has this card equipped, does not have more than 5 HP, deal +1 DMG.",
    "imageUrl": "https://img.game8.co/3871877/16bce6de1925feea7128d71d49dab5d1.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "transcendent_automaton",
    "name": "Transcendent Automaton",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Maguu Kenki, equip this card. After Maguu Kenki equips this card, immediately use Blustering Blade once. After your Maguu Kenki, who has this card equipped, uses Blustering Blade , you will switch to your next character. You will switch to your previous character when your Maguu Kenki, who has this card equipped, uses Frosty Assault**. (You must have Maguu Kenki in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3621104/15b8788e08b6e6ed8b10ebdd34c2da03.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "turn_control",
    "name": "Turn Control",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Yelan, equip this card. After Yelan equips this card, immediately use Lingering Lifeline once. Roll Phase: If Yelan, who has this card equipped, is on the field, 1 Elemental Dice will be rolled as Omni Element for each Elemental Type in your party. (Max 3) Lingering Lifeline: Deals 3 Hydro DMG . This character gains 2 Breakthrough stacks.",
    "imageUrl": "https://img.game8.co/3811364/fcee9ee42e296e445521be224dcdf783.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "undisclosed_distribution_channels",
    "name": "Undisclosed Distribution Channels",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Navia, equip this card. Afterwards, immediately use Ceremonial Crystalshot once. While this card is equipped, and Navia uses a Skill: Draw 2 Crystal Shrapnel cards (Once per Round).",
    "imageUrl": "https://img.game8.co/3937776/a41a3a172ca4ba2db3bae07fefc12f6a.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "undivided_heart",
    "name": "Undivided Heart",
    "category": "talent",
    "cost": {
      "anySame": 5
    },
    "isFastAction": false,
    "description": "Combat Action: When your active character is Ganyu , equip this card. After Ganyu equips this card, immediately use Frostflake Arrow once. When your Ganyu, who has this card equipped, uses Frostflake Arrow: it now deals 3 Piercing DMG to all opposing characters on standby instead. (You must have Ganyu in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3621103/b1768d0bf9ad6e48fea5a4e74346c30e.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "undying_fury",
    "name": "Undying Fury",
    "category": "talent",
    "cost": {
      "anySame": 1
    },
    "isFastAction": false,
    "description": "Fast Action : Equip this to your Lord of Eroded Primal Fire. When your opponent plays a card whose name was not in the initial deck at the start of this match: The character to which this is attached gains 1 Energy and +1 to the next instance of DMG. (Once per Round)",
    "imageUrl": "https://img.game8.co/4283708/f44704a9f3e2b3b47601328e1862a597.png/show",
    "effect": {
      "type": "energyGain",
      "amount": 1,
      "target": "active"
    }
  },
  {
    "id": "vanguards_coordinated_tactics",
    "name": "Vanguard's Coordinated Tactics",
    "category": "talent",
    "cost": {
      "anySame": 2
    },
    "isFastAction": false,
    "description": "You can only play this card if your party consists of only Pyro and Electro characters: Equip this card to Chevreuse. After opposing characters take Overloaded reaction DMG: Your next 2 instances of *Pyro DMG or Electro DMG* dealt +1 (including reactions dealt through Swirl).",
    "imageUrl": "https://img.game8.co/3937771/8eed3c680ca460c136439a460768f9b7.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "wellspring_of_war_lust",
    "name": "Wellspring of War-Lust",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action : When your active character is Eula, equip this card. After Eula equips this card, immediately use Glacial Illumination once. When your Eula, who has this card equipped, uses Icetide Vortex , this will generate 1 more Zeal for Lightfall Sword. (You must have Eula in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3652054/270c11b1fb891dbecf5463f48b1c87fe.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "wishes_unnumbered",
    "name": "Wishes Unnumbered",
    "category": "talent",
    "cost": {
      "anySame": 4
    },
    "isFastAction": false,
    "description": "Combat Action : When your active character is Raiden Shogun , equip this card. After Raiden Shogun equips this card, immediately use Secret Art: Musou Shinsetsu once. When your Raiden Shogun, who has this card equipped, uses Secret Art: Musou Shinsetsu , it will deal +1 additional DMG for every point of Resolve consumed. (You must have Raiden Shogun in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3706007/758919e96ba572a3ae22057f0d2c2d0f.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "your_echo_i_meet_in_dreams",
    "name": "Your Echo I Meet in Dreams",
    "category": "talent",
    "cost": {
      "anySame": 3
    },
    "isFastAction": false,
    "description": "Combat Action : When your active character is Yumemizuki Mizuki, equip this card. After Yumemizuki Mizuki equips this card, immediately use Aisa Utamakura Pilgrimage once. If Yumemizuki Mizuki is the active character, you deal +1 Cryo DMG, Hydro DMG, Pyro DMG, and Electro DMG. (Includes DMG from Swirl Reactions of any element triggered by your characters. Twice per Round.)",
    "imageUrl": "https://img.game8.co/4283707/ecbf880b1f3f80b81441ffc0b5843e13.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "iktomisaurus",
    "name": "Iktomisaurus",
    "category": "weapon",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "Technique: Spiritual Support Usage(s): 2 (A character can only equip 1 Technique at a time) Spiritual Support Choose 1 Location, 1 Item, or Food Card to add to your Hand, and heal the character to which this is attached for 1 HP.",
    "imageUrl": "https://img.game8.co/4062901/86c8a6786d2c1c4a0a7e4aa444e731fb.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "koholasaurus",
    "name": "Koholasaurus",
    "category": "weapon",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "Technique: Spiritway Usage(s): 2 (A character can only equip 1 Technique at a time) Spiritway Select 1 Summon on your side and immediately trigger its End Phase 1 effect. (Can only use once per Round)",
    "imageUrl": "https://img.game8.co/3980680/6cac5f79caaf1f4b61ca15b74e019de0.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "qucusaurus",
    "name": "Qucusaurus",
    "category": "weapon",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "TBD",
    "imageUrl": "https://img.game8.co/4080297/5c16752d8eb4534bc12d69d0ea421799.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "rawr_rawr",
    "name": "Rawr! Rawr!",
    "category": "weapon",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "Dice 2 Matching (eval at /var/lib/app/app/models/saola/condition/base/if_eval.rb:24):1: syntax error, unexpected end-of-input, expecting ')' ...ewer Elemental Dice.).present?) ... ^ (eval at /var/lib/app/app/models/saola/condition/base/if_eval.rb:24):1: syntax error, unexpected end-of-input, expecting ')' ... fewer Elemental Dice.).blank?) ... ^",
    "imageUrl": "https://img.game8.co/4211172/0c1378de81e8b22687825bdef78c625c.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "tatankasaurus",
    "name": "Tatankasaurus",
    "category": "weapon",
    "cost": {
      "unaligned": 4
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "Technique : Spirited State Usage(s): 2 (A character can only equip 1 Technique at a time) Spirited State The character to which this is attached performs Prepare Skill for 2 Normal Attacks.",
    "imageUrl": "https://img.game8.co/4172441/efce7f4c3f572d1b7b37001d7b52e4be.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "tepetlisaurus",
    "name": "Tepetlisaurus",
    "category": "weapon",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "Technique: Burrowing Assault Usage(s): 2 (A character can only equip 1 Technique at a time) Burrowing Assault Draw 2 cards. Then, if there any cards in your Hand whose names are not in the initial deck at the start of the match, gain 2 Shield points to protect the attached character.",
    "imageUrl": "https://img.game8.co/4062882/93caf80f44f281cedcbce69d084745a7.png/show",
    "effect": {
      "type": "draw",
      "count": 2
    }
  },
  {
    "id": "waverider",
    "name": "Waverider",
    "category": "weapon",
    "cost": {
      "anySame": 5
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When played: Grants the character to which this is attached 2 Shield points . When the character to which this is attached is switched out: This card gains Usage(s) +1 . Technique: Waverider: Swiftstrike Cannon Usage(s): 2 Deals 2 Physical DMG.",
    "imageUrl": "https://img.game8.co/4151029/774402cb87ba650a55815f6daac6c554.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "xenochromatic_hunters_ray",
    "name": "Xenochromatic Hunter's Ray",
    "category": "weapon",
    "cost": {},
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "Technique: Fontemer Water Blades Usage(s): 2 (A character can only equip 1 Technique at a time) Fontemer Water Blades Deals 2 Physical DMG .",
    "imageUrl": "https://img.game8.co/3980675/6411e9833acc9e84898654051003eb46.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "yumkasaurus",
    "name": "Yumkasaurus",
    "category": "weapon",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "Technique: Artful Grapple Usage(s): 2 (A character can only equip 1 Technique at a time) Artful Grapple Deals 1 Physical DMG , steals 1 card from opponent's Hand with the highest original Elemental Dice Cost. If your Hand has no more than 2 cards, this Technique costs 1 less Elemental Die.",
    "imageUrl": "https://img.game8.co/3980674/6d98d78b4a299f2f98fb4bb5a86b641d.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "a_thousand_floating_dreams",
    "name": "A Thousand Floating Dreams",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "The character deals +1 DMG . When your character triggers an Elemental Reaction : Deal +1 DMG. (Twice per Round) ( Only Catalyst Characters can equip this . A character can equip a maximum of 1 Weapon)",
    "imageUrl": "https://img.game8.co/3705951/7f19b2521605c6e8e14f3f2a5222492a.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "catalyst"
    }
  },
  {
    "id": "amos_bow",
    "name": "Amos' Bow",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "The character deals +1 DMG . When the character uses a Skill that costs at least a total of 5 Elemental Dice and Energy , +2 additional DMG. (Once per Round) ( Only Bow Characters can equip this . A character can equip a maximum of 1 Weapon)",
    "imageUrl": "https://img.game8.co/3706009/5233931765f3a9057d8b5b4a53d571ad.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "bow"
    }
  },
  {
    "id": "aqua_simulacra",
    "name": "Aqua Simulacra",
    "category": "weapon",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When the character to which this is attached has at least 11 HP: DMG +2. When played: The character to which this is attached gains 1 Max HP. (Only Bow characters can equip this. A character can equip a maximum of 1 Weapon)",
    "imageUrl": "https://img.game8.co/4283706/610bf7c5263a7d7722f4a7a7eb5f0647.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "bow"
    }
  },
  {
    "id": "aquila_favonia",
    "name": "Aquila Favonia",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "This character deals +1 DMG. After the opposing character uses a Skill : If the character with this attached is the active character, heal this character for 1 HP. (Max twice per Round). ( Only Sword Characters can equip this. A character can equip a maximum of 1 Weapon)",
    "imageUrl": "https://img.game8.co/3621026/9d317c016ca791265152ee5ebe4e1532.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "beacon_of_the_reed_sea",
    "name": "Beacon of the Reed Sea",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "The character deals +1 DMG. After the character uses an Elemental Skill: +1 additional DMG dealt by character this Round the next time they deal DMG. (Once per Round) After this character takes DMG: +1 additional DMG dealt by character this Round the next time they deal DMG. (Once per Round)",
    "imageUrl": "https://img.game8.co/3809966/e3de490dc1749e524979fb84c883a98c.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "cashflow_supervision",
    "name": "Cashflow Supervision",
    "category": "weapon",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "After this character takes DMG or is healed: This character's next Normal Attack this Round costs 1 less Unaligned Element and deals +1 DMG. (Max 2 times per Round)",
    "imageUrl": "https://img.game8.co/3897325/c9fd503d24cd53c0df46a4f7977f7ebf.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "elegy_for_the_end",
    "name": "Elegy for the End",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "The character deals +1 DMG. After the character uses an Elemental Burst : Create Millennial Movement: Farewell Song . (Your character deals +1 DMG, Duration (Rounds) : 2) ( Only Bow Characters can equip this . A character can equip a maximum of 1 Weapon)",
    "imageUrl": "https://img.game8.co/3705984/719f732b110ae6c8f825a77814076a80.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "bow"
    }
  },
  {
    "id": "end_of_the_line",
    "name": "End of the Line",
    "category": "weapon",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "After you play an Action Card and no cards of the same name were in your initial deck: This card gains 1 Catch point. (Max 2 stacks, up to 2 stacks gained per Round) When a character uses a Skill: If there are Catch points already, consume all points for this Skill to deal +1 DMG, then draw 1 card for each point consumed.",
    "imageUrl": "https://img.game8.co/3897335/181ebf881671ae96758f376509e82ab4.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "engulfing_lightning",
    "name": "Engulfing Lightning",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "description": "The character deals +1 DMG . Triggers automatically once per Round : If the character to which this is attached does not have Energy , they will gain 1 Energy . ( Only Polearm Characters can equip this. A character can equip a maximum of 1 Weapon)",
    "imageUrl": "https://img.game8.co/3705981/369a3aae702e2bc93cab6a57a5eac33c.png/show",
    "effect": {
      "type": "energyGain",
      "amount": 1,
      "target": "active"
    }
  },
  {
    "id": "everlasting_moonglow",
    "name": "Everlasting Moonglow",
    "category": "weapon",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When the character to which this is attached has at least 11 HP: DMG +2. When played: The character to which this is attached gains 1 Max HP.",
    "imageUrl": "https://img.game8.co/4331686/6de2dc64aeac95252ef5a4abf8e4290a.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "favonius_sword",
    "name": "Favonius Sword",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "The character deals +1 DMG. After the character uses an Elemental Skill: The character gains 1 additional Energy . (Once per Round) (Only Sword Characters can equip this. A character can equip a maximum of 1 Weapon)",
    "imageUrl": "https://img.game8.co/3672689/5af9d09b2eb15f7b33584b4a794846ab.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "flame_forged_insight",
    "name": "Flame-Forged Insight",
    "category": "weapon",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "The character deals +2 DMG with their Elemental Burst. When you trigger an Elemental Reaction: Gain 1 stack of Mind in Bloom. When Mind in Bloom is at 2 or more stacks, consume 2 stacks of Mind in Bloom to grant the attached character 1 Energy.",
    "imageUrl": "https://img.game8.co/4388039/a396d339c63364b78ee8080ffd18bef2.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "flowing_purity",
    "name": "Flowing Purity",
    "category": "weapon",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "When played and when the Round ends: The character gains 1 Bond of Life stack. Before both sides choose their actions: If the attached character does not have Bond of Life attached, then generate 1 random basic Elemental Die, and character will deal +1 DMG the next time they deal DMG. (Once per Round)",
    "imageUrl": "https://img.game8.co/4062891/889932c19fd07983299515f9014ae310.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "forest_of_regalia",
    "name": "Forest of Regalia",
    "category": "weapon",
    "cost": {
      "unaligned": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "The character deals +1 DMG. When played: When the character to which this is attached next uses a Normal Attack during this Round: Create 2 Elemental Dice of this character's Elemental Type.",
    "imageUrl": "https://img.game8.co/3897337/d813cff80c737ffcabf84ca4a10b8df7.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "fruit_of_fulfillment",
    "name": "Fruit of Fulfillment",
    "category": "weapon",
    "cost": {
      "unaligned": 3
    },
    "isFastAction": true,
    "description": "Character deals +1 DMG. When played: Draw 2 cards. (Can only be equipped by Catalyst characters . Characters can equip at most 1 Weapon**.)",
    "imageUrl": "https://img.game8.co/3730793/ec228dc104c2101245d8c3e92c223987.png/show",
    "effect": {
      "type": "draw",
      "count": 2
    }
  },
  {
    "id": "kings_squire",
    "name": "King's Squire",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "Character deals +1 DMG . When played: The character to which this is attached will spend 2 less Elemental Dice next time they use an Elemental Skill or equip a Talent Card. (Only Bow characters can equip this. A character can equip a maximum of 1 Weapon.)",
    "imageUrl": "https://img.game8.co/3749239/61ca8765947a4bcb1ec10bfdafbcd64f.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "bow"
    }
  },
  {
    "id": "light_of_foliar_incision",
    "name": "Light of Foliar Incision",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "The character deals +1 DMG. After the character uses a Normal Attack: Create 1 random Elemental Die. (Can be triggered up to twice per Round)",
    "imageUrl": "https://img.game8.co/3811590/7780e028f55552009a5cf9f2e1925066.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "lithic_spear",
    "name": "Lithic Spear",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "description": "This character deals +1 DMG. When played: For each party member from Liyue, grant 1 Shield point to the character to which this is attached. (Max 3 points) ( Only Polearm Characters can equip this. A character can equip a maximum of 1 Weapon). Now even defeated characters will be included in the calculations.",
    "imageUrl": "https://img.game8.co/3621089/4976ebab69dedd30f9e9fa9de2dacdb0.png/show",
    "effect": {
      "type": "shield",
      "amount": 1
    }
  },
  {
    "id": "lost_prayer_to_the_sacred_winds",
    "name": "Lost Prayer to the Sacred Winds",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "For each point of \"Bonus DMG\" this card has, character deals +1 DMG. End Phase: This card gains 1 point of \"Bonus DMG.\" (Max 2 points)",
    "imageUrl": "https://img.game8.co/3810041/571dde19ee5688af1596286a2b24de23.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "magic_guide",
    "name": "Magic Guide",
    "category": "weapon",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "The character deals +1 DMG. Only Catalyst Characters can equip this. A character can equip a maximum of 1 Weapon.",
    "imageUrl": "https://img.game8.co/3620636/66eae99d84c845195e0d4ce408e47040.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "catalyst"
    }
  },
  {
    "id": "moonpiercer",
    "name": "Moonpiercer",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "Character deals +1 Damage . When played: The character to which this is attached will spend 2 less Elemental Dice the next time they use an Elemental Skill or equip a Talent card.",
    "imageUrl": "https://img.game8.co/3769097/d7e8edf01dfc5624b01039a0aff2c7fc.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "portable_power_saw",
    "name": "Portable Power Saw",
    "category": "weapon",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "When the character to which this is attached takes DMG: If possible, discard 1 card from your Hand with the highest original Elemental Dice cost to negate 1 DMG, and then gain 1 Stoic's Symbol point. (Once per Round) When the character deals DMG: If there are Stoic's Symbol points already, consume all points and increase DMG dealt this instance by 1, then draw 1 card for each point consumed. (Only Claymore Characters can equip this. A character can equip a maximum of 1 Weapon)",
    "imageUrl": "https://img.game8.co/4062896/b0a321c8f76c3515c12b47ea396eee90.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "primordial_jade_winged_spear",
    "name": "Primordial Jade Winged-Spear",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "The character deals +1 DMG. After this character uses a Skill: Until the end of this Round, +1 additional DMG provided by this card. (Up to +2 DMG total.)",
    "imageUrl": "https://img.game8.co/3809968/69ec212c8f9269b2cbe085ae769b7ab3.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "prospectors_drill",
    "name": "Prospector's Drill",
    "category": "weapon",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "When the character to which this is attached takes DMG: If possible, Discard 1 card from your Hand with the highest original Elemental Dice cost to negate 1 damage, and then gain 1 Solidarity point. (Max twice per Round) When a character uses a Skill: If there are Solidarity points already, consume all points for this Skill to deal +1 DMG, then draw 1 card for each point consumed. (Only Polearm Characters can equip this)",
    "imageUrl": "https://img.game8.co/3937777/2a1dd840c47b9e8ce6f95037b434f0ab.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "raven_bow",
    "name": "Raven Bow",
    "category": "weapon",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "This character deals +1 DMG. ( Only Bow Characters can equip this. A character can equip a maximum of 1 Weapon)",
    "imageUrl": "https://img.game8.co/3621078/3bf4a06a0f069a730e0229d069ee0149.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "bow"
    }
  },
  {
    "id": "rightful_reward",
    "name": "Rightful Reward",
    "category": "weapon",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "Character's Elemental Burst deals +2 DMG. After your active character takes DMG or is healed: Gain 1 \"Principle of Justice\" point. If this card has already accumulated 3 such points, consume 3 points and grant this character 1 Energy .",
    "imageUrl": "https://img.game8.co/3871780/13fcdcd07b1f38d5a2f2455b77f69bf3.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "sacrificial_bow",
    "name": "Sacrificial Bow",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "This character deals +1 DMG. After the character uses an Elemental Skill : Create 1 Elemental Dice of the same Elemental Type as this character. (Once per Round) ( Only Bow Characters can equip this. A character can equip a maximum of 1 Weapon)",
    "imageUrl": "https://img.game8.co/3620987/ecbff48b545a0ffa1904edf2f20c9097.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "bow"
    }
  },
  {
    "id": "sacrificial_fragments",
    "name": "Sacrificial Fragments",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "This character deals +1 DMG. After the character uses an Elemental Skill : Create 1 Elemental Dice of the same Elemental Type as this character. (Once per Round) ( Only Catalyst Characters can equip this. A character can equip a maximum of 1 Weapon)",
    "imageUrl": "https://img.game8.co/3621025/9b0c80612666dbcbeef8f204b5d7ad9a.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "catalyst"
    }
  },
  {
    "id": "sacrificial_greatsword",
    "name": "Sacrificial Greatsword",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "This character deals +1 DMG. After the character uses an Elemental Skill : Create 1 Elemental Dice of the same Elemental Type as this character. (Once per Round) ( Only Claymore Characters can equip this. A character can equip a maximum of 1 Weapon)",
    "imageUrl": "https://img.game8.co/3621090/daa713cbc84d788ef76450a4ccd02be7.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "claymore"
    }
  },
  {
    "id": "sacrificial_sword",
    "name": "Sacrificial Sword",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "This character deals +1 DMG. After the character uses an Elemental Skill : Create 1 Elemental Dice of the same Elemental Type as this character. (Once per Round) ( Only Sword Characters can equip this. A character can equip a maximum of 1 Weapon)",
    "imageUrl": "https://img.game8.co/3620982/d19f86d0a435808f58e2726864cf00d6.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "sapwood_blade",
    "name": "Sapwood Blade",
    "category": "weapon",
    "cost": {
      "unaligned": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "The character deals +1 DMG. When entering play: When the character to which this is attached next uses a Normal Attack during this round, create 2 Elemental Dice of this character's Elemental Type.",
    "imageUrl": "https://img.game8.co/3829085/debdce419db2ca5e1548315e08c532f7.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "skyward_atlas",
    "name": "Skyward Atlas",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "This character deals +1 DMG. Once per Round : This character's Normal Attacks deal +1 additional DMG. ( Only Catalyst Characters can equip this. A character can equip a maximum of 1 Weapon)",
    "imageUrl": "https://img.game8.co/3620988/d70c7b43ffce764b6207db2bfcd722ef.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "catalyst"
    }
  },
  {
    "id": "skyward_blade",
    "name": "Skyward Blade",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "The character deals +1 DMG . Once per Round : This character's Normal Attacks deal +1 additional DMG. ( Only Sword Characters can equip this. A character can equip a maximum of 1 Weapon)",
    "imageUrl": "https://img.game8.co/3705997/070b87689f4f2c90f421471aa4c61e4b.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "skyward_harp",
    "name": "Skyward Harp",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "This character deals +1 DMG. Once per Round : This character's Normal Attacks deal +1 additional DMG. ( Only Bow Characters can equip this. A character can equip a maximum of 1 Weapon)",
    "imageUrl": "https://img.game8.co/3620980/08d9cf0bcac5428cb30ba36465b12cd7.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "bow"
    }
  },
  {
    "id": "skyward_pride",
    "name": "Skyward Pride",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "The character deals +1 DMG . Once per Round : This character's Normal Attacks deal +1 additional DMG. ( Only Claymore Characters can equip this . A character can equip a maximum of 1 Weapon)",
    "imageUrl": "https://img.game8.co/3705999/9aa97491c42e5be0a0c3e41856717a89.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "claymore"
    }
  },
  {
    "id": "skyward_spine",
    "name": "Skyward Spine",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "This character deals +1 DMG. Once per Round : This character's Normal Attacks deal +1 additional DMG. ( Only Polearm Characters can equip this. A character can equip a maximum of 1 Weapon)",
    "imageUrl": "https://img.game8.co/3621083/a63864d05a9bd8860e09318272f391c8.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "polearm"
    }
  },
  {
    "id": "splendor_of_tranquil_waters",
    "name": "Splendor of Tranquil Waters",
    "category": "weapon",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "After your characters take DMG or are healed: This card gains 1 Lakelight point. When this character uses a Normal Attack: If you have already accumulated 12 Lakelight points, consume 12 points, and this Skill costs 2 less Unaligned Element, deals +1 DMG, and heals the equipping character for 1 HP (once per Round).",
    "imageUrl": "https://img.game8.co/3897330/1db925ea4e2dd22bbf84f1849371287f.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "starcallers_watch",
    "name": "Starcaller's Watch",
    "category": "weapon",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "The first time each round you play a card whose name was not in your initial deck: That card costs 1 fewer Elemental Die. The attached character deals +1 DMG the next time they deal DMG. (Can stack up to 2 stacks)",
    "imageUrl": "https://img.game8.co/4388029/82391ac1934de73001f507118a32c987.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "the_bell",
    "name": "The Bell",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "The character deals +1 DMG . After the character uses a skill : Gives 1 Shield point to your active character. (Once per Round, stacks up to 2 points) ( Only Claymore Characters can equip this . A character can equip a maximum of 1 Weapon.)",
    "imageUrl": "https://img.game8.co/3706000/d26433a4293ff314aabad720e512c17d.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "claymore"
    }
  },
  {
    "id": "the_dockhands_assistant",
    "name": "The Dockhand's Assistant",
    "category": "weapon",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "When the character to which this is attached takes DMG : If possible, Discard 1 card from your Hand with the highest original Elemental Dice cost to negate 1 DMG, and then gain 1 Solidarity point. (Once per Round) When character deals DMG : If there are Solidarity points already, consume all points and increase DMG dealt this instance by 1, then draw 1 card for each point consumed.",
    "imageUrl": "https://img.game8.co/4211175/e94ea37cf36edc3bbd7410c13f2d2d25.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "tome_of_the_eternal_flow",
    "name": "Tome of the Eternal Flow",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "The character deals +1 DMG. After this character takes DMG or is healed: If this character has already been damaged or healed 2 times this Round, then this character's next attack this Round deals +2 additional DMG. (Once per Round)",
    "imageUrl": "https://img.game8.co/3853682/49dc11b93a880901734f62120390da22.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "travelers_handy_sword",
    "name": "Traveler's Handy Sword",
    "category": "weapon",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "This character deals +1 DMG. ( Only Sword Characters can equip this. A character can equip a maximum of 1 Weapon)",
    "imageUrl": "https://img.game8.co/3621080/bf393c24d0e9a01c70a0c96bd0725ccb.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "tulaytullahs_remembrance",
    "name": "Tulaytullah's Remembrance",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "The character deals +1 DMG. When the character uses a Charged Attack: Spend 1 less Unaligned Element. (Can be triggered up to twice per Round)",
    "imageUrl": "https://img.game8.co/3809973/ca74f82c5b3a70309b8565f556109f76.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "sword"
    }
  },
  {
    "id": "ultimate_overlords_mega_magic_sword",
    "name": "Ultimate Overlord's Mega Magic Sword",
    "category": "weapon",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "This card will record the number of Action Cards with different names you have played in this match whose names are not in your original deck for said match, with each type granting 1 Support . If this card's Support value is at least 2/4/8. then the character will deal +1/2/3 DMG. (Only Claymore Characters can equip this.)",
    "imageUrl": "https://img.game8.co/3937772/194eceb2e4d80fb3dc35ca00ea73c148.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "claymore"
    }
  },
  {
    "id": "vortex_vanquisher",
    "name": "Vortex Vanquisher",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "The character deals +1 DMG . When your active character is protected by a Shield Character Status or a Shield Combat Status, you deal +1 DMG. After the character uses an Elemental Skill : If you have a Combat Status that grants a Shield on your side, add 1 Shield points to that Combat Status. (Once per Round) ( Only Polearm Characters can equip this. A character can equip a maximum of 1 Weapon)",
    "imageUrl": "https://img.game8.co/3706011/47cb501e49e4ac55fdfe436b3ea5c9c0.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "polearm"
    }
  },
  {
    "id": "white_iron_greatsword",
    "name": "White Iron Greatsword",
    "category": "weapon",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "This character deals +1 DMG. ( Only Claymore Characters can equip this. A character can equip a maximum of 1 Weapon)",
    "imageUrl": "https://img.game8.co/3621019/48434e9456e9ffb458bba8bcf30d82bf.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "claymore"
    }
  },
  {
    "id": "white_tassel",
    "name": "White Tassel",
    "category": "weapon",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "This character deals +1 DMG. ( Only Polearm Characters can equip this. A character can equip a maximum of 1 Weapon)",
    "imageUrl": "https://img.game8.co/3621024/4452ec115f7c9436f9cb5200c28b52cb.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "polearm"
    }
  },
  {
    "id": "wolfs_gravestone",
    "name": "Wolf's Gravestone",
    "category": "weapon",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "This character deals +1 DMG. Deal +2 additional DMG if the target's remaining HP is equal to or less than 6. ( Only Claymore Characters can equip this. A character can equip a maximum of 1 Weapon)",
    "imageUrl": "https://img.game8.co/3621081/2fe8d5d1dddc5c8ff723fe9764dc432e.png/show",
    "effect": {
      "type": "weaponBonus",
      "damageBonus": 1,
      "weaponType": "claymore"
    }
  },
  {
    "id": "bona_and_cocouik",
    "name": "Bona and Cocouik",
    "category": "support",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "description": "After you use a Technique: Adventure once. (Once per Round)",
    "imageUrl": "https://img.game8.co/4388030/6a11d4f66b80def4a0eaab6b0cf3a5f5.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "chang_the_ninth",
    "name": "Chang the Ninth",
    "category": "support",
    "cost": {},
    "isFastAction": true,
    "description": "When either side uses a Skill: If Physical DMG or Piercing DMG was dealt, or an Elemental Reaction was triggered, this card gains 1 Inspiration . When this card gains 3 Inspiration , discard this card, then draw 2 cards.",
    "imageUrl": "https://img.game8.co/3621097/f8256135372d0eeb48f62a39477c1dcd.png/show",
    "effect": {
      "type": "draw",
      "count": 2
    }
  },
  {
    "id": "chef_mao",
    "name": "Chef Mao",
    "category": "support",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "After playing a Food Event Card: Create 1 random Elemental Die. (Once per Round)",
    "imageUrl": "https://img.game8.co/3621207/efde019aaa6de10a46a32e7ec653f5cc.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "dunyarzad",
    "name": "Dunyarzad",
    "category": "support",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "When playing a Companion Support Card: Spend 1 less Elemental Die. (Once per Round)",
    "imageUrl": "https://img.game8.co/3705955/4c0939f445af957ebf2de9194834c313.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "ellin",
    "name": "Ellin",
    "category": "support",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "When you use a Skill that has already been used in this Round: Spend 1 less Elemental Die. (Once per Round)",
    "imageUrl": "https://img.game8.co/3621101/4c900f4e51ec481b0dbe491016b142af.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "forest_blessing",
    "name": "Forest Blessing",
    "category": "support",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "description": "When played and after your character triggers an Elemental Reaction : Randomly create 1 Origami Flying Squirrel , Pop-Up Paper Frog , or Origami Hamster and add it to your Hand.",
    "imageUrl": "https://img.game8.co/4244901/f7cf5d2044343d07e3fb902077578226.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "gift_of_the_goddess_of_prophecy",
    "name": "Gift of the Goddess of Prophecy",
    "category": "support",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "description": "When played : Create 2 Toy Guard and add them to your Hand, then create another 2 Toy Guard and randomly place them into your deck. After you play Simulanka Summon , add 1 to its number of effects. Usage(s): 2",
    "imageUrl": "https://img.game8.co/4244897/bf549d286311b8130cc87c577ae12e20.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "hanachirusato",
    "name": "Hanachirusato",
    "category": "support",
    "cost": {},
    "isFastAction": true,
    "description": "When a Summon disappears: This card gains 1 Ritual Progress . (Max 3) When you play a Weapon or Artifact Card: If you already have 3 Cleansing Ritual Progress , discard this card and cause the card you play to cost 2 less Elemental Dice.",
    "imageUrl": "https://img.game8.co/3705959/8ca92e167ec2ddf7bdf9ec5655d7b272.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "iron_tongue_tian",
    "name": "Iron Tongue Tian",
    "category": "support",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "description": "End Phase : One of your characters without maximum energy gains 1 Energy. (Active Character prioritized) Usage (s): 2",
    "imageUrl": "https://img.game8.co/3620634/6ffe27aa78812c56f7dfc1cc5db2747e.png/show",
    "effect": {
      "type": "energyGain",
      "amount": 1,
      "target": "active"
    }
  },
  {
    "id": "jeht",
    "name": "Jeht",
    "category": "support",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "description": "This card will record the number of cards discarded from your Support Zone during this match as Sophistication points. (Max of 6 points) After your character use an Elemental Burst: If this card has recorded at least 5 Sophistication points, discard this card and generate Omni element equal to the number of Sophistication points minus 2 .",
    "imageUrl": "https://img.game8.co/3829071/9b0225babc21093404536666735ea234.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "katheryne",
    "name": "Katheryne",
    "category": "support",
    "cost": {
      "unaligned": 1
    },
    "isFastAction": true,
    "description": "When you perform \" Switch Character \": This switch is considered a Fast Action instead of a Combat Action . (Once per Round)",
    "imageUrl": "https://img.game8.co/3621211/04f8698c150cd068c119504927371070.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "kid_kujirai",
    "name": "Kid Kujirai",
    "category": "support",
    "cost": {},
    "isFastAction": true,
    "description": "When the Action Phase begins: Create 1 Omni Element . Then if your opponent's Support Zone is not full, transfer this card to your opponent's Support Zone.",
    "imageUrl": "https://img.game8.co/3705950/8a1470e0c6d0ac5fe77fbdb9396eafcd.png/show",
    "effect": {
      "type": "gainOmni",
      "count": 1
    }
  },
  {
    "id": "liben",
    "name": "Liben",
    "category": "support",
    "cost": {},
    "isFastAction": true,
    "description": "End Phase: Collect your unused Elemental Dice (Max 1 of each Elemental Type). When Action Phase begins: If this card has collected 3 Elemental Dice, draw 2 cards and create Omni Element x2, then discard this card.",
    "imageUrl": "https://img.game8.co/3621009/e9132a2a3837d78febdf3825c61191e4.png/show",
    "effect": {
      "type": "draw",
      "count": 2
    }
  },
  {
    "id": "liu_su",
    "name": "Liu Su",
    "category": "support",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "After you switch characters: If the character you switched to does not have Energy , they will gain 1 Energy . (Once per Round) Usage(s): 2",
    "imageUrl": "https://img.game8.co/3621210/dbe661df7c2fc7478cc6cfe2459cf936.png/show",
    "effect": {
      "type": "energyGain",
      "amount": 1,
      "target": "active"
    }
  },
  {
    "id": "master_zhang",
    "name": "Master Zhang",
    "category": "support",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "When you play a Weapon from your hand: Spend 1 less Elemental Die. For every character already equipped with a Weapon on the field, you spend 1 less Elemental Die. (Once per Round)",
    "imageUrl": "https://img.game8.co/3730792/9dd01aae03cb2eac822831c0b4aa4b70.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "paimon",
    "name": "Paimon",
    "category": "support",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "description": "When Action Phase begins: Create Omni Element x2 . Usages: 2",
    "imageUrl": "https://img.game8.co/3621046/b3b877eaab3db2b40623a0cef124f47f.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "rana",
    "name": "Rana",
    "category": "support",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "After your character uses an Elemental Skill: Create 1 Elemental Die of the same Type as your next off-field character. (Once per Round)",
    "imageUrl": "https://img.game8.co/3705964/3236a16004b92b5020e024db454c34ed.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "serene",
    "name": "Serene",
    "category": "support",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "description": "Triggers automatically once per Round: 1 random Melusine Support is added to your Hand. Usage(s): 3 Melusine Support: A super sticker with random effects that embody the goodwill of all Melusine-kind.",
    "imageUrl": "https://img.game8.co/3937781/56dfdc26e5a6f6faabcca5019bec7d27.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "setaria",
    "name": "Setaria",
    "category": "support",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "After you perform any action, if you have 0 cards in your hand: Draw 1 card.",
    "imageUrl": "https://img.game8.co/3749248/1bd905650dd3814ea8bd44bd3b5bbabf.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "seymour",
    "name": "Seymour",
    "category": "support",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "When played: Copy 1 card from the top of your opponent's deck and add it to your Hand. When you play a card whose name is not in the original deck at the start of the game: Adventure once. (Once per Round, up to twice)",
    "imageUrl": "https://img.game8.co/4378320/33882c99f81657a2c28c3a2dda2f6fc4.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "silver_and_melus",
    "name": "Silver and Melus",
    "category": "support",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "This card will record the number of types of Elemental DMG opposing characters have taken during this match as points of Attendant's Attentiveness. (Max 4 points) End Phase: If you have at least 3 Attendant's Attentiveness points, discard this card and draw cards equal to the amount of Attendant's Attentiveness points.",
    "imageUrl": "https://img.game8.co/3829078/c7df2ce61826c0d535ea57c0461ce4ff.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "sir_arthur",
    "name": "Sir Arthur",
    "category": "support",
    "cost": {},
    "isFastAction": true,
    "description": "After you Discard or use 1 card for Tune: This card gains 1 News Lead point. (Max 2 points) End Phase: If this card already has 2 News Lead points, deduct 2 points, then copy 1 card at the top of your opponent's deck and add it to your Hand.",
    "imageUrl": "https://img.game8.co/3897320/e9ce127aa7e20ffe984bc47316df6950.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "taroumaru",
    "name": "Taroumaru",
    "category": "support",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "description": "When played: Create 4 Taroumaru's Savings and distribute them evenly in your deck. After you have played 2 Taroumaru's Savings cards: Discard this card and summon 1 Taroumaru Enraged .",
    "imageUrl": "https://img.game8.co/3871781/7ffd0dcc3c684ed69d52164178d2f120.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "the_white_glove_and_the_fisherman",
    "name": "The White Glove and the Fisherman",
    "category": "support",
    "cost": {},
    "isFastAction": true,
    "description": "End Phase: Create 1 \"Called In For Cleanup\" and place it randomly amongst the 5 cards at the top of your deck. If this card has only 1 Usage remaining, draw 1 card.",
    "imageUrl": "https://img.game8.co/3871778/af7de65eddbc477f35f61fdad81fc9b7.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "timaeus",
    "name": "Timaeus",
    "category": "support",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "Comes with 2 Transmutation Materials when played. If your deck originally includes at least 6 Artifact cards, you will randomly also draw 1 Artifact Card from your deck. End Phase: Gain 1 Transmutation Material. When playing an Artifact Card: If possible, spend Transmutation Materials equal to the total cost of the Artifact and equip this Artifact for free. (Once per Round)",
    "imageUrl": "https://img.game8.co/3621216/ed85df9f8db7db0a2a2f89182e6dfea4.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "timmie",
    "name": "Timmie",
    "category": "support",
    "cost": {},
    "isFastAction": true,
    "description": "Triggers automatically once per Round: This card gains 1 Pigeon . When this card gains 3 Pegions , discard this card, then draw 1 card and create Omni Element x1.",
    "imageUrl": "https://img.game8.co/3621214/28f5121f96ec1a8191ca589551fdb878.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "tubby",
    "name": "Tubby",
    "category": "support",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "When playing a Location Support Card: Spend 2 less Elemental Dice. (Once per Round)",
    "imageUrl": "https://img.game8.co/3621100/0a38b1df3d3aed55850c88ee1339894c.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "wagner",
    "name": "Wagner",
    "category": "support",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "description": "Comes with 2 Forging Billets when played. If your deck originally includes at least 3 different types of Weapons, you will randomly also draw 1 Weapon Card from your deck. End Phase: Gain 1 Forging Billets. When playing a Weapon Card: If possible, spend Forging Billets equal to the total cost of the Weapon and equip this Weapon for free. (Once per Round)",
    "imageUrl": "https://img.game8.co/3621007/f29a53c1becb2d09b1692efca8904f6b.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "xudong",
    "name": "Xudong",
    "category": "support",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "description": "When playing a Food Event Card: Spend 2 less Elemental Dice. (Once per Round)",
    "imageUrl": "https://img.game8.co/3705972/2df1ac8e5cd9af9d5acd30c8e3e5b5e0.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "yayoi_nanatsuki",
    "name": "Yayoi Nanatsuki",
    "category": "support",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "When playing an Artifact card: Spend 1 less Elemental Die. On top of that, for each of your characters already equipped with an Artifact on the field, you spend 1 less Elemental Die. (Once per round)",
    "imageUrl": "https://img.game8.co/3769095/be2335a3915155e06b8ff93c915996bc.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "kusava",
    "name": "Kusava",
    "category": "support",
    "cost": {},
    "isFastAction": true,
    "description": "When Action Phase begins: Discard a maximum of 2 cards with the highest Elemental Dice Cost in your Hand. For each card you Discard, this card accumulates 1 Memories and Dreams point (maximum of 2). When your character uses a Skill: If you haven't played an Action Card this round, consume 1 Memories and Dreams point, and this Skill costs 1 less Elemental Die.",
    "imageUrl": "https://img.game8.co/3897339/f77e9fb927d2716aae272bf081d92010.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "lumenstone_adjuvant",
    "name": "Lumenstone Adjuvant",
    "category": "support",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "description": "After you play an Action Card: If, while this card is on the field, you have already played 3 Action Cards this Round, draw 1 card and create 1 Omni Die. (Once per Round)",
    "imageUrl": "https://img.game8.co/3853680/99057327890fe3602922a7ce16a8a46d.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "nre",
    "name": "NRE",
    "category": "support",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "description": "When played: Draw 1 Food Event Card from your deck. When you play Food Event Card: Draw 1 Food Event Card from your deck. (Once per Round).",
    "imageUrl": "https://img.game8.co/3621011/5ffce17a6aa6dcc130442158f8bee4ee.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "parametric_transformer",
    "name": "Parametric Transformer",
    "category": "support",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "description": "When either side uses a Skill : If Elemental DMG was dealt, this card gains 1 Qualitative Progress. When this cards gains 3 Qualitative Progress , discard this card, then create 3 different Basic Elemental Dice.",
    "imageUrl": "https://img.game8.co/3621006/0687b419d4d7eb6e2469b85b89ef44fe.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "red_feather_fan",
    "name": "Red Feather Fan",
    "category": "support",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "After you switch characters: The next Switch Character action you perform this Round will be considered a Fast Action instead of a Combat Action . It will also cost 1 less Elemental Die. (Once per Round)",
    "imageUrl": "https://img.game8.co/3705992/b9e0d0af6b9dc46be49378af03d15bc8.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "treasure_seeking_seelie",
    "name": "Treasure-Seeking Seelie",
    "category": "support",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "After your character uses a skill: This card will accumulate 1 Treasure Clue . When this card has stored 3 Treasure Clues , discard this card and draw 3 cards.",
    "imageUrl": "https://img.game8.co/3706003/0d94d5c1da9a4a6bb583bfb55408f6ac.png/show",
    "effect": {
      "type": "draw",
      "count": 3
    }
  },
  {
    "id": "collective_of_plenty",
    "name": "\"Collective of Plenty\"",
    "category": "support",
    "cost": {
      "unaligned": 3
    },
    "isFastAction": true,
    "description": "When your character prepares a Skill: This character gains 3 Workout . After your character switches to become the active character: This character gains 2 Workout . (When Workout stacks reach 3, heal the corresponding character for 1 HP. When Workout stacks reach 5, the corresponding character deals +1 DMG)",
    "imageUrl": "https://img.game8.co/4172439/bc132debec9a55de6093ca44921e356a.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "masters_of_the_night_wind",
    "name": "\"Masters of the Night-Wind\"",
    "category": "support",
    "cost": {},
    "isFastAction": true,
    "description": "This card begins with 4 Spiritspeaking . After you Select : Spiritspeaking -1. At the start of the Action Phase: If Spiritspeaking is 0 , this card is removed, and you can Select one of 3 random 2-cost Support Cards to be created.",
    "imageUrl": "https://img.game8.co/4151028/713fb12a85db4b18c885c40e35382f5a.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "adventurers_guild",
    "name": "Adventurers' Guild",
    "category": "support",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "End Phase: Adventure: Once.",
    "imageUrl": "https://img.game8.co/4331690/791207d4eb6a2465ab2a393de05fcf06.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "calligraphy_tavern",
    "name": "Calligraphy Tavern",
    "category": "support",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "description": "When played : Randomly create 1 Origami Flying Squirrel , Pop-Up Paper Frog , or Origami Hamster , and add it to your Hand. When you declare the end of your Round : Randomly trigger 1 of your Simulanka Summon 's \"End Phase\" effects. Usage(s): 3",
    "imageUrl": "https://img.game8.co/4244904/a2f04d034e8f8c47a3d0f364a5226b3f.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "central_laboratory_ruins",
    "name": "Central Laboratory Ruins",
    "category": "support",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "After you Discard or use 1 card for Tune: This card gains 1 Experimental Progress point. When you reach 3, 6, and 9 points, you will gain 1 Omni Die. After that, if Experimental Progress is at least 9, discard this card.",
    "imageUrl": "https://img.game8.co/3897338/b9f2ec5702d21936eb0103dd50838693.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "chinju_forest",
    "name": "Chinju Forest",
    "category": "support",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "When Action Phase begins: If you do not start first, create 1 Elemental Die that matches the Type of your active character. Usage(s): 3",
    "imageUrl": "https://img.game8.co/3705973/0a0b3c1465946f70491d07729532a30b.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "constellation_metropole",
    "name": "Constellation Metropole",
    "category": "support",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "When played : Create 1 Toy Guard and add it to your Hand. After your character uses an Elemental Skill : Spend 1 fewer Elemental Die the next time Toy Guard is played. (Cannot stack) After your character uses an Elemental Burst : The next Toy Guard you play gains +1 to its number of effects. (Cannot stack)",
    "imageUrl": "https://img.game8.co/4244895/c1756fc9aeaf6be6d39a91bf749db7d7.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "dawn_winery",
    "name": "Dawn Winery",
    "category": "support",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "When you perform \" Switch Character \": Spend 1 less *Elemental Die**. (Twice per Round)",
    "imageUrl": "https://img.game8.co/3621153/058700177b26578e38ff114db207b92c.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "favonius_cathedral",
    "name": "Favonius Cathedral",
    "category": "support",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "End Phase: Heal your active character for 2 HP. Usages: 2",
    "imageUrl": "https://img.game8.co/3621154/aec5fc0853ca55dd414a185d7525b4ba.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "fortress_of_meropide",
    "name": "Fortress of Meropide",
    "category": "support",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "When your active character takes DMG or is healed: This card gains 1 \"Prohibition\" point. (Maximum 4 points) When Action Phase begins: If this card has accumulated 4 \"Prohibition\" points, then 4 points will be consumed and 1 Strictly Prohibited will be created in your opponent's playing field. (1 Event Card played by your opponent this Round will have no effect.)",
    "imageUrl": "https://img.game8.co/3853678/6197b7e1bc99f8ee6f284b293def992a.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "gandharva_ville",
    "name": "Gandharva Ville",
    "category": "support",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "Before you choose your action, when the number of Elemental Dice you have is 0: Create 1 Omni Element. (Once per round) Usage(s): 3",
    "imageUrl": "https://img.game8.co/3769100/219aef5af8a662afb80fa34e0766ca35.png/show",
    "effect": {
      "type": "gainOmni",
      "count": 1
    }
  },
  {
    "id": "golden_house",
    "name": "Golden House",
    "category": "support",
    "cost": {},
    "isFastAction": true,
    "description": "When you play a Weapon card or an Artifact card with an original cost of at least 3: Spend 1 less Elemental Die. (Once per Round)",
    "imageUrl": "https://img.game8.co/3749228/1a8aec5e24d729aec63ea344c0250c45.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "grand_narukami_shrine",
    "name": "Grand Narukami Shrine",
    "category": "support",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "Triggers automatically once per Round: Create 1 random Elemental Die. Usage(s): 3",
    "imageUrl": "https://img.game8.co/3672693/464a1a0b68df43d6dd845abc8c12377b.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "jade_chamber",
    "name": "Jade Chamber",
    "category": "support",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "Roll Phase: 2 of the starting Elemental Dice you roll are always guaranteed to match the Elemental Type of your active character.",
    "imageUrl": "https://img.game8.co/3621205/f521da5fdaa9497333fa5e336534762f.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "knights_of_favonius_library",
    "name": "Knights of Favonius Library",
    "category": "support",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "When played: Select any Elemental Dice to reroll. Roll Phase: Gain another chance to reroll.",
    "imageUrl": "https://img.game8.co/3621010/adc99296b5c1ae75a06851bea41c3f96.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "liyue_harbor_wharf",
    "name": "Liyue Harbor Wharf",
    "category": "support",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "End Phase: Draw 2 cards. Usage(s): 2",
    "imageUrl": "https://img.game8.co/3621098/5ff40752e140cef44a5df013080d9aa7.png/show",
    "effect": {
      "type": "draw",
      "count": 2
    }
  },
  {
    "id": "people_of_the_springs",
    "name": "People of the Springs",
    "category": "support",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "When your Summon enters play: its Usage(s) +1 . Usage(s) : 3",
    "imageUrl": "https://img.game8.co/4080296/e1bf53caaa35715780093d866595cdaa.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "sangonomiya_shrine",
    "name": "Sangonomiya Shrine",
    "category": "support",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "End Phase : Heal all your characters for 1 HP. Usage(s): 2",
    "imageUrl": "https://img.game8.co/3705979/33ae25ca9130c9974cc18057caa2b8b7.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "scions_of_the_canopy",
    "name": "Scions of the Canopy",
    "category": "support",
    "cost": {},
    "isFastAction": true,
    "description": "When you play a card this match whose name was not in the initial deck at the start of the match: If that card's original Elemental Dice cost is not less than this card's Daredevil Count , then generate 1 random basic Elemental Die, and +1 to this card's Daredevil Count .",
    "imageUrl": "https://img.game8.co/4062886/46868685c6f1382ccec9a8f41cce7ecd.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "seirai_island",
    "name": "Seirai Island",
    "category": "support",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "After any character on either side is healed: That character gains Distant Storm . (Takes 2 Piercing DMG at the End Phase. Can be used once)",
    "imageUrl": "https://img.game8.co/3871776/32c342df98ceea635050dc3600fdd6f7.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "stage_tepetl",
    "name": "Stage Tepetl",
    "category": "support",
    "cost": {},
    "isFastAction": true,
    "description": "After you play a card whose name was not in the initial deck at the start of the match: This card gains 1 Attention point. After the opponent plays a card whose name was not in the initial deck at the start of the match: This card loses 1 Attention point. When the Action Phase begins: If this card has at least 3 points of Attention , then generate 1 random basic Elemental Die; and if this card has at least 1 point of Attention , convert 1 Elemental Die to an Omni Die .",
    "imageUrl": "https://img.game8.co/4062887/0c8ebef2b005b867eb8c5105884c0669.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "stormterrors_lair",
    "name": "Stormterror's Lair",
    "category": "support",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "When played : Draw a random Talent card from your deck. When you play a Talent card, or when your character uses a Skill with an original cost of at least 4 Elemental Dice : Spend 1 less Elemental Die. (Once per Round) Usage(s): 3",
    "imageUrl": "https://img.game8.co/3790421/c0f7b5d42d8371ed5d8e5d54b08af93c.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "sumeru_city",
    "name": "Sumeru City",
    "category": "support",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "When your character uses a Skill or equips a Talent : If you do not have more Elemental Dice than cards in your hand, spend 1 less Elemental Die. (Once per Round)",
    "imageUrl": "https://img.game8.co/3705956/67b264ddb86939383db894f5244ad733.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "tenshukaku",
    "name": "Tenshukaku",
    "category": "support",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "When the Action Phase begins : If you have 5 different kinds of Elemental Die, create 1 Omni Element .",
    "imageUrl": "https://img.game8.co/3705957/9dfe81845c178ba99b81269db6042ee0.png/show",
    "effect": {
      "type": "gainOmni",
      "count": 1
    }
  },
  {
    "id": "the_mausoleum_of_the_king_deshret",
    "name": "The Mausoleum of the King Deshret",
    "category": "support",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "After your opponent draws 4 cards cumulatively: Discard this card and create 2 Forbidden Knowledge at the top of your opponent's deck. After that, until this Round ends, for every 2 cards your opponent draws, 1 Forbidden Knowledge will be created at the top of their deck.",
    "imageUrl": "https://img.game8.co/3897336/bbd034ad46b6d1eef73e03cf7a3aba23.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "vanarana",
    "name": "Vanarana",
    "category": "support",
    "cost": {},
    "isFastAction": true,
    "description": "End Phase: Collect up to 2 unused Elemental Dice. When the Action Phase begins: Reclaim the dice you collected using this card.",
    "imageUrl": "https://img.game8.co/3705974/d398af89ec98463a584cb783a98081ce.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "wangshu_inn",
    "name": "Wangshu Inn",
    "category": "support",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "When you perform \" Switch Character \": Spend 1 less *Elemental Die**. (Once per Round)",
    "imageUrl": "https://img.game8.co/3621209/5b365bc5df1498742e71c95a6327a818.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "id_rather_lose_money_myself",
    "name": "\"I'd Rather Lose Money Myself...\"",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Each time your opponent gains 2 Elemental Dice during this Round, you gain 1 Omni Element . (Elemental Die provided by this effect are excluded)",
    "imageUrl": "https://img.game8.co/3937768/64cd89bb06a30c4b1d286a5728441799.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "controlled_directional_blast",
    "name": "Controlled Directional Blast",
    "category": "event",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "Can only be played when there is a total of at least 4 cards in your opponent's Support Zone and Summons Zone: All Summons on both sides lose 1 Usage.",
    "imageUrl": "https://img.game8.co/3853675/8fb055c2ab96e108909dab1053899195.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "day_of_resistance_moment_of_shattered_dreams",
    "name": "Day of Resistance: Moment of Shattered Dreams",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "During this Round, your targeted character takes -1 DMG. (Max 4 times) (Only one \"Arcane Legend\" card can be played per match. This card will be in your starting hand.)",
    "imageUrl": "https://img.game8.co/3853677/f2ea436813da8e69e054e9d4879a1684.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "falls_and_fortune",
    "name": "Falls and Fortune",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Can only be played when you have at least 8 Elemental Dice remaining and your opponent has not ended their Round: In this Round, both sides must spend 1 extra Elemental Die to switch characters.",
    "imageUrl": "https://img.game8.co/3809969/4bf138c8f9ed9f0db857049b5ca1cf40.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "lyresong",
    "name": "Lyresong",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Return an Artifact card equipped by your character to your Hand. Spend 1 less Elemental Die. If you have not played any other Action Cards before playing this card, spend 2 less Elemental Dice.",
    "imageUrl": "https://img.game8.co/3790423/dc6c83fd46e9647147a0b192fd3e1ae7.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "machine_assembly_line",
    "name": "Machine Assembly Line",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Each time after your character is targeted by and takes DMG or is healed: Accumulate 1 point of Battle-Readiness (max 2 points). When you play a Weapon or Artifact with an original cost of fewer Dice than you have Battle-Readiness points: Clear all Battle-Readiness points and play that card for free.",
    "imageUrl": "https://img.game8.co/3829074/0d819ffbb63d4ecb37bcee9b480fe9b2.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "pankration",
    "name": "Pankration!",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Can only be played when you have at least 8 Elemental Dice remaining, and your opponent has not yet ended their Round: After a player announces the end of their Round first, the other player, who has yet to announce the end of their Round, draws 2 cards.",
    "imageUrl": "https://img.game8.co/3769103/99d19bd2eb30f9c0d66f077354ce0054.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "saurian_dining_buddies",
    "name": "Saurian Dining Buddies",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Select 1 Technique equipped to your characters and increase its Usage (s) by 1.",
    "imageUrl": "https://img.game8.co/3980663/492ee1ecff8cdd7058f6182f08aaf675.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "sunyata_flower",
    "name": "Sunyata Flower",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Select a card from your Support Zone and discard it. After that, randomly generate 2 Support Cards in your hand. During the Round, the next time you play a Support Card: Spend 1 less Elemental Die.",
    "imageUrl": "https://img.game8.co/3829082/396b046e006fd5632f6c590950ef9313.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "tada",
    "name": "Tada!",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Deal 1 Physical DMG to your active character. Draw 1 card during the End Phase of this Round.",
    "imageUrl": "https://img.game8.co/3937763/580a1b14989124c3433164b14c0c7e03.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "underwater_treasure_hunt",
    "name": "Underwater Treasure Hunt",
    "category": "event",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "Create 7 Undersea Treasure and place them into your deck at random. Undersea Treasure: Heals your active character for 1 HP and creates 1 basic Elemental Die.",
    "imageUrl": "https://img.game8.co/3871777/6b19037234150c24d964200f64d3b5e7.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "where_is_the_unseen_razor",
    "name": "Where is the Unseen Razor?",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Return a Weapon card equipped by your character to your Hand. During this Round, the next time you play a Weapon card: Spend 2 less Elemental Dice.",
    "imageUrl": "https://img.game8.co/3749246/eeaccdfcf023803e94a22798f04b72e9.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "ancient_courtyard",
    "name": "Ancient Courtyard",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "You must have a character who has already equipped a Weapon or Artifact: The next time you play a Weapon or Artifact card in this Round: Spend 2 less Elemental Dice. (Only one Arcane Legend card can be played for the entire game. This card will be in your starting hand.)",
    "imageUrl": "https://img.game8.co/3730794/7b1a095e23cb09fa4726cd49ff2400cc.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "covenant_of_rock",
    "name": "Covenant of Rock",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Can only be played when you have 0 Elemental Dice left: Generate 2 different basic Elemental Dice. (Only one Arcane Legend card can be played for the entire game. This card will be in your starting hand.)",
    "imageUrl": "https://img.game8.co/3730795/f1f0e2ae26f1305c6b84ea5b8447aed2.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "fight_for_death",
    "name": "Fight for Death",
    "category": "event",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "Draw 1 card. For every character on your side of the field that is defeated : All your remaining characters gain +2 Max HP.",
    "imageUrl": "https://img.game8.co/4211179/d474663b1f23923c312661a0cf71ea1c.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "fresh_wind_of_freedom",
    "name": "Fresh Wind of Freedom",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "In this Round, when an opposing character is defeated during your Action, you can continue to act again when that Action ends. Usage: 1",
    "imageUrl": "https://img.game8.co/3769098/6a6d50d8815940b03e38e09c7e19d77b.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "in_every_house_a_stove",
    "name": "In Every House a Stove",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Draw a number of cards equal to the current Round number minus 1. (Up to 4 cards can be drawn in this way)",
    "imageUrl": "https://img.game8.co/3790422/0079c6d0633399b45885048ee3e8301f.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "joyous_celebration",
    "name": "Joyous Celebration",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Your active character must be one of the following elemental types to play this card: Cryo/Hydro/Pyro/Electro/Dendro The element corresponding to your active character's Elemental Type will be applied to all your characters.",
    "imageUrl": "https://img.game8.co/3749240/b267982cc5c3566c8202f6a43311acb0.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "lost_legacies_in_the_sand",
    "name": "Lost Legacies in the Sand",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Select one of the following: Disperse the Calamity: Place 1 card with the highest cost from your opponent's Hand at the bottom of their deck. Sanctify the Defiled: Place all cards from your Hand at the bottom of your deck and then draw the same number of cards plus 1.",
    "imageUrl": "https://img.game8.co/4378315/19c9d54b714dc09b1eff34d5237e9435.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "pilgrimage_of_the_return_of_the_sacred_flame",
    "name": "Pilgrimage of the Return of the Sacred Flame",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Generates Flames of War on both sides. +1 Fighting Spirit to the Flames of War on your side. (Each Flames of War tallies the damage dealt by its side to the other as Fighting Spirit . At the start of each Round's Action Phase, the side with more Fighting Spirit will clear their Fighting Spirit , causing their currently active character to deal +1 DMG in this Round.)",
    "imageUrl": "https://img.game8.co/4080295/1ba23dd817d93160c68d1ac5fccc7969.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "vicious_ancient_battle",
    "name": "Vicious Ancient Battle",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "The opposing active character loses 1 Energy. (Only one \"Arcane Legend\" card can be played per match. This card will be in your starting hand.)",
    "imageUrl": "https://img.game8.co/3897342/0fa245569e75a38cbe1362fdb69ba830.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "an_adventure_through_the_morning_mist",
    "name": "\"An Adventure Through the Morning Mist\"",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Put at most 2 cards with the lowest cost in your Hand at the bottom of your deck, then draw the same number of cards. After this card is Discarded: Adventure once.",
    "imageUrl": "https://img.game8.co/4388035/59a8c67ec1a8ae52316216097beae34e.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "a_blessing_from_m",
    "name": "A Blessing From 'M'",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Select a summon on your side to discard, convert its Usage(s) into up to 2 basic Elemental Dice of different types. If its usage count is no less than 3, then heal the most damaged character on your side for 2 HP.",
    "imageUrl": "https://img.game8.co/4283712/7f2b4832dce955eccbcb7b1f6e7c4eda.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "abundant_phlogiston",
    "name": "Abundant Phlogiston",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "After the next time your character uses Nightsoul points this Round: This character will regain 1 Nightsoul point .",
    "imageUrl": "https://img.game8.co/4080288/f1973cc5d80f8089e3d51b51cb1c61d0.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "abyssal_summons",
    "name": "Abyssal Summons",
    "category": "event",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "Summon 1 Random Hilichurl Summon ! (You must have at least 2 Monster characters in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3621212/b5389011c3377914a49c621d6740f00f.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "an_ancient_sacrifice_of_sacred_brocade",
    "name": "An Ancient Sacrifice of Sacred Brocade",
    "category": "event",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "Adventure: Once. If your Adventure Experience is not less than 4, change to deal 1 Physical DMG to your Active Character, and Adventure: Twice.",
    "imageUrl": "https://img.game8.co/4331683/dd2f5779cbe04f6b87dc372ae10d94b5.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "art_of_sleepy_meditation",
    "name": "Art of Sleepy Meditation",
    "category": "food",
    "cost": {
      "unaligned": 3
    },
    "isFastAction": true,
    "description": "All of your characters gain Satiated . Draw 3 cards and use 1 fewer Elemental Die for the next 2 character switches. (A character can consume at most 1 Food per Round)",
    "imageUrl": "https://img.game8.co/4172438/66535ca00186194a3bb78d666bdaf93d.png/show",
    "effect": {
      "type": "draw",
      "count": 3
    }
  },
  {
    "id": "awesome_bro",
    "name": "Awesome, Bro",
    "category": "event",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "Draw 1 Technique card. The next time you play a Technique card, create 1 Omni Element .",
    "imageUrl": "https://img.game8.co/4244898/861514b12bb1b9e9bd321c2086e3bf9a.png/show",
    "effect": {
      "type": "gainOmni",
      "count": 1
    }
  },
  {
    "id": "blessing_of_the_divine_relics_installation",
    "name": "Blessing of the Divine Relic's Installation",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Shift 1 Artifact Equipment Card that has been equipped to one of your characters to another one of your characters.",
    "imageUrl": "https://img.game8.co/3621087/7a000d904c8e21dd77c89655126a7634.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "broken_sea",
    "name": "Broken Sea",
    "category": "event",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "Select a card from your Support Zone and discard it. Then all of your Simulanka Summons gain +1 Usage and +1 Effect.",
    "imageUrl": "https://img.game8.co/4388036/8951d8bf14c4bb84b88f54453bd0b25d.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "calxs_arts",
    "name": "Calx's Arts",
    "category": "event",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "Shift 1 Energy from at most 2 of your characters on standby to your active character.",
    "imageUrl": "https://img.game8.co/3621157/a72c1bc5745c5631409d7fa3ae76a726.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "changing_shifts",
    "name": "Changing Shifts",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "The next time you perform \" Switch Character \": Spend 1 less Elemental Die.",
    "imageUrl": "https://img.game8.co/3621002/4fbf0667dac985cba8c432475d5f44d0.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "eremite_teatime",
    "name": "Eremite Teatime",
    "category": "event",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "If you have multiple characters of the same Elemental Type, then choose 1 Location card from 3 to add to your Hand; If you have multiple characters that use the same type of weapon, then choose 1 Item card from 3 to add to your Hand; If you have characters that belong to the same faction, then choose 1 Food card from 3 to add to your Hand.",
    "imageUrl": "https://img.game8.co/4062894/237309132e7e3fa07d2797b594d28e46.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "fell_dragons_awakening",
    "name": "Fell Dragon's Awakening",
    "category": "event",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "Summon Fell Dragon . During this match, for each card you discard from the Support Zone, Fell Dragon gains 1 Usage. For each card you discard from the Summon Zone, Fell Dragon gains 1 Effect. (Can stack. Max 5 stacks.)",
    "imageUrl": "https://img.game8.co/4283699/8e0d6b6962836e6d1c279d7685c6efe2.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "fire_and_war",
    "name": "Fire and War",
    "category": "event",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "Select one of your characters and attach Ode of Ressurection with 1 Reignite to them. (When this character is defeated during this Round, consume Elemental Dice equal to the value of Reignite , grant this character Immunity to Defeat , heal this character to 1 HP, and then gain Reignite +1.)",
    "imageUrl": "https://img.game8.co/4211183/4c33d3ed467386739ece53ce349c96d0.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "flickering_four_leaf_sigil",
    "name": "Flickering Four-Leaf Sigil",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Attach Four-Leaf Sigil to target character: At the End Phase of Every Round, you will switch to this character.",
    "imageUrl": "https://img.game8.co/3809958/196a161286400309a94a3cb63fa97a81.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "flying_squad_attack",
    "name": "Flying Squad, Attack!",
    "category": "event",
    "cost": {
      "unaligned": 3
    },
    "isFastAction": true,
    "description": "Randomly Discard up to 2 cards from your hand with the highest original Elemental Dice Cost, then draw cards until there are 4 cards in your Hand. After you Discard this card from your Hand : Draw 1 card.",
    "imageUrl": "https://img.game8.co/4211181/44339648f112b5ca37a26fd50f5848c5.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "friendship_eternal",
    "name": "Friendship Eternal",
    "category": "event",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "Players with less than 4 cards in their hand draw cards until their hand has 4 cards in it.",
    "imageUrl": "https://img.game8.co/3715800/6707bfcd7ef025fac2b57ec159c4eacc.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "fruits_of_training",
    "name": "Fruits of Training",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Select one of your characters. When your other characters prepare a Skill : Your selected character's next Elemental Skill will cost 1 fewer Elemental Die. (Can be triggered up to 2 times, cannot stack)",
    "imageUrl": "https://img.game8.co/4211171/a30fb2378ece10e33b8dd9a9050ed7f3.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "guardians_oath",
    "name": "Guardian's Oath",
    "category": "event",
    "cost": {
      "anySame": 4
    },
    "isFastAction": true,
    "description": "Destroy all Summons. (Affects both you and your opponent!)",
    "imageUrl": "https://img.game8.co/3621170/8f4075de90ef722acc1df95c5c4a5351.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "harvest_time",
    "name": "Harvest Time",
    "category": "event",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "Select 1 out of 3 Food Cards. End Phase : Create 1 Harvest Time and randomly place it into your deck.",
    "imageUrl": "https://img.game8.co/4244905/650f7ceb81545eff7505135c6c5adfee.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "heavy_strike",
    "name": "Heavy Strike",
    "category": "event",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "During this round, your current active character's next Normal Attack deals +1 DMG. When this Normal Attack is a Charged Attack: Deal +1 additional DMG.",
    "imageUrl": "https://img.game8.co/3705953/810e3d8aef6ab5492a63b69fea401ca3.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "i_havent_lost_yet",
    "name": "I Haven't Lost Yet!",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Only playable if one of your characters is defeated this Round: Create Omni Element x1 and your current active character gains 1 Energy .",
    "imageUrl": "https://img.game8.co/3620999/6360e1a87737c4f5534627f79bcd7cdb.png/show",
    "effect": {
      "type": "energyGain",
      "amount": 1,
      "target": "active"
    }
  },
  {
    "id": "in_the_name_of_the_extreme",
    "name": "In the Name of the Extreme",
    "category": "event",
    "cost": {
      "anySame": 4
    },
    "isFastAction": true,
    "description": "Exchange Hands with your opponent, then the player with fewer cards in their Hand draws until they have the same number of cards as the other player.",
    "imageUrl": "https://img.game8.co/4151026/75bbd4ac124ccbca006672f78e846e84.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "leave_it_to_me",
    "name": "Leave it to Me!",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "The next time you perform \" Switch Character \". This switch will be considered a Fast Action instead of a Combat Action .",
    "imageUrl": "https://img.game8.co/3621047/b8149ba5ab2e491faa40f28ce18e0292.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "master_of_weaponry",
    "name": "Master of Weaponry",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Shift 1 Weapon Equipment Card that has been equipped to one of your characters to another of your characters of the same Weapon Type .",
    "imageUrl": "https://img.game8.co/3620996/080674c4630aa2dcabb1a68326975525.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "narration_footnotes",
    "name": "Narration Footnotes",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Both sides summon 1 Toy Guard.",
    "imageUrl": "https://img.game8.co/4283702/6e0afa093233ca7b5d798bc507e295ab.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "plan_to_save_the_world",
    "name": "Plan to Save the World",
    "category": "event",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "At the End Phase of the next Round, each side's active character's HP is set to 5.",
    "imageUrl": "https://img.game8.co/4378321/3db35c193fee8981ca68721b1d15b28e.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "plunging_strike",
    "name": "Plunging Strike",
    "category": "event",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "description": "Combat Action: Switch to the target character. That character then uses a Normal Attack .",
    "imageUrl": "https://img.game8.co/3705983/0baebc32724df87eb320adcdedb6a745.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "quick_knit",
    "name": "Quick Knit",
    "category": "event",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "Choose one Summon on your side and grant it +1 Usage(s) .",
    "imageUrl": "https://img.game8.co/3621171/f43776584369c0c69755abff40eb90ef.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "revelrous_beats",
    "name": "Revelrous Beats",
    "category": "event",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "description": "Draw 2 cards. If you have more than 1 Weapon or Artifact card in your hand, create 1 Omni Element for each.",
    "imageUrl": "https://img.game8.co/4283710/b5fde442d1af593c2723b30dfe263370.png/show",
    "effect": {
      "type": "gainOmni",
      "count": 1
    }
  },
  {
    "id": "rhythm_of_the_great_dream",
    "name": "Rhythm of the Great Dream",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "The next time you play a Weapon or Artifact from your Hand: Spend 1 less Elemental Die.",
    "imageUrl": "https://img.game8.co/3730801/ec465a62a1e902f04b2b1e1d15ff174c.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "send_off",
    "name": "Send Off",
    "category": "event",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "description": "Choose one Summon on the opposing side and cause it to lose usages by 2.",
    "imageUrl": "https://img.game8.co/3621175/e9868a3c5ff0bbaa59da27ab6918ed11.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "starsigns",
    "name": "Starsigns",
    "category": "event",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "description": "Your current Active Character gains 1 Energy .",
    "imageUrl": "https://img.game8.co/3621172/cacc47313f42ad1c4dc6aeee63dded79.png/show",
    "effect": {
      "type": "energyGain",
      "amount": 1,
      "target": "active"
    }
  },
  {
    "id": "strategize",
    "name": "Strategize",
    "category": "event",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "Draw 2 Cards.",
    "imageUrl": "https://img.game8.co/3620635/fce11ff96f14fd34e102c03dc69d3cb3.png/show",
    "effect": {
      "type": "draw",
      "count": 2
    }
  },
  {
    "id": "the_bestest_travel_companion",
    "name": "The Bestest Travel Companion!",
    "category": "event",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "description": "Convert the Elemental Dice spent to Omni Element x2.",
    "imageUrl": "https://img.game8.co/3621176/b8e19bc677e8d08458a6ff6fbdb5951c.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "the_boar_princess",
    "name": "The Boar Princess",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Each time you discard an Equipment Card from one of your characters during this Round: Gain 1 Omni Element. (Max 2) (This effect can be triggered by the loss of an Equipment Card from a character falling or from having their Weapon or Artifact overwritten.)",
    "imageUrl": "https://img.game8.co/3809975/c9c215cbae18986c192de0d7b3901d8d.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "the_legend_of_vennessa",
    "name": "The Legend of Vennessa",
    "category": "event",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "description": "Create 4 basic Elemental Dice of different types.",
    "imageUrl": "https://img.game8.co/3705958/799f1b0515c70aa5cf13074d31efbd4a.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "the_narzissenkreuz_adventure",
    "name": "The Narzissenkreuz Adventure",
    "category": "event",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "If you have multiple characters of the same Elemental Type, then heal your most damaged character for 1 HP. If you have multiple characters that use the same type of weapon, then draw 1 card. If you have characters that belong to the same faction, then Adventure once.",
    "imageUrl": "https://img.game8.co/4378316/f2993e979dcfce89cbbec420259a97b9.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "toss_up",
    "name": "Toss-Up",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Select any Elemental Die to reroll . Can reroll 2 times.",
    "imageUrl": "https://img.game8.co/3621215/d620ff943f6315cd672fa64638773fe6.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "ultimate_surfing_buddy",
    "name": "Ultimate Surfing Buddy!",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Can only be played when there are at least a total of 2 Summons on the field (Both sides' Summons count): Randomly triggers an End Phase effect of one of yours' and the opponent's Summons.",
    "imageUrl": "https://img.game8.co/4062895/177df8d5c5936673d74e3fd6e58e5467.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "water_and_justice",
    "name": "Water and Justice",
    "category": "event",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "description": "Distributes the HP of all your undefeated characters equally, and then heals all of them for 1 HP. (You must have at least 2 Fontaine characters in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3897333/6dc1ef15fd16838bb800ab43f11bc7c1.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "when_the_crane_returned",
    "name": "When the Crane Returned",
    "category": "event",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "The next time you use a Skill : Switch your next character in to be the active character.",
    "imageUrl": "https://img.game8.co/3620998/37ab83ac8f696d3bdc47c22a0ec85e1b.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "elemental_resonance_enduring_rock",
    "name": "Elemental Resonance: Enduring Rock",
    "category": "event",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "During this round, after your character deals Geo DMG next time: Should there by any Combat Status on your side that provides Shield , grant one such Status with 3 Shield Points . (You must have at least 2 Geo characters in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3620992/74daa617bb619605db552adaaf17a2d4.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "elemental_resonance_fervent_flames",
    "name": "Elemental Resonance: Fervent Flames",
    "category": "event",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "During this round, the next instance of Pyro-Related Reactions your current active character triggers deals +3 DMG. (You must have at least 2 Pyro characters in your deck to add this card to your deck).",
    "imageUrl": "https://img.game8.co/3621052/4db79fdeed20029722b35fd92cf238d2.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 3,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "elemental_resonance_high_voltage",
    "name": "Elemental Resonance: High Voltage",
    "category": "event",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "One of your characters without maximum Energy gains 1 Energy . (Active Character prioritized). (You must have at least 2 Electro characters in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3621039/4b70486a80f01e8980e2ea0808970e4f.png/show",
    "effect": {
      "type": "energyGain",
      "amount": 1,
      "target": "active"
    }
  },
  {
    "id": "elemental_resonance_impetuous_winds",
    "name": "Elemental Resonance: Impetuous Winds",
    "category": "event",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "Swtich to the target character and create Omni Element x1. (You must have at least 2 Anemo characters in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3620995/a1c90a41d7674edb1eb7c5e4b5f18d09.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "elemental_resonance_shattering_ice",
    "name": "Elemental Resonance: Shattering Ice",
    "category": "event",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "During this Round, your current active character will deal +2 DMG for the next instance. (You must have at least 2 Cryo characters in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3620994/38c8ac7080b555772831204acae6ce49.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 2,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "elemental_resonance_soothing_water",
    "name": "Elemental Resonance: Soothing Water",
    "category": "event",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "Heal your active character for 2HP and all your characters on standby for 1HP. (You must have at least 2 Hydro characters in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3620991/f0f6013edd97fffad7fc491c3db090e3.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "elemental_resonance_sprawling_greenery",
    "name": "Elemental Resonance: Sprawling Greenery",
    "category": "event",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "During this round, the next Elemental Reaction your active triggers deals +2 DMG. Your Burning Flame , Dendro Core , and Catalyzing Field gain +1 Usage(s). (You must have at least 2 Dendro* characters in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3621219/4ef31cae0bd5cc0a1527330069f311c5.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 2,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "elemental_resonance_woven_flames",
    "name": "Elemental Resonance: Woven Flames",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Create 1 Pyro Die. (You must have at least 2 Pyro characters in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3621206/07d7d58bffbfd923f0d32d10f2bf9f4d.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "elemental_resonance_woven_ice",
    "name": "Elemental Resonance: Woven Ice",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Create 1 Cryo Die. (You must have at least 2 Cryo characters in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3621208/c5acba65e9fe690d8773d0802aaabbc0.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "elemental_resonance_woven_stone",
    "name": "Elemental Resonance: Woven Stone",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Create 1 Geo Die. (You must have at least 2 Geo characters in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3621213/c6041407a35ffefcfa05aaf9b85e0c58.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "elemental_resonance_woven_thunder",
    "name": "Elemental Resonance: Woven Thunder",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Create 1 Electro Die. (You must have at least 2 Electro characters in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3621014/ae64c2ef5952b0e69cc4c89d20e23ee2.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "elemental_resonance_woven_waters",
    "name": "Elemental Resonance: Woven Waters",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Create 1 Hydro Die. (You must have at least 2 Hydro characters in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3620997/1bead848b79d3ef646f7aaabc6c54087.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "elemental_resonance_woven_weeds",
    "name": "Elemental Resonance: Woven Weeds",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Create 1 Dendro Die. (You must have at least 2 Dendro characters in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3621001/abb8462a51a315a3558f6cc9879a71b1.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "elemental_resonance_woven_winds",
    "name": "Elemental Resonance: Woven Winds",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Create 1 Anemo Die. (You must have at least 2 Anemo characters in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3621059/7265a01e87c480197b1b9a8e92a58829.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "adeptus_temptation",
    "name": "Adeptus' Temptation",
    "category": "food",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "description": "During this Round, the target character's next Elemental Burst deals +3 DMG. (A character can consume at most 1 Food per Round)",
    "imageUrl": "https://img.game8.co/3621099/8ccdbeefd292be4a46b629338ec314f5.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 3,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "butter_crab",
    "name": "Butter Crab",
    "category": "food",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "description": "During this Round, all your characters take -2 DMG the next time. (A character can consume at most 1 Food per Round)",
    "imageUrl": "https://img.game8.co/3706013/ce48b714e6e6b89ef171e7c9c6168f59.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "chenyu_brew",
    "name": "Chenyu Brew",
    "category": "food",
    "cost": {},
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "Choose one of your characters. The next 2 times you Adventure, or during the End Phase, heal the target character for 1 HP.",
    "imageUrl": "https://img.game8.co/4331689/03d271a38b860f8e783be0a27d731ecf.png/show",
    "effect": {
      "type": "heal",
      "amount": 1,
      "target": "selected"
    }
  },
  {
    "id": "fish_and_chips",
    "name": "Fish and Chips",
    "category": "food",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "During this Round, all your characters will use 1 less Elemental Die when using their Skill next time. (A character can consume at most 1 Food per Round)",
    "imageUrl": "https://img.game8.co/3809965/d8105617b17de94912d2bc17cc4c472c.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "glittering_gemstones",
    "name": "Glittering Gemstones",
    "category": "food",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "The target character gains 1 additional Max HP.",
    "imageUrl": "https://img.game8.co/4062885/be7e31dbdededa6fa4348c36d4b929ff.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "jueyun_guoba",
    "name": "Jueyun Guoba",
    "category": "food",
    "cost": {},
    "isFastAction": true,
    "description": "During this Round, the target character's next Normal Attack deals +1 DMG. (A character can consume at most 1 Food per Round)",
    "imageUrl": "https://img.game8.co/3621102/abef13f28d19304575943ef180fc0ab1.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "lotus_flower_crisp",
    "name": "Lotus Flower Crisp",
    "category": "food",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "During this Round, the target character takes -3 DMG the next time. (A character can consume at most 1 Food per Round.) [:case:end] [:case:begin(%q(During this Round, the target character takes -3 DMG the next time. (A character can consume at most 1 Food per Round.)).blank?)] Effect TBD [:case:end]",
    "imageUrl": "https://img.game8.co/3621220/2fa14029c1cbfa63c50c9a0964bc28db.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "matsutake_meat_rolls",
    "name": "Matsutake Meat Rolls",
    "category": "food",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "Heal the target character for 2 HP. For the next 3 Rounds, heal this character for 1 HP again during the End Phase.",
    "imageUrl": "https://img.game8.co/3829083/d03a37fdd9f2d551fa82d1efa2181e3e.png/show",
    "effect": {
      "type": "heal",
      "amount": 2,
      "target": "selected"
    }
  },
  {
    "id": "minty_meat_rolls",
    "name": "Minty Meat Rolls",
    "category": "food",
    "cost": {},
    "isFastAction": true,
    "description": "from lasting until end of turn to only 3 Normal Attacks until end of turn.",
    "imageUrl": "https://img.game8.co/3621174/2e756b57cb6ceae71bf428c4da53e68a.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "mondstadt_hash_brown",
    "name": "Mondstadt Hash Brown",
    "category": "food",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "Heal the target character for 2 HP . (A character can consume at most 1 Food per Round)",
    "imageUrl": "https://img.game8.co/3621217/538775e2e59924d85df117cc143e1120.png/show",
    "effect": {
      "type": "heal",
      "amount": 2,
      "target": "selected"
    }
  },
  {
    "id": "mushroom_pizza",
    "name": "Mushroom Pizza",
    "category": "food",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "Heal the target character for 1 HP . For the next two Rounds, heal this character for 1HP again at the End Phase. (A character can consume at most 1 Food per Round )",
    "imageUrl": "https://img.game8.co/3621218/02045fcc70c405dc658ea3df344f9710.png/show",
    "effect": {
      "type": "heal",
      "amount": 1,
      "target": "selected"
    }
  },
  {
    "id": "mystique_soup",
    "name": "Mystique Soup",
    "category": "food",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "Select 1 of 3 random effects to be performed on the target character. (A character can consume at most 1 Food per Round) Mystique Soup: Fury During this Round, the target character deals +2 DMG the next time they deal DMG. Mystique Soup: Healing Heal the target character for 2 HP . Mystique Soup: Inspiration Target character gains 1 extra Max HP . Mystique Soup: Providence During this Round, the target character uses 2 less Elemental Dice when using their Skill next time. Mystique Soup: Serenity During this Round, the target character takes -2 DMG the next time they take DMG. Mystique Soup: Soothing During this Round, your target character takes -1 DMG . (Max 3 times)",
    "imageUrl": "https://img.game8.co/4151024/25d13d35ecf8a289eb9514a579e80835.png/show",
    "effect": {
      "type": "heal",
      "amount": 2,
      "target": "selected"
    }
  },
  {
    "id": "northern_smoked_chicken",
    "name": "Northern Smoked Chicken",
    "category": "food",
    "cost": {},
    "isFastAction": true,
    "description": "During this Round, the target character's next Normal Attack costs 1 less Unaligned Element . (A character can consume at most 1 Food per Round)",
    "imageUrl": "https://img.game8.co/3620993/1ca15f3b1cc4ff189ba849bb4255a5ec.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "puff_pops",
    "name": "Puff Pops",
    "category": "food",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "The next 3 times a card whose name was not in your initial deck is added to your Hand, heal your target character for 1 HP .",
    "imageUrl": "https://img.game8.co/4080294/6d665df1219c86ffd5b56f390fd3969a.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "rainbow_macarons",
    "name": "Rainbow Macarons",
    "category": "food",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "Heal the target character for 1 HP. The next 3 times this character takes DMG, they will also heal 1 HP afterward. (A character can consume at most 1% Food per Round)",
    "imageUrl": "https://img.game8.co/3871779/d5da9a83dbc27e6b195b62b04daf3ae6.png/show",
    "effect": {
      "type": "heal",
      "amount": 1,
      "target": "selected"
    }
  },
  {
    "id": "sashimi_platter",
    "name": "Sashimi Platter",
    "category": "food",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "Before this Round ends, the target character's Normal Attacks deal +1 DMG. (A character can consume at most 1 Food per Round)",
    "imageUrl": "https://img.game8.co/3705998/b2db1112e28bf6c9dafffa2f24612baa.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 1,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "saurus_crackers",
    "name": "Saurus Crackers",
    "category": "food",
    "cost": {},
    "isFastAction": true,
    "description": "During this Round, the target character will use 1 less Elemental Die the next time they use a Technique. (A character can consume at most 1 Food per Round)",
    "imageUrl": "https://img.game8.co/4062893/6789793a54c7ed1717c73d3ce313ff20.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "sing_your_heart_out",
    "name": "Sing Your Heart Out",
    "category": "food",
    "cost": {
      "unaligned": 3
    },
    "isFastAction": true,
    "description": "All of your characters gain Satiated . Draw 3 cards and use 1 fewer Elemental Die for the next 2 character switches. (A character can consume at most 1 Food per Round)",
    "imageUrl": "https://img.game8.co/4172440/0de4faaefd1d0075aa3c3fb3fa6d1e7e.png/show",
    "effect": {
      "type": "draw",
      "count": 3
    }
  },
  {
    "id": "sweet_madame",
    "name": "Sweet Madame",
    "category": "food",
    "cost": {},
    "isFastAction": true,
    "requiresTargetCharacter": true,
    "description": "Heal the target character for 1 HP . (A character can consume at most 1 Food per Round )",
    "imageUrl": "https://img.game8.co/3621173/c92515614feb66ebb92e4db1648f8c01.png/show",
    "effect": {
      "type": "heal",
      "amount": 1,
      "target": "selected"
    }
  },
  {
    "id": "tandoori_roast_chicken",
    "name": "Tandoori Roast Chicken",
    "category": "food",
    "cost": {
      "unaligned": 2
    },
    "isFastAction": true,
    "description": "During this Round, all your characters' next Elemental Skills deal +2 DMG. (A character can consume at most 1 Food per Round)",
    "imageUrl": "https://img.game8.co/3706004/aa942f462dfe8f9fa79588f394c2c2e2.png/show",
    "effect": {
      "type": "damageBonus",
      "amount": 2,
      "usages": 1,
      "element": "any"
    }
  },
  {
    "id": "teyvat_fried_egg",
    "name": "Teyvat Fried Egg",
    "category": "food",
    "cost": {
      "anySame": 3
    },
    "isFastAction": true,
    "description": "Revives the target character and heals that character for 1 HP. (You can only revive 1 character via Food per Round, and a character can consume at most 1 Food per Round)",
    "imageUrl": "https://img.game8.co/3706002/8732708d4e4b9e69c11c85b6b37227e9.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "fatui_conspiracy",
    "name": "Fatui Conspiracy",
    "category": "event",
    "cost": {
      "anySame": 2
    },
    "isFastAction": true,
    "description": "Create 1 Fatui Ambusher of a random type on the opponent's field. (You must have at least 2 Fatui characters in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3705980/d1054d43724d9b2fe6b17b732807cdfc.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "nature_and_wisdom",
    "name": "Nature and Wisdom",
    "category": "event",
    "cost": {
      "anySame": 1
    },
    "isFastAction": true,
    "description": "Draw 1 card. After that, switch any cards in your hand. (You must have at least 2 Sumeru characters in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3706005/b6ea64b6316c2199cdc4e37a6d2968aa.png/show",
    "effect": {
      "type": "draw",
      "count": 1
    }
  },
  {
    "id": "stone_and_contracts",
    "name": "Stone and Contracts",
    "category": "event",
    "cost": {
      "unaligned": 3
    },
    "isFastAction": true,
    "description": "When the Action Phase of the next Round begins: Create 3 Omni Element and draw 1 card. (You must have at least 2 Liyue characters in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3706001/b98d4737aafc2ff7f83fb369816c8945.png/show",
    "effect": {
      "type": "gainOmni",
      "count": 3
    }
  },
  {
    "id": "thunder_and_eternity",
    "name": "Thunder and Eternity",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "Convert all your Elemental Dice to the Type of the active character. (You must have at least 2 Inazuman characters in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3706008/5bdfe5c5a1f51b0509563100adf66995.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  },
  {
    "id": "wind_and_freedom",
    "name": "Wind and Freedom",
    "category": "event",
    "cost": {},
    "isFastAction": true,
    "description": "In this Round, when an opposing character is defeated during your Action , you can continue to act again when that action ends. Usage(s) : 1 (You must have at least 2 Mondstadt characters in your deck to add this card to your deck.)",
    "imageUrl": "https://img.game8.co/3706006/c63fa645f38a285c217d599bd919a5a7.png/show",
    "effect": {
      "type": "draw",
      "count": 0
    }
  }
];
