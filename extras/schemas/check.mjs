#!/usr/bin/env node
// Check what the JSON schemas cannot, or do not, tell about the dumps:
// - the fields which are not in the schema of their type (a JSON schema accepts them by default);
// - the fields which must agree with each other, such as `unit_count` and the number of units of a map.
//
// Usage: node check.mjs <type>:<folder>/*.json ...
// Run by validate.sh, with all its types. Paths are relative to the current folder. No dependency.
import fs from 'node:fs'
import path from 'node:path'

const SCHEMAS = import.meta.dirname
const MAX_EXAMPLES = 5

// For each type, the checks of a whole dump: they yield a message for each problem.
const CONSISTENCY = {
  *'combat-manual-list'(groups) {
    for (const [index, { targets, target_count }] of groups.entries())
      if (target_count !== targets.length)
        yield `[${index}].target_count is ${target_count}, but there are ${targets.length} targets`
  },
  *'hero-definition'(heroes) {
    for (const { id_tag, dragonflowers } of heroes) {
      const costs = dragonflowers.costs?.length ?? 0
      if (costs !== dragonflowers.max_count)
        yield `${id_tag}: dragonflowers.max_count is ${dragonflowers.max_count}, but there are ${costs} costs`
    }
  },
  *'map-definition'({ field, player_pos, units, player_count, unit_count }) {
    if (player_count !== player_pos.length)
      yield `player_count is ${player_count}, but there are ${player_pos.length} player_pos`
    if (unit_count !== units.length)
      yield `unit_count is ${unit_count}, but there are ${units.length} units`

    const { width, height, terrain } = field
    if (terrain.length !== height)
      yield `field.height is ${height}, but there are ${terrain.length} rows of terrain`
    for (const [y, row] of terrain.entries())
      if (row.length !== width)
        yield `field.width is ${width}, but the row ${y} of terrain has ${row.length} columns`

    const isOutside = ({ x, y }) => x >= width || y >= height
    for (const pos of player_pos)
      if (isOutside(pos)) yield `player_pos (${pos.x}, ${pos.y}) is outside the map`
    for (const { id_tag, pos } of units)
      if (isOutside(pos)) yield `${id_tag} (${pos.x}, ${pos.y}) is outside the map`
  },
}

const schemas = new Map()
function readSchema(file) {
  if (!schemas.has(file)) {
    const schema = JSON.parse(fs.readFileSync(file, 'utf8'))
    schemas.set(file, { schema, folder: path.dirname(file) })
  }
  return schemas.get(file)
}

/** Follow the `$ref` of a schema, such as `../uint8/0-current#`, relative to the folder of its file. */
function resolve({ schema, folder }) {
  while (schema.$ref) {
    const file = `${schema.$ref.replace(/#$/, '')}.schema.json`
    ;({ schema, folder } = readSchema(path.join(folder, file)))
  }
  return { schema, folder }
}

/** Yield the path of each field which is not in the schema, e.g. `[].legendary.ae_extra`. */
function* unknownFields(value, node, at = '') {
  if (value === null || typeof value !== 'object') return

  const { schema, folder } = resolve(node)
  if (schema.anyOf) {
    // "null or an object": the value is not null here
    const other = schema.anyOf.find(({ type }) => type !== 'null')
    yield* unknownFields(value, { schema: other, folder }, at)
  } else if (Array.isArray(value)) {
    if (!schema.items) yield `${at}[]`
    else
      for (const item of value)
        yield* unknownFields(item, { schema: schema.items, folder }, `${at}[]`)
  } else {
    for (const [key, child] of Object.entries(value)) {
      const field = at ? `${at}.${key}` : key
      // not `schema.properties[key]` alone: it also finds `constructor`, `toString`...
      if (!Object.hasOwn(schema.properties ?? {}, key)) yield field
      else {
        const property = schema.properties[key]
        yield* unknownFields(child, { schema: property, folder }, field)
      }
    }
  }
}

function check(type, folder) {
  const root = readSchema(path.join(SCHEMAS, type, '0-current.schema.json'))
  const files = fs.readdirSync(folder).filter((f) => f.endsWith('.json'))
  const unknown = new Map()
  const problems = []

  for (const file of files) {
    const dump = JSON.parse(fs.readFileSync(path.join(folder, file), 'utf8'))
    for (const field of new Set(unknownFields(dump, root)))
      unknown.set(field, [...(unknown.get(field) ?? []), file])
    for (const problem of CONSISTENCY[type]?.(dump) ?? [])
      problems.push(`${file}: ${problem}`)
  }

  for (const [field, found] of unknown) {
    const examples = found.slice(0, MAX_EXAMPLES).join(', ')
    problems.push(`${field} is not in the schema (${found.length} files: ${examples}${found.length > MAX_EXAMPLES ? '…' : ''})`)
  }
  if (!files.length) problems.push(`no dump in ${folder}`)

  console.log(`${type}: ${files.length} files, ${problems.length} problems`)
  for (const problem of problems) console.log(`  ${problem}`)
  return problems.length === 0
}

const types = process.argv.slice(2).map((arg) => {
  const [type, glob] = arg.split(':')
  if (!glob?.endsWith('/*.json')) {
    console.error('Usage: node check.mjs <type>:<folder>/*.json ...')
    process.exit(2)
  }
  return [type, path.dirname(glob)]
})
if (!types.length) {
  console.error('Usage: node check.mjs <type>:<folder>/*.json ...')
  process.exit(2)
}
const results = types.map(([type, folder]) => check(type, folder))
process.exitCode = results.every(Boolean) ? 0 : 1
