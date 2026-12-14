// Tier 4 stub, Dec 11, 2026. Gildarah does not run Redis. The redis
// package is not in this bundle and enabled is false, so guarded
// call sites take their no-cache path. A few call sites reach
// client.get without an enabled check (fetchAccount and fetchTeam
// behind cloud-mode routes, and the subscription route), so the
// client answers as a permanent cache miss instead of throwing:
// get returns null, writes are no-ops, fetch runs the query. That
// is the same result as Redis being absent, with no connection
// attempt to a server that does not exist.
export const DELETED = '__DELETED__';
export const DEFAULT_TTL = 3600;

const client = {
  url: undefined as string | undefined,
  isConnected: false,
  async connect() {},
  async get(_key: string) {
    return null;
  },
  async set(_key: string, _value: any, _time?: number) {
    return null;
  },
  async del(_key: string) {
    return 0;
  },
  async incr(_key: string) {
    return 0;
  },
  async expire(_key: string, _seconds: number) {
    return 0;
  },
  async rateLimit(_key: string, _limit: number, _seconds: number): Promise<boolean> {
    return false;
  },
  async fetch(_key: string, query: () => Promise<any>, _time?: number) {
    return query ? query() : null;
  },
  async remove(_key: string, _soft = false) {
    return 0;
  },
};

const enabled = false;

export default { client, enabled };
