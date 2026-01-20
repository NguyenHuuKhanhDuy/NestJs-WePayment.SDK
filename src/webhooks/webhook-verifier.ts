import {Inject, Injectable} from "@nestjs/common";
import crypto from "crypto";
import {WEPAYMENT_OPTIONS} from "../wepayment.constants";
import {WePaymentOptions} from "../options/wepayment.options";
import {IWebhookVerifier} from "./webhook-verifier.interface";
import {
    WebhookPayloadV2,
    WebhookVerifyResult,
    WebhookVerifyError,
    WebhookPayloadV2Raw,
    webhookV2ToDictionary,
} from "../models/webhook";
import {createSignature} from "../internal";

@Injectable()
export class WebhookVerifier implements IWebhookVerifier {
    private static readonly API_KEY_HEADER = "x-api-key";
    private static readonly SIGNATURE_HEADER = "x-signature";

    constructor(
        @Inject(WEPAYMENT_OPTIONS)
        private readonly options: WePaymentOptions
    ) {
    }

    verify(
        headers: Record<string, string | undefined>,
        rawBody: string
    ): WebhookVerifyResult {
        const apiKey = headers[WebhookVerifier.API_KEY_HEADER];
        if (!apiKey) {
            return {success: false, error: WebhookVerifyError.MissingHeader};
        }

        const signature = headers[WebhookVerifier.SIGNATURE_HEADER];
        if (!signature) {
            return {success: false, error: WebhookVerifyError.MissingHeader};
        }

        if (apiKey !== this.options.apiKey) {
            return {success: false, error: WebhookVerifyError.InvalidApiKey};
        }

        let rawPayload: WebhookPayloadV2Raw;
        try {
            rawPayload = JSON.parse(rawBody);
        } catch {
            return {success: false, error: WebhookVerifyError.InvalidPayload};
        }

        if (!rawPayload) {
            return {success: false, error: WebhookVerifyError.InvalidPayload};
        }

        const parameters = webhookV2ToDictionary(rawPayload);
        const expectedSignature = createSignature(
            parameters,
            this.options.secretKey
        );

        if (!this.cryptographicEquals(signature, expectedSignature)) {
            return {success: false, error: WebhookVerifyError.InvalidSignature};
        }

        return {
            success: true,
            payload: new WebhookPayloadV2(rawPayload),
        };
    }

    private cryptographicEquals(a: string, b: string): boolean {
        const aBuf = Buffer.from(a, "utf8");
        const bBuf = Buffer.from(b, "utf8");

        if (aBuf.length !== bBuf.length) return false;

        return crypto.timingSafeEqual(aBuf, bBuf);
    }
}
