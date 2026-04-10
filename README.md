# CPV Search for OpenClaw

OpenClaw plugin that adds a local CPV lookup tool backed by the bundled `cpv.json` file.

## What it adds

- Agent tool: `search_cpv`
- Text command: `/cpv <query>`

Example prompts:

- `Find the CPV code for office cleaning services`
- `/cpv laptopy`
- `/cpv 90910000`

## Install from a local folder

```bash
openclaw plugins install ./path/to/openclaw-cpv-search
openclaw gateway restart
```

## Example config

Put this under your OpenClaw config:

```json5
{
  plugins: {
    enabled: true,
    allow: ["cpv-search"],
    entries: {
      "cpv-search": {
        enabled: true,
        config: {
          defaultLimit: 8,
          maxLimit: 15
        }
      }
    }
  }
}
```

If your tool policy is restrictive, allow either the plugin id `cpv-search` or the tool name `search_cpv`.

## Tool output

The tool returns:

- the original query
- the number of matches returned
- a ranked list of CPV codes with descriptions

## Development

```bash
npm install
npm run typecheck
npm test
npm run build
```