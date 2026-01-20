import {ApiResponse} from "../common";
import {PaymentStatus} from "../../enum/payment-status";

export type CreateOrderV2Response = ApiResponse<CreateOrderData>;

export interface CreateOrderData {
    id: string;
    paymentUrl: string;
    referenceId: string;
    userId: string;
    amount: number;
    currency: string;
    status: PaymentStatus;
    callbackUrl: string;
    returnUrl: string;
    description?: string | null;
    createdAt: string;
}