import {DynamicModule, Global, Module} from "@nestjs/common";
import {HttpModule} from "@nestjs/axios";
import {WePaymentService} from "./wepayment.service";
import {WEPAYMENT_OPTIONS} from "./wepayment.constants";
import {WePaymentOptions} from "./options/wepayment.options";
import {WebhookVerifier} from "./webhooks";

@Global()
@Module({})
export class WePaymentModule {
    static forRoot(options: WePaymentOptions): DynamicModule {
        return {
            module: WePaymentModule,
            imports: [HttpModule],
            providers: [
                {
                    provide: WEPAYMENT_OPTIONS,
                    useValue: options,
                },
                WePaymentService,
                WebhookVerifier,
            ],
            exports: [WePaymentService, WebhookVerifier],
        };
    }

    static forRootAsync(options: {
        useFactory: (...args: any[]) => Promise<WePaymentOptions> | WePaymentOptions;
        inject?: any[];
    }): DynamicModule {
        return {
            module: WePaymentModule,
            imports: [HttpModule],
            providers: [
                {
                    provide: WEPAYMENT_OPTIONS,
                    useFactory: options.useFactory,
                    inject: options.inject ?? [],
                },
                WePaymentService,
                WebhookVerifier,
            ],
            exports: [WePaymentService, WebhookVerifier],
        };
    }
}