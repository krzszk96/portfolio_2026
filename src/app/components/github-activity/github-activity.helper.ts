import { GitHubContributionResponse } from '../../shared/services/github.service';

export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export interface ContributionDay {
  date: string;
  count: number;
  level: ContributionLevel;
}

export type WeekCell = ContributionDay | null;

export interface ContributionWeek {
  days: WeekCell[];
}

export interface MonthLabel {
  name: string;
  colStart: number;
}

export interface MonthTotal {
  label: string;
  count: number;
}

export interface ContributionGraph {
  weeks: ContributionWeek[];
  months: MonthLabel[];
  monthTotals: MonthTotal[];
  totalContributions: number;
}

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

// Dates are calendar days ('2025-01-05'); parse them as UTC so the weekday doesn't depend on the visitor's timezone.
function parseDay(date: string): Date {
  return new Date(date + 'T00:00:00Z');
}

export function describeContributionDay(day: ContributionDay): string {
  const formatted = parseDay(day.date).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return `${day.count} contribution${day.count !== 1 ? 's' : ''} on ${formatted}`;
}

export function mapContributionResponse(data: GitHubContributionResponse): ContributionGraph {
  const totalContributions = extractTotal(data.total);

  const contributions: ContributionDay[] = data.contributions.map((day) => ({
    date: day.date,
    count: day.count,
    level: day.level,
  }));

  const weeks = groupIntoWeeks(contributions);
  const months = calculateMonths(weeks);
  const monthTotals = calculateMonthTotals(contributions);

  return { weeks, months, monthTotals, totalContributions };
}

function extractTotal(total: Record<string, number> | undefined): number {
  if (!total) return 0;

  if ('lastYear' in total) {
    return total['lastYear'];
  }

  const years = Object.keys(total);
  if (years.length === 0) return 0;

  return total[years[years.length - 1]];
}

function groupIntoWeeks(contributions: ContributionDay[]): ContributionWeek[] {
  if (contributions.length === 0) {
    return [];
  }

  const weeks: ContributionWeek[] = [];
  let currentWeek: WeekCell[] = [];

  // Pad the first week if it doesn't start on Sunday
  const firstDay = parseDay(contributions[0].date).getUTCDay();
  for (let i = 0; i < firstDay; i++) {
    currentWeek.push(null);
  }

  for (const day of contributions) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push({ days: currentWeek });
      currentWeek = [];
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null);
    }
    weeks.push({ days: currentWeek });
  }

  return weeks;
}

function calculateMonths(weeks: ContributionWeek[]): MonthLabel[] {
  const monthPositions: MonthLabel[] = [];
  let lastMonth = -1;

  weeks.forEach((week, index) => {
    const firstValidDay = week.days.find((d): d is ContributionDay => d !== null);
    if (firstValidDay) {
      const month = parseDay(firstValidDay.date).getUTCMonth();
      if (month !== lastMonth) {
        monthPositions.push({ name: MONTH_NAMES[month], colStart: index });
        lastMonth = month;
      }
    }
  });

  return monthPositions;
}

function calculateMonthTotals(contributions: ContributionDay[]): MonthTotal[] {
  const totals: MonthTotal[] = [];
  let lastKey = '';

  for (const day of contributions) {
    const date = parseDay(day.date);
    const key = `${date.getUTCFullYear()}-${date.getUTCMonth()}`;
    if (key !== lastKey) {
      totals.push({
        label: `${MONTH_NAMES[date.getUTCMonth()]} ${date.getUTCFullYear()}`,
        count: 0,
      });
      lastKey = key;
    }
    totals[totals.length - 1].count += day.count;
  }

  return totals;
}
