import {buildCanonicalString} from "../../internal";
import {PaymentStatus} from "../../enum/payment-status";

export interface WebhookPayloadV2Raw {
    id: string;
    referenceId: string;
    amount: string;
    currency: string;
    userId?: string;
    metadata?: Record<string, string>;
    status: string;
    returnUrl: string;
    callbackUrl: string;
    createdAt: string;
}

export class WebhookPayloadV2 {
    constructor(private readonly raw: WebhookPayloadV2Raw) {}

    get id(): string {
        return this.raw.id;
    }

    get referenceId(): string {
        return this.raw.referenceId;
    }

    get amount(): number {
        const value = Number(this.raw.amount);
        return Number.isFinite(value) ? value : 0;
    }

    get currency(): string {
        return this.raw.currency;
    }

    get userId(): string {
        return this.raw.userId ?? "";
    }

    get metadata(): Record<string, string> | undefined {
        return this.raw.metadata;
    }

    get status(): PaymentStatus {
        const s = this.raw.status?.toLowerCase();

        switch (s) {
            case "1":
                return PaymentStatus.Created;
            case "2":
                return PaymentStatus.Processing;
            case "3":
                return PaymentStatus.Success;
            case "4":
                return PaymentStatus.Failed;
            case "5":
                return PaymentStatus.Canceled;
            case "6":
                return PaymentStatus.Refunded;
            case "7":
                return PaymentStatus.Expired;
            case "8":
                return PaymentStatus.PartialReceived;
            default:
                return PaymentStatus.Unknown;
        }
    }

    get returnUrl(): string {
        return this.raw.returnUrl;
    }

    get callbackUrl(): string {
        return this.raw.callbackUrl;
    }

    get createdAt(): string {
        return this.raw.createdAt;
    }
}


export function webhookV2ToDictionary (
    payload: WebhookPayloadV2Raw
): Record<string, string> {
    return {
        id: payload.id,
        amount: payload.amount.toString(),
        currency: payload.currency,
        referenceId: payload.referenceId,
        returnUrl: payload.returnUrl,
        callbackUrl: payload.callbackUrl,
        userId: payload.userId ?? "",
        status: payload.status,
        createdAt: payload.createdAt,
        metadata: payload.metadata
            ? buildCanonicalString(payload.metadata)
            : "",
    };
}