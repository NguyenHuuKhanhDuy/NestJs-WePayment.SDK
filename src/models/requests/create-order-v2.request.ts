import {buildCanonicalString} from "../../internal";

export interface CreateOrderV2Request {
    nonce: string;
    timestamp: number;
    amount: number;
    currency: string;
    referenceId: string;
    metadata?: Record<string, string>;
    userId?: string;
    returnUrl: string;
    callbackUrl: string;
    email: string;
    firstName: string;
    lastName: string;
    userCountryCode: string;
    useUserCountryAsResident: boolean;
    description?: string;
}

export function createOrderToDictionary(
    req: CreateOrderV2Request
): Record<string, string> {
    return {
        nonce: req.nonce,
        amount: req.amount.toString(),
        currency: req.currency,
        referenceId: req.referenceId,
        returnUrl: req.returnUrl,
        callbackUrl: req.callbackUrl,
        userId: req.userId ?? "",
        email: req.email,
        firstName: req.firstName,
        lastName: req.lastName,
        userCountryCode: req.userCountryCode,
        timestamp: req.timestamp.toString(),
        useUserCountryAsResident: req.useUserCountryAsResident
            .toString()
            .toLowerCase(),
        description: req.description ?? "",
        metadata: buildCanonicalString(req.metadata),
    };
}