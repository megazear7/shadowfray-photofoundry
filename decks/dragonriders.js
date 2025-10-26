var test = [
    {
      "name": "Mountain",
      "copies": 8,
      "card": {
        "name": "Mountain",
        "type": "mana_land",
        "id": "MTN-001",
        "cost": {
          "mana": []
        },
        "description": "{T}: Add {R}.",
        "rarity": "common",
        "abilities": [
          {
            "ability_type": "activated",
            "name": "Mountain Mana",
            "effect": "Add {R} to your mana pool.",
            "cost": "{T}"
          }
        ],
        "mana_land": {
          "mana_land_type": "basic",
          "mana_produced": [
            {
              "mana_type": "red",
              "value": "{R}"
            }
          ]
        }
      }
    },
    {
      "name": "Plains",
      "copies": 8,
      "card": {
        "name": "Plains",
        "type": "mana_land",
        "id": "PLN-001",
        "cost": {
          "mana": []
        },
        "description": "{T}: Add {W}.",
        "rarity": "common",
        "abilities": [
          {
            "ability_type": "activated",
            "name": "Plains Mana",
            "effect": "Add {W} to your mana pool.",
            "cost": "{T}"
          }
        ],
        "mana_land": {
          "mana_land_type": "basic",
          "mana_produced": [
            {
              "mana_type": "white",
              "value": "{W}"
            }
          ]
        }
      }
    }
]

var dragonriders = {
  "name": "Dragon Riders",
  "description": "A fast-paced Red-White deck centered on Dragon and Rider synergies. Riders grant haste and buffs to Dragons, enabling early aggression and overwhelming the opponent with piercing attacks to rapidly accumulate Veilstones. Curve-out plays lead to dominant boards by turn 4-5.",
  "total_cards": 40,
  "strategy": "Play lands, drop Sky Riders for haste, follow with Handlers for buffs, then Flamewing Drakes and Wyrmlord Riders to pierce through defenses and claim Veilstones.",
  "cards": [
    {
      "name": "Mountain",
      "copies": 8,
      "card": {
        "name": "Mountain",
        "type": "mana_land",
        "id": "MTN-001",
        "cost": {
          "mana": []
        },
        "description": "{T}: Add {R}.",
        "rarity": "common",
        "abilities": [
          {
            "ability_type": "activated",
            "name": "Mountain Mana",
            "effect": "Add {R} to your mana pool.",
            "cost": "{T}"
          }
        ],
        "mana_land": {
          "mana_land_type": "basic",
          "mana_produced": [
            {
              "mana_type": "red",
              "value": "{R}"
            }
          ]
        }
      }
    },
    {
      "name": "Plains",
      "copies": 8,
      "card": {
        "name": "Plains",
        "type": "mana_land",
        "id": "PLN-001",
        "cost": {
          "mana": []
        },
        "description": "{T}: Add {W}.",
        "rarity": "common",
        "abilities": [
          {
            "ability_type": "activated",
            "name": "Plains Mana",
            "effect": "Add {W} to your mana pool.",
            "cost": "{T}"
          }
        ],
        "mana_land": {
          "mana_land_type": "basic",
          "mana_produced": [
            {
              "mana_type": "white",
              "value": "{W}"
            }
          ]
        }
      }
    },
    {
      "name": "Dragon's Aerie",
      "copies": 4,
      "card": {
        "name": "Dragon's Aerie",
        "type": "mana_land",
        "id": "DRG-L001",
        "cost": {
          "mana": []
        },
        "description": "{T}: Add {R} or {W}.",
        "rarity": "common",
        "abilities": [
          {
            "ability_type": "activated",
            "name": "Aerie Mana",
            "effect": "Add {R} or {W} to your mana pool.",
            "cost": "{T}"
          }
        ],
        "mana_land": {
          "mana_land_type": "dual",
          "mana_produced": [
            {
              "mana_type": "red",
              "value": "{R}"
            },
            {
              "mana_type": "white",
              "value": "{W}"
            }
          ]
        }
      }
    },
    {
      "name": "Sky Rider",
      "copies": 4,
      "card": {
        "name": "Sky Rider",
        "type": "creature",
        "id": "DRG-002",
        "cost": {
          "mana": [
            {
              "type": "white",
              "value": "{W}"
            }
          ]
        },
        "description": "Scouts the skies for worthy dragons to bond with.",
        "rarity": "common",
        "abilities": [
          {
            "ability_type": "continuous",
            "name": "Draconic Bond",
            "effect": "Dragon creatures you control have haste.",
            "cost": "none"
          }
        ],
        "creature": {
          "creature_type": "Rider",
          "level": 2,
          "attribute": "white",
          "attack": 2,
          "defense": 1,
          "features": [
            "haste"
          ]
        }
      }
    },
    {
      "name": "Dragon Handler",
      "copies": 4,
      "card": {
        "name": "Dragon Handler",
        "type": "creature",
        "id": "DRG-003",
        "cost": {
          "mana": [
            {
              "type": "colorless",
              "value": "{1}"
            },
            {
              "type": "white",
              "value": "{W}"
            }
          ]
        },
        "description": "Trained to control even the wildest wyrms.",
        "rarity": "uncommon",
        "abilities": [
          {
            "ability_type": "continuous",
            "name": "Handler's Will",
            "effect": "Rider and Dragon creatures you control get +1/+1.",
            "cost": "none"
          }
        ],
        "creature": {
          "creature_type": "Rider",
          "level": 3,
          "attribute": "white",
          "attack": 1,
          "defense": 3,
          "features": []
        }
      }
    },
    {
      "name": "Flamewing Drake",
      "copies": 4,
      "card": {
        "name": "Flamewing Drake",
        "type": "creature",
        "id": "DRG-004",
        "cost": {
          "mana": [
            {
              "type": "colorless",
              "value": "{1}"
            },
            {
              "type": "colorless",
              "value": "{1}"
            },
            {
              "type": "red",
              "value": "{R}"
            },
            {
              "type": "red",
              "value": "{R}"
            }
          ]
        },
        "description": "Its wings ignite the air as it dives.",
        "rarity": "uncommon",
        "abilities": [
          {
            "ability_type": "activated",
            "name": "Flame Dive",
            "effect": "Tap: Flamewing Drake deals 2 damage to any target. Activate only if it attacked this turn.",
            "cost": "{T}"
          }
        ],
        "creature": {
          "creature_type": "Dragon",
          "level": 4,
          "attribute": "red",
          "attack": 4,
          "defense": 3,
          "features": [
            "first_strike",
            "piercing"
          ]
        }
      }
    },
    {
      "name": "Wyrmlord Rider",
      "copies": 4,
      "card": {
        "name": "Wyrmlord Rider",
        "type": "creature",
        "id": "DRG-005",
        "cost": {
          "mana": [
            {
              "type": "colorless",
              "value": "{1}"
            },
            {
              "type": "colorless",
              "value": "{1}"
            },
            {
              "type": "colorless",
              "value": "{1}"
            },
            {
              "type": "red",
              "value": "{R}"
            },
            {
              "type": "white",
              "value": "{W}"
            }
          ]
        },
        "description": "Commands legions of drakes from atop his ancient wyrm.",
        "rarity": "rare",
        "abilities": [
          {
            "ability_type": "activated",
            "name": "Wyrm Charge",
            "effect": "Wyrmlord Rider gets +3/+0 until end of turn.",
            "cost": "{2}{R}"
          }
        ],
        "creature": {
          "creature_type": "Dragon Rider",
          "level": 6,
          "attribute": "multicolor",
          "attack": 5,
          "defense": 5,
          "features": [
            "piercing"
          ]
        }
      }
    },
    {
      "name": "Dragon Saddle",
      "copies": 4,
      "card": {
        "name": "Dragon Saddle",
        "type": "enchantment",
        "id": "DRG-006",
        "cost": {
          "mana": [
            {
              "type": "colorless",
              "value": "{1}"
            },
            {
              "type": "white",
              "value": "{W}"
            }
          ]
        },
        "description": "Enchant creature\nEnchanted creature gets +2/+2 and gains piercing.",
        "rarity": "uncommon",
        "abilities": [
          {
            "ability_type": "continuous",
            "name": "Saddle Boost",
            "effect": "Enchanted creature gets +2/+2 and gains piercing.",
            "cost": "none"
          }
        ],
        "enchantment": {
          "enchantment_type": "aura",
          "target": "creature"
        }
      }
    },
    {
      "name": "Wyrm Hatchling",
      "copies": 4,
      "card": {
        "name": "Wyrm Hatchling",
        "type": "creature",
        "id": "DRG-007",
        "cost": {
          "mana": [
            {
              "type": "red",
              "value": "{R}"
            }
          ]
        },
        "description": "Born ready to take to the skies.",
        "rarity": "common",
        "abilities": [
          {
            "ability_type": "continuous",
            "name": "Skyborn",
            "effect": "Cannot be blocked except by Riders or Dragons.",
            "cost": "none"
          }
        ],
        "creature": {
          "creature_type": "Dragon",
          "level": 1,
          "attribute": "red",
          "attack": 2,
          "defense": 1,
          "features": [
            "haste"
          ]
        }
      }
    },
    {
      "name": "Ridgeback Drake",
      "copies": 4,
      "card": {
        "name": "Ridgeback Drake",
        "type": "creature",
        "id": "DRG-008",
        "cost": {
          "mana": [
            {
              "type": "colorless",
              "value": "{2}"
            },
            {
              "type": "red",
              "value": "{R}"
            }
          ]
        },
        "description": "Its armored scales deflect blades and spells alike.",
        "rarity": "common",
        "abilities": [],
        "creature": {
          "creature_type": "Dragon",
          "level": 3,
          "attribute": "red",
          "attack": 3,
          "defense": 4,
          "features": [
            "piercing"
          ]
        }
      }
    },
    {
      "name": "Aerial Scout",
      "copies": 4,
      "card": {
        "name": "Aerial Scout",
        "type": "creature",
        "id": "DRG-009",
        "cost": {
          "mana": [
            {
              "type": "white",
              "value": "{1}"
            },
            {
              "type": "white",
              "value": "{W}"
            }
          ]
        },
        "description": "Maps the battlefield from above, revealing weaknesses.",
        "rarity": "common",
        "abilities": [
          {
            "ability_type": "triggered",
            "name": "Scout's Vigil",
            "effect": "When Aerial Scout enters the battlefield, target Dragon you control gains +1/+1 until end of turn.",
            "cost": "none"
          }
        ],
        "creature": {
          "creature_type": "Rider",
          "level": 2,
          "attribute": "white",
          "attack": 2,
          "defense": 2,
          "features": [
            "haste"
          ]
        }
      }
    },
    {
      "name": "Drakebond Veteran",
      "copies": 4,
      "card": {
        "name": "Drakebond Veteran",
        "type": "creature",
        "id": "DRG-010",
        "cost": {
          "mana": [
            {
              "type": "colorless",
              "value": "{2}"
            },
            {
              "type": "white",
              "value": "{W}"
            }
          ]
        },
        "description": "Veterans of countless aerial battles.",
        "rarity": "uncommon",
        "abilities": [
          {
            "ability_type": "continuous",
            "name": "Bonded Might",
            "effect": "Dragons you control have first strike.",
            "cost": "none"
          }
        ],
        "creature": {
          "creature_type": "Rider",
          "level": 4,
          "attribute": "white",
          "attack": 3,
          "defense": 3,
          "features": []
        }
      }
    },
    {
      "name": "Stormscale Wyvern",
      "copies": 4,
      "card": {
        "name": "Stormscale Wyvern",
        "type": "creature",
        "id": "DRG-011",
        "cost": {
          "mana": [
            {
              "type": "red",
              "value": "{3}"
            },
            {
              "type": "red",
              "value": "{R}"
            }
          ]
        },
        "description": "Calls forth lightning with every flap of its wings.",
        "rarity": "rare",
        "abilities": [
          {
            "ability_type": "triggered",
            "name": "Stormcall",
            "effect": "When Stormscale Wyvern attacks, it deals 1 damage to each opponent creature.",
            "cost": "none"
          }
        ],
        "creature": {
          "creature_type": "Dragon",
          "level": 5,
          "attribute": "red",
          "attack": 5,
          "defense": 4,
          "features": [
            "first_strike"
          ]
        }
      }
    }
  ]
};
