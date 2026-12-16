/**
 * Central application state module.
 * Keeping state in one place makes data flow explicit and easy to explain.
 */

const initialActivities = [
  { id: 'activity-1', title: 'Activity 1', summary: 'Replace with Activity 1 deliverable details.', done: false },
  { id: 'activity-2', title: 'Activity 2', summary: 'Replace with Activity 2 deliverable details.', done: false },
  { id: 'activity-3', title: 'Activity 3', summary: 'Replace with Activity 3 deliverable details.', done: false },
  { id: 'activity-4', title: 'Activity 4', summary: 'Replace with Activity 4 deliverable details.', done: false },
  { id: 'activity-5', title: 'Activity 5', summary: 'Replace with Activity 5 deliverable details.', done: false },
  { id: 'activity-6', title: 'Activity 6', summary: 'Replace with Activity 6 deliverable details.', done: false },
];

const state = {
  activities: structuredClone(initialActivities),
};

/**
 * Returns a safe copy of all activities so callers cannot accidentally mutate internal state.
 */
export function getActivities() {
  return structuredClone(state.activities);
}

/**
 * Toggles the completed status of a single activity by its tag ID (e.g., "activity-1").
 * Returns the updated activity object, or null if not found.
 */
export function toggleActivity(activityId) {
  const index = state.activities.findIndex((item) => item.id === activityId);
  if (index === -1) {
    return null;
  }

  const current = state.activities[index];
  const updated = { ...current, done: !current.done };
  state.activities = state.activities.with(index, updated);

  return structuredClone(updated);
}
