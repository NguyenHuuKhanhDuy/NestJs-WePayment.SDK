import { WebhookVerifyError } from "./webhook-verify.error";
import { WebhookPayloadV2 } from "./webhook-payload.v2";

export type WebhookVerifyResult =
    | { success: true; payload: WebhookPayloadV2 }
    | { success: false; error: WebhookVerifyError };