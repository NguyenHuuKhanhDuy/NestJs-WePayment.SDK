import { WebhookVerifyResult } from "../models/webhook";

export interface IWebhookVerifier {
    verify(
        headers: Record<string, string | undefined>,
        rawBody: string
    ): WebhookVerifyResult;
}