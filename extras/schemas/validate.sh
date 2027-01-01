#!/usr/bin/env bash
# Validate the JSON dumps of files/assets against the current schemas, with ajv-cli (Node.js and npx required).
# Each type is checked with its 0-current schema; every schema of the other types is loaded, since a current
# schema may reference a versioned one (e.g. ../uint32/1-0-0).
set -euo pipefail
cd "$(dirname "$0")"

TYPES=(
  'captain-skill-definition:../../files/assets/Common/SRPG/RealTimePvP/CaptainSkill/*.json'
  'combat-manual-list:../../files/assets/Common/StockShop/*.json'
  'enemy-definition:../../files/assets/Common/SRPG/Enemy/*.json'
  'forgeable-seal-list:../../files/assets/Common/SRPG/SkillAccessoryCreatable/*.json'
  'hero-definition:../../files/assets/Common/SRPG/Person/*.json'
  'map-definition:../../files/assets/Common/SRPGMap/*.json'
  'resplendent-hero-definition:../../files/assets/Common/SubscriptionCostume/*.json'
  'sacred-seal-definition:../../files/assets/Common/SRPG/SkillAccessory/*.json'
  'skill-definition:../../files/assets/Common/SRPG/Skill/*.json'
  'weapon-refine-definition:../../files/assets/Common/SRPG/WeaponRefine/*.json'
)

status=0
for entry in "${TYPES[@]}"; do
  type=${entry%%:*}
  data=${entry#*:}
  refs=()
  for schema in */*.schema.json; do
    [[ $schema == "$type/"* ]] || refs+=(-r "$schema")
  done
  echo "== $type"
  npx -y -p ajv-cli@5 -p ajv-formats@3 ajv validate --spec=draft7 --strict=false -c ajv-formats --all-errors \
    --errors=line -s "$type/0-current.schema.json" "${refs[@]}" -d "$data" || status=1
done
echo '== fields without schema, and fields which do not agree with each other'
node check.mjs "${TYPES[@]}" || status=1
exit $status
