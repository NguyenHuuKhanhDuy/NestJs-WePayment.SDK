import { HttpService } from "@nestjs/axios";
import { firstValueFrom } from "rxjs";

export class WePaymentHttpClient {
    constructor(private readonly http: HttpService) {}

    async post<TResponse, TRequest>(
        url: string,
        body: TRequest,
        headers?: Record<string, string>
    ): Promise<TResponse> {
        const res$ = this.http.post<TResponse>(url, body, { headers });
        return firstValueFrom(res$).then(r => r.data);
    }
}