/**
 * @file App entrypoint.
 */

import fs from 'node:fs';
import { render } from 'ink';

import App from './components/App.js';
import { initCli, getCliOptions } from './utils/cli.js';

initCli();

const { repoPath, year, dateRange, author } = getCliOptions();

if (!fs.existsSync(repoPath)) {
  console.log(`Invalid path: ${repoPath}`);

  process.exit();
}

render(
  <App
    repoPath={repoPath}
    dateFrom={dateRange.from}
    dateTo={dateRange.to}
    year={year}
    author={author}
  />,
);
