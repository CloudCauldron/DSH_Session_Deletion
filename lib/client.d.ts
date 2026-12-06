import type { LocaleRuntime } from '@deepseek-ai/dsh-client-locale/client';
import en from '../locale/en.json';
import zh from '../locale/zh.json';
declare module '@deepseek-ai/dsh-client-ui-slots' {
    interface LocaleNamespaceMap {
        'session-deletion': keyof typeof en.messages | keyof typeof zh.messages;
    }
}
type ClientScope = PromiseLike<unknown> & {
    dispose(): Promise<void>;
};
export interface DeletionClientContext {
    fiber: {
        uid: number | null;
    };
    effect(register: () => () => void, label: string): unknown;
    plugin(apply: (ctx: DeletionClientContext) => Promise<void>): ClientScope;
    locale: Pick<LocaleRuntime, 'register' | 'bind' | 'getSnapshot' | 'subscribe'>;
    slots: {
        inject(name: string, callback: () => unknown): unknown;
        register(options: {
            name: string;
            id: string;
            key?: string;
            order?: number;
            locale: string;
            inject?: () => object;
        }, component: unknown): unknown;
    };
    contextMenus: {
        register(options: {
            id: string;
            target: 'session';
            order: number;
            observe(): {
                getSnapshot(): unknown;
                subscribe(callback: () => void): () => void;
            }[];
            resolve(target: {
                sessionId: string;
                displayTitle: string;
            }): {
                id: string;
                label: string;
                disabled: boolean;
                danger: boolean;
                separatorBefore: boolean;
                afterContent: boolean;
                icon: {
                    key: string;
                };
                run(): void;
            }[];
        }): () => void;
    };
    sessions: {
        list: {
            getSnapshot(): {
                byId: Record<string, {
                    id: string;
                    running: boolean;
                    retainedBy: Record<string, number>;
                }>;
            };
            subscribe(callback: () => void): () => void;
        };
    };
    uiWorkspace: {
        startSession(): void;
    };
}
declare global {
    interface Window {
        __ModuleLoader__: {
            load(module: {
                id: string;
                factory(require: (name: string) => unknown): unknown;
            }): void;
        };
    }
}
export interface PendingDeletion {
    sessionId: string;
    queuedAt: string;
}
export interface DeletionReceipt {
    revision: string;
    deletedIdHashes: string[];
}
export interface DeletionPreview {
    count: number;
    token: string;
    archived: boolean;
}
export {};
