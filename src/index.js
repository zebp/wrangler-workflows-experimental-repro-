import { WorkflowEntrypoint } from "cloudflare:workers";

export class MyWorkflow extends WorkflowEntrypoint {
	async run() {}
}

export default {
	fetch() {
		return new Response("ok");
	},
};
