// Checks that every guide the app opens exists in every language.
import { existsSync, readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"

const root = process.argv[2] ?? "."
const { languages, guides, knownMissing = [] } = JSON.parse(readFileSync(join(root, "guides.json"), "utf8"))
const errors = []
const warnings = []

const read = (language, id) => {
	const file = join(root, language, `${id}.md`)
	return existsSync(file) ? readFileSync(file, "utf8").trim() : null
}
const isEmpty = text => text === "" || /^#*\s*English version not available$/i.test(text)

const usedByApp = new Set(Object.keys(guides))
const inRepo = languages.flatMap(language =>
	readdirSync(join(root, language))
		.filter(name => name.endsWith(".md"))
		.map(name => name.slice(0, -3)),
)

for (const id of [...new Set([...usedByApp, ...inRepo])].sort()) {
	for (const language of languages) {
		const text = read(language, id)
		if (text !== null && !isEmpty(text)) continue
		// Guides the app does not open, and gaps listed in guides.json, only give a warning.
		const isError = usedByApp.has(id) && !knownMissing.includes(`${language}/${id}`)
		const list = isError ? errors : warnings
		list.push(`${language}/${id}.md ${text === null ? "is missing" : "has no content"}`)
	}
}

for (const message of warnings) console.log(`::warning::${message}`)
for (const message of errors) console.log(`::error::${message}`)
console.log(`${errors.length} errors, ${warnings.length} warnings`)
process.exitCode = errors.length > 0 ? 1 : 0
