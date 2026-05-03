import { PrismaClient } from "@prisma/client";

// Replace native PrismaClient with a dynamic RPC Proxy
// that forwards all actions to the new Express backend

const BACKEND_URL = process.env.BACKEND_API_URL || "http://127.0.0.1:5000";

const createPrismaProxy = () => {
    return new Proxy({}, {
        get: (target, model) => {
            if (typeof model === 'string' && model !== '$queryRaw' && model !== '$transaction' && model !== '$disconnect') {
                return new Proxy({}, {
                    get: (modelTarget, operation) => {
                        return async (...args: any[]) => {
                            const res = await fetch(`${BACKEND_URL}/api/rpc`, {
                                method: "POST",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({ model, operation, args }),
                                // Ensure fresh data on server actions
                                cache: "no-store",
                            });

                            const json = await res.json();
                            if (!json.success) {
                                console.error(`RPC Call failed: ${model}.${operation as string}`, json.error);
                                throw new Error(json.error);
                            }
                            return json.data;
                        };
                    }
                });
            }
            return undefined;
        }
    });
};

export const prisma = createPrismaProxy() as unknown as PrismaClient;
export default prisma;
