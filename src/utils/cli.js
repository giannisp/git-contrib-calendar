/**
 * @file CLI utils.
 */

import path from 'node:path';
import { program } from 'commander';

import pkg from '../../package.json' with { type: 'json' };
import { getDateRange } from './date.js';

/**
 * Init command-line interface.
 */
export const initCli = () => {
  program
    .option(
      '-p, --path <path>',
      'Path to any local git repository (example: -p /path/to/repo)',
      process.cwd(),
    )
    .option(
      '-a, --author <author>',
      'Filter git commits by author (example: -a John)',
      undefined,
    )
    .option(
      '-y, --year <yyyy>',
      'Display git commits for a specific year (example: -y 2018)',
      undefined,
    );

  program.version(pkg.version, '-v, --version');

  program.parse(process.argv);
};

/**
 * Return command-line options.
 *
 * @return {Object} The options.
 */
export const getCliOptions = () => {
  const options = program.opts();

  const repoPath = path.resolve(options.path);
  const year = options.year ? parseInt(options.year, 10) : undefined;
  const dateRange = getDateRange(year);

  return { repoPath, year, dateRange, author: options.author };
};
