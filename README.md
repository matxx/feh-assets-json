# feh-assets-json

This repository hosts JSON dumps of `.bin` HSDArc asset files in Fire Emblem
Heroes. It continues [HertzDevil/feh-assets-json][upstream], which stopped in
Book VII, with one branch per book:

* `book7-2023`: the history of HertzDevil, from January 2023 to the
  `v0709c` update.
* `book7`: `book7-2023`, then the last updates of Book VII (`v0710a` to
  `v0711c`), in the same way: HertzDevil's field names, and no file is
  removed.
* `book8` to `book10`: one commit per app or data update. The first two
  commits of `book8` remove the files that the game deleted during Book VII and
  rename the fields listed below; from then on, a file is removed in the update
  where the game deletes it.
* `book11-ongoing`: Book XI, the running book. It starts from a full dump of
  the 11.0.0 data (`v1100b`) instead of following the history of Book X, then
  gets one commit per update. At the next book, it is renamed `book11`.

The dumps keep the layout of HertzDevil's: same paths, field names, field
order and raw enum values. Since Book VIII, a few fields have our own name:

| Format | Field | Until Book VII |
| --- | --- | --- |
| `SRPG/Enemy`, `SRPG/Person` | `face_folder` (since Book XI): folder of the portraits in `Common/Face/` (the Resplendent ones are in `<face_folder>EX01/`) | `face_name` |
| `SRPG/Enemy`, `SRPG/Person` | `unit_folder` (since Book XI): folder of the map sprites in `Common/Unit/`; same as `face_folder`, except for the 3 units that share the portrait of another one | `face_name2` |
| `SRPG/IdolTower` | `passive_filter_mode`: limits on the passive skills of the enemies (1: none, 2: minimum SP, 3: minimum SP and version) | `passive_count` |
| `SRPG/SequentialTrialBind` | `keep_team`: the team is kept between the maps (Chain Challenge), or changes at each map (Squad Assault) | `_unknown1` |
| `SRPG/SequentialTrialMainStory`, `SRPG/SequentialTrialSideStory` | `keep_team`, as above | not dumped |
| `SRPG/Skill` | `refresher`: the skill grants another action, like Sing or Dance | not in the game before 8.10 |
| `SRPG/StageScenario` | `sort_offset` (since Book XI, signed): added to `sort_id` to sort the Paralogues list; only Xenologue 1 has one (-10), which puts it below Paralogue 1 | `_unknown2` (unsigned) |

Object formats are documented [here][re-notes]. Not all formats are
documented, and the purposes of some fields remain unknown or untested.

The goal of this repository is to enable programmatic access to FEH's internal
data, and to detect binary differences in a human-readable manner. It does not
entail the extraction of data from / insertion of data to an FEH installation.

## Extras

The `extras/` directory contains other useful files:

* `diffed_skills.rb`: Ruby script which merges all skill definition files, sorts
  them by their internal IDs, and removes fields that are equal to the blank
  skill definition (`SID_無し`).
* `schemas/`: Versioned JSON schemas that can be used to validate JSON dumps and
  provide documentation for JSON fields.
* `SRPGMap/*.json`: Special Map definition files.

## Availability

* [ ] `files/assets/Common/`
  * [x] `Arena/*.bin`
  * [ ] `Battle/`
    * [ ] `AnimSignals/*.bin`
    * [ ] `Asset/*.bin`
  * [ ] `Delivery/`
    * [x] `ArenaMap/*.bin`
    * [x] `ArenaPerson/*.bin`
    * [ ] `EncountCrystal/*.bin`
    * [ ] `Flag/*.bin`
    * [ ] `GainBonus/*.bin`
    * [ ] `PromotionMedal/*.bin`
    * [x] `SequentialArenaMap/*.bin`
    * [x] `VoteMap/*.bin`
    * [ ] `Daily.bin`
    * [ ] `f3Kb9BEt.bin`
    * [ ] `NBYxPBbL.bin`
    * [x] `Season.bin`
    * [ ] `Stamina.bin`
  * [x] `DressAccessory/`
    * [x] `Data/*.bin`
    * [x] `PersonData/*.bin`
    * [x] `ShopData/*.bin`
  * [ ] `Effect/`
    * [ ] `arc/*.bin`
  * [x] `FriendDouble/*.bin`
  * [x] `HeavenlyShootingStarShop/*.bin`
  * [ ] `HeroTrial/*.bin`
  * [x] `HolyGrail/*.bin`
  * [ ] `Home/`
    * [ ] `3R_2ZUtKrm/*.bin`
    * [ ] `9h-bR4lQy/*.bin` (Heroes' Path)
    * [ ] `hQ2uT_yaiphg/*.bin`
    * [ ] `u3t_bQ-0O/*.bin`
  * [ ] `Loading/`
    * [ ] `Data.bin`
  * [ ] `LoginBonus/`
    * [ ] `T49QnDBP2/*.bin`
    * [ ] `vKw9mbW13/*.bin`
    * [ ] `LoginBonus.bin`
  * [x] `Mission/*.bin`
  * [ ] `Mjolnir/`
    * [ ] `BattleData/*.bin`
    * [x] `FacilityData/*.bin`
    * [ ] `MiscData/*.bin`
    * [ ] `TemplateData/*.bin`
  * [ ] `MusicShop/`
    * [ ] `Authority/*.bin`
    * [ ] `BgmConfig/*.bin`
    * [x] `ProductMusic/*.bin`
  * [ ] `Occupation/`
    * [ ] `Data/*.bin`
    * [x] `World/*.bin`
  * [ ] `Portrait/*.bin`
  * [x] `SequentialArena/*.bin`
  * [ ] `Shadow/*.bin`
  * [ ] `SkyCastle/`
    * [x] `BattleData/*.bin`
    * [ ] `ConsumeItemData/*.bin`
    * [x] `FacilityData/*.bin`
    * [ ] `HolidayDefsData/*.bin`
    * [ ] `HolidayEventData/`
      * [ ] `AccessoryList/*.bin`
      * [ ] `CookAuthority/*.bin`
      * [ ] `CookTerm/*.bin`
      * [ ] `Crop/*.bin`
      * [x] `Dish/*.bin`
      * [ ] `SkillList/*.bin`
    * [ ] `HolidayShopData/*.bin`
    * [ ] `HolidayUnitCommandData/*.bin`
    * [ ] `MiscData/*.bin`
    * [ ] `TemplateData/*.bin`
  * [ ] `Sound/`
    * [ ] `arc/*.bin`
  * [ ] `SRPG/`
    * [ ] `BattleBg/*.bin`
    * [x] `BlessingGarden/*.bin`
    * [x] `ConnectBonds/*.bin`
    * [x] `Enemy/*.bin`
    * [x] `Field/*.bin`
    * [x] `IdolTower/*.bin`
    * [ ] `Occupation/`
      * [ ] `Bonus/*.bin`
      * [ ] `Config/*.bin`
      * [ ] `Rule/*.bin`
    * [x] `Person/*.bin`
    * [ ] `RealTimePvP/`
      * [x] `CaptainSkill/*.bin`
    * [ ] `SequentialMap/*.bin`
    * [x] `SequentialTrialBind/*.bin`
    * [x] `SequentialTrialMainStory/*.bin`
    * [x] `SequentialTrialSideStory/*.bin`
    * [x] `Skill/*.bin`
    * [x] `SkillAbility/*.bin`
    * [x] `SkillAccessory/*.bin`
    * [x] `SkillAccessoryCreatable/*.bin`
    * [x] `SkillLimit/*.bin`
    * [x] `SkillTiming/*.bin`
    * [ ] `StageBgm/`
      * [ ] `HeroTrial/*.bin`
      * [ ] `Occupation/*.bin`
      * [ ] `Preset/*.bin`
      * [ ] `./*.bin`
    * [x] `StageEvent/*.bin`
    * [x] `StagePuzzle/*.bin`
    * [x] `StageScenario/*.bin`
    * [x] `WeaponRefine/*.bin`
    * [ ] `Attribute.bin`
    * [ ] `Dragonflower.bin`
    * [ ] `Exp.bin`
    * [x] `Grow.bin`
    * [ ] `Individual.bin`
    * [x] `Move.bin`
    * [ ] `Other.bin`
    * [ ] `Rarity.bin`
    * [ ] `ReliancePerson.bin`
    * [ ] `ReliancePlayer.bin`
    * [ ] `StageArenaMedal.bin`
    * [x] `StageEncount.bin`
    * [ ] `StageScenario.bin`
    * [ ] `StageTutorial.bin`
    * [x] `Terrain.bin`
    * [x] `Weapon.bin`
  * [x] `SRPGMap/*.bin`
  * [x] `StockShop/*.bin`
  * [x] `SubscriptionCostume/*.bin`
  * [ ] `Summon/*.bin`
  * [ ] `TapAction/`
    * [ ] `TapBattleData/*.bin`
    * [ ] `TapBattleTestPlayData/*.bin`
  * [ ] `Tournament/*.bin`
  * [ ] `Trip/`
    * [ ] `AdditionalAuthorities/*.bin`
    * [ ] `Terms/*.bin`
  * [ ] `Tutorial/*.bin`
  * [x] `TwinWorld/*.bin`
  * [ ] `Wb-4glP03ab/*.bin`
* [x] `files/assets/[LANG]`
  * [x] `Message`
    * [x] `Character/*.bin`
    * [x] `CrossLanguage/*.bin`
    * [x] `Data/*.bin`
    * [x] `Embedded/*.bin`
    * [x] `Menu/*.bin`
    * [x] `Scenario/*.bin`

[upstream]: https://github.com/HertzDevil/feh-assets-json
[re-notes]: https://feheroes.fandom.com/wiki/User:HertzDevil/Reverse-engineering_notes
