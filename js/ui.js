/**
 * Pure DOM rendering helpers.
 * Uses document.createElement() + replaceChildren() instead of innerHTML
 * to avoid HTML injection risks and keep DOM updates atomic.
 */

/**
 * Builds a single <li> card element for an activity milestone.
 */
function createActivityCard(activity) {
  const item = document.createElement('li');
  item.className = 'activity-card';
  item.dataset.done = String(activity.done);

  const topRow = document.createElement('div');
  topRow.className = 'activity-top';

  const tagBadge = document.createElement('span');
  tagBadge.className = 'tag-badge';
  tagBadge.textContent = activity.id;

  const statusPill = document.createElement('span');
  statusPill.className = 'status-pill';
  statusPill.textContent = activity.done ? 'Completed' : 'Pending';

  topRow.append(tagBadge, statusPill);

  const heading = document.createElement('h3');
  heading.textContent = activity.title;

  const summary = document.createElement('p');
  summary.className = 'muted';
  summary.textContent = activity.summary;

  const toggleButton = document.createElement('button');
  toggleButton.type = 'button';
  toggleButton.className = activity.done ? 'btn btn-secondary' : 'btn';
  toggleButton.dataset.activityId = activity.id;
  toggleButton.textContent = activity.done
    ? `Mark ${activity.title} pending`
    : `Mark ${activity.title} done`;

  item.append(topRow, heading, summary, toggleButton);
  return item;
}

/**
 * Renders the full list of activity cards and updates the completion counter.
 */
export function renderActivities({ listElement, summaryElement, activities }) {
  const cards = activities.map(createActivityCard);
  listElement.replaceChildren(...cards);

  const completedCount = activities.filter((item) => item.done).length;
  summaryElement.textContent = `${completedCount} of ${activities.length} activities completed`;
}

/**
 * Updates the polite live region so screen readers hear status changes.
 */
export function announceStatus(announcerElement, message) {
  announcerElement.textContent = message;
}
