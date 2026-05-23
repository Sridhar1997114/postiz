import { PostgresStore } from '@mastra/pg';

let storeInstance: PostgresStore;
export const pStore = new Proxy({} as PostgresStore, {
  get(target, prop, receiver) {
    if (!storeInstance) {
      console.log('DEBUG: Instantiating PostgresStore lazily...');
      storeInstance = new PostgresStore({
        id: 'postiz-store',
        connectionString: process.env.DATABASE_URL!,
      });
    }
    const val = Reflect.get(storeInstance, prop, receiver);
    if (prop === 'init' && typeof val === 'function') {
      return async function (...args: any[]) {
        try {
          return await val.apply(storeInstance, args);
        } catch (err: any) {
          console.warn("Mastra storage init failed, but ignoring to prevent backend crash:", err.message || err);
          return;
        }
      };
    }
    return val;
  },
});
