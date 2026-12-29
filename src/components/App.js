/**
 * @file App component.
 */

import { useEffect, useState } from 'react';
import { Box, Text } from 'ink';

import { isGitRepo } from '../services/git.js';
import Calendar from './Calendar.js';
import RepoInfo from './RepoInfo.js';

const App = ({ repoPath, dateFrom, dateTo, year, author }) => {
  const [isRepo, setIsRepo] = useState();

  useEffect(() => {
    const fetchIsGitRepo = async () => {
      const isRepoResult = await isGitRepo(repoPath);

      setIsRepo(isRepoResult);
    };

    fetchIsGitRepo();
  }, [repoPath]);

  if (typeof isRepo === 'undefined') {
    return null;
  }

  if (!isRepo) {
    return <Text>Not a git repository: {repoPath}</Text>;
  }

  return (
    <Box flexDirection="column">
      <Box marginTop={1} marginBottom={1}>
        <RepoInfo repoPath={repoPath} />
      </Box>

      <Calendar
        repoPath={repoPath}
        dateFrom={dateFrom}
        dateTo={dateTo}
        year={year}
        author={author}
      />
    </Box>
  );
};

export default App;
