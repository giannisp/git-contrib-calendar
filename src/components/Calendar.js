/**
 * @file Calendar component.
 */

import { useEffect, useState } from 'react';
import { Box, Text, Newline } from 'ink';
import groupBy from 'lodash.groupby';
import uniqBy from 'lodash.uniqby';
import maxBy from 'lodash.maxby';

import { getLog } from '../services/git.js';
import { getCalendarDays, DAY_NAMES, MONTH_NAMES } from '../utils/date.js';
import CalendarDay from './CalendarDay.js';

/**
 * Return the months data for display purposes.
 *
 * @param {Object[]} days The first day for every week displayed.
 *
 * @return {Object[]} The months data.
 */
const getMonths = (days) => {
  return uniqBy(
    days,
    (calendarDay) => `${calendarDay.year}-${calendarDay.monthIndex}`,
  ).map(({ monthIndex, year }) => ({
    monthIndex,
    year,
    daysCount: days.filter(
      (calendarDay) =>
        calendarDay.monthIndex === monthIndex && calendarDay.year === year,
    ).length,
  }));
};

/**
 * Return calendar days data with commits count per day.
 *
 * @param {Object[]} calendarDays The calendar days data.
 * @param {Object[]} commits The commits data.
 *
 * @return {Object[]} The calendar days data with commit counts.
 */
const getCalendarDaysWithCommitCounts = (calendarDays, commits) => {
  const groupedCommits = groupBy(commits, (commit) =>
    commit.date.substring(0, 10),
  );

  return calendarDays.map((day) => ({
    ...day,
    commitsCount: groupedCommits[day.date]
      ? groupedCommits[day.date].length
      : 0,
  }));
};

const Calendar = ({ repoPath, dateFrom, dateTo, year, author }) => {
  const [commits, setCommits] = useState(null);

  useEffect(() => {
    const fetchCommits = async () => {
      const options = {
        '--since': dateFrom,
        '--until': dateTo,
        '--max-parents': '1', // exclude merge commits
      };

      if (author) {
        options['--author'] = author;
      }

      const logData = await getLog(repoPath, options);

      setCommits(logData.all);
    };

    fetchCommits();
  }, [repoPath, dateFrom, dateTo, author]);

  if (!commits) {
    return null;
  }

  const calendarDays = getCalendarDays(dateFrom, dateTo);
  const days = getCalendarDaysWithCommitCounts(calendarDays, commits);
  const groupedDays = groupBy(days, 'dayIndex');
  const months = getMonths(groupedDays[0]);
  const maxCommitsDay = maxBy(days, 'commitsCount');

  return (
    <Box flexDirection="column">
      <Box marginLeft={4}>
        {months.map(({ monthIndex, year: monthYear }, index) => {
          const month = MONTH_NAMES[monthIndex];
          const marginLeft =
            index === 0 ? 0 : Math.max(1, months[index - 1].daysCount * 2 - 3);

          return (
            <Box key={`${monthYear}-${monthIndex}`} marginLeft={marginLeft}>
              <Text>
                {index === 0 && months[0].daysCount === 1
                  ? month.substring(0, 1)
                  : month}
              </Text>
            </Box>
          );
        })}
      </Box>

      {DAY_NAMES.map((dayName, index) => (
        <Box key={dayName}>
          <Box marginRight={1}>
            <Text>{dayName}</Text>
          </Box>

          {groupedDays[index].map(({ date, commitsCount }) => (
            <CalendarDay key={date} commitsCount={commitsCount} />
          ))}
        </Box>
      ))}

      <Box marginTop={1}>
        <Text>
          Total commits in {year || 'the last year'}: {commits.length}
          <Newline />
          Avg commits per day: {(commits.length / days.length).toFixed(2)}
          <Newline />
          Max commits on a single day: {maxCommitsDay.commitsCount}
        </Text>
      </Box>
    </Box>
  );
};

export default Calendar;
