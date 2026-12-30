/**
 * @file RepoInfo component.
 */

import { useEffect, useState } from 'react';
import { Text, Newline } from 'ink';

import { getBranch } from '../services/git.js';

const RepoInfo = ({ repoPath }) => {
  const [branch, setBranch] = useState(null);

  useEffect(() => {
    const fetchBranch = async () => {
      const branchData = await getBranch(repoPath);

      setBranch(branchData);
    };

    fetchBranch();
  }, [repoPath]);

  if (!branch) {
    return null;
  }

  return (
    <Text>
      Repository: {repoPath}
      <Newline />
      Branch: {branch.current}
    </Text>
  );
};

export default RepoInfo;
