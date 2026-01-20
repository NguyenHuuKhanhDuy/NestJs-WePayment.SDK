import crypto from "crypto";

export function createSignature(
    parameters: Record<string, string>,
    secretKey: string
): string {
    const canonical = buildCanonicalString(parameters);

    return crypto
        .createHmac("sha256", secretKey)
        .update(canonical)
        .digest("hex");
}

export function buildCanonicalString(
    parameters?: Record<string, string>
): string {
    if (!parameters) return "";

    return Object.entries(parameters)
        .sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)
        .map(([key, value]) => `${key}=${escapeDataString(value)}`)
        .join("&");
}

function escapeDataString(value: string): string {
    return encodeURIComponent(value)
        .replace(/[!'()*]/g, c =>
            `%${c.charCodeAt(0).toString(16).toUpperCase()}`
        );
}