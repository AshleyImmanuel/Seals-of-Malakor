// Seals of Malakor — 8-Act "Seven Seals" Story, 15 Custom Bosses & Final Boss Dimension
// Custom Final Boss Dimension: mythic_realms:throne_of_seals
// Final Boss: Malakor, Architect of the Fracture (multi-phase fight)
//
// Admin toggle: set ENABLE_STORY_GATES = false OR run `/story gate off` in-game for free-roam.
// Admin safety override: `/story unlock seal_1` .. `/story unlock seal_7` prevents any softlock.

const ENABLE_STORY_GATES = true
const FINAL_DIM = 'mythic_realms:throne_of_seals'

// Bonus loot pool awarded on EVERY required story boss kill (stacks with native mod weapon/armor drops)
const BONUS_BOSS_LOOT = [
  { cmd: 'minecraft:enchanted_golden_apple 2', label: '2x Enchanted Golden Apple' },
  { cmd: 'minecraft:totem_of_undying 1', label: '1x Totem of Undying' },
  { cmd: 'minecraft:netherite_upgrade_smithing_template 1', label: '1x Netherite Upgrade Template' },
  { cmd: 'minecraft:nether_star 1', label: '1x Nether Star' },
  { cmd: 'minecraft:heavy_core 1', label: '1x Heavy Core' },
  { cmd: 'minecraft:experience_bottle 24', label: '24x Bottle o\' Enchanting' }
]

const CUSTOM_GUARDIANS = {
  // --- Act III: The Bumblezone (2 bosses) ---
  swarm: {
    key: 'swarm_herald',
    name: 'Swarm Herald',
    dimension: 'the_bumblezone:the_bumblezone',
    entity: 'minecraft:skeleton',
    tag: 'mythic_guardian_swarm',
    lore: 'Vanguard of the Hive who executes trespassers before the Sovereign wakes.',
    rewardLabel: 'Stinger Bow (Power V / Punch II / Unbreaking III) + 2 Totems',
    rewards: [
      'minecraft:bow[custom_name=\'{"text":"Stinger Bow","color":"yellow","bold":true,"italic":false}\',lore=[\'{"text":"Fires with the sting of a thousand bees","color":"gray","italic":true}\'],enchantments={levels:{power:5,punch:2,unbreaking:3,infinity:1}}] 1',
      'minecraft:totem_of_undying 2'
    ],
    xp: 700,
    nbt: '{CustomName:\'{"text":"Swarm Herald","color":"yellow","bold":true}\',CustomNameVisible:1b,Glowing:1b,PersistenceRequired:1b,Tags:["mythic_guardian_swarm"],ArmorItems:[{id:"minecraft:golden_boots",count:1},{id:"minecraft:golden_leggings",count:1},{id:"minecraft:golden_chestplate",count:1},{id:"minecraft:golden_helmet",count:1}],HandItems:[{id:"minecraft:bow",count:1},{}],active_effects:[{id:"minecraft:health_boost",duration:-1,amplifier:14b,show_particles:0b},{id:"minecraft:instant_health",duration:20,amplifier:10b,show_particles:0b},{id:"minecraft:resistance",duration:-1,amplifier:1b,show_particles:0b},{id:"minecraft:speed",duration:-1,amplifier:1b,show_particles:0b}]}'
  },
  amber: {
    key: 'amber_sovereign',
    name: 'Amber Sovereign',
    dimension: 'the_bumblezone:the_bumblezone',
    entity: 'minecraft:wither_skeleton',
    tag: 'mythic_guardian_amber',
    lore: 'Once protector of the Golden Swarm, now maddened by the shattered Amber Seal.',
    rewardLabel: 'Crown of the Golden Swarm (Prot V Helmet) + 3 God Apples + 2 Totems',
    rewards: [
      'minecraft:netherite_helmet[custom_name=\'{"text":"Crown of the Golden Swarm","color":"gold","bold":true,"italic":false}\',lore=[\'{"text":"Relic of the Amber Seal","color":"yellow","italic":true}\',\'{"text":"Taken from the Amber Sovereign","color":"gray","italic":false}\'],enchantments={levels:{protection:5,unbreaking:3,respiration:3,aqua_affinity:1,mending:1}}] 1',
      'minecraft:enchanted_golden_apple 3',
      'minecraft:totem_of_undying 2'
    ],
    xp: 1200,
    nbt: '{CustomName:\'{"text":"Amber Sovereign","color":"gold","bold":true}\',CustomNameVisible:1b,Glowing:1b,PersistenceRequired:1b,Tags:["mythic_guardian_amber"],ArmorItems:[{id:"minecraft:golden_boots",count:1},{id:"minecraft:golden_leggings",count:1},{id:"minecraft:golden_chestplate",count:1},{id:"minecraft:golden_helmet",count:1}],HandItems:[{id:"minecraft:golden_sword",count:1},{}],active_effects:[{id:"minecraft:health_boost",duration:-1,amplifier:18b,show_particles:0b},{id:"minecraft:instant_health",duration:20,amplifier:10b,show_particles:0b},{id:"minecraft:resistance",duration:-1,amplifier:1b,show_particles:0b},{id:"minecraft:strength",duration:-1,amplifier:2b,show_particles:0b},{id:"minecraft:speed",duration:-1,amplifier:1b,show_particles:0b}]}'
  },

  // --- Act III: Tropicraft (2 bosses) ---
  reef: {
    key: 'reef_executioner',
    name: 'Reef Executioner',
    dimension: 'tropicraft:tropics',
    entity: 'minecraft:zombie',
    tag: 'mythic_guardian_reef',
    lore: 'Brutal enforcer patrolling the sunken ruins for the Tide Marauder.',
    rewardLabel: 'Coral Cleaver (Sharpness VI / Looting III) + 2 God Apples',
    rewards: [
      'minecraft:diamond_axe[custom_name=\'{"text":"Coral Cleaver","color":"aqua","bold":true,"italic":false}\',lore=[\'{"text":"Salt-hardened blade of the outer reef","color":"gray","italic":true}\'],enchantments={levels:{sharpness:6,looting:3,unbreaking:3,mending:1}}] 1',
      'minecraft:enchanted_golden_apple 2'
    ],
    xp: 750,
    nbt: '{CustomName:\'{"text":"Reef Executioner","color":"dark_aqua","bold":true}\',CustomNameVisible:1b,Glowing:1b,PersistenceRequired:1b,Tags:["mythic_guardian_reef"],ArmorItems:[{id:"minecraft:diamond_boots",count:1},{id:"minecraft:diamond_leggings",count:1},{id:"minecraft:diamond_chestplate",count:1},{id:"minecraft:turtle_helmet",count:1}],HandItems:[{id:"minecraft:diamond_axe",count:1},{}],active_effects:[{id:"minecraft:health_boost",duration:-1,amplifier:15b,show_particles:0b},{id:"minecraft:instant_health",duration:20,amplifier:10b,show_particles:0b},{id:"minecraft:resistance",duration:-1,amplifier:1b,show_particles:0b},{id:"minecraft:strength",duration:-1,amplifier:1b,show_particles:0b}]}'
  },
  tide: {
    key: 'tide_marauder',
    name: 'Tide Marauder',
    dimension: 'tropicraft:tropics',
    entity: 'minecraft:drowned',
    tag: 'mythic_guardian_tide',
    lore: 'Warlord of the drowned reefs who stole the Tide Seal to rule the Tropics.',
    rewardLabel: 'Tidebreaker Trident (Impaling VI / Loyalty III / Channeling) + Heart of the Sea + 2 God Apples',
    rewards: [
      'minecraft:trident[custom_name=\'{"text":"Tidebreaker Trident","color":"aqua","bold":true,"italic":false}\',lore=[\'{"text":"Relic of the Tide Seal","color":"blue","italic":true}\',\'{"text":"Storms answer its call","color":"gray","italic":false}\'],enchantments={levels:{impaling:6,loyalty:3,channeling:1,unbreaking:3,mending:1}}] 1',
      'minecraft:heart_of_the_sea 1',
      'minecraft:enchanted_golden_apple 2'
    ],
    xp: 1400,
    nbt: '{CustomName:\'{"text":"Tide Marauder","color":"aqua","bold":true}\',CustomNameVisible:1b,Glowing:1b,PersistenceRequired:1b,Tags:["mythic_guardian_tide"],ArmorItems:[{id:"minecraft:diamond_boots",count:1},{id:"minecraft:diamond_leggings",count:1},{id:"minecraft:diamond_chestplate",count:1},{id:"minecraft:diamond_helmet",count:1}],HandItems:[{id:"minecraft:trident",count:1},{}],active_effects:[{id:"minecraft:health_boost",duration:-1,amplifier:20b,show_particles:0b},{id:"minecraft:instant_health",duration:20,amplifier:10b,show_particles:0b},{id:"minecraft:resistance",duration:-1,amplifier:1b,show_particles:0b},{id:"minecraft:strength",duration:-1,amplifier:2b,show_particles:0b},{id:"minecraft:speed",duration:-1,amplifier:1b,show_particles:0b}]}'
  },

  // --- Act IV: Voidscape (2 bosses) ---
  hollow: {
    key: 'hollow_echo',
    name: 'Hollow Echo',
    dimension: 'voidscape:void',
    entity: 'minecraft:phantom',
    tag: 'mythic_guardian_hollow',
    lore: 'A screaming shard of the first world haunting the space beneath bedrock.',
    rewardLabel: 'Echo Greaves (Prot V / Feather Falling IV) + 2 Totems',
    rewards: [
      'minecraft:netherite_boots[custom_name=\'{"text":"Echo Greaves","color":"dark_purple","bold":true,"italic":false}\',lore=[\'{"text":"Muffled by the silence of Voidscape","color":"gray","italic":true}\'],enchantments={levels:{protection:5,feather_falling:4,unbreaking:4,mending:1}}] 1',
      'minecraft:totem_of_undying 2'
    ],
    xp: 900,
    nbt: '{CustomName:\'{"text":"Hollow Echo","color":"light_purple","bold":true}\',CustomNameVisible:1b,Glowing:1b,PersistenceRequired:1b,Size:6,Tags:["mythic_guardian_hollow"],active_effects:[{id:"minecraft:health_boost",duration:-1,amplifier:16b,show_particles:0b},{id:"minecraft:instant_health",duration:20,amplifier:10b,show_particles:0b},{id:"minecraft:resistance",duration:-1,amplifier:1b,show_particles:0b},{id:"minecraft:strength",duration:-1,amplifier:2b,show_particles:0b}]}'
  },
  void: {
    key: 'void_sentinel',
    name: 'Void Sentinel',
    dimension: 'voidscape:void',
    entity: 'minecraft:enderman',
    tag: 'mythic_guardian_void',
    lore: 'A silent watcher forged below bedrock, devouring light to guard the Void Seal.',
    rewardLabel: "Voidwalker Shroud (Elytra Unbreaking V / Mending) + Heavy Core + Nether Star",
    rewards: [
      'minecraft:elytra[custom_name=\'{"text":"Voidwalker Shroud","color":"dark_purple","bold":true,"italic":false}\',lore=[\'{"text":"Relic of the Void Seal","color":"light_purple","italic":true}\',\'{"text":"Woven from silent abyssal wings","color":"gray","italic":false}\'],enchantments={levels:{unbreaking:5,mending:1}}] 1',
      'minecraft:heavy_core 1',
      'minecraft:nether_star 1'
    ],
    xp: 1800,
    nbt: '{CustomName:\'{"text":"Void Sentinel","color":"dark_purple","bold":true}\',CustomNameVisible:1b,Glowing:1b,PersistenceRequired:1b,Tags:["mythic_guardian_void"],active_effects:[{id:"minecraft:health_boost",duration:-1,amplifier:24b,show_particles:0b},{id:"minecraft:instant_health",duration:20,amplifier:10b,show_particles:0b},{id:"minecraft:resistance",duration:-1,amplifier:2b,show_particles:0b},{id:"minecraft:strength",duration:-1,amplifier:2b,show_particles:0b},{id:"minecraft:speed",duration:-1,amplifier:1b,show_particles:0b}]}'
  },

  // --- Act VI: The Lost Cities (3 bosses) ---
  ashen: {
    key: 'ashen_juggernaut',
    name: 'Ashen Juggernaut',
    dimension: 'lostcities:lostcity',
    entity: 'minecraft:iron_golem',
    tag: 'mythic_guardian_ashen',
    lore: 'War-construct of the old city, still marching through empty ash-choked streets.',
    rewardLabel: 'Bastion Chestplate (Prot V / Thorns III) + 3 God Apples',
    rewards: [
      'minecraft:netherite_chestplate[custom_name=\'{"text":"Bastion Chestplate","color":"gray","bold":true,"italic":false}\',lore=[\'{"text":"Salvaged from the first metropolis","color":"gray","italic":true}\'],enchantments={levels:{protection:5,thorns:3,unbreaking:4,mending:1}}] 1',
      'minecraft:enchanted_golden_apple 3'
    ],
    xp: 1000,
    nbt: '{CustomName:\'{"text":"Ashen Juggernaut","color":"gray","bold":true}\',CustomNameVisible:1b,Glowing:1b,PersistenceRequired:1b,Tags:["mythic_guardian_ashen"],active_effects:[{id:"minecraft:health_boost",duration:-1,amplifier:22b,show_particles:0b},{id:"minecraft:instant_health",duration:20,amplifier:10b,show_particles:0b},{id:"minecraft:resistance",duration:-1,amplifier:2b,show_particles:0b},{id:"minecraft:strength",duration:-1,amplifier:2b,show_particles:0b}]}'
  },
  sniper: {
    key: 'skyline_sniper',
    name: 'Skyline Sniper',
    dimension: 'lostcities:lostcity',
    entity: 'minecraft:pillager',
    tag: 'mythic_guardian_sniper',
    lore: 'Marksman perched atop shattered towers protecting the Overseer.',
    rewardLabel: 'Skyline Crossbow (Quick Charge III / Multishot / Piercing IV) + 2 Totems',
    rewards: [
      'minecraft:crossbow[custom_name=\'{"text":"Skyline Crossbow","color":"red","bold":true,"italic":false}\',lore=[\'{"text":"Zeroed from the highest ruined spire","color":"gray","italic":true}\'],enchantments={levels:{quick_charge:3,piercing:4,unbreaking:4,mending:1}}] 1',
      'minecraft:totem_of_undying 2'
    ],
    xp: 1000,
    nbt: '{CustomName:\'{"text":"Skyline Sniper","color":"gold","bold":true}\',CustomNameVisible:1b,Glowing:1b,PersistenceRequired:1b,Tags:["mythic_guardian_sniper"],HandItems:[{id:"minecraft:crossbow",count:1},{}],active_effects:[{id:"minecraft:health_boost",duration:-1,amplifier:18b,show_particles:0b},{id:"minecraft:instant_health",duration:20,amplifier:10b,show_particles:0b},{id:"minecraft:resistance",duration:-1,amplifier:1b,show_particles:0b},{id:"minecraft:speed",duration:-1,amplifier:2b,show_particles:0b}]}'
  },
  ruin: {
    key: 'ruin_overseer',
    name: 'Ruin Overseer',
    dimension: 'lostcities:lostcity',
    entity: 'minecraft:piglin_brute',
    tag: 'mythic_guardian_ruin',
    lore: 'Last commander of the fallen metropolis, bound eternally to the Ruin Seal.',
    rewardLabel: 'Metropolis Breaker (Mace Density VI / Wind Burst II) + Netherite Template + 4 God Apples',
    rewards: [
      'minecraft:mace[custom_name=\'{"text":"Metropolis Breaker","color":"red","bold":true,"italic":false}\',lore=[\'{"text":"Relic of the Ruin Seal","color":"gold","italic":true}\',\'{"text":"Brought the old skyline down","color":"gray","italic":false}\'],enchantments={levels:{density:6,wind_burst:2,unbreaking:3,mending:1}}] 1',
      'minecraft:netherite_upgrade_smithing_template 1',
      'minecraft:enchanted_golden_apple 4'
    ],
    xp: 2200,
    nbt: '{CustomName:\'{"text":"Ruin Overseer","color":"red","bold":true}\',CustomNameVisible:1b,Glowing:1b,PersistenceRequired:1b,IsImmuneToZombification:1b,Tags:["mythic_guardian_ruin"],ArmorItems:[{id:"minecraft:netherite_boots",count:1},{id:"minecraft:netherite_leggings",count:1},{id:"minecraft:netherite_chestplate",count:1},{id:"minecraft:netherite_helmet",count:1}],HandItems:[{id:"minecraft:netherite_axe",count:1},{}],active_effects:[{id:"minecraft:health_boost",duration:-1,amplifier:26b,show_particles:0b},{id:"minecraft:instant_health",duration:20,amplifier:10b,show_particles:0b},{id:"minecraft:resistance",duration:-1,amplifier:2b,show_particles:0b},{id:"minecraft:strength",duration:-1,amplifier:3b,show_particles:0b},{id:"minecraft:speed",duration:-1,amplifier:1b,show_particles:0b}]}'
  },

  // --- Act VI: Ad Astra — ONE unique boss per planet (5 bosses!) ---
  lunar: {
    key: 'lunar_ravager',
    name: 'Lunar Ravager',
    dimension: 'ad_astra:moon',
    entity: 'minecraft:wither_skeleton',
    tag: 'mythic_guardian_lunar',
    lore: 'First sentinel left behind when the Architects launched from the Moon.',
    rewardLabel: 'Moonstride Leggings (Prot V / Swift Sneak III) + 2 God Apples',
    rewards: [
      'minecraft:netherite_leggings[custom_name=\'{"text":"Moonstride Leggings","color":"white","bold":true,"italic":false}\',lore=[\'{"text":"Feather-light lunar alloy","color":"gray","italic":true}\'],enchantments={levels:{protection:5,swift_sneak:3,unbreaking:4,mending:1}}] 1',
      'minecraft:enchanted_golden_apple 2'
    ],
    xp: 900,
    nbt: '{CustomName:\'{"text":"Lunar Ravager","color":"white","bold":true}\',CustomNameVisible:1b,Glowing:1b,PersistenceRequired:1b,Tags:["mythic_guardian_lunar"],ArmorItems:[{id:"minecraft:iron_boots",count:1},{id:"minecraft:iron_leggings",count:1},{id:"minecraft:iron_chestplate",count:1},{id:"minecraft:iron_helmet",count:1}],HandItems:[{id:"minecraft:netherite_sword",count:1},{}],active_effects:[{id:"minecraft:health_boost",duration:-1,amplifier:18b,show_particles:0b},{id:"minecraft:instant_health",duration:20,amplifier:10b,show_particles:0b},{id:"minecraft:resistance",duration:-1,amplifier:1b,show_particles:0b},{id:"minecraft:strength",duration:-1,amplifier:2b,show_particles:0b}]}'
  },
  mars: {
    key: 'crimson_colossus',
    name: 'Crimson Colossus',
    dimension: 'ad_astra:mars',
    entity: 'minecraft:ravager',
    tag: 'mythic_guardian_mars',
    lore: 'Iron-red war beast guarding the Mars fuel vaults.',
    rewardLabel: 'Martian Bulwark (Shield Unbreaking V / Mending) + 2 Totems + 2 God Apples',
    rewards: [
      'minecraft:shield[custom_name=\'{"text":"Martian Bulwark","color":"red","bold":true,"italic":false}\',lore=[\'{"text":"Forged in dust storms of Mars","color":"gray","italic":true}\'],enchantments={levels:{unbreaking:5,mending:1}}] 1',
      'minecraft:totem_of_undying 2',
      'minecraft:enchanted_golden_apple 2'
    ],
    xp: 1100,
    nbt: '{CustomName:\'{"text":"Crimson Colossus","color":"red","bold":true}\',CustomNameVisible:1b,Glowing:1b,PersistenceRequired:1b,Tags:["mythic_guardian_mars"],active_effects:[{id:"minecraft:health_boost",duration:-1,amplifier:22b,show_particles:0b},{id:"minecraft:instant_health",duration:20,amplifier:10b,show_particles:0b},{id:"minecraft:resistance",duration:-1,amplifier:2b,show_particles:0b},{id:"minecraft:strength",duration:-1,amplifier:2b,show_particles:0b}]}'
  },
  venus: {
    key: 'sulfur_tyrant',
    name: 'Sulfur Tyrant',
    dimension: 'ad_astra:venus',
    entity: 'minecraft:blaze',
    tag: 'mythic_guardian_venus',
    lore: 'Corrosive flame-lord thriving beneath the acid clouds of Venus.',
    rewardLabel: 'Venusian Flameblade (Sharpness VI / Fire Aspect III) + 1 Nether Star',
    rewards: [
      'minecraft:netherite_sword[custom_name=\'{"text":"Venusian Flameblade","color":"gold","bold":true,"italic":false}\',lore=[\'{"text":"Quenched in acid rain","color":"yellow","italic":true}\'],enchantments={levels:{sharpness:6,fire_aspect:3,unbreaking:4,mending:1}}] 1',
      'minecraft:nether_star 1'
    ],
    xp: 1300,
    nbt: '{CustomName:\'{"text":"Sulfur Tyrant","color":"gold","bold":true}\',CustomNameVisible:1b,Glowing:1b,PersistenceRequired:1b,Tags:["mythic_guardian_venus"],active_effects:[{id:"minecraft:health_boost",duration:-1,amplifier:24b,show_particles:0b},{id:"minecraft:instant_health",duration:20,amplifier:10b,show_particles:0b},{id:"minecraft:resistance",duration:-1,amplifier:2b,show_particles:0b},{id:"minecraft:strength",duration:-1,amplifier:2b,show_particles:0b}]}'
  },
  mercury: {
    key: 'solar_revenant',
    name: 'Solar Revenant',
    dimension: 'ad_astra:mercury',
    entity: 'minecraft:wither_skeleton',
    tag: 'mythic_guardian_mercury',
    lore: 'Scorched knight carrying the glare of Mercury close to the sun.',
    rewardLabel: 'Solar Pickaxe (Efficiency VII / Fortune IV / Unbreaking V) + 3 God Apples',
    rewards: [
      'minecraft:netherite_pickaxe[custom_name=\'{"text":"Solar Pickaxe","color":"yellow","bold":true,"italic":false}\',lore=[\'{"text":"Burns straight through star-stone","color":"gold","italic":true}\'],enchantments={levels:{efficiency:7,fortune:4,unbreaking:5,mending:1}}] 1',
      'minecraft:enchanted_golden_apple 3'
    ],
    xp: 1500,
    nbt: '{CustomName:\'{"text":"Solar Revenant","color":"yellow","bold":true}\',CustomNameVisible:1b,Glowing:1b,PersistenceRequired:1b,Tags:["mythic_guardian_mercury"],ArmorItems:[{id:"minecraft:golden_boots",count:1},{id:"minecraft:golden_leggings",count:1},{id:"minecraft:golden_chestplate",count:1},{id:"minecraft:golden_helmet",count:1}],HandItems:[{id:"minecraft:netherite_axe",count:1},{}],active_effects:[{id:"minecraft:health_boost",duration:-1,amplifier:26b,show_particles:0b},{id:"minecraft:instant_health",duration:20,amplifier:10b,show_particles:0b},{id:"minecraft:resistance",duration:-1,amplifier:2b,show_particles:0b},{id:"minecraft:strength",duration:-1,amplifier:3b,show_particles:0b},{id:"minecraft:fire_resistance",duration:-1,amplifier:1b,show_particles:0b}]}'
  },
  starforge: {
    key: 'starforge_warden',
    name: 'Starforge Warden',
    dimension: 'ad_astra:glacio',
    entity: 'minecraft:stray',
    tag: 'mythic_guardian_starforge',
    lore: 'Ancient sentinel of the frozen rim guarding the Starforge Seal beyond the stars.',
    rewardLabel: 'Starforge Longbow (Power VI / Infinity / Flame) + 2 Nether Stars + Beacon + 2 Totems',
    rewards: [
      'minecraft:bow[custom_name=\'{"text":"Starforge Longbow","color":"aqua","bold":true,"italic":false}\',lore=[\'{"text":"Relic of the Starforge Seal","color":"blue","italic":true}\',\'{"text":"Tempered in Glacio starlight","color":"gray","italic":false}\'],enchantments={levels:{power:6,punch:2,flame:1,infinity:1,unbreaking:5}}] 1',
      'minecraft:nether_star 2',
      'minecraft:beacon 1',
      'minecraft:totem_of_undying 2'
    ],
    xp: 3000,
    nbt: '{CustomName:\'{"text":"Starforge Warden","color":"blue","bold":true}\',CustomNameVisible:1b,Glowing:1b,PersistenceRequired:1b,Tags:["mythic_guardian_starforge"],ArmorItems:[{id:"minecraft:netherite_boots",count:1},{id:"minecraft:netherite_leggings",count:1},{id:"minecraft:netherite_chestplate",count:1},{id:"minecraft:netherite_helmet",count:1}],HandItems:[{id:"minecraft:bow",count:1},{}],active_effects:[{id:"minecraft:health_boost",duration:-1,amplifier:30b,show_particles:0b},{id:"minecraft:instant_health",duration:20,amplifier:10b,show_particles:0b},{id:"minecraft:resistance",duration:-1,amplifier:2b,show_particles:0b},{id:"minecraft:strength",duration:-1,amplifier:3b,show_particles:0b},{id:"minecraft:speed",duration:-1,amplifier:1b,show_particles:0b}]}'
  },

  // --- FINALE: The Throne of Seals (ULTIMATE FINAL BOSS!) ---
  malakor: {
    key: 'malakor_final',
    name: 'Malakor, Architect of the Fracture',
    dimension: FINAL_DIM,
    entity: 'minecraft:wither_skeleton',
    tag: 'mythic_guardian_malakor',
    lore: 'The Architect who shattered the Crown of Realms. End him to save every world.',
    rewardLabel: 'Crown of Realms (Prot VI Helmet) + Fracture Edge (Sharp VII Sword) + 3 Nether Stars',
    rewards: [
      'minecraft:netherite_helmet[custom_name=\'{"text":"Crown of Realms","color":"gold","bold":true,"italic":false}\',lore=[\'{"text":"Reforged after the fall of Malakor","color":"light_purple","italic":true}\',\'{"text":"Every realm answers to its bearer","color":"yellow","italic":false}\'],enchantments={levels:{protection:6,respiration:3,aqua_affinity:1,unbreaking:5,mending:1}}] 1',
      'minecraft:netherite_sword[custom_name=\'{"text":"Fracture Edge","color":"dark_purple","bold":true,"italic":false}\',lore=[\'{"text":"Blade that ended the Seven Seals","color":"light_purple","italic":true}\'],enchantments={levels:{sharpness:7,fire_aspect:2,looting:4,sweeping_edge:3,unbreaking:5,mending:1}}] 1',
      'minecraft:nether_star 3'
    ],
    xp: 5000,
    nbt: '{CustomName:\'{"text":"Malakor, Architect of the Fracture","color":"dark_purple","bold":true}\',CustomNameVisible:1b,Glowing:1b,PersistenceRequired:1b,Tags:["mythic_guardian_malakor"],ArmorItems:[{id:"minecraft:netherite_boots",count:1},{id:"minecraft:netherite_leggings",count:1},{id:"minecraft:netherite_chestplate",count:1},{id:"minecraft:netherite_helmet",count:1}],HandItems:[{id:"minecraft:netherite_sword",count:1},{}],active_effects:[{id:"minecraft:health_boost",duration:-1,amplifier:45b,show_particles:0b},{id:"minecraft:instant_health",duration:20,amplifier:10b,show_particles:0b},{id:"minecraft:resistance",duration:-1,amplifier:2b,show_particles:0b},{id:"minecraft:strength",duration:-1,amplifier:4b,show_particles:0b},{id:"minecraft:speed",duration:-1,amplifier:2b,show_particles:0b},{id:"minecraft:fire_resistance",duration:-1,amplifier:1b,show_particles:0b}]}'
  }
}

const ACTS = [
  {
    id: 'seal_1',
    title: 'Seal I: Awakening (Overworld & Caves)',
    storyBeat: 'A fallen Warden whispers from the rubble: "The Seals are rotting from within. Go to the burning Nether and the endless Twilight — learn why we locked the sky."',
    unlocks: ['minecraft:the_nether', 'twilightforest:twilight_forest'],
    unlockNames: 'BetterNether & The Twilight Forest',
    requiredDims: [],
    requiredKills: [
      { key: 'wither', label: 'Wither', match: (id) => id === 'minecraft:wither' },
      { key: 'mowzie_boss', label: "Mowzie's Boss (Frostmaw or Ferrous Wroughtnaut)", match: (id) => id.startsWith('mowziesmobs:') && (id.includes('frostmaw') || id.includes('ferrous_wroughtnaut') || id.includes('wroughtnaut')) },
      { key: 'bomd_ow', label: 'Overworld BOMD Boss (Night Lich or Void Blossom)', match: (id) => id.startsWith('bosses_of_mass_destruction:') && (id.includes('lich') || id.includes('void_blossom')) }
    ]
  },
  {
    id: 'seal_2',
    title: 'Seal II: Twilight & Ash',
    storyBeat: 'With his final breath, the Twilight Lord warns: "We did not guard the dusk to trap you — we hid from the storms waiting above the clouds."',
    unlocks: ['aether:the_aether', 'the_bumblezone:the_bumblezone', 'tropicraft:tropics'],
    unlockNames: 'The Aether, Deep Aether, The Bumblezone & Tropicraft',
    requiredDims: ['minecraft:the_nether', 'twilightforest:twilight_forest'],
    requiredKills: [
      { key: 'tf_naga', label: 'Twilight Naga', match: (id) => id === 'twilightforest:naga' },
      { key: 'tf_lich', label: 'Twilight Lich', match: (id) => id === 'twilightforest:lich' },
      { key: 'tf_hydra', label: 'Twilight Hydra', match: (id) => id === 'twilightforest:hydra' },
      { key: 'tf_ur_ghast', label: 'Twilight Ur-Ghast', match: (id) => id === 'twilightforest:ur_ghast' },
      { key: 'ignis', label: 'Ignis (Cataclysm)', match: (id) => id.startsWith('cataclysm:') && id.includes('ignis') }
    ]
  },
  {
    id: 'seal_3',
    title: 'Seal III: Sky, Hive & Tide',
    storyBeat: 'Amber, sky, and ocean answer as one. A hidden door beneath the bedrock cracks open — whispering: "The End was not sealed to protect the Dragon."',
    unlocks: ['undergarden:undergarden', 'deeperdarker:otherside', 'voidscape:void'],
    unlockNames: 'The Undergarden, The Otherside & Voidscape',
    requiredDims: ['aether:the_aether', 'the_bumblezone:the_bumblezone', 'tropicraft:tropics'],
    requiredKills: [
      { key: 'aether_slider', label: 'Aether Slider', match: (id) => id.startsWith('aether:') && id.includes('slider') },
      { key: 'aether_valkyrie', label: 'Valkyrie Queen', match: (id) => id.startsWith('aether:') && id.includes('valkyrie_queen') },
      { key: 'aether_sun', label: 'Sun Spirit', match: (id) => id.startsWith('aether:') && id.includes('sun_spirit') },
      { key: 'swarm_herald', label: 'Swarm Herald (/story summon swarm)', match: (id, tags) => tags.includes('mythic_guardian_swarm') },
      { key: 'amber_sovereign', label: 'Amber Sovereign (/story summon amber)', match: (id, tags) => tags.includes('mythic_guardian_amber') },
      { key: 'reef_executioner', label: 'Reef Executioner (/story summon reef)', match: (id, tags) => tags.includes('mythic_guardian_reef') },
      { key: 'tide_marauder', label: 'Tide Marauder (/story summon tide)', match: (id, tags) => tags.includes('mythic_guardian_tide') }
    ]
  },
  {
    id: 'seal_4',
    title: 'Seal IV: The Deep Abyss',
    storyBeat: 'The Void falls silent. Twelve Eyes are all that stand between you and the Titans sleeping behind the End Gate.',
    unlocks: ['minecraft:the_end'],
    unlockNames: 'The End (also requires 12 End Remastered Eyes)',
    requiredDims: ['undergarden:undergarden', 'deeperdarker:otherside', 'voidscape:void'],
    requiredKills: [
      { key: 'warden', label: 'The Warden', match: (id) => id === 'minecraft:warden' },
      { key: 'undergarden_boss', label: 'Forgotten Guardian (Undergarden)', match: (id) => id.startsWith('undergarden:') && id.includes('forgotten_guardian') },
      { key: 'alex_cave_boss', label: "Alex's Caves Boss (Forsaken, Hullbreaker, or Tremorzilla)", match: (id) => id.startsWith('alexscaves:') && (id.includes('forsaken') || id.includes('hullbreaker') || id.includes('tremorzilla')) },
      { key: 'leviathan', label: 'The Leviathan (Cataclysm)', match: (id) => id.startsWith('cataclysm:') && id.includes('leviathan') },
      { key: 'hollow_echo', label: 'Hollow Echo (/story summon hollow)', match: (id, tags) => tags.includes('mythic_guardian_hollow') },
      { key: 'void_sentinel', label: 'Void Sentinel (/story summon void)', match: (id, tags) => tags.includes('mythic_guardian_void') }
    ]
  },
  {
    id: 'seal_5',
    title: 'Seal V: End of Cataclysm',
    storyBeat: 'As the last Titan crashes down, the sky fractures upward. Beyond it wait the burned towers of the FIRST Overworld — and the frozen stars where its Architects fled.',
    unlocks: ['lostcities:lostcity', 'ad_astra:moon', 'ad_astra:mars', 'ad_astra:venus', 'ad_astra:mercury', 'ad_astra:glacio'],
    unlockNames: 'The Lost Cities & Ad Astra Planets',
    requiredDims: ['minecraft:the_end'],
    requiredKills: [
      { key: 'ender_dragon', label: 'Ender Dragon', match: (id) => id === 'minecraft:ender_dragon' },
      { key: 'ender_guardian', label: 'Ender Guardian (Cataclysm)', match: (id) => id.startsWith('cataclysm:') && id.includes('ender_guardian') },
      { key: 'harbinger', label: 'The Harbinger (Cataclysm)', match: (id) => id.startsWith('cataclysm:') && id.includes('harbinger') },
      { key: 'ancient_remnant', label: 'Ancient Remnant (Cataclysm)', match: (id) => id.startsWith('cataclysm:') && id.includes('ancient_remnant') },
      { key: 'maledictus', label: 'Maledictus (Cataclysm)', match: (id) => id.startsWith('cataclysm:') && id.includes('maledictus') }
    ]
  },
  {
    id: 'seal_6',
    title: 'Seal VI: Ruin & Stars',
    storyBeat: 'The Starforge Warden kneels: "Our ancestors fled to the stars to outrun the fracture. Now the old gods of Starlight and Divine await your verdict."',
    unlocks: ['eternal_starlight:starlight', 'divinerpg:'],
    unlockNames: 'Eternal Starlight & DivineRPG Realms',
    requiredDims: ['lostcities:lostcity', 'ad_astra:moon', 'ad_astra:mars', 'ad_astra:venus', 'ad_astra:mercury', 'ad_astra:glacio'],
    requiredKills: [
      { key: 'iaf_fire', label: 'Fire Dragon (IceAndFire)', match: (id) => id.startsWith('iceandfire:') && id.includes('fire_dragon') },
      { key: 'iaf_ice', label: 'Ice Dragon (IceAndFire)', match: (id) => id.startsWith('iceandfire:') && id.includes('ice_dragon') },
      { key: 'iaf_lightning', label: 'Lightning Dragon (IceAndFire)', match: (id) => id.startsWith('iceandfire:') && id.includes('lightning_dragon') },
      { key: 'ashen_juggernaut', label: 'Ashen Juggernaut (/story summon ashen)', match: (id, tags) => tags.includes('mythic_guardian_ashen') },
      { key: 'skyline_sniper', label: 'Skyline Sniper (/story summon sniper)', match: (id, tags) => tags.includes('mythic_guardian_sniper') },
      { key: 'ruin_overseer', label: 'Ruin Overseer (/story summon ruin)', match: (id, tags) => tags.includes('mythic_guardian_ruin') },
      { key: 'lunar_ravager', label: 'Lunar Ravager (/story summon lunar on Moon)', match: (id, tags) => tags.includes('mythic_guardian_lunar') },
      { key: 'crimson_colossus', label: 'Crimson Colossus (/story summon mars on Mars)', match: (id, tags) => tags.includes('mythic_guardian_mars') },
      { key: 'sulfur_tyrant', label: 'Sulfur Tyrant (/story summon venus on Venus)', match: (id, tags) => tags.includes('mythic_guardian_venus') },
      { key: 'solar_revenant', label: 'Solar Revenant (/story summon mercury on Mercury)', match: (id, tags) => tags.includes('mythic_guardian_mercury') },
      { key: 'starforge_warden', label: 'Starforge Warden (/story summon starforge on Glacio)', match: (id, tags) => tags.includes('mythic_guardian_starforge') }
    ]
  },
  {
    id: 'seal_7',
    title: 'Seal VII: Starlight & Divine Realms',
    storyBeat: 'All Seven Seals lie shattered. The final gate — the Throne of the Fractured Crown — is now OPEN. Run /story final to face Malakor!',
    unlocks: ['aoa3:', FINAL_DIM],
    unlockNames: 'Advent of Ascension (AoA3) & The Throne of Seals (/story final)',
    requiredDims: ['eternal_starlight:starlight', 'divinerpg:eden', 'divinerpg:wildwood'],
    requiredKills: [
      { key: 'starlight_boss', label: 'Any Eternal Starlight Boss', match: (id) => id.startsWith('eternal_starlight:') && (id.includes('golem') || id.includes('monstrosity') || id.includes('lunar') || id.includes('tangled') || id.includes('boss')) },
      { key: 'divinerpg_boss', label: 'Any DivineRPG Boss', match: (id) => id.startsWith('divinerpg:') && (id.includes('densos') || id.includes('reyvor') || id.includes('karot') || id.includes('vamacheron') || id.includes('soul_fiend') || id.includes('twilight_demon') || id.includes('king_of_scorchers') || id.includes('eternal_archer')) }
    ]
  }
]

function isGateEnabled(server) {
  const pd = server.persistentData
  if (pd.contains('story_gates_enabled')) {
    return pd.getBoolean('story_gates_enabled')
  }
  return ENABLE_STORY_GATES
}

function getStorySet(player, key) {
  const raw = player.persistentData.getString(key)
  const set = {}
  if (raw && raw.length > 0) {
    raw.split(',').forEach(v => {
      if (v) set[v] = true
    })
  }
  return set
}

function addStoryFlag(player, key, value) {
  const set = getStorySet(player, key)
  if (set[value]) return false
  set[value] = true
  player.persistentData.putString(key, Object.keys(set).join(','))
  return true
}

function getEntityTags(entity) {
  const out = []
  try {
    if (entity.tags) {
      entity.tags.forEach(t => out.push(String(t)))
    }
  } catch (err) {
    // Ignore if unavailable
  }
  return out
}

function isActComplete(player, act) {
  const unlocked = getStorySet(player, 'story_seals')
  if (unlocked[act.id]) return true
  const visited = getStorySet(player, 'story_dims')
  const kills = getStorySet(player, 'story_kills')
  for (const dim of act.requiredDims) {
    if (!visited[dim]) return false
  }
  for (const req of act.requiredKills) {
    if (!kills[req.key]) return false
  }
  return true
}

function getMissingForAct(player, act) {
  const visited = getStorySet(player, 'story_dims')
  const kills = getStorySet(player, 'story_kills')
  const missing = []
  for (const dim of act.requiredDims) {
    if (!visited[dim]) missing.push(`Visit ${dim}`)
  }
  for (const req of act.requiredKills) {
    if (!kills[req.key]) missing.push(`Defeat ${req.label}`)
  }
  return missing
}

function getBlockingAct(player, dimId) {
  for (const act of ACTS) {
    const matchesExact = act.unlocks.some(u => !u.endsWith(':') && u === dimId)
    const matchesPrefix = act.unlocks.some(u => u.endsWith(':') && dimId.startsWith(u))
    if ((matchesExact || matchesPrefix) && !isActComplete(player, act)) {
      return act
    }
  }
  return null
}

function bounceToOverworld(player) {
  const spawn = player.server.overworld().sharedSpawnPos
  const sx = spawn.x + 0.5
  const sy = spawn.y + 1.0
  const sz = spawn.z + 0.5
  try {
    player.teleportTo('minecraft:overworld', sx, sy, sz, player.yaw, player.pitch)
  } catch (err) {
    player.server.runCommandSilent(`execute in minecraft:overworld run tp ${player.username} ${sx} ${sy} ${sz}`)
  }
}

function buildFinalArena(server) {
  if (server.persistentData.getBoolean('mythic_final_arena_built')) return
  server.persistentData.putBoolean('mythic_final_arena_built', true)
  const pre = `execute in ${FINAL_DIM} run `
  // 35x35 polished blackstone floor + obsidian trim + crying obsidian center + corner beacons
  server.runCommandSilent(`${pre}fill -17 63 -17 17 63 17 minecraft:polished_blackstone`)
  server.runCommandSilent(`${pre}fill -17 62 -17 17 62 17 minecraft:obsidian`)
  server.runCommandSilent(`${pre}fill -6 63 -6 6 63 6 minecraft:crying_obsidian`)
  server.runCommandSilent(`${pre}fill -2 63 -2 2 63 2 minecraft:gold_block`)
  // 4 towering pillars with end rod crowns
  const corners = [[-14, -14], [14, -14], [-14, 14], [14, 14]]
  for (const c of corners) {
    server.runCommandSilent(`${pre}fill ${c[0]} 64 ${c[1]} ${c[0]} 71 ${c[1]} minecraft:obsidian`)
    server.runCommandSilent(`${pre}setblock ${c[0]} 72 ${c[1]} minecraft:sea_lantern`)
  }
}

function checkSealCompletions(player) {
  for (const act of ACTS) {
    const unlocked = getStorySet(player, 'story_seals')
    if (!unlocked[act.id] && isActComplete(player, act)) {
      addStoryFlag(player, 'story_seals', act.id)
      player.tell(`§6[Seals of Malakor] §e${act.title} BROKEN!`)
      if (act.storyBeat) {
        player.tell(`§d§o"${act.storyBeat}"`)
      }
      player.tell(`§aUnlocked: §f${act.unlockNames}`)
    }
  }
}

function giveFieldGuide(player) {
  player.server.runCommandSilent('give ' + player.username + ' patchouli:guide_book[patchouli:book="seals_field_guide:field_guide"] 1')
}

function spawnAlden(player) {
  const dimId = String(player.level.dimension)
  const sx = Math.floor(player.x) + 3
  const sy = Math.floor(player.y)
  const sz = Math.floor(player.z)
  const nbt = '{CustomName:\'{"text":"Alden, Keeper of the Seals","color":"gold","bold":true}\',CustomNameVisible:1b,Invulnerable:1b,NoAI:1b,Silent:1b,Glowing:1b,PersistenceRequired:1b,Tags:["seals_npc_alden"],VillagerData:{level:5,profession:"minecraft:cleric",type:"minecraft:plains"}}'
  player.server.runCommandSilent(`execute in ${dimId} run summon minecraft:villager ${sx} ${sy} ${sz} ${nbt}`)
}

function getAldenDialogue(player) {
  for (const act of ACTS) {
    if (!isActComplete(player, act)) {
      const missing = getMissingForAct(player, act)
      return {
        header: `§6[Alden, Keeper of the Seals] §eCurrent Objective: ${act.title}`,
        line1: `§f"Malakor's Seals still hold. Focus on these next:"`,
        line2: `§7 - §f${missing.slice(0, 3).join(' §7| §f')}`,
        line3: `§7Want side quests & coin? Open the §bFTB Quests §7book (top-left of inventory) or visit a §eVillage Bounty Board§7.`
      }
    }
  }
  const kills = getStorySet(player, 'story_kills')
  if (!kills.malakor_final) {
    return {
      header: '§6[Alden, Keeper of the Seals] §5The Final Gate Opens!',
      line1: '§f"Every Seal is shattered. Run §b/story final §fto face Malakor in the Throne of Seals."',
      line2: '§7Bring your strongest weapons, Totems, and God Apples.',
      line3: '§7May every realm stand with you.'
    }
  }
  return {
    header: '§6[Alden, Keeper of the Seals] §aLegend of the Realms!',
    line1: '§f"You broke Malakor and reforged the Crown. Thank you, traveler."',
    line2: '§7Explore Side Quests, Cult Trials, and village Bounties at your leisure.',
    line3: '§7Every sky belongs to you now.'
  }
}

// Right-click Alden for Act-aware RPG guidance (cancels vanilla villager trade screen)
ItemEvents.entityInteracted(event => {
  const { player, target } = event
  if (!target || String(target.type) !== 'minecraft:villager') return
  const tags = getEntityTags(target)
  if (!tags.includes('seals_npc_alden')) return
  if (event.hand && String(event.hand) !== 'MAIN_HAND') {
    event.cancel()
    return
  }
  const dlg = getAldenDialogue(player)
  player.tell(dlg.header)
  player.tell(dlg.line1)
  player.tell(dlg.line2)
  player.tell(dlg.line3)
  event.cancel()
})

function findGuardianByTags(entityTags) {
  for (const shortKey of Object.keys(CUSTOM_GUARDIANS)) {
    const g = CUSTOM_GUARDIANS[shortKey]
    if (entityTags.includes(g.tag)) return g
  }
  return null
}

function remindRealmGuardians(player, dimId) {
  const kills = getStorySet(player, 'story_kills')
  const available = []
  for (const shortKey of Object.keys(CUSTOM_GUARDIANS)) {
    const g = CUSTOM_GUARDIANS[shortKey]
    if (g.dimension === dimId && !kills[g.key]) {
      available.push(`${g.name} (/story summon ${shortKey})`)
    }
  }
  if (available.length > 0) {
    player.tell(`§6[Seal Guardians] §f${available.length} boss(es) await in this realm:`)
    for (const line of available) {
      player.tell(`§7 - §e${line}`)
    }
  }
}

// Multi-phase controller for Malakor, Architect of the Fracture
function updateMalakorPhases(player) {
  const level = player.level
  if (!level || !level.entities) return
  for (const entity of level.entities) {
    const tags = getEntityTags(entity)
    if (!tags.includes('mythic_guardian_malakor')) continue
    const hpRatio = entity.health / Math.max(1, entity.maxHealth)
    const pre = `execute in ${FINAL_DIM} run `
    const ex = Math.floor(entity.x)
    const ey = Math.floor(entity.y)
    const ez = Math.floor(entity.z)

    if (hpRatio <= 0.66 && !tags.includes('malakor_p2')) {
      player.server.runCommandSilent(`${pre}tag @e[tag=mythic_guardian_malakor,limit=1] add malakor_p2`)
      player.server.runCommandSilent(`${pre}summon minecraft:lightning_bolt ${ex} ${ey} ${ez}`)
      player.server.runCommandSilent(`${pre}summon minecraft:wither_skeleton ${ex + 3} ${ey} ${ez} {CustomName:'{"text":"Void Shade","color":"dark_purple"}',active_effects:[{id:"minecraft:speed",duration:-1,amplifier:1b,show_particles:0b}]}`)
      player.server.runCommandSilent(`${pre}summon minecraft:wither_skeleton ${ex - 3} ${ey} ${ez} {CustomName:'{"text":"Void Shade","color":"dark_purple"}',active_effects:[{id:"minecraft:speed",duration:-1,amplifier:1b,show_particles:0b}]}`)
      player.tell('§5§l[Malakor — Phase II] §d§o"You think shattering the Seals makes you a savior? Behold the Void!"')
    } else if (hpRatio <= 0.33 && !tags.includes('malakor_p3')) {
      player.server.runCommandSilent(`${pre}tag @e[tag=mythic_guardian_malakor,limit=1] add malakor_p3`)
      player.server.runCommandSilent(`${pre}summon minecraft:lightning_bolt ${ex} ${ey} ${ez}`)
      player.server.runCommandSilent(`${pre}summon minecraft:piglin_brute ${ex} ${ey} ${ez + 4} {CustomName:'{"text":"Obsidian Knight","color":"red"}',IsImmuneToZombification:1b,ArmorItems:[{id:"minecraft:netherite_boots",count:1},{id:"minecraft:netherite_leggings",count:1},{id:"minecraft:netherite_chestplate",count:1},{id:"minecraft:netherite_helmet",count:1}]}`)
      player.server.runCommandSilent(`${pre}summon minecraft:piglin_brute ${ex} ${ey} ${ez - 4} {CustomName:'{"text":"Obsidian Knight","color":"red"}',IsImmuneToZombification:1b,ArmorItems:[{id:"minecraft:netherite_boots",count:1},{id:"minecraft:netherite_leggings",count:1},{id:"minecraft:netherite_chestplate",count:1},{id:"minecraft:netherite_helmet",count:1}]}`)
      player.tell('§4§l[Malakor — Final Phase] §c§o"NO! I broke the Crown to rule eternity! DIE WITH THESE REALMS!"')
    }
  }
}

// First-time player onboarding: Field Guide + Alden NPC + opening story
PlayerEvents.loggedIn(event => {
  const player = event.player
  if (!player.persistentData.getBoolean('mythic_received_guide')) {
    player.persistentData.putBoolean('mythic_received_guide', true)
    giveFieldGuide(player)
    if (!player.server.persistentData.getBoolean('seals_alden_spawned')) {
      player.server.persistentData.putBoolean('seals_alden_spawned', true)
      spawnAlden(player)
    }
    player.tell('§6=== Seals of Malakor: The Seven Seals ===')
    player.tell('§eAlden, Keeper of the Seals§f awaits nearby — §bright-click him§f to begin your story!')
    player.tell('§fStart slow in §bFTB Quests -> Act 0: Survival Basics§f (top-left book icon). Magic, Cults & Seals unlock step by step.')
    player.tell('§7Need help? Open §fHow-To Guides: Every Mod§7 in FTB Quests or your §fField Guide§7. Shaders start §cOFF§7 (press §bK§7 to toggle).')
  }
})

// Track boss kills & award mythic relics
EntityEvents.death(event => {
  const entity = event.entity
  if (!entity || entity.isPlayer()) return
  const entityId = String(entity.type)
  const entityTags = getEntityTags(entity)

  const customGuardian = findGuardianByTags(entityTags)
  const matched = []
  for (const act of ACTS) {
    for (const req of act.requiredKills) {
      if (req.match(entityId, entityTags)) {
        matched.push(req)
      }
    }
  }
  if (matched.length === 0 && !customGuardian) return

  const playersToCredit = []
  const killer = event.source ? event.source.player : null
  if (killer) playersToCredit.push(killer)

  const level = entity.level
  if (level && level.players) {
    for (const p of level.players) {
      if (p.distanceToEntity(entity) <= 64 && !playersToCredit.includes(p)) {
        playersToCredit.push(p)
      }
    }
  }

  for (const p of playersToCredit) {
    for (const req of matched) {
      if (addStoryFlag(p, 'story_kills', req.key)) {
        p.tell(`§6[Story Progress] §bBoss Defeated: §f${req.label}`)
        // Guaranteed bonus loot roll for every non-custom story boss (custom guardians already drop full relics)
        if (!customGuardian) {
          const pick = BONUS_BOSS_LOOT[Math.floor(Math.random() * BONUS_BOSS_LOOT.length)]
          p.server.runCommandSilent(`give ${p.username} ${pick.cmd}`)
          p.server.runCommandSilent(`xp add ${p.username} 350 points`)
          p.tell(`§6[Bonus Boss Loot] §e${pick.label} §7(+350 XP)`)
        }
      }
    }
    if (customGuardian) {
      for (const rewardCmd of customGuardian.rewards) {
        p.server.runCommandSilent(`give ${p.username} ${rewardCmd}`)
      }
      p.server.runCommandSilent(`xp add ${p.username} ${customGuardian.xp} points`)
      p.tell(`§a[Guardian Slain] §e${customGuardian.name} §fhas fallen!`)
      p.tell(`§6[Mythic Relic] §f${customGuardian.rewardLabel} (+${customGuardian.xp} XP)`)
      if (customGuardian.key === 'malakor_final') {
        addStoryFlag(p, 'story_kills', 'malakor_final')
        p.tell('§6§l========================================')
        p.tell('§e§lVICTORY! MALAKOR HAS FALLEN!')
        p.tell('§d§o"The Crown of Realms mends in your hands. Every shattered sky grows quiet at last."')
        p.tell('§6§l========================================')
      }
    }
    checkSealCompletions(p)
  }
})

// Throttled 1-second dimension visit recorder, gate enforcer & Malakor phase engine
PlayerEvents.tick(event => {
  const player = event.player
  if (player.age % 20 !== 0) return

  const dimId = String(player.level.dimension)
  if (dimId === FINAL_DIM) {
    updateMalakorPhases(player)
  }

  if (player.isCreative() || player.isSpectator()) return

  if (isGateEnabled(player.server)) {
    const blocker = getBlockingAct(player, dimId)
    if (blocker) {
      const missing = getMissingForAct(player, blocker)
      bounceToOverworld(player)
      player.tell(`§c[Sealed Realm] §f${dimId} is locked by §e${blocker.title}§f.`)
      player.tell(`§7Remaining (top 3): §f${missing.slice(0, 3).join(' | ')}`)
      player.tell('§7Run §b/story status §7for your full checklist.')
      return
    }
  }

  if (addStoryFlag(player, 'story_dims', dimId)) {
    remindRealmGuardians(player, dimId)
    checkSealCompletions(player)
  }
})

// Player & Admin commands
ServerEvents.commandRegistry(event => {
  const { commands: Commands, arguments: Arguments } = event

  event.register(
    Commands.literal('story')
      .then(Commands.literal('guide').executes(ctx => {
        const player = ctx.source.playerOrException
        giveFieldGuide(player)
        player.tell('§aDelivered the Seals of Malakor Field Guide.')
        return 1
      }))
      .then(Commands.literal('npc').executes(ctx => {
        const player = ctx.source.playerOrException
        spawnAlden(player)
        player.tell('§aSummoned Alden, Keeper of the Seals nearby. Right-click him for guidance!')
        return 1
      }))
      .then(Commands.literal('status').executes(ctx => {
        const player = ctx.source.playerOrException
        const enabled = isGateEnabled(player.server)
        player.tell(`§6=== Seals of Malakor Story Progress (Gates: ${enabled ? '§aON' : '§cOFF'}§6) ===`)
        for (const act of ACTS) {
          if (isActComplete(player, act)) {
            player.tell(`§a[OPEN] §f${act.title}`)
          } else {
            const missing = getMissingForAct(player, act)
            player.tell(`§c[SEALED] §e${act.title} §7(${missing.length} remaining)`)
          }
        }
        const kills = getStorySet(player, 'story_kills')
        player.tell(kills.malakor_final ? '§6[VICTORY] §eMalakor Defeated — Crown of Realms Reforged!' : '§5[FINALE] §7Break Seal VII then run §b/story final')
        return 1
      }))
      .then(Commands.literal('next').executes(ctx => {
        const player = ctx.source.playerOrException
        for (const act of ACTS) {
          if (!isActComplete(player, act)) {
            const missing = getMissingForAct(player, act)
            player.tell(`§6Next Goal: §e${act.title}`)
            for (const m of missing) {
              player.tell(`§7 - §f${m}`)
            }
            return 1
          }
        }
        player.tell('§5All 7 Seals are broken! Run §b/story final §5to enter the Throne of Seals and defeat Malakor!')
        return 1
      }))
      .then(Commands.literal('final').executes(ctx => {
        const player = ctx.source.playerOrException
        if (isGateEnabled(player.server) && !isActComplete(player, ACTS[6]) && !player.isCreative()) {
          player.tell('§c[Sealed] Break all 7 Seals before entering the Throne of Seals!')
          return 0
        }
        buildFinalArena(player.server)
        player.server.runCommandSilent(`execute in ${FINAL_DIM} run tp ${player.username} 0.5 65 10.5 180 0`)
        player.tell('§5§l[The Throne of Seals] §dYou stand at the end of all fractured worlds.')
        player.tell('§7When ready for the Final Boss, run §b/story summon malakor§7.')
        return 1
      }))
      .then(Commands.literal('summon')
        .then(Commands.argument('guardian', Arguments.STRING.create(event))
          .executes(ctx => {
            const player = ctx.source.playerOrException
            const key = Arguments.STRING.getResult(ctx, 'guardian').toLowerCase()
            const g = CUSTOM_GUARDIANS[key]
            if (!g) {
              player.tell(`§cUnknown boss. Options: ${Object.keys(CUSTOM_GUARDIANS).join(', ')}`)
              return 0
            }
            const dimId = String(player.level.dimension)
            if (dimId !== g.dimension) {
              player.tell(`§cYou must be inside §e${g.dimension} §cto summon §e${g.name}§c.`)
              return 0
            }
            const sx = key === 'malakor' ? 0 : Math.floor(player.x) + 4
            const sy = key === 'malakor' ? 65 : Math.floor(player.y)
            const sz = key === 'malakor' ? -6 : Math.floor(player.z)
            player.server.runCommandSilent(`execute in ${g.dimension} run summon ${g.entity} ${sx} ${sy} ${sz} ${g.nbt}`)
            player.tell(`§c[Boss Awakens] §e${g.name} §fhas appeared!`)
            player.tell(`§d§o"${g.lore}"`)
            return 1
          })))
      .then(Commands.literal('unlock')
        .requires(src => src.hasPermission(2))
        .then(Commands.argument('seal', Arguments.STRING.create(event))
          .executes(ctx => {
            const player = ctx.source.playerOrException
            const sealId = Arguments.STRING.getResult(ctx, 'seal')
            const valid = ACTS.some(a => a.id === sealId)
            if (!valid) {
              player.tell(`§cUnknown seal '${sealId}'. Use seal_1 through seal_7.`)
              return 0
            }
            addStoryFlag(player, 'story_seals', sealId)
            player.tell(`§aAdmin override: unlocked ${sealId}.`)
            return 1
          })))
      .then(Commands.literal('gate')
        .requires(src => src.hasPermission(2))
        .then(Commands.literal('on').executes(ctx => {
          ctx.source.server.persistentData.putBoolean('story_gates_enabled', true)
          ctx.source.sendSuccess(Text.of('Story dimension gates ENABLED.'), false)
          return 1
        }))
        .then(Commands.literal('off').executes(ctx => {
          ctx.source.server.persistentData.putBoolean('story_gates_enabled', false)
          ctx.source.sendSuccess(Text.of('Story dimension gates DISABLED (free-roam).'), false)
          return 1
        })))
  )
})
