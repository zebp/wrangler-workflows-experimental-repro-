# Wrangler Workflows `experimental` Compatibility Flag Repro

This project started from:

```bash
pnpm create cloudflare@latest wrangler-workflows-experimental-repro \
  --type=hello-world-workflows \
  --lang=ts \
  --no-deploy \
  --no-git \
  --accept-defaults
```

Then the template was minimized to three relevant files.

`package.json`:

```json
{
	"name": "wrangler-workflows-experimental-repro",
	"private": true,
	"scripts": {
		"dev": "wrangler dev"
	},
	"devDependencies": {
		"wrangler": "^4.92.0"
	}
}
```

`wrangler.jsonc`:

```jsonc
{
	"name": "wrangler-workflows-experimental-repro",
	"main": "src/index.js",
	"compatibility_date": "2026-05-15",
	"compatibility_flags": ["nodejs_compat", "experimental"],
	"workflows": [
		{
			"name": "workflow-wrangler-workflows-experimental-repro",
			"binding": "MY_WORKFLOW",
			"class_name": "MyWorkflow"
		}
	]
}
```

`src/index.js`:

```js
import { WorkflowEntrypoint } from "cloudflare:workers";

export class MyWorkflow extends WorkflowEntrypoint {
	async run() {}
}

export default {
	fetch() {
		return new Response("ok");
	},
};
```

Reproduce with:

```bash
pnpm install
pnpm exec wrangler dev --port 8789 --log-level debug
```

Observed with Wrangler `4.92.0`:

```text
service workflows:workflow-wrangler-workflows-experimental-repro: Compatibility flag specified multiple times: experimental
```
