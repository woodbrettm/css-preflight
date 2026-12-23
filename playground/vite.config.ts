import process from 'node:process';

import react from '@vitejs/plugin-react';
import { defineConfig, type UserConfig } from 'vite';

/*
  host: true is set via VITE_HOST=true in the devcontainer
  so the Vite server can be reached through container port forwarding.
*/

function parseViteHost(
  value: string | boolean | undefined = false,
): boolean | string {
  switch (value) {
    case false:
    case 'false':
    case '':
      return false;

    case true:
    case 'true':
      return true;

    default:
      return value;
  }
}

const VITE_HOST: string | boolean | undefined = parseViteHost(
  process.env['VITE_HOST'],
);

const configArg: UserConfig = {
  plugins: [react()],
  tsconfig: 'tsconfig.app.json',
  server: {
    host: VITE_HOST,
    port: 5173,
    strictPort: true,
  },
  preview: {
    host: VITE_HOST,
    port: 5173,
    strictPort: true,
  },
};

const configDefined: UserConfig = defineConfig(configArg);

export default configDefined;
