# Security Specification — JalurFokus

## 1. Data Invariants
1. **Strict Ownership**: Every document under `/users/{userId}` and its subcollections (`tasks`, `universities`, `checklist`, `sessions`, `writings`) belongs exclusively to `userId` (`ownerId == request.auth.uid == userId`).
2. **Email Verification**: All authenticated reads and writes require `request.auth.token.email_verified == true`.
3. **No PII Storage**: User email, phone number, or address fields are never stored in Firestore documents.
4. **Immutability**: `ownerId` and `createdAt` cannot change on update. `PracticeSession` documents are immutable once created (cannot be edited to fake past scores; may be deleted by owner).
5. **Server Timestamps**: `createdAt` on create and `updatedAt` on create/update must equal `request.time`.
6. **Master Gate**: Subcollection documents can only be created when `/users/{userId}` exists (or is created in the same atomic batch via `existsAfter`).
7. **Strict Key & Size Bounds**: Every string field has explicit min/max size constraints, IDs match `^[a-zA-Z0-9_\-]+$` (≤ 128 chars), dates match ISO `YYYY-MM-DD`, enums are strictly allowlisted, and no shadow/ghost keys are permitted.

## 2. Dirty Dozen Attack Payloads (All Must Yield PERMISSION_DENIED)
1. **Cross-user read**: Authenticated user `alice` tries to `get` `/users/bob/tasks/t1`.
2. **Cross-user list**: Authenticated user `alice` tries to `list` `/users/bob/tasks`.
3. **Identity spoofing on create**: `alice` creates `/users/alice/tasks/t1` with `ownerId: "bob"`.
4. **Unverified email write**: User with `email_verified: false` tries to create `/users/u1`.
5. **Shadow/Ghost field injection**: `alice` creates `/users/alice/tasks/t1` adding `isAdmin: true`.
6. **ID poisoning**: `alice` creates `/users/alice/tasks/` with a 200-char ID containing spaces/symbols.
7. **Timestamp forgery**: `alice` creates `/users/alice/sessions/s1` with a past client timestamp.
8. **Immutability violation**: `alice` updates `/users/alice/tasks/t1` changing `createdAt` or `ownerId`.
9. **Score tampering**: `alice` attempts to `update` `/users/alice/sessions/s1` to change `score`.
10. **Value poisoning**: `alice` updates `/users/alice/tasks/t1` setting `title` to a 500-char string or non-string.
11. **Invalid enum injection**: `alice` creates `/users/alice/universities/u1` with `status: "hacked"`.
12. **Orphaned subcollection write**: `alice` creates `/users/alice/tasks/t1` before `/users/alice` exists.
