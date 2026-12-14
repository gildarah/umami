// Tier 4 stub, Dec 11, 2026. Gildarah does not run Kafka. The
// kafkajs package is not in this bundle. Every call site is behind
// kafka.enabled, which is false here, so nothing runs in normal
// operation. If anything ever calls it, it fails loud by name.
import debug from 'debug';

const log = debug('umami:kafka');
const enabled = false;

function disabled(name: string): never {
  throw new Error(`Kafka is disabled in this build (${name}).`);
}

export default {
  enabled,
  client: undefined as any,
  producer: undefined as any,
  log,
  connect: async () => disabled('connect'),
  sendMessage: async (..._args: any[]) => disabled('sendMessage'),
};
