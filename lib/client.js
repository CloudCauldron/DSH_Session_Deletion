"use strict";
(() => {
  // locale/en.json
  var en_default = {
    meta: {
      title: "DSH Session Deletion",
      description: "Immediate session deletion and orphan attachment cleanup for DSH.",
      detail: "README.md"
    },
    messages: {
      "common.cancel": "Cancel",
      "common.close": "Close",
      "session.unnamed": "Untitled Session",
      "delete.busy": "Deleting session\u2026",
      "delete.checking": "Checking session status\u2026",
      "delete.confirm": "Confirm Delete",
      "delete.description": 'This session will be permanently removed, while saved files and attachments remain unaffected. To free up storage space, go to "More" \u2192 "Free Up Space" in the left sidebar.',
      "delete.descriptionWithChildren": 'This session and its {count} linked subagent(s) will be permanently removed, while saved files and attachments remain unaffected. To free up storage space, go to "More" \u2192 "Free Up Space" in the left sidebar.',
      "delete.menu": "Delete Session",
      "delete.submitting": "Deleting\u2026",
      "delete.success": "Session deleted: {title}",
      "delete.successUnnamed": "Session deleted: Untitled Session",
      "delete.title": "Delete this session?",
      "gc.busy": "Cleaning up orphaned attachments and cache\u2026",
      "gc.calculating": "Calculating reclaimable space",
      "gc.confirm": "Confirm Cleanup",
      "gc.description": "Unlinked local attachments and temporary image cache will be removed to free up space. Make sure all other sessions are idle during cleanup.",
      "gc.menu": "Free Up Space ({size})",
      "gc.sizeUnavailable": "Size unknown",
      "gc.success": "Cleaned up {count} orphaned attachment and cache file(s).",
      "gc.title": "Clean up orphaned attachments and cache?",
      "records.count": "Session deletion records: {count}",
      "records.empty": "No session deletion records",
      "records.hint": "Anonymous identifiers for deleted sessions help other browsers and desktop clients clear leftover session state.",
      "records.clear": "Clear",
      "records.title": "Clear session deletion records?",
      "records.description": "This will clear the session deletion history ({count} in total). Existing and deleted sessions will be unaffected. If you\u2019ve used DSH in another browser or desktop client, open it once to sync before clearing the records.",
      "records.busy": "Clearing\u2026",
      "records.success": "Session deletion records cleared: {count}.",
      "recovery.pending": "Session deletion is incomplete",
      "activity.globalAgentBusy": "An AI agent is still running or awaiting input; wait until all are idle before cleaning up attachments",
      "activity.chatImport": "A DeepSeek chat import is saving sessions and attachments.",
      "activity.maintenance": "Background session maintenance has not finished yet",
      "activity.untrackedUploads": "A session was already open when upload tracking started. Restart DSH before cleaning up attachments.",
      "activity.missingHandle": "Missing full lifecycle handle; please restart DSH",
      "activity.nativeBusy": "Official archive still has active tasks: {kind}",
      "activity.nativeBusyUnknown": "Official archive still has active tasks: background task",
      "activity.operations": "Message submissions or session operations are still in progress",
      "activity.queuedInput": "Queued input is still pending",
      "activity.residentSession": "A resident session cannot be safely released",
      "activity.targetAgentBusy": "Target session or subagent is still running or awaiting input",
      "activity.terminal": "Interactive terminal is still open; please close it first",
      "activity.unconfirmed": "Unable to confirm that all background activities have finished",
      "activity.unsaved": "Unsaved blank sessions have no logs to delete; please restart to clean up blank subagents",
      "error.separator": "; ",
      "error.unknown": "Unknown error.",
      "error.httpStatus": "HTTP {status}",
      "error.expectedJsonObject": "Expected a JSON object",
      "error.expectedPluginJson": "Expected the plugin JSON request",
      "error.invalidJson": "Invalid JSON",
      "error.methodNotAllowed": "Method not allowed",
      "error.ownerRequired": "Owner access required",
      "error.requestTooLarge": "Request too large",
      "error.unauthorized": "Not authorized",
      "error.unknownRoute": "Unknown route",
      "error.defaultSessionRoot": "Session Deletion requires the default JSONL session root",
      "error.incompatibleDsh": "Session Deletion supports DSH {supported}; found {found}. Review before upgrading.",
      "error.unsupportedCapability": "Unsupported DSH capability: {capability}",
      "error.unsupportedPlatform": "Session Deletion supports Linux and Windows only",
      "error.runtimeUnavailable": "Session Deletion is no longer active. Reopen the menu after the plugin is enabled.",
      "error.guardUsage": "Usage: {command}",
      "error.otherHost": "Another DSH process is using the same directory. Please close it first.",
      "error.otherProcessCleanup": "Another DSH process is using this home; cleanup deferred",
      "error.driveCwd": "Cannot resolve target drive cwd; cleanup deferred",
      "error.kernelLock": "Kernel file lock failed (errno {errno})",
      "error.processEnvironment": "Unterminated process environment",
      "error.processIdentityUnreadable": "Cannot read process identity",
      "error.processParameters": "Cannot query process parameters",
      "error.processWait": "{api} failed (Win32 {error})",
      "error.hostHomeUnknown": "Cannot determine the DSH home of process {pid} from its launch environment.",
      "error.sameUserInspection": "Cannot inspect a same-user process; cleanup deferred",
      "error.win32Operation": "{operation} failed (Win32 {code})",
      "error.notDirectory": "Not a directory: {path}",
      "error.refuseSymlink": "Refusing symlink: {path}",
      "error.unexpectedEntry": "Unexpected filesystem entry: {path}",
      "error.unexpectedFile": "Unexpected file: {path}",
      "error.wrongFileOwner": "Not owned by this user: {path}",
      "error.directorySessionMismatch": "Session directory identity mismatch: {path}",
      "error.duplicateSession": "Duplicate session ID: {id}",
      "error.familyChanged": "The subagent group has changed. Please confirm again.",
      "error.invalidSessionId": "Invalid session ID",
      "error.mainSessionRequired": "Please delete from the main session to include all subagents.",
      "error.mixedSessionIds": "Mixed session identities: {path}",
      "error.sessionChanged": "The session has changed. Please confirm again.",
      "error.sessionListResponse": "Unsupported session list response",
      "error.sessionMissing": "The session does not exist or has already been deleted.",
      "error.emptySessionLog": "Empty session log: {path}",
      "error.incompleteZstdFrame": "Incomplete Zstandard frame",
      "error.invalidJsonl": "Invalid JSONL in {path}, record {record}",
      "error.invalidZstdBlock": "Invalid Zstandard block",
      "error.invalidZstdFrame": "Invalid Zstandard frame",
      "error.readSessionLog": "Cannot read session log {path}",
      "error.sessionFormatUnsupported": "Unsupported session format: {path}",
      "error.sessionHeaderUnsupported": "Unsupported session header: {path}",
      "error.unclassifiedBackup": "Unclassified backup log requires review: {path}",
      "error.confirmDeletion": "Explicit confirmation is required for permanent deletion.",
      "error.deletionAlreadyQueued": "A deletion request already exists",
      "error.identityChangedDuringRecovery": "Session identity changed during recovery at {path}",
      "error.injectedInterruption": "Injected interruption",
      "error.invalidDeletionRequest": "Invalid deletion request",
      "error.invalidPlanIds": "Invalid deletion plan identities",
      "error.invalidPlanPath": "Invalid deletion plan path",
      "error.pendingDeletion": "Attachment and cache cleanup is unavailable while a session deletion is incomplete.",
      "error.pendingQueueFile": "Unexpected pending queue file",
      "error.previewExpired": "Confirmation expired. Please reopen the delete dialog.",
      "error.targetLifecycleMismatch": "Target lifecycle mismatch",
      "error.activeSessionWriter": "A session writer is still active",
      "error.activeWriterCleanup": "A session still has a live writer; cleanup deferred",
      "error.lifecycleChanged": "Lifecycle changed before disposal",
      "error.liveStoresRetained": "Session did not leave its live stores",
      "error.publicationBlocked": "Session cleanup is in progress. Please try submitting input or background actions again later.",
      "error.publicationTimeout": "Message submissions or attachment operations are still in progress. Please try again later.",
      "error.registryLifecycle": "Unsupported AgentRegistry lifecycle",
      "error.sessionLocked": "This session is being deleted or has already been deleted and can no longer accept input.",
      "error.sessionReopen": "This session is already in the deletion process and cannot be reopened.",
      "error.stopIncomplete": "Could not confirm session cleanup; deletion was canceled.",
      "error.stopTimeout": "Session did not stop within 30 seconds; deletion was canceled. Cleanup may still be in progress.",
      "error.writerIdentity": "Cannot identify atomic writer",
      "error.projectionCacheDelete": "Projection cache deletion capability is missing",
      "error.scheduleDeletionUnconfirmed": "Schedule deletion was not confirmed",
      "error.scheduleDestination": "Invalid schedule destination",
      "error.scheduleEdit": "Unsupported schedule edit capability",
      "error.scheduleSchema": "Unsupported schedule schema",
      "error.receiptSchema": "Invalid session deletion receipt",
      "error.unsupportedLiveEdit": "Unsupported live storage edit: {path}",
      "error.workspaceSchema": "Unsupported workspace storage schema",
      "error.workspaceSessionsInvalid": "Invalid workspace session accounting",
      "error.cleanupBusy": "Another cleanup is already in progress. Please try again later.",
      "error.confirmRecords": "Confirm that you want to clear the current session deletion records.",
      "error.recordsChanged": "The session deletion records have changed. Review the count and confirm again.",
      "error.confirmGc": "Explicit confirmation is required to clean up orphaned attachments and cache.",
      "error.gcPendingSessions": "Attachment and cache scanning is unavailable while a session deletion is incomplete.",
      "error.gcUnclassifiedStorage": "Unclassified storage during GC: {path}",
      "error.imageCacheBusy": "Image cache is still being generated. Please try again later.",
      "error.injectedGcInterruption": "Injected GC interruption",
      "error.pendingCleanup": "A previous session deletion is incomplete.",
      "error.sizeChanged": "Sessions or attachments have changed. Please reopen the menu to recalculate size.",
      "error.attachmentObject": "Unexpected attachment object: {path}",
      "error.attachmentObjectType": "Unexpected attachment object type: {path}",
      "error.attachmentShard": "Unexpected attachment shard: {path}",
      "error.attachmentStorage": "Unsupported attachment storage",
      "error.fileCacheSchema": "Unsupported DeepSeek file-cache schema",
      "error.stagedUploadOwnership": "Unsupported staged file ownership",
      "error.uploadAttachmentId": "Invalid upload attachment ID",
      "error.attachmentAudit": "Post-GC attachment audit failed",
      "error.cacheAudit": "Post-GC cache audit failed",
      "error.deletedSessionAudit": "Post-deletion session audit failed",
      "error.privateMetadataAudit": "Post-deletion private metadata audit failed",
      "error.uploadIndexAudit": "Upload mappings still exist after cleanup"
    }
  };

  // locale/zh.json
  var zh_default = {
    meta: {
      title: "DSH \u4F1A\u8BDD\u5220\u9664",
      description: "DSH \u4F1A\u8BDD\u7684\u5373\u65F6\u5220\u9664\u4E0E\u6B8B\u7559\u9644\u4EF6\u7684\u6E05\u7406\u3002",
      detail: "README.zh.md"
    },
    messages: {
      "common.cancel": "\u53D6\u6D88",
      "common.close": "\u5173\u95ED",
      "session.unnamed": "\u672A\u547D\u540D\u4F1A\u8BDD",
      "delete.busy": "\u6B63\u5728\u5220\u9664\u4F1A\u8BDD\u2026",
      "delete.checking": "\u6B63\u5728\u68C0\u67E5\u4F1A\u8BDD\u72B6\u6001\u2026",
      "delete.confirm": "\u786E\u8BA4\u5220\u9664",
      "delete.description": "\u8BE5\u4F1A\u8BDD\u5C06\u88AB\u5F7B\u5E95\u79FB\u9664\uFF0C\u5DF2\u4FDD\u5B58\u7684\u6587\u4EF6\u4E0E\u9644\u4EF6\u4E0D\u53D7\u5F71\u54CD\uFF1B\u5982\u9700\u91CA\u653E\u5B58\u50A8\u7A7A\u95F4\uFF0C\u53EF\u524D\u5F80\u5DE6\u4FA7\u300C\u66F4\u591A\u300D\u2192\u300C\u91CA\u653E\u7A7A\u95F4\u300D\u3002",
      "delete.descriptionWithChildren": "\u8BE5\u4F1A\u8BDD\u5C06\u88AB\u5F7B\u5E95\u79FB\u9664\uFF08\u5305\u542B\u4E0E\u4E4B\u5173\u8054\u7684 {count} \u4E2A\u5B50\u4EE3\u7406\uFF09\uFF0C\u5DF2\u4FDD\u5B58\u7684\u6587\u4EF6\u4E0E\u9644\u4EF6\u4E0D\u53D7\u5F71\u54CD\uFF1B\u5982\u9700\u91CA\u653E\u5B58\u50A8\u7A7A\u95F4\uFF0C\u53EF\u524D\u5F80\u5DE6\u4FA7\u300C\u66F4\u591A\u300D\u2192\u300C\u91CA\u653E\u7A7A\u95F4\u300D\u3002",
      "delete.menu": "\u5220\u9664\u4F1A\u8BDD",
      "delete.submitting": "\u6B63\u5728\u5220\u9664\u2026",
      "delete.success": "\u4F1A\u8BDD\u5DF2\u5220\u9664\uFF1A{title}",
      "delete.successUnnamed": "\u4F1A\u8BDD\u5DF2\u5220\u9664\uFF1A\u672A\u547D\u540D\u4F1A\u8BDD",
      "delete.title": "\u5220\u9664\u6B64\u4F1A\u8BDD\uFF1F",
      "gc.busy": "\u6B63\u5728\u6E05\u7406\u6B8B\u7559\u9644\u4EF6\u4E0E\u7F13\u5B58\u2026",
      "gc.calculating": "\u6B63\u5728\u8BA1\u7B97\u53EF\u6E05\u7406\u4F53\u79EF",
      "gc.confirm": "\u786E\u8BA4\u6E05\u7406",
      "gc.description": "\u5C06\u79FB\u9664\u65E0\u5173\u8054\u7684\u672C\u5730\u9644\u4EF6\u53CA\u4E34\u65F6\u56FE\u7247\u7F13\u5B58\u4EE5\u91CA\u653E\u7A7A\u95F4\uFF0C\u64CD\u4F5C\u671F\u95F4\u8BF7\u786E\u4FDD\u5176\u4ED6\u4F1A\u8BDD\u5904\u4E8E\u7A7A\u95F2\u72B6\u6001\u3002",
      "gc.menu": "\u91CA\u653E\u7A7A\u95F4\uFF08{size}\uFF09",
      "gc.sizeUnavailable": "\u5927\u5C0F\u672A\u77E5",
      "gc.success": "\u5171\u6E05\u7406 {count} \u9879\u6B8B\u7559\u9644\u4EF6\u4E0E\u7F13\u5B58\u6587\u4EF6\u3002",
      "gc.title": "\u6E05\u7406\u6B8B\u7559\u9644\u4EF6\u4E0E\u7F13\u5B58\uFF1F",
      "records.count": "\u5DF2\u7D2F\u79EF {count} \u6761\u4F1A\u8BDD\u5220\u9664\u8BB0\u5F55",
      "records.empty": "\u5F53\u524D\u65E0\u4F1A\u8BDD\u5220\u9664\u8BB0\u5F55",
      "records.hint": "\u5DF2\u5220\u9664\u4F1A\u8BDD\u7684\u533F\u540D\u6807\u8BC6\uFF0C\u7528\u4E8E\u540C\u6B65\u6E05\u7406\u5176\u4ED6\u6D4F\u89C8\u5668\u6216\u684C\u9762\u7AEF\u7684\u6B8B\u7559\u72B6\u6001\u3002",
      "records.clear": "\u6E05\u7406",
      "records.title": "\u6E05\u7406\u4F1A\u8BDD\u5220\u9664\u8BB0\u5F55\uFF1F",
      "records.description": "\u5C06\u6E05\u7A7A\u5DF2\u7D2F\u79EF\u7684 {count} \u6761\u4F1A\u8BDD\u5220\u9664\u8BB0\u5F55\uFF0C\u4E0D\u4F1A\u5F71\u54CD\u73B0\u6709\u6216\u5DF2\u5220\u9664\u7684\u4F1A\u8BDD\uFF1B\u82E5\u66FE\u5728\u5176\u4ED6\u6D4F\u89C8\u5668\u6216\u684C\u9762\u7AEF\u4F7F\u7528\u8FC7 DSH\uFF0C\u5EFA\u8BAE\u5148\u6253\u5F00\u4E00\u6B21\u4EE5\u5B8C\u6210\u540C\u6B65\uFF0C\u518D\u6267\u884C\u6E05\u7406\u3002",
      "records.busy": "\u6B63\u5728\u6E05\u7406\u2026",
      "records.success": "\u5DF2\u6E05\u7406 {count} \u6761\u4F1A\u8BDD\u5220\u9664\u8BB0\u5F55\u3002",
      "recovery.pending": "\u4F1A\u8BDD\u5220\u9664\u672A\u5B8C\u6210",
      "activity.globalAgentBusy": "\u4ECD\u6709 AI \u5728\u5DE5\u4F5C\u6216\u7B49\u5F85\u4EA4\u4E92\uFF0C\u8BF7\u5168\u90E8\u7A7A\u95F2\u540E\u518D\u6E05\u7406\u9644\u4EF6",
      "activity.chatImport": "DeepSeek \u5BF9\u8BDD\u5BFC\u5165\u6B63\u5728\u4FDD\u5B58\u4F1A\u8BDD\u548C\u9644\u4EF6\u3002",
      "activity.maintenance": "\u4F1A\u8BDD\u540E\u53F0\u7EF4\u62A4\u5C1A\u672A\u7ED3\u675F",
      "activity.untrackedUploads": "\u6709\u4F1A\u8BDD\u5728\u63D2\u4EF6\u5F00\u59CB\u8DDF\u8E2A\u4E0A\u4F20\u524D\u5C31\u5DF2\u52A0\u8F7D\u3002\u8BF7\u91CD\u542F DSH \u540E\u518D\u6E05\u7406\u9644\u4EF6\u3002",
      "activity.missingHandle": "\u7F3A\u5C11\u5B8C\u6574\u751F\u547D\u5468\u671F\u53E5\u67C4\uFF0C\u8BF7\u91CD\u542F DSH",
      "activity.nativeBusy": "\u5B98\u65B9\u5F52\u6863\u72B6\u6001\u4ECD\u6709\u6D3B\u52A8\uFF1A{kind}",
      "activity.nativeBusyUnknown": "\u5B98\u65B9\u5F52\u6863\u72B6\u6001\u4ECD\u6709\u6D3B\u52A8\uFF1A\u540E\u53F0\u4EFB\u52A1",
      "activity.operations": "\u4ECD\u6709\u6D88\u606F\u63D0\u4EA4\u6216\u4F1A\u8BDD\u64CD\u4F5C\u672A\u7ED3\u675F",
      "activity.queuedInput": "\u4ECD\u6709\u6392\u961F\u8F93\u5165",
      "activity.residentSession": "\u5B58\u5728\u65E0\u6CD5\u5B89\u5168\u91CA\u653E\u7684\u9A7B\u7559\u4F1A\u8BDD",
      "activity.targetAgentBusy": "\u76EE\u6807\u4F1A\u8BDD\u6216\u5B50\u4EE3\u7406\u4ECD\u5728\u5DE5\u4F5C\u6216\u7B49\u5F85\u4EA4\u4E92",
      "activity.terminal": "\u4EA4\u4E92\u7EC8\u7AEF\u4ECD\u6253\u5F00\uFF0C\u8BF7\u5148\u5173\u95ED",
      "activity.unconfirmed": "\u65E0\u6CD5\u786E\u8BA4\u5168\u90E8\u540E\u53F0\u6D3B\u52A8\u5DF2\u7ED3\u675F",
      "activity.unsaved": "\u5C1A\u672A\u4FDD\u5B58\u7684\u7A7A\u767D\u4F1A\u8BDD\u6CA1\u6709\u53EF\u5220\u9664\u7684\u65E5\u5FD7\uFF1B\u7A7A\u767D\u5B50\u4EE3\u7406\u8BF7\u5728\u91CD\u542F\u540E\u518D\u6E05\u7406",
      "error.separator": "\uFF1B",
      "error.unknown": "\u672A\u77E5\u9519\u8BEF\u3002",
      "error.httpStatus": "HTTP {status}",
      "error.expectedJsonObject": "\u9700\u8981\u4E00\u4E2A JSON \u5BF9\u8C61\u3002",
      "error.expectedPluginJson": "\u9700\u8981\u63D2\u4EF6\u53D1\u51FA\u7684 JSON \u8BF7\u6C42\u3002",
      "error.invalidJson": "JSON \u683C\u5F0F\u65E0\u6548\u3002",
      "error.methodNotAllowed": "\u4E0D\u5141\u8BB8\u4F7F\u7528\u6B64\u8BF7\u6C42\u65B9\u6CD5\u3002",
      "error.ownerRequired": "\u4EC5\u5141\u8BB8\u6240\u6709\u8005\u6267\u884C\u6B64\u64CD\u4F5C\u3002",
      "error.requestTooLarge": "\u8BF7\u6C42\u4F53\u8FC7\u5927\u3002",
      "error.unauthorized": "\u8BF7\u6C42\u672A\u83B7\u6388\u6743\u3002",
      "error.unknownRoute": "\u672A\u77E5\u7684\u8BF7\u6C42\u8DEF\u5F84\u3002",
      "error.defaultSessionRoot": "\u4F1A\u8BDD\u5220\u9664\u63D2\u4EF6\u9700\u8981\u9ED8\u8BA4\u7684 JSONL \u4F1A\u8BDD\u6839\u76EE\u5F55\u3002",
      "error.incompatibleDsh": "\u4F1A\u8BDD\u5220\u9664\u63D2\u4EF6\u652F\u6301 DSH {supported}\uFF0C\u5F53\u524D\u7248\u672C\u4E3A {found}\u3002\u5347\u7EA7\u524D\u8BF7\u6838\u5BF9\u517C\u5BB9\u6027\u3002",
      "error.unsupportedCapability": "\u4E0D\u652F\u6301\u6B64 DSH \u80FD\u529B\uFF1A{capability}\u3002",
      "error.unsupportedPlatform": "\u4F1A\u8BDD\u5220\u9664\u63D2\u4EF6\u4EC5\u652F\u6301 Linux \u548C Windows\u3002",
      "error.runtimeUnavailable": "\u4F1A\u8BDD\u5220\u9664\u63D2\u4EF6\u5DF2\u505C\u7528\u3002\u8BF7\u5728\u542F\u7528\u540E\u91CD\u65B0\u6253\u5F00\u83DC\u5355\u3002",
      "error.guardUsage": "\u7528\u6CD5\uFF1A{command}",
      "error.otherHost": "\u53E6\u4E00\u4E2A DSH \u8FDB\u7A0B\u6B63\u5728\u4F7F\u7528\u76F8\u540C\u76EE\u5F55\uFF0C\u8BF7\u5148\u5173\u95ED\u5B83\u3002",
      "error.otherProcessCleanup": "\u53E6\u4E00\u4E2A DSH \u8FDB\u7A0B\u6B63\u5728\u4F7F\u7528\u6B64\u6570\u636E\u76EE\u5F55\uFF0C\u6E05\u7406\u5DF2\u63A8\u8FDF\u3002",
      "error.driveCwd": "\u65E0\u6CD5\u89E3\u6790\u76EE\u6807\u9A71\u52A8\u5668\u7684\u5F53\u524D\u76EE\u5F55\uFF0C\u6E05\u7406\u5DF2\u63A8\u8FDF\u3002",
      "error.kernelLock": "\u5185\u6838\u6587\u4EF6\u9501\u64CD\u4F5C\u5931\u8D25\uFF0C\u9519\u8BEF\u7801\u4E3A {errno}\u3002",
      "error.processEnvironment": "\u8FDB\u7A0B\u73AF\u5883\u5757\u7F3A\u5C11\u7EC8\u6B62\u7B26\u3002",
      "error.processIdentityUnreadable": "\u65E0\u6CD5\u8BFB\u53D6\u8FDB\u7A0B\u6807\u8BC6\u3002",
      "error.processParameters": "\u65E0\u6CD5\u67E5\u8BE2\u8FDB\u7A0B\u53C2\u6570\u3002",
      "error.processWait": "{api} \u5931\u8D25\uFF0CWin32 \u9519\u8BEF\u7801\u4E3A {error}\u3002",
      "error.hostHomeUnknown": "\u65E0\u6CD5\u4ECE\u542F\u52A8\u73AF\u5883\u786E\u5B9A\u8FDB\u7A0B {pid} \u4F7F\u7528\u7684 DSH \u6570\u636E\u76EE\u5F55\u3002",
      "error.sameUserInspection": "\u65E0\u6CD5\u68C0\u67E5\u540C\u4E00\u7528\u6237\u7684\u8FDB\u7A0B\uFF0C\u6E05\u7406\u5DF2\u63A8\u8FDF\u3002",
      "error.win32Operation": "{operation} \u5931\u8D25\uFF0CWin32 \u9519\u8BEF\u7801\u4E3A {code}\u3002",
      "error.notDirectory": "\u6B64\u8DEF\u5F84\u4E0D\u662F\u76EE\u5F55\uFF1A{path}\u3002",
      "error.refuseSymlink": "\u62D2\u7EDD\u8BBF\u95EE\u7B26\u53F7\u94FE\u63A5\uFF1A{path}\u3002",
      "error.unexpectedEntry": "\u6587\u4EF6\u7CFB\u7EDF\u6761\u76EE\u5F02\u5E38\uFF1A{path}\u3002",
      "error.unexpectedFile": "\u6587\u4EF6\u7C7B\u578B\u5F02\u5E38\uFF1A{path}\u3002",
      "error.wrongFileOwner": "\u5F53\u524D\u7528\u6237\u4E0D\u662F\u6B64\u8DEF\u5F84\u7684\u6240\u6709\u8005\uFF1A{path}\u3002",
      "error.directorySessionMismatch": "\u4F1A\u8BDD\u76EE\u5F55\u4E0E\u4F1A\u8BDD\u6807\u8BC6\u4E0D\u4E00\u81F4\uFF1A{path}\u3002",
      "error.duplicateSession": "\u4F1A\u8BDD ID \u91CD\u590D\uFF1A{id}\u3002",
      "error.familyChanged": "\u5B50\u4EE3\u7406\u96C6\u5408\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u786E\u8BA4\u3002",
      "error.invalidSessionId": "\u4F1A\u8BDD ID \u65E0\u6548\u3002",
      "error.mainSessionRequired": "\u8BF7\u4ECE\u4E3B\u4F1A\u8BDD\u5165\u53E3\u5220\u9664\uFF0C\u4EE5\u5305\u542B\u5168\u90E8\u5B50\u4EE3\u7406\u3002",
      "error.mixedSessionIds": "\u540C\u4E00\u76EE\u5F55\u4E2D\u5B58\u5728\u4E0D\u540C\u4F1A\u8BDD\u7684\u6807\u8BC6\uFF1A{path}\u3002",
      "error.sessionChanged": "\u4F1A\u8BDD\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u786E\u8BA4\u3002",
      "error.sessionListResponse": "\u4F1A\u8BDD\u5217\u8868\u54CD\u5E94\u683C\u5F0F\u4E0D\u53D7\u652F\u6301\u3002",
      "error.sessionMissing": "\u4F1A\u8BDD\u4E0D\u5B58\u5728\u6216\u5DF2\u7ECF\u5220\u9664\u3002",
      "error.emptySessionLog": "\u4F1A\u8BDD\u65E5\u5FD7\u4E3A\u7A7A\uFF1A{path}\u3002",
      "error.incompleteZstdFrame": "Zstandard \u5E27\u4E0D\u5B8C\u6574\u3002",
      "error.invalidJsonl": "\u6587\u4EF6 {path} \u7684\u7B2C {record} \u6761 JSONL \u8BB0\u5F55\u65E0\u6548\u3002",
      "error.invalidZstdBlock": "Zstandard \u6570\u636E\u5757\u65E0\u6548\u3002",
      "error.invalidZstdFrame": "Zstandard \u5E27\u65E0\u6548\u3002",
      "error.readSessionLog": "\u65E0\u6CD5\u8BFB\u53D6\u4F1A\u8BDD\u65E5\u5FD7 {path}",
      "error.sessionFormatUnsupported": "\u4E0D\u652F\u6301\u6B64\u4F1A\u8BDD\u683C\u5F0F\uFF1A{path}\u3002",
      "error.sessionHeaderUnsupported": "\u4E0D\u652F\u6301\u6B64\u4F1A\u8BDD\u5934\uFF1A{path}\u3002",
      "error.unclassifiedBackup": "\u65E0\u6CD5\u5224\u5B9A\u5907\u4EFD\u65E5\u5FD7\u7684\u5F52\u5C5E\uFF0C\u8BF7\u68C0\u67E5\uFF1A{path}\u3002",
      "error.confirmDeletion": "\u9700\u8981\u660E\u786E\u786E\u8BA4\u6C38\u4E45\u5220\u9664\u3002",
      "error.deletionAlreadyQueued": "\u5220\u9664\u8BF7\u6C42\u5DF2\u5B58\u5728\u3002",
      "error.identityChangedDuringRecovery": "{path} \u4E2D\u7684\u4F1A\u8BDD\u6807\u8BC6\u4E0E\u5220\u9664\u8BB0\u5F55\u4E0D\u7B26\u3002",
      "error.injectedInterruption": "\u5DF2\u89E6\u53D1\u6A21\u62DF\u4E2D\u65AD\u3002",
      "error.invalidDeletionRequest": "\u5220\u9664\u8BF7\u6C42\u65E0\u6548\u3002",
      "error.invalidPlanIds": "\u5220\u9664\u8BA1\u5212\u4E2D\u7684\u4F1A\u8BDD\u6807\u8BC6\u65E0\u6548\u3002",
      "error.invalidPlanPath": "\u5220\u9664\u8BA1\u5212\u4E2D\u7684\u8DEF\u5F84\u65E0\u6548\u3002",
      "error.pendingDeletion": "\u6709\u4F1A\u8BDD\u5C1A\u672A\u5220\u9664\u5B8C\u6BD5\uFF0C\u6682\u65F6\u65E0\u6CD5\u6E05\u7406\u9644\u4EF6\u548C\u7F13\u5B58\u3002",
      "error.pendingQueueFile": "\u5F85\u5904\u7406\u961F\u5217\u4E2D\u5B58\u5728\u5F02\u5E38\u6587\u4EF6\u3002",
      "error.previewExpired": "\u786E\u8BA4\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u5220\u9664\u5BF9\u8BDD\u6846\u3002",
      "error.targetLifecycleMismatch": "\u76EE\u6807\u4F1A\u8BDD\u7684\u751F\u547D\u5468\u671F\u4E0E\u5220\u9664\u8BA1\u5212\u4E0D\u4E00\u81F4\u3002",
      "error.activeSessionWriter": "\u4ECD\u6709\u5199\u5165\u8FDB\u7A0B\u5728\u4F7F\u7528\u4F1A\u8BDD\u3002",
      "error.activeWriterCleanup": "\u4ECD\u6709\u8FDB\u7A0B\u5728\u5199\u5165\u4F1A\u8BDD\uFF0C\u6E05\u7406\u5DF2\u63A8\u8FDF\u3002",
      "error.lifecycleChanged": "\u91CA\u653E\u4F1A\u8BDD\u524D\uFF0C\u5176\u751F\u547D\u5468\u671F\u53D1\u751F\u4E86\u53D8\u5316\u3002",
      "error.liveStoresRetained": "\u4F1A\u8BDD\u4ECD\u5728\u6D3B\u52A8\u5B58\u50A8\u4E2D\u3002",
      "error.publicationBlocked": "\u6B63\u5728\u6E05\u7406\u4F1A\u8BDD\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u8F93\u5165\u6216\u540E\u53F0\u64CD\u4F5C\u3002",
      "error.publicationTimeout": "\u4ECD\u6709\u6D88\u606F\u63D0\u4EA4\u6216\u9644\u4EF6\u64CD\u4F5C\u672A\u7ED3\u675F\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002",
      "error.registryLifecycle": "\u4E0D\u652F\u6301\u6B64 AgentRegistry \u751F\u547D\u5468\u671F\u63A5\u53E3\u3002",
      "error.sessionLocked": "\u6B64\u4F1A\u8BDD\u6B63\u5728\u5220\u9664\u6216\u5DF2\u7ECF\u5220\u9664\uFF0C\u4E0D\u80FD\u518D\u63A5\u6536\u8F93\u5165\u3002",
      "error.sessionReopen": "\u4F1A\u8BDD\u5DF2\u8FDB\u5165\u5220\u9664\u6D41\u7A0B\uFF0C\u4E0D\u80FD\u91CD\u65B0\u6253\u5F00\u3002",
      "error.stopIncomplete": "\u65E0\u6CD5\u786E\u8BA4\u4F1A\u8BDD\u6E05\u7406\u5DF2\u5B8C\u6210\uFF0C\u5DF2\u53D6\u6D88\u5220\u9664\u3002",
      "error.stopTimeout": "\u4F1A\u8BDD\u672A\u80FD\u5728 30 \u79D2\u5185\u5B8C\u5168\u505C\u6B62\uFF0C\u5DF2\u53D6\u6D88\u5220\u9664\u3002\u540E\u53F0\u6E05\u7406\u53EF\u80FD\u4ECD\u5728\u6267\u884C\u3002",
      "error.writerIdentity": "\u65E0\u6CD5\u8BC6\u522B\u6267\u884C\u539F\u5B50\u5199\u5165\u7684\u8FDB\u7A0B\u3002",
      "error.projectionCacheDelete": "\u6295\u5F71\u7F13\u5B58\u7F3A\u5C11\u5220\u9664\u80FD\u529B\u3002",
      "error.scheduleDeletionUnconfirmed": "\u672A\u80FD\u786E\u8BA4\u8BA1\u5212\u4EFB\u52A1\u5DF2\u5220\u9664\u3002",
      "error.scheduleDestination": "\u8BA1\u5212\u4EFB\u52A1\u7684\u76EE\u6807\u65E0\u6548\u3002",
      "error.scheduleEdit": "\u4E0D\u652F\u6301\u6B64\u8BA1\u5212\u4EFB\u52A1\u7F16\u8F91\u80FD\u529B\u3002",
      "error.scheduleSchema": "\u4E0D\u652F\u6301\u6B64\u8BA1\u5212\u4EFB\u52A1\u6570\u636E\u7ED3\u6784\u3002",
      "error.receiptSchema": "\u4F1A\u8BDD\u5220\u9664\u56DE\u6267\u683C\u5F0F\u65E0\u6548\u3002",
      "error.unsupportedLiveEdit": "\u4E0D\u652F\u6301\u4FEE\u6539\u6B64\u6D3B\u52A8\u5B58\u50A8\uFF1A{path}\u3002",
      "error.workspaceSchema": "\u4E0D\u652F\u6301\u6B64\u5DE5\u4F5C\u533A\u5B58\u50A8\u7ED3\u6784\u3002",
      "error.workspaceSessionsInvalid": "\u5DE5\u4F5C\u533A\u4F1A\u8BDD\u8BB0\u5F55\u65E0\u6548\u3002",
      "error.cleanupBusy": "\u53E6\u4E00\u9879\u6E05\u7406\u6B63\u5728\u6267\u884C\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002",
      "error.confirmRecords": "\u8BF7\u660E\u786E\u786E\u8BA4\u6E05\u7406\u5F53\u524D\u7684\u4F1A\u8BDD\u5220\u9664\u8BB0\u5F55\u3002",
      "error.recordsChanged": "\u4F1A\u8BDD\u5220\u9664\u8BB0\u5F55\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u6838\u5BF9\u6570\u91CF\u540E\u91CD\u65B0\u786E\u8BA4\u3002",
      "error.confirmGc": "\u9700\u8981\u660E\u786E\u786E\u8BA4\u6E05\u7406\u6B8B\u7559\u9644\u4EF6\u4E0E\u7F13\u5B58\u3002",
      "error.gcPendingSessions": "\u6709\u4F1A\u8BDD\u5C1A\u672A\u5220\u9664\u5B8C\u6BD5\uFF0C\u6682\u65F6\u65E0\u6CD5\u626B\u63CF\u9644\u4EF6\u548C\u7F13\u5B58\u3002",
      "error.gcUnclassifiedStorage": "\u6E05\u7406\u65F6\u53D1\u73B0\u65E0\u6CD5\u5F52\u7C7B\u7684\u5B58\u50A8\uFF1A{path}\u3002",
      "error.imageCacheBusy": "\u56FE\u7247\u7F13\u5B58\u4ECD\u5728\u751F\u6210\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002",
      "error.injectedGcInterruption": "\u5DF2\u89E6\u53D1\u6A21\u62DF\u6E05\u7406\u4E2D\u65AD\u3002",
      "error.pendingCleanup": "\u4E0A\u4E00\u6B21\u4F1A\u8BDD\u5220\u9664\u5C1A\u672A\u5B8C\u6210\u3002",
      "error.sizeChanged": "\u4F1A\u8BDD\u6216\u9644\u4EF6\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u83DC\u5355\u8BA1\u7B97\u4F53\u79EF\u3002",
      "error.attachmentObject": "\u9644\u4EF6\u5BF9\u8C61\u5F02\u5E38\uFF1A{path}\u3002",
      "error.attachmentObjectType": "\u9644\u4EF6\u5BF9\u8C61\u7C7B\u578B\u5F02\u5E38\uFF1A{path}\u3002",
      "error.attachmentShard": "\u9644\u4EF6\u5206\u7247\u76EE\u5F55\u5F02\u5E38\uFF1A{path}\u3002",
      "error.attachmentStorage": "\u4E0D\u652F\u6301\u6B64\u9644\u4EF6\u5B58\u50A8\u5E03\u5C40\u3002",
      "error.fileCacheSchema": "\u4E0D\u652F\u6301\u6B64 DeepSeek \u6587\u4EF6\u7F13\u5B58\u7ED3\u6784\u3002",
      "error.stagedUploadOwnership": "\u4E0D\u652F\u6301\u6B64\u6682\u5B58\u4E0A\u4F20\u6587\u4EF6\u7684\u5F52\u5C5E\u65B9\u5F0F\u3002",
      "error.uploadAttachmentId": "\u4E0A\u4F20\u8BB0\u5F55\u4E2D\u7684\u9644\u4EF6 ID \u65E0\u6548\u3002",
      "error.attachmentAudit": "\u6E05\u7406\u540E\u7684\u9644\u4EF6\u68C0\u67E5\u5931\u8D25\u3002",
      "error.cacheAudit": "\u6E05\u7406\u540E\u7684\u7F13\u5B58\u68C0\u67E5\u5931\u8D25\u3002",
      "error.deletedSessionAudit": "\u5220\u9664\u540E\u7684\u4F1A\u8BDD\u68C0\u67E5\u5931\u8D25\u3002",
      "error.privateMetadataAudit": "\u5220\u9664\u540E\u7684\u79C1\u6709\u5143\u6570\u636E\u68C0\u67E5\u5931\u8D25\u3002",
      "error.uploadIndexAudit": "\u6E05\u7406\u540E\u4ECD\u6709\u4E0A\u4F20\u6620\u5C04"
    }
  };

  // src/locale/shared.ts
  function message(key, params) {
    return params === void 0 ? { key } : { key, params };
  }

  // src/locale/client.ts
  var ApiError = class extends Error {
    failure;
    status;
    constructor(failure, status) {
      super(failure.error);
      this.failure = failure;
      this.status = status;
    }
  };
  function asFailure(error) {
    return error instanceof ApiError ? error.failure : { error: error instanceof Error ? error.message : String(error) };
  }
  async function readFailure(response) {
    const text = await response.text();
    const status = `HTTP ${response.status}`;
    if (response.headers.get("content-type")?.includes("application/json")) {
      try {
        const failure = JSON.parse(text);
        if (typeof failure?.error === "string") return { ...failure, error: failure.error };
        if (failure && typeof failure === "object") {
          return { error: status, messages: failure.messages ?? [message("error.httpStatus", { status: response.status })], diagnostic: failure.diagnostic };
        }
      } catch {
      }
    }
    return text ? { error: text } : { error: status, messages: [message("error.httpStatus", { status: response.status })] };
  }
  function withCode(React, template, params) {
    if (!params) return template;
    return template.split(/(\{\w+\})/g).map((part, index) => {
      const name = part.slice(1, -1);
      return part.startsWith("{") && Object.hasOwn(params, name) ? React.createElement("code", { key: index, style: { overflowWrap: "anywhere" } }, String(params[name])) : part;
    });
  }
  function renderFailure(React, t, failure) {
    const h = React.createElement;
    const explanations = [];
    for (const item of failure.messages ?? []) {
      const template = t(item.key);
      if (!template.trim() || template === item.key) continue;
      explanations.push(h(
        React.Fragment,
        { key: explanations.length },
        explanations.length ? t("error.separator") : null,
        withCode(React, template, item.params)
      ));
    }
    const raw = failure.diagnostic ?? (explanations.length ? void 0 : failure.error);
    return h(
      React.Fragment,
      null,
      explanations.length ? explanations : t("error.unknown"),
      raw ? h("code", { style: {
        display: "block",
        marginTop: 4,
        fontFamily: "var(--ds-font-family-code, monospace)",
        fontSize: 12,
        color: "var(--dsw-alias-label-secondary)",
        overflowWrap: "anywhere",
        whiteSpace: "pre-wrap"
      } }, raw) : null
    );
  }

  // src/client.ts
  async function api(path, data, signal) {
    const response = await fetch("/session-deletion/api/" + path, {
      credentials: "same-origin",
      cache: "no-store",
      signal,
      method: data ? "POST" : "GET",
      headers: data ? { "Content-Type": "application/json", "X-DSH-Session-Deletion": "1" } : {},
      ...data ? { body: JSON.stringify(data) } : {}
    });
    if (!response.ok) throw new ApiError(await readFailure(response), response.status);
    return await response.json();
  }
  window.__ModuleLoader__.load({ id: "dsh-session-deletion", factory: (require2) => ({
    inject: ["slots", "sessions", "uiWorkspace", "contextMenus", "locale"],
    apply(ctx) {
      const controller = new AbortController();
      const { signal } = controller;
      let scope;
      let refresh;
      let polling = false;
      async function poll() {
        if (signal.aborted || polling) return;
        polling = true;
        try {
          if (refresh) {
            await refresh();
            return;
          }
          const status = await api("status", void 0, signal);
          if (signal.aborted || !status.ok || ctx.fiber.uid === null) return;
          scope = ctx.plugin(async (child) => {
            try {
              refresh = await mountClient(child, require2, poll, status, signal);
            } catch (error) {
              if (!signal.aborted) throw error;
            }
          });
          await scope;
        } catch (error) {
          if (!refresh || error instanceof ApiError && error.status === 404) {
            refresh = void 0;
            await scope?.dispose();
            scope = void 0;
          }
        } finally {
          polling = false;
        }
      }
      ctx.effect(() => {
        const timer = setInterval(() => {
          void poll();
        }, 1e3);
        return () => {
          clearInterval(timer);
          controller.abort();
        };
      }, "session-deletion status");
      void poll();
    }
  }) });
  async function mountClient(ctx, require2, poll, initial, signal) {
    const namespace = "session-deletion";
    if (signal.aborted || ctx.fiber.uid === null) return;
    ctx.effect(() => ctx.locale.register(namespace, { en: en_default.messages, zh: zh_default.messages }), "locale dictionaries");
    const React = require2("react");
    const h = React.createElement;
    function errorContent(error, t2) {
      return h("span", { role: "alert", style: {
        display: "block",
        color: "var(--dsw-alias-state-error-primary)",
        marginTop: 8,
        fontSize: 12,
        overflowWrap: "anywhere"
      } }, renderFailure(React, t2, error));
    }
    const ui = require2("@deepseek-ai/dsh-client-ui-primitives");
    const pluginUiSelector = ".dsh-session-deletion-modal";
    const listeners = /* @__PURE__ */ new Set();
    let dialog;
    let cleanupDialog;
    let status = initial;
    let receipt;
    let toast;
    let toastId = 0;
    let active = true;
    let submitting = false;
    let lastMainId;
    const inputStates = /* @__PURE__ */ new Map();
    function maintenanceReady(state) {
      return state.ok && !submitting && !cleanupDialog?.busy && !state.clearingRecords && !state.gcRunning && !state.deletionRunning && !state.pending.length;
    }
    function affected() {
      if (!active) return false;
      if (cleanupDialog?.kind === "gc" && cleanupDialog.busy || status.gcRunning) return true;
      if (submitting && dialog?.id === lastMainId) return true;
      if (!status.deletionRunning) return false;
      if (lastMainId && status.locked.includes(lastMainId)) return true;
      const rows = Object.values(ctx.sessions.list.getSnapshot().byId);
      return rows.some((row) => status.locked.includes(row.id) && Object.values(row.retainedBy).some((n) => n > 0));
    }
    function protectInputs() {
      if (!affected()) {
        for (const [element, original] of inputStates) {
          element.inert = original.inert;
          if (original.aria === null) element.removeAttribute("aria-disabled");
          else element.setAttribute("aria-disabled", original.aria);
          element.classList.remove("dsh-deletion-input-locked");
        }
        inputStates.clear();
        return;
      }
      for (const element of document.querySelectorAll('input, textarea, button, select, [contenteditable="true"]')) {
        if (element.closest(pluginUiSelector)) continue;
        if (!inputStates.has(element)) inputStates.set(element, { inert: element.inert, aria: element.getAttribute("aria-disabled") });
        element.inert = true;
        element.setAttribute("aria-disabled", "true");
        element.classList.add("dsh-deletion-input-locked");
      }
    }
    let generation = 0;
    let snapshot = { dialog, status, cleanupDialog, toast };
    const publish = () => {
      snapshot = { dialog, status, cleanupDialog, toast };
      for (const listener of listeners) listener();
      protectInputs();
    };
    const stateSource = { getSnapshot: () => snapshot, subscribe: (callback) => {
      listeners.add(callback);
      return () => {
        listeners.delete(callback);
      };
    } };
    const useSnapshot = () => React.useSyncExternalStore(stateSource.subscribe, stateSource.getSnapshot);
    async function hash(value) {
      const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
      return [...new Uint8Array(bytes)].map((v) => v.toString(16).padStart(2, "0")).join("");
    }
    async function cleanBrowserState(deleted, isCurrent) {
      const matches = async (value) => deleted.has(await hash(value));
      for (const storage of [localStorage, sessionStorage]) {
        for (const key of Object.keys(storage)) {
          if (!isCurrent()) return;
          const prefix = ["dsh.conversation.", "dsh.sidebar-right.v1.", "dsh.schedule.task-tab.v1."].find((p) => key.startsWith(p));
          if (!prefix && key !== "dsh.sessions.current" && key !== "dsh.workspace.view.v5") continue;
          const original = storage.getItem(key);
          if (original === null) continue;
          const unchanged = () => isCurrent() && storage.getItem(key) === original;
          if (prefix) {
            if (await matches(key.slice(prefix.length)) && unchanged()) storage.removeItem(key);
            continue;
          }
          try {
            const parsed = JSON.parse(original);
            if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) continue;
            const data = parsed;
            if (key === "dsh.sessions.current") {
              if (typeof data.sessionId === "string" && await matches(data.sessionId) && unchanged()) storage.removeItem(key);
              continue;
            }
            const orders = data.sessionOrderByAccount;
            if (!orders || typeof orders !== "object" || Array.isArray(orders)) continue;
            let changed = false;
            for (const [account, order] of Object.entries(orders)) {
              if (!Array.isArray(order)) continue;
              const kept = [];
              for (const id of order) {
                if (typeof id === "string" && await matches(id)) changed = true;
                else kept.push(id);
              }
              orders[account] = kept;
            }
            if (changed && unchanged()) storage.setItem(key, JSON.stringify(data));
          } catch {
          }
        }
      }
    }
    async function refresh(initial2) {
      if (!active || signal.aborted) return;
      const own = generation, wasSubmitting = submitting;
      const failed = dialog?.error && !submitting && !dialog.preview && !status.pending.length ? dialog : void 0;
      let missing = false;
      if (failed) {
        try {
          const preview = await api("preview", { sessionId: failed.id });
          if (own === generation && dialog === failed) dialog = { ...failed, preview };
        } catch (error) {
          missing = error instanceof ApiError && error.status === 404 && !!error.failure.messages?.some((item) => item.key === "error.sessionMissing");
        }
      }
      const previousReceipt = receipt;
      try {
        const next = initial2 ?? await api("status", void 0, signal);
        if (receipt !== previousReceipt) return;
        status = next;
      } catch (error) {
        if (receipt !== previousReceipt) return;
        if (!signal.aborted && status.ok) {
          status = { ...status, ok: false };
          publish();
        }
        throw error;
      }
      if (!active || signal.aborted) return;
      if (own === generation && !wasSubmitting && !submitting && dialog?.busy && dialog.error && status.deletionRunning === false && (dialog.preview || missing || status.pending.length)) dialog = { ...dialog, busy: false };
      if (cleanupDialog?.kind === "records" && status.receipt.count === 0 && !cleanupDialog.busy && !cleanupDialog.error) cleanupDialog = void 0;
      publish();
      try {
        if (!receipt || receipt.revision !== status.receipt.revision) {
          const next = await api("receipt", void 0, signal);
          if (receipt !== previousReceipt) return;
          receipt = { revision: next.revision, deleted: new Set(next.deletedIdHashes) };
        }
        const currentReceipt = receipt;
        const isCurrent = () => active && !signal.aborted && receipt === currentReceipt;
        if (!currentReceipt.deleted.size || !isCurrent()) return;
        const { deleted } = currentReceipt;
        await cleanBrowserState(deleted, isCurrent);
        const current = dialog;
        if (current?.error && !submitting && deleted.has(await hash(current.id)) && dialog === current && !submitting && isCurrent()) completeDeletion(current.title);
        const selected = lastMainId;
        if (selected && deleted.has(await hash(selected)) && selected === lastMainId && isCurrent()) {
          lastMainId = void 0;
          ctx.uiWorkspace.startSession();
        }
      } catch {
      }
    }
    async function open(id, title) {
      const own = ++generation;
      dialog = { id, title, busy: true };
      publish();
      try {
        const preview = await api("preview", { sessionId: id });
        if (own === generation) {
          dialog = { id, title, preview };
          publish();
        }
      } catch (e) {
        if (own === generation) {
          dialog = { id, title, error: asFailure(e) };
          publish();
        }
      }
    }
    function close() {
      generation++;
      dialog = void 0;
      publish();
    }
    function completeDeletion(title) {
      toast = { id: ++toastId, message: title ? { key: "delete.success", params: { title } } : { key: "delete.successUnnamed" } };
      close();
    }
    async function confirm() {
      if (!dialog?.preview || dialog.busy || submitting || !maintenanceReady(status)) return;
      const current = dialog;
      generation++;
      submitting = true;
      toast = void 0;
      dialog = { ...current, busy: true, error: void 0 };
      publish();
      try {
        await api("delete", { sessionId: current.id, token: current.preview.token, confirmation: "DELETE_SESSION" });
        submitting = false;
        completeDeletion(current.title);
      } catch (e) {
        submitting = false;
        dialog = { ...current, preview: void 0, busy: true, error: asFailure(e) };
        publish();
      } finally {
        await poll();
        protectInputs();
      }
    }
    function useDisabledClose(selector, open2, busy) {
      React.useLayoutEffect(() => {
        const closeButton = document.querySelector(selector + " button[aria-label]");
        if (closeButton) closeButton.disabled = busy;
      }, [selector, open2, busy]);
    }
    function formatBytes(bytes) {
      const units = ["B", "KiB", "MiB", "GiB", "TiB"];
      let unit = 0;
      while (bytes >= 1024 && unit < units.length - 1) {
        bytes /= 1024;
        unit++;
      }
      return `${Number(bytes.toFixed(2))} ${units[unit]}`;
    }
    function GcMenuItem({ onDismiss, t: t2 }) {
      const state = useSnapshot();
      const [bytes, setBytes] = React.useState();
      React.useEffect(() => {
        let active2 = true;
        void api("gc-size").then((result) => {
          if (active2) setBytes(Number.isFinite(result.bytes) && result.bytes >= 0 ? result.bytes : null);
        }).catch(() => {
          if (active2) setBytes(null);
        });
        return () => {
          active2 = false;
        };
      }, []);
      const size = bytes === void 0 ? h("span", { role: "status", "aria-label": t2("gc.calculating"), style: { display: "inline-flex", verticalAlign: "middle" } }, h(ui.StateDot, { state: "ongoing", size: 12 })) : bytes === null ? t2("gc.sizeUnavailable") : formatBytes(bytes);
      const [before, after] = t2("gc.menu", { size: "{size}" }).split("{size}");
      return h(ui.MenuItemButton, {
        disabled: !maintenanceReady(state.status),
        separatorBefore: true,
        // Phosphor Broom (MIT): its 16-unit outline renders at DSH's regular 1px weight at 16px.
        icon: h(
          "svg",
          { width: 16, height: 16, viewBox: "0 0 256 256", fill: "currentColor", "aria-hidden": true, focusable: false },
          h("path", { d: "M235.5 216.81c-22.56-11-35.5-34.58-35.5-64.8v-17.28a15.94 15.94 0 0 0-10.09-14.87L165 110a8 8 0 0 1-4.48-10.34l21.32-53a28 28 0 0 0-16.1-37a28.14 28.14 0 0 0-35.82 16a.6.6 0 0 0 0 .12L108.9 79a8 8 0 0 1-10.37 4.49L73.11 73.14a15.89 15.89 0 0 0-17.37 3.66C34.68 98.45 24 123.75 24 152a111.45 111.45 0 0 0 31.18 77.53A8 8 0 0 0 61 232h171a8 8 0 0 0 3.5-15.19M67.14 88l25.41 10.3a24 24 0 0 0 31.23-13.45l21-53c2.56-6.11 9.47-9.27 15.43-7a12 12 0 0 1 6.88 15.92l-21.4 52.99a24 24 0 0 0 13.43 31.14l24.88 9.83V153L55.77 101.71A109 109 0 0 1 67.14 88m48 128a87.53 87.53 0 0 1-24.34-42a8 8 0 0 0-15.49 4a105.2 105.2 0 0 0 18.36 38H64.44A95.54 95.54 0 0 1 40 152a85.9 85.9 0 0 1 7.73-36.29l137.8 55.12c3 18 10.56 33.48 21.89 45.16Z" })
        ),
        onSelect: () => {
          onDismiss();
          cleanupDialog = { kind: "gc" };
          publish();
        },
        children: h(React.Fragment, null, before, size, after)
      });
    }
    function RecordSettings({ t: t2 }) {
      const { status: status2 } = useSnapshot();
      const { count } = status2.receipt;
      return h(
        "div",
        { style: { display: "grid", gridTemplateColumns: "minmax(0, 1fr) max-content", alignItems: "center", gap: "0.5rem", padding: "12px 0" } },
        h(
          "div",
          { style: { lineHeight: 1.5 } },
          h(
            "div",
            { style: { fontSize: 13, fontWeight: 500, color: "var(--dsw-alias-label-primary)" } },
            count ? t2("records.count", { count }) : t2("records.empty")
          ),
          h("div", { style: { marginTop: 6, fontSize: 12, color: "var(--dsw-alias-label-tertiary)" } }, t2("records.hint"))
        ),
        h(ui.Button, {
          variant: "outline",
          size: "sm",
          disabled: !count || !maintenanceReady(status2),
          onClick: () => {
            cleanupDialog = { kind: "records" };
            publish();
          }
        }, t2("records.clear"))
      );
    }
    async function confirmCleanup(revision) {
      if (!cleanupDialog || !maintenanceReady(status)) return;
      const { kind } = cleanupDialog;
      cleanupDialog = { kind, busy: true };
      toast = void 0;
      publish();
      try {
        if (kind === "records") {
          const result = await api("clear-records", { confirmation: "CLEAR_DELETION_RECORDS", revision });
          if (status.receipt.revision === revision || status.receipt.revision === result.receipt.revision) {
            status = { ...status, receipt: result.receipt };
            receipt = { revision: result.receipt.revision, deleted: /* @__PURE__ */ new Set() };
          }
          if (result.cleared > 0) toast = { id: ++toastId, message: { key: "records.success", params: { count: result.cleared } } };
        } else {
          const result = await api("gc", { confirmation: "COLLECT_ORPHAN_ATTACHMENTS" });
          toast = { id: ++toastId, message: { key: "gc.success", params: { count: result.total } } };
        }
        cleanupDialog = void 0;
      } catch (error) {
        cleanupDialog = { kind, error: asFailure(error) };
      } finally {
        publish();
        await poll();
      }
    }
    function CleanupOverlay({ t: t2 }) {
      const state = useSnapshot();
      const d = state.cleanupDialog;
      const records = d?.kind === "records";
      const busy = !!d?.busy || !records && !!state.status.gcRunning;
      const className = records ? "dsh-session-deletion-records" : "dsh-session-deletion-gc";
      useDisabledClose("." + className, !!d, busy);
      if (!d) return null;
      const dismiss = () => {
        if (!busy) {
          cleanupDialog = void 0;
          publish();
        }
      };
      const { count, revision } = state.status.receipt;
      const description = records ? t2(count ? "records.description" : "records.empty", { count }) : t2("gc.description");
      return h(ui.Modal, {
        open: true,
        onClose: dismiss,
        closeLabel: t2("common.close"),
        className: "dsh-session-deletion-modal " + className,
        title: t2(records ? "records.title" : "gc.title"),
        description: h(React.Fragment, null, description, d.error ? errorContent(d.error, t2) : null),
        footer: h(
          React.Fragment,
          null,
          h(ui.Button, { variant: "outline", onClick: dismiss, disabled: busy }, t2("common.cancel")),
          h(
            ui.Button,
            { variant: "outline", onClick: () => {
              void confirmCleanup(revision);
            }, disabled: busy || !maintenanceReady(state.status) || records && !count },
            t2(busy ? records ? "records.busy" : "gc.busy" : "gc.confirm")
          )
        )
      });
    }
    function StatusToast({ text, warning }) {
      const [dismissed, setDismissed] = React.useState(false);
      return dismissed ? null : h(ui.Toast, {
        text,
        onDone: () => {
          setDismissed(true);
        },
        ...warning ? { icon: h(ui.IconWarningOutlineRegular, {}), holdMs: 8e3 } : {}
      });
    }
    function Overlay({ t: t2 }) {
      const state = useSnapshot();
      const d = state.dialog;
      const busy = !!d?.busy || submitting || !!state.status.gcRunning || !!state.status.deletionRunning;
      useDisabledClose(".dsh-session-deletion-confirmation", !!d, busy);
      const gcBusy = !!state.status.gcRunning || state.cleanupDialog?.kind === "gc" && state.cleanupDialog.busy;
      const recovering = !gcBusy && state.status.pending.length > 0 && !submitting && state.status.deletionRunning === false;
      const noticeKey = gcBusy ? "gc.busy" : recovering ? "recovery.pending" : submitting || state.status.deletionRunning || state.status.locked.length ? "delete.busy" : void 0;
      const notice = state.toast ? h(ui.Toast, {
        key: state.toast.id,
        text: t2(state.toast.message.key, state.toast.message.params),
        tone: "success",
        onDone: () => {
          if (toast === state.toast) {
            toast = void 0;
            publish();
          }
        }
      }) : noticeKey ? h(StatusToast, { key: noticeKey, text: t2(noticeKey), warning: recovering }) : null;
      if (!d) return h(React.Fragment, null, notice, null);
      const children = Math.max(0, (d.preview?.count ?? 1) - 1);
      const removalText = t2(children > 0 ? "delete.descriptionWithChildren" : "delete.description", { count: children });
      const dismiss = () => {
        if (!busy) close();
      };
      return h(
        React.Fragment,
        null,
        notice,
        h(ui.Modal, {
          open: true,
          onClose: dismiss,
          closeLabel: t2("common.close"),
          className: "dsh-session-deletion-modal dsh-session-deletion-confirmation",
          title: t2("delete.title"),
          description: h(
            React.Fragment,
            null,
            h("strong", { style: { display: "block", fontWeight: 600, overflowWrap: "anywhere" } }, d.title?.trim() ? d.title : t2("session.unnamed")),
            h("code", { style: { display: "block", marginTop: 4, fontFamily: "var(--ds-font-family-code, monospace)", fontSize: 12, color: "var(--dsw-alias-label-secondary)", overflowWrap: "anywhere" } }, d.id),
            d.preview ? h("span", { style: { display: "block", marginTop: 12 } }, removalText) : d.busy ? h("span", { style: { display: "block", marginTop: 12 } }, t2("delete.checking")) : null,
            d.error ? errorContent(d.error, t2) : null
          ),
          footer: h(
            React.Fragment,
            null,
            h(ui.Button, { variant: "outline", onClick: dismiss, disabled: busy }, t2("common.cancel")),
            h(ui.Button, { variant: "outline", className: "dsh-session-deletion-danger", onClick: () => {
              void confirm();
            }, disabled: busy || !d.preview || !maintenanceReady(state.status) }, t2(submitting ? "delete.submitting" : "delete.confirm"))
          )
        })
      );
    }
    const t = ctx.locale.bind(namespace);
    ctx.effect(() => ctx.contextMenus.register({
      id: "session-deletion.action",
      target: "session",
      order: 1e4,
      observe: () => [stateSource, ctx.sessions.list, ctx.locale],
      resolve({ sessionId, displayTitle }) {
        const disabled = status.locked.includes(sessionId) || !maintenanceReady(status) || !globalThis.crypto?.subtle;
        return [{
          id: "delete",
          label: t("delete.menu"),
          disabled,
          danger: true,
          separatorBefore: true,
          afterContent: true,
          icon: { key: "workspace.delete" },
          run: () => {
            void open(sessionId, displayTitle);
          }
        }];
      }
    }), "session-deletion menu");
    ctx.slots.inject("plugins.bundle.config", () => ctx.slots.register({ name: "plugins.bundle.config", key: "dsh-session-deletion", id: "session-deletion.records", locale: namespace }, RecordSettings));
    ctx.slots.inject("sidebar.panellist.actions", () => ctx.slots.register({ name: "sidebar.panellist.actions", id: "session-deletion.gc", order: 1e4, locale: namespace }, GcMenuItem));
    ctx.slots.inject("shell.overlay", () => ctx.slots.register({ name: "shell.overlay", id: "session-deletion.gc-dialog", order: 560, locale: namespace }, CleanupOverlay));
    ctx.slots.inject("shell.overlay", () => ctx.slots.register({ name: "shell.overlay", id: "session-deletion.dialog", order: 550, locale: namespace }, Overlay));
    ctx.effect(() => {
      const watchSelection = () => {
        const current = Object.values(ctx.sessions.list.getSnapshot().byId).find((row) => (row.retainedBy.mainView || 0) > 0);
        if (current) lastMainId = current.id;
        publish();
      };
      const unsubscribe = ctx.sessions.list.subscribe(watchSelection);
      watchSelection();
      const observer = new MutationObserver(protectInputs);
      observer.observe(document.body, { childList: true, subtree: true });
      const prevent = (event) => {
        if (affected() && !(event.target instanceof Element && event.target.closest(pluginUiSelector))) {
          event.preventDefault();
          event.stopImmediatePropagation();
        }
      };
      const events = ["click", "submit", "keydown", "beforeinput", "paste", "drop"];
      for (const event of events) window.addEventListener(event, prevent, true);
      const style = document.createElement("style");
      style.textContent = ".dsh-deletion-input-locked{opacity:.45!important;pointer-events:none!important}.dsh-session-deletion-danger:not(:disabled){color:var(--dsw-alias-state-error-primary)}.dsh-session-deletion-confirmation .dsh-session-deletion-danger:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover-danger)}.dsh-session-deletion-modal button[aria-label]:disabled{opacity:.4;pointer-events:none}";
      document.head.append(style);
      return () => {
        active = false;
        unsubscribe();
        observer.disconnect();
        for (const event of events) window.removeEventListener(event, prevent, true);
        protectInputs();
        style.remove();
        listeners.clear();
      };
    }, "session-deletion input protection");
    await refresh(initial);
    return refresh;
  }
})();
