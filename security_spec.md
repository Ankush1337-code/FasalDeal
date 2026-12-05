# FasalDeal Security Specification (Buyer-Farmer Chat & Connection System)

## 1. Data Invariants
1. **Participant Isolation (Chats)**: Only the `buyerUid` and `farmerUid` (or the two connected UIDs on a connection chat) may read or list a `chatRequest` or its `messages` subcollection.
2. **Listing Ownership Gate**: Creating a listing `chatRequest` requires the referenced `/cropListings/{listingId}` document to exist and its `farmerUid` to match `incoming().farmerUid`.
3. **No Self-Connect & No Duplicate Connection Requests**: Deterministic sorted pair ID (`smallerUid__largerUid`) for `/connectionRequests/{requestId}` and `/connections/{connectionId}` guarantees uniqueness regardless of direction, and `senderUid != receiverUid` blocks self-connections.
4. **Receiver-Only Accept/Reject**: Only `existing().receiverUid == request.auth.uid` may transition a `connectionRequest` from `'pending'` to `'accepted'` or `'rejected'`.
5. **Active Connection Gate for Connection-Only Chat**: Creating, reading, or sending messages in a connection-only chat (`chatType == 'connection'`) requires `/connections/{connectionId}` to currently exist. Removing a connection atomically deletes both `/connections/{connectionId}` and `/connectionRequests/{connectionId}`, immediately revoking connection-only chat access.
6. **Notification Integrity**: Notifications may only be read, marked read, or deleted by `recipientUid`. Creating a notification requires an atomic `writeBatch` creating/updating the corresponding `connectionRequest`.
7. **PII Isolation**: Phone numbers and email addresses live exclusively in `/users/{userId}/private/contact` (owner-only read/write) and are never stored on `/users/{userId}`, `cropListings`, `connectionRequests`, `connections`, `notifications`, or `chatRequests`.
8. **Server Timestamps & Strict Keys**: Every create/update validates `request.time` and strict key allowlists (`hasAll`, `hasOnly`, `affectedKeys().hasOnly(...)`).

## 2. Dirty Dozen Adversarial Payloads (All Must Return `PERMISSION_DENIED`)
1. **Self-connection bypass**: User A creates `/connectionRequests/A__A` with `senderUid == receiverUid`.
2. **Duplicate reverse connection request**: User B attempts to create `/connectionRequests/B__A` instead of sorted `A__B`.
3. **Sender self-accepting**: User A (sender) attempts to update `connectionRequests/{pairId}.status` from `'pending'` to `'accepted'`.
4. **Third-party accept/reject**: User C attempts to accept or reject a `connectionRequest` addressed to User B.
5. **Unconnected private chat creation**: User A attempts to create `chatRequests/conn_A__B` without an existing `/connections/A__B` document.
6. **Messaging after connection removal**: User A attempts to read or send messages under `chatRequests/conn_A__B/messages` after `/connections/A__B` is deleted.
7. **Notification snooping / spoofing**: User C queries `/notifications` without `where('recipientUid', '==', C)` or writes a notification unrelated to an atomic `connectionRequest`.
8. **Blanket list scraping**: User C queries `connectionRequests`, `connections`, or `chatRequests` without participant `where` filters.
9. **Messaging before acceptance / after rejection**: Buyer A tries to send a message while parent `chatRequest.status == 'pending'` or `'rejected'`.
10. **PII shadow field injection**: User injects `phone` or `email` into public `/users/{userId}` or `/connections/{id}`.
11. **Single-party deal confirmation bypass**: Buyer A sets both `dealTerms.buyerConfirmed: true` AND `dealTerms.farmerConfirmed: true` in one write.
12. **Unconfirmed order creation / ID poisoning**: Buyer A creates `/orders/{orderId}` without mutual confirmation or injects an oversized document ID.
