/**
 * @file Git service.
 */

import { simpleGit, GitConstructError } from 'simple-git';

import { InvalidPathError } from '../utils/errors.js';

/**
 * Return a git instance.
 *
 * @param {String} repoPath The local repository path.
 *
 * @return {Object} The git instance.
 */
export const getGit = (repoPath) => {
  try {
    return simpleGit(repoPath);
  } catch (error) {
    if (error instanceof GitConstructError) {
      throw new InvalidPathError(repoPath);
    }

    throw error;
  }
};

/**
 * Return if path is an actual git repository.
 *
 * @param {String} repoPath The local repository path.
 *
 * @return {Promise<Boolean>} If path is a git repository.
 */
export const isGitRepo = async (repoPath) => {
  const git = getGit(repoPath);

  return git.checkIsRepo();
};

/**
 * Return branch data.
 *
 * @param {String} repoPath The local repository path.
 * @param {Object} options The branch command options.
 *
 * @return {Promise<Object>} The branch data.
 */
export const getBranch = async (repoPath, options) => {
  const git = getGit(repoPath);

  return git.branch(options);
};

/**
 * Return log data.
 *
 * @param {String} repoPath The local repository path.
 * @param {Object} options The log command options.
 *
 * @return {Promise<Object>} The log data.
 */
export const getLog = async (repoPath, options) => {
  const git = getGit(repoPath);

  return git.log(options);
};
