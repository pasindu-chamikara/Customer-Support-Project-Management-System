# Pixzora — Notification & Outbox Architecture

## 1. Guaranteed Delivery via Transactional Outbox Pattern

To prevent loss of critical notifications due to network failures or asynchronous worker crashes, Pixzora implements the **Transactional Outbox Pattern**:

```
[ Domain Operation (e.g. Task Assigned) ]
                  |
                  v (Inside MongoDB Transaction)
       +-----------------------+
       | 1. Save Domain Entity |
       | 2. Save Outbox Record |
       +-----------------------+
                  | (Committed)
                  v
[ Background Outbox Worker (Poll/Stream) ]
                  |
     +------------+------------+
     |                         |
     v                         v
[ Persistent DB ]       [ Socket.IO Realtime ]       [ Email Dispatcher ]
(In-App Notification)   (Connected Clients)          (Transactional Mail)
```

---

## 2. Outbox Record Schema (`outboxEvents`)

```javascript
{
  _id: ObjectId,
  eventType: 'WORK_ITEM_ASSIGNED',
  aggregateType: 'WORK_ITEM',
  aggregateId: ObjectId,
  payload: {
    workItemId: ObjectId,
    title: 'Implement OAuth Login',
    assigneeId: ObjectId,
    actorId: ObjectId,
    projectId: ObjectId,
    isInternalOnly: false
  },
  status: 'PENDING', // PENDING | PROCESSING | SENT | FAILED | RETRYING
  retryCount: 0,
  maxRetries: 5,
  lastError: null,
  createdAt: ISODate(),
  processedAt: null
}
```

---

## 3. Real-Time Delivery (Socket.IO)

- When an authenticated user connects via WebSocket, the socket is bound to:
  - User Room: `user:${userId}`
  - Organisation Room: `org:${organisationId}`
  - Project Rooms (for assigned projects): `project:${projectId}`
- Outbox worker pushes events to `user:${userId}` for instant notification popup and badge increments.
- Offline users have unread records in `notifications` collection that populate on next login or poll.

---

## 4. Privacy & Audience Resolution Rules

Before any notification is emitted or persisted for a recipient:
1. **Internal Content Verification**: If an event originated from an internal comment (`isInternalOnly === true`), recipient resolution filters out all users with `isCustomer === true`.
2. **Project Membership Check**: Recipients must currently possess active membership in the target project.
3. **Actor Suppression**: The user who triggered the action does not receive notifications for their own action (unless configured otherwise).
4. **User Preferences**: Check user's notification preferences (In-app enabled? Email digest enabled? Immediate email?).
