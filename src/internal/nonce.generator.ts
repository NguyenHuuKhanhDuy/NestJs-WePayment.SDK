import crypto from "crypto";

export function generateNonce(): string {
    return crypto.randomUUID();
}
