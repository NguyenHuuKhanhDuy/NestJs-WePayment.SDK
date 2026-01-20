import {Inject, Injectable} from "@nestjs/common";
import {HttpService} from "@nestjs/axios";
import {lastValueFrom} from "rxjs";

import {WEPAYMENT_OPTIONS} from "./wepayment.constants";
import {WePaymentOptions} from "./options/wepayment.options";
import {ApiResponse, CreateOrderV2Request, CreateOrderV2Response} from "./models";
import {buildCanonicalString, createSignature, generateNonce} from "./internal";

@Injectable()
export class WePaymentService {
    constructor(
        private readonly http: HttpService,
        @Inject(WEPAYMENT_OPTIONS)
        private readonly options: WePaymentOptions
    ) {
    }

    async createOrder(
        request: Omit<CreateOrderV2Request, "nonce" | "timestamp">
    ): Promise<ApiResponse<CreateOrderV2Response>> {
        const fullRequest: CreateOrderV2Request = {
            ...request,
            nonce: generateNonce(),
            timestamp: Math.floor(Date.now() / 1000),
        };

        const parameters: Record<string, string> = {
            nonce: fullRequest.nonce,
            amount: fullRequest.amount.toString(),
            currency: fullRequest.currency,
            referenceId: fullRequest.referenceId,
            returnUrl: fullRequest.returnUrl,
            callbackUrl: fullRequest.callbackUrl,
            userId: fullRequest.userId ?? "",
            email: fullRequest.email,
            firstName: fullRequest.firstName,
            lastName: fullRequest.lastName,
            userCountryCode: fullRequest.userCountryCode,
            timestamp: fullRequest.timestamp.toString(),
            useUserCountryAsResident: fullRequest.useUserCountryAsResident
                .toString()
                .toLowerCase(),
            description: fullRequest.description ?? "",
            metadata: buildCanonicalString(fullRequest.metadata),
        };

        const signature = createSignature(parameters, this.options.secretKey);

        const response$ = this.http.post<ApiResponse<CreateOrderV2Response>>(
            `${this.options.baseUrl}/api/Orders/Create`,
            fullRequest,
            {
                headers: {
                    "X-API-KEY": this.options.apiKey,
                    "X-Signature": signature,
                },
            }
        );

        const {data} = await lastValueFrom(response$);
        return data;
    }
}
