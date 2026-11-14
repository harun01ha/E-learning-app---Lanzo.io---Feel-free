/**
 * Today in the learner's own time zone, YYYY-MM-DD.
 *
 * Every saved day (lesson finished, to-do added, quiz done) uses this, so a
 * lesson done on Sunday evening in Los Angeles counts for Sunday, not for
 * Monday in UTC. Weeks, streaks and "Today" all follow the learner's clock.
 */
export function localDay(d = new Date()) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}
