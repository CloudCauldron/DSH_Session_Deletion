import type { IncomingMessage } from 'node:http';
import type { WebServer } from '@deepseek-ai/dsh-host-webserver';
import { type DeletionRuntime } from './runtime.js';
export interface HostContext {
    effect(register: () => () => void, label: string): unknown;
    connection: {
        admit(request: IncomingMessage): {
            rejection: number;
        } | {
            peer: {
                principal: {
                    kind: string;
                };
            };
        };
    };
    webServer: Pick<WebServer, 'register'>;
}
export declare function registerRoutes(ctx: HostContext, runtime: DeletionRuntime): void;
