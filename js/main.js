/**
 * Application entry point.
 * Connects DOM events to state transitions and UI re-renders.
 */

import { getActivities, toggleActivity } from './state.js';
import { announceStatus, renderActivities } from './ui.js';

function init() {
  const listElement = document.getElementById('activity-list');
  const summaryElement = document.getElementById('progress-summary');
  const announcerElement = document.getElementById('status-announcer');

  if (!listElement || !summaryElement || !announcerElement) {
    return;
  }

  const updateView = () => {
    renderActivities({
      listElement,
      summaryElement,
      activities: getActivities(),
    });
  };

  // Event delegation: one listener handles all activity toggle buttons cleanly
  listElement.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-activity-id]');
    if (!button) {
      return;
    }

    const updated = toggleActivity(button.dataset.activityId);
    if (!updated) {
      return;
    }

    updateView();

    // Restore keyboard focus to the updated button after DOM replacement
    const nextButton = listElement.querySelector(
      `button[data-activity-id="${updated.id}"]`,
    );
    nextButton?.focus();

    const stateLabel = updated.done ? 'completed' : 'pending';
    announceStatus(announcerElement, `${updated.title} marked as ${stateLabel}.`);
  });

  updateView();
}

init();
