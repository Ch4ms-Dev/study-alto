import { tr } from "./i18n.mjs";
const failed = {
  refresh: "Couldn't refresh the group.",
  create: "Couldn't create the group.",
  join: "Couldn't join the group.",
  leave: "Couldn't leave the group.",
  close: "Couldn't close the group.",
  shareTime: "Couldn't change weekly time sharing.",
};

// status is undefined when no usable reply arrived, so a change may still have been saved.
export function friendsError(action, status) {
  if (status === undefined)
    return action === "refresh"
      ? tr("{0} Check your connection, then press Refresh.", tr(failed.refresh))
      : tr("{0} The connection dropped, so it may or may not have been saved. Reconnect, then press Refresh to check.", tr(failed[action]));
  if (action === "join" && status === 409)
    return tr("{0} The code may be wrong or closed, the group full (30 people), the nickname taken, or you may already be in a group. Check, or press Refresh.", tr(failed.join));
  if (action === "create" && status === 409)
    return tr("{0} You may already be in a group. Press Refresh to check.", tr(failed.create));
  if (action === "join" && status === 400)
    return tr("{0} Check the 32-character code, and use only letters, numbers, spaces, dots, hyphens or underscores in your nickname.", tr(failed.join));
  if (action === "create" && status === 400)
    return tr("{0} Use only letters, numbers, spaces, dots, hyphens or underscores in your nickname.", tr(failed.create));
  return failed[action] + (action === "refresh"
    ? tr(" Wait a moment, then press Refresh.")
    : tr(" Wait a moment and try again."));
}
