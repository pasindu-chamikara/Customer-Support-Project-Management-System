# Pixzora — Database Collections Catalogue

Database Name: `pixzora_platform`

---

## 1. Identity, Access & Organization

1. `users`: Master user account records (internal staff & external customers).
   - Fields: `_id`, `email`, `passwordHash`, `firstName`, `lastName`, `avatarUrl`, `isEmailVerified`, `status` ('ACTIVE', 'PENDING', 'SUSPENDED'), `userType` ('INTERNAL', 'CUSTOMER'), `organisationId`, `globalRole`, `createdAt`, `updatedAt`, `isDeleted`.
2. `sessions`: Active login sessions for token tracking and remote revocation.
   - Fields: `_id`, `userId`, `refreshTokenHash`, `userAgent`, `ipAddress`, `expiresAt`, `isValid`, `createdAt`.
3. `emailVerifications`: Ephemeral email verification tokens.
   - Fields: `_id`, `userId`, `tokenHash`, `expiresAt`, `createdAt`.
4. `passwordResetTokens`: Password reset single-use tokens.
   - Fields: `_id`, `userId`, `tokenHash`, `expiresAt`, `isUsed`, `createdAt`.
5. `organisations`: Host organisation and isolated customer organisations.
   - Fields: `_id`, `name`, `slug`, `type` ('HOST', 'CUSTOMER'), `logoUrl`, `settings`, `isDeleted`, `createdAt`.
6. `organisationMembers`: Mapping of users to organisations with roles.
   - Fields: `_id`, `organisationId`, `userId`, `orgRole`, `joinedAt`, `isDeleted`.
7. `teams`: Internal operational departments / delivery teams.
   - Fields: `_id`, `organisationId`, `name`, `department`, `leadUserId`, `createdAt`.
8. `teamMembers`: Association of staff members to teams.
   - Fields: `_id`, `teamId`, `userId`, `roleInTeam`, `createdAt`.
9. `roles`: Role definitions (system built-in and custom roles).
   - Fields: `_id`, `name`, `scope` ('GLOBAL', 'ORGANISATION', 'PROJECT'), `description`, `isSystemDefault`, `createdAt`.
10. `permissions`: Granular permission catalogue.
    - Fields: `_id`, `code` (e.g. `WORK_ITEM_CREATE`), `category`, `description`.
11. `rolePermissions`: Mapping of roles to granted permissions.
    - Fields: `_id`, `roleId`, `permissionId`, `createdAt`.
12. `userRoleAssignments`: Scoped assignment of roles to users.
    - Fields: `_id`, `userId`, `roleId`, `scopeType` ('GLOBAL', 'ORGANISATION', 'PROJECT'), `scopeId`, `grantedBy`, `createdAt`.
13. `invitations`: Workspace & project onboarding invitations.
    - Fields: `_id`, `email`, `roleId`, `organisationId`, `projectId`, `invitedBy`, `tokenHash`, `status`, `expiresAt`.

---

## 2. Customer & Project Domain

14. `customers`: Customer company entity profiles.
    - Fields: `_id`, `organisationId`, `companyName`, `billingAddress`, `industry`, `approvalStatus` ('PENDING', 'APPROVED', 'REJECTED'), `approvedBy`, `approvedAt`, `createdAt`.
15. `customerContacts`: Key stakeholder contact details for a customer organisation.
    - Fields: `_id`, `customerId`, `userId`, `isPrimaryContact`, `phone`, `jobTitle`.
16. `customerApprovals`: Audit records for customer registration approvals/rejections.
    - Fields: `_id`, `customerId`, `decidedBy`, `decision` ('APPROVED', 'REJECTED'), `reason`, `createdAt`.
17. `projects`: Projects managed within Pixzora.
    - Fields: `_id`, `name`, `key` (e.g. `PX`), `description`, `customerId`, `organisationId`, `projectManagerId`, `status` ('PLANNING', 'ACTIVE', 'ON_HOLD', 'COMPLETED', 'ARCHIVED'), `startDate`, `targetEndDate`, `actualEndDate`, `isDeleted`, `createdAt`.
18. `projectMembers`: Internal staff assigned to a project.
    - Fields: `_id`, `projectId`, `userId`, `projectRole`, `assignedBy`, `assignedAt`, `isDeleted`.
19. `projectCustomerMembers`: Customer users authorized to access a project workspace.
    - Fields: `_id`, `projectId`, `userId`, `customerRole` ('OWNER', 'APPROVER', 'MEMBER', 'VIEWER'), `assignedBy`, `assignedAt`.
20. `projectPortfolios`: High-level portfolios grouping multiple related projects.
    - Fields: `_id`, `organisationId`, `name`, `description`, `ownerUserId`, `createdAt`.
21. `portfolioProjects`: Mapping of projects into portfolios.
    - Fields: `_id`, `portfolioId`, `projectId`, `addedAt`.
22. `supportAgreements`: Support contracts and SLAs attached to projects.
    - Fields: `_id`, `projectId`, `customerId`, `agreementNumber`, `startDate`, `endDate`, `status` ('ACTIVE', 'EXPIRED', 'SUSPENDED'), `slaTier`, `maxMonthlyHours`, `isDeleted`, `createdAt`.
23. `supportPeriodHistory`: Historical audits of support validity extensions and changes.
    - Fields: `_id`, `supportAgreementId`, `previousEndDate`, `newEndDate`, `modifiedBy`, `reason`, `createdAt`.

---

## 3. Work Management & Hierarchy

24. `spaces`: Top-level functional work areas within a project.
    - Fields: `_id`, `projectId`, `name`, `icon`, `order`, `createdAt`.
25. `folders`: Organizational groupings inside a space.
    - Fields: `_id`, `spaceId`, `projectId`, `name`, `order`, `createdAt`.
26. `lists`: Work lists contained in folders or directly in spaces.
    - Fields: `_id`, `folderId`, `spaceId`, `projectId`, `name`, `workflowId`, `order`, `createdAt`.
27. `workItems`: Central entity representing Epics, Stories, Tasks, Bugs, Support Tickets.
    - Fields: `_id`, `itemNumber` (e.g., `PX-101`), `projectId`, `listId`, `type` ('EPIC', 'STORY', 'TASK', 'SUBTASK', 'BUG', 'SUPPORT_TICKET', 'CHANGE_REQUEST'), `title`, `description`, `status`, `workflowId`, `priority` ('LOW', 'MEDIUM', 'HIGH', 'URGENT'), `parentItemId`, `isCustomerVisible`, `estimateHours`, `storyPoints`, `startDate`, `dueDate`, `completedAt`, `createdBy`, `isDeleted`, `createdAt`.
28. `workItemAssignees`: Multi-assignee mapping for work items.
    - Fields: `_id`, `workItemId`, `userId`, `assignedAt`, `assignedBy`.
29. `workItemWatchers`: Notification subscriber list for a work item.
    - Fields: `_id`, `workItemId`, `userId`, `createdAt`.
30. `workItemRelationships`: Dependencies and links (blocks, blocked by, relates to).
    - Fields: `_id`, `sourceItemId`, `targetItemId`, `relationType` ('BLOCKS', 'BLOCKED_BY', 'RELATES_TO', 'DUPLICATES'), `createdAt`.
31. `workItemChecklists`: Embedded or linked checklist milestones within an item.
    - Fields: `_id`, `workItemId`, `title`, `isCompleted`, `completedAt`, `completedBy`, `order`.
32. `workItemComments`: Discussions with privacy segregation.
    - Fields: `_id`, `workItemId`, `authorId`, `content`, `isInternalOnly`, `parentCommentId`, `isDeleted`, `createdAt`.
33. `workItemAttachments`: File references attached to work items.
    - Fields: `_id`, `workItemId`, `fileId`, `uploadedBy`, `isCustomerVisible`, `createdAt`.
34. `workItemCustomFields`: Definition of custom fields for projects/lists.
    - Fields: `_id`, `projectId`, `name`, `fieldType` ('TEXT', 'NUMBER', 'DROPDOWN', 'DATE', 'BOOLEAN'), `options`.
35. `workItemCustomFieldValues`: Stored custom field values per work item.
    - Fields: `_id`, `workItemId`, `customFieldId`, `value`.
36. `workItemStatusHistory`: Immutable audit trail of every status transition.
    - Fields: `_id`, `workItemId`, `fromStatus`, `toStatus`, `changedBy`, `reason`, `createdAt`.

---

## 4. Agile, Boards, Scheduling & Time

37. `boards`: Kanban / Scrum visual boards.
    - Fields: `_id`, `projectId`, `name`, `type` ('KANBAN', 'SCRUM'), `settings`, `createdAt`.
38. `boardColumns`: Configurable workflow columns per board.
    - Fields: `_id`, `boardId`, `name`, `statusMapping`, `wipLimit`, `order`.
39. `sprints`: Agile development iterations.
    - Fields: `_id`, `projectId`, `name`, `goal`, `startDate`, `endDate`, `status` ('PLANNED', 'ACTIVE', 'COMPLETED'), `velocityPoints`, `createdAt`.
40. `sprintWorkItems`: Items committed to a sprint.
    - Fields: `_id`, `sprintId`, `workItemId`, `addedAt`, `completedInSprint`.
41. `milestones`: Key delivery dates and approval checkpoints.
    - Fields: `_id`, `projectId`, `title`, `dueDate`, `status` ('PENDING', 'APPROVED', 'REJECTED'), `approvalRequired`, `approvedBy`, `approvedAt`, `createdAt`.
42. `timeEntries`: Detailed work time tracking records.
    - Fields: `_id`, `workItemId`, `userId`, `projectId`, `durationMinutes`, `isBillable`, `description`, `startedAt`, `endedAt`, `timesheetId`, `createdAt`.
43. `timesheets`: Weekly or bi-weekly aggregated timesheet submissions.
    - Fields: `_id`, `userId`, `startDate`, `endDate`, `totalMinutes`, `status` ('DRAFT', 'SUBMITTED', 'APPROVED', 'REJECTED'), `submittedAt`.
44. `timesheetApprovals`: Approval records for submitted timesheets.
    - Fields: `_id`, `timesheetId`, `reviewerId`, `status`, `reviewNotes`, `reviewedAt`.
45. `resourceCapacities`: Working capacity & hours per user.
    - Fields: `_id`, `userId`, `weeklyCapacityHours`, `workingDays`, `effectiveFrom`.
46. `workSchedules`: Holidays, leaves, and planned absences.
    - Fields: `_id`, `userId`, `type` ('VACATION', 'SICK', 'PUBLIC_HOLIDAY'), `startDate`, `endDate`, `status`.

---

## 5. Support, Agreements & Reviews

47. `supportTickets`: Specialized support work items with SLA criteria.
    - Fields: `_id`, `workItemId`, `supportAgreementId`, `ticketNumber`, `category`, `slaDeadline`, `submittedByCustomer`, `reviewState` ('NONE', 'WORK_SUBMITTED', 'APPROVED_BY_ADMIN', 'REJECTED_BY_ADMIN'), `closureApprovedBy`, `closedAt`.
48. `ticketReopenRequests`: Customer requests to reopen a closed support ticket.
    - Fields: `_id`, `ticketId`, `requestedBy`, `reason`, `status` ('PENDING', 'ACCEPTED', 'DECLINED'), `decisionNotes`, `decidedBy`, `decidedAt`, `createdAt`.
49. `ticketReviews`: Admin review actions before final ticket resolution.
    - Fields: `_id`, `ticketId`, `developerId`, `adminId`, `action` ('SUBMITTED', 'APPROVED', 'REJECTED'), `comments`, `createdAt`.
50. `supportCategories`: Configurable categories for support routing.
    - Fields: `_id`, `name`, `defaultPriority`, `slaHours`, `isActive`.

---

## 6. Collaboration, Documents & Files

51. `documents`: Collaborative documentation and project wikis.
    - Fields: `_id`, `projectId`, `title`, `contentJson`, `currentVersion`, `isCustomerVisible`, `createdBy`, `createdAt`.
52. `documentVersions`: Immutable version history snapshots.
    - Fields: `_id`, `documentId`, `versionNumber`, `contentJson`, `savedBy`, `createdAt`.
53. `documentPermissions`: Explicit sharing permissions per document.
    - Fields: `_id`, `documentId`, `userId`, `roleId`, `canEdit`.
54. `files`: File registry and metadata for uploaded documents and assets.
    - Fields: `_id`, `fileName`, `storedPath`, `mimeType`, `sizeBytes`, `checksum`, `storageProvider` ('LOCAL', 'S3'), `uploadedBy`, `isCustomerVisible`, `createdAt`.
55. `knowledgeArticles`: Searchable public & internal knowledge base articles.
    - Fields: `_id`, `title`, `slug`, `bodyHtml`, `category`, `isPublic`, `authorId`, `viewsCount`, `createdAt`.

---

## 7. Notifications, Outbox & Automation

56. `notifications`: Persistent in-app notifications for offline & online users.
    - Fields: `_id`, `recipientId`, `actorId`, `title`, `message`, `type`, `resourceType`, `resourceId`, `isRead`, `readAt`, `createdAt`.
57. `notificationPreferences`: User configuration for notification channels.
    - Fields: `_id`, `userId`, `channelEmail`, `channelInApp`, `channelBrowser`, `eventRules`.
58. `outboxEvents`: Transactional outbox for guaranteed asynchronous delivery.
    - Fields: `_id`, `eventType`, `aggregateType`, `aggregateId`, `payload`, `status` ('PENDING', 'PROCESSING', 'SENT', 'FAILED'), `retryCount`, `createdAt`.
59. `automationRules`: Low-code automation engine rules.
    - Fields: `_id`, `projectId`, `name`, `triggerType`, `triggerConfig`, `conditions`, `actions`, `isActive`, `createdAt`.
60. `automationRuns`: Execution logs for triggered automations.
    - Fields: `_id`, `ruleId`, `status` ('SUCCESS', 'FAILED'), `details`, `executedAt`.

---

## 8. Analytics, Auditing & Integrations

61. `goals`: Strategic objectives and high-level milestones.
    - Fields: `_id`, `organisationId`, `title`, `ownerUserId`, `targetDate`, `progressPercentage`, `status`.
62. `auditLogs`: Append-only, tamper-proof security and operation audit trail.
    - Fields: `_id`, `actorId`, `organisationId`, `action`, `targetType`, `targetId`, `beforeState`, `afterState`, `ipAddress`, `userAgent`, `createdAt`.
63. `systemSettings`: Global platform-level configuration and policy defaults.
    - Fields: `_id`, `key`, `value`, `updatedBy`, `updatedAt`.
