// Tier 4 stub, Dec 11, 2026. Gildarah runs PostgreSQL only. The
// @clickhouse/client package is not in this bundle. Every call site
// is behind runQuery's CLICKHOUSE branch or clickhouse.enabled,
// both off without CLICKHOUSE_URL, so nothing here runs in normal
// operation. If anything ever calls it, it fails loud by name.
import debug from 'debug';

const log = debug('umami:clickhouse');

function disabled(name: string): never {
  throw new Error(`ClickHouse is disabled in this build (${name}). PostgreSQL only.`);
}

export const CLICKHOUSE_DATE_FORMATS = {
  utc: '%Y-%m-%dT%TZ',
  second: '%Y-%m-%dT%T',
  minute: '%Y-%m-%d %R:00',
  hour: '%Y-%m-%d %H:00:00',
  day: '%Y-%m-%d',
  month: '%Y-%m-01',
  year: '%Y-01-01',
};

const enabled = false;

export default {
  enabled,
  client: undefined as any,
  log,
  connect: async () => disabled('connect'),
  getDateStringSQL: (..._args: any[]) => disabled('getDateStringSQL'),
  getDateSQL: (..._args: any[]) => disabled('getDateSQL'),
  getSearchSQL: (..._args: any[]) => disabled('getSearchSQL'),
  getFilterQuery: (..._args: any[]) => disabled('getFilterQuery'),
  getPropertyFilterQuery: (..._args: any[]) => disabled('getPropertyFilterQuery'),
  getUTCString: (..._args: any[]) => disabled('getUTCString'),
  parseFilters: (..._args: any[]) => disabled('parseFilters'),
  pagedRawQuery: async (..._args: any[]) => disabled('pagedRawQuery'),
  findUnique: async (..._args: any[]) => disabled('findUnique'),
  findFirst: async (..._args: any[]) => disabled('findFirst'),
  rawQuery: async (..._args: any[]) => disabled('rawQuery'),
  insert: async (..._args: any[]) => disabled('insert'),
};
