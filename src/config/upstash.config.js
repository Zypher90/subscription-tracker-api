import {Client as WorkflowClient} from "@upstash/workflow"
import env from "./env.js";

export const workflowClient = new WorkflowClient({
    baseURL: env.QSTASH_URL,
    token: env.QSTASH_TOKEN,
});
