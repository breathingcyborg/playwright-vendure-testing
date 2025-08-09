import path from 'node:path';
import { mkdir, rm } from 'node:fs/promises';
import { config } from './vendure-config';

import {
    SqljsInitializer,
    TestServer,
    createTestEnvironment,
    registerInitializer,
} from '@vendure/testing';

import { VendureConfig } from '@vendure/core';

import { initialData } from './fixtures/intial-data';

let vendureServer : TestServer | null = null;

async function startServer() {

    const sqliteDataDir = path.join(__dirname, '__data__');
    await rm(sqliteDataDir, { force: true, recursive: true });
    await mkdir(sqliteDataDir);

    registerInitializer('sqljs', new SqljsInitializer(sqliteDataDir));

    const testConfig = {
        ...config,
        dbConnectionOptions: {
            type: 'sqljs',
            location: sqliteDataDir
        },
        importExportOptions: {
            importAssetsDir: resolveFromCreatePackage('assets/images'),
        },
    } as Required<VendureConfig>

    const { server } = createTestEnvironment(testConfig);
    vendureServer = server;

    await vendureServer.init({
        initialData: initialData,
        productsCsvPath: path.join(__dirname, 'fixtures/products.csv'),
        customerCount: 10,
        logging: true,
    });

}

function resolveFromCreatePackage(target: string): string {
    return path.join(path.dirname(require.resolve('@vendure/create')), target);
}


startServer()

process.on('SIGTERM', async () => {
  if (vendureServer) {
    await vendureServer.destroy();
  }
  process.exit(0);
});