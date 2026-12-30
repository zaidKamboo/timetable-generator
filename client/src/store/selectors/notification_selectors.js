import { createSelector } from "reselect";

const selectNotifications = (state) => state.notifications;
const selectLoading = (store) => store.notifications.loading;
const selectError = (store) => store.notifications.error;

export const makeSelectLoading = createSelector(
    [selectLoading],
    (loading) => !!loading
);
export const makeSelectError = createSelector(
    [selectError],
    (error) => !!error
);

export const selectUnreadClassNotifications = createSelector(
    [selectNotifications],
    (notifications) => notifications.unreadClass
);

export const selectViewedClassNotifications = createSelector(
    [selectNotifications],
    (notifications) => notifications.viewedClass
);

export const selectUnreadCollaborationNotifications = createSelector(
    [selectNotifications],
    (notifications) => notifications.unreadCollaboration
);

export const selectViewedCollaborationNotifications = createSelector(
    [selectNotifications],
    (notifications) => notifications.viewedCollaboration
);
