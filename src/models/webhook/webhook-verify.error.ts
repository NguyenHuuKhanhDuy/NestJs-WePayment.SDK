export enum WebhookVerifyError {
    MissingHeader = "MissingHeader",
    InvalidApiKey = "InvalidApiKey",
    InvalidPayload = "InvalidPayload",
    InvalidSignature = "InvalidSignature",
}