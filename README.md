# WePayment SDK for NestJS

NestJS module and helpers for creating WePayment orders and verifying webhooks.

## Install

```bash
npm install wepayment-sdk
```

## Usage

### Register module

```ts
import { Module } from "@nestjs/common";
import { WePaymentModule } from "wepayment-sdk";

@Module({
  imports: [
    WePaymentModule.forRoot({
      baseUrl: "https://api.wepayment.example",
      apiKey: "your-api-key",
      secretKey: "your-secret-key",
      // timeoutSeconds: 30,
    }),
  ],
})
export class AppModule {}
```

Async registration:

```ts
WePaymentModule.forRootAsync({
  useFactory: async () => ({
    baseUrl: "https://api.wepayment.example",
    apiKey: process.env.WEPAYMENT_API_KEY ?? "",
    secretKey: process.env.WEPAYMENT_SECRET_KEY ?? "",
  }),
});
```

### Create an order

```ts
import { WePaymentService } from "wepayment-sdk";

constructor(private readonly wepayment: WePaymentService) {}

const res = await this.wepayment.createOrder({
  amount: 1000,
  currency: "USD",
  referenceId: "order-123",
  returnUrl: "https://yourapp.example/return",
  callbackUrl: "https://yourapp.example/webhooks/wepayment",
  email: "customer@example.com",
  firstName: "Jane",
  lastName: "Doe",
  userCountryCode: "US",
  useUserCountryAsResident: true,
  // userId: "optional-user-id",
  // description: "Optional description",
  // metadata: { foo: "bar" },
});

if (res.success) {
  const paymentUrl = res.data.paymentUrl;
}
```

`createOrder` returns `ApiResponse<CreateOrderV2Response>`.

### Verify webhooks

```ts
import {
  WebhookVerifier,
  WebhookVerifyError,
} from "wepayment-sdk";

constructor(private readonly verifier: WebhookVerifier) {}

const headers = {
  "x-api-key": req.headers["x-api-key"] as string | undefined,
  "x-signature": req.headers["x-signature"] as string | undefined,
};

const result = this.verifier.verify(headers, rawBody);

if (!result.success) {
  if (result.error === WebhookVerifyError.InvalidSignature) {
    // handle invalid signature
  }
}

if (result.success) {
  const payload = result.payload;
  const status = payload.status; // PaymentStatus enum
}
```

The verifier expects lower-case header keys (`x-api-key`, `x-signature`) and the raw request body string.

## Exports

- `WePaymentModule`, `WePaymentService`, `WebhookVerifier`
- Types: `WePaymentOptions`, `ApiResponse`, request/response models
- Enums: `PaymentStatus`, `WebhookVerifyError`

## Build

```bash
npm run build
```