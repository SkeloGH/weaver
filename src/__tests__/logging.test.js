const Debug = require('debug');
const Weaver = require('..');
const WeaverMongoClient = require('../clients/mongodb');

describe('Weaver logging namespaces', () => {
  let previousNamespaces;

  beforeAll(() => {
    previousNamespaces = Debug.disable();
    // Same namespace the CLI enables (bin/cli.js, --verbose)
    Debug.enable('Weaver:*');
  });

  afterAll(() => {
    Debug.disable();
    if (previousNamespaces) Debug.enable(previousNamespaces);
  });

  test('every component logs under the Weaver:* namespace', () => {
    const client = new WeaverMongoClient({
      type: 'source',
      db: { url: 'mongodb://127.0.0.1:1', name: 'logging-test-db', options: {} },
    });
    const weaver = new Weaver({
      queries: [],
      dataClients: [client],
      jsonConfig: { filePath: '/dev/null' },
    });

    expect(weaver.logging.enabled).toBe(true);
    expect(weaver.collect.logging.enabled).toBe(true);
    expect(weaver.digest.logging.enabled).toBe(true);
    expect(client.logging.enabled).toBe(true);
  });
});
