import { type Failure, type LocalizedMessage, type LocalizedProps } from './shared.js';
export declare class ApiError extends Error {
    readonly failure: Failure;
    readonly status: number;
    constructor(failure: Failure, status: number);
}
export declare function asFailure(error: unknown): Failure;
export declare function readFailure(response: Response): Promise<Failure>;
type ReactAPI = typeof import('react');
export declare function withCode(React: ReactAPI, template: string, params?: LocalizedMessage['params']): import('react').ReactNode;
export declare function renderFailure(React: ReactAPI, t: LocalizedProps['t'], failure: Failure): import('react').ReactNode;
export {};
