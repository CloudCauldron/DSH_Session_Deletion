import { type Failure, type LocalizedMessage } from './shared.js';
type Params = LocalizedMessage['params'];
export declare function describeFailure(error: unknown): Failure;
export declare class LocalizedError extends Error {
    readonly messages: LocalizedMessage[];
    readonly diagnostic?: string;
    constructor(key: string | LocalizedMessage[], params?: Params, options?: ErrorOptions & {
        failures?: readonly unknown[];
        fallback?: string;
    });
}
export {};
