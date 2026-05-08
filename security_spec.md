# security_spec.md

## Data Invariants
1. A Member must belong to a valid Group ID.
2. Only an Admin can promote another member to Admin.
3. Users can only toggle their own meal status (represented by the userId in the path).
4. Balance updates are restricted to Admin users.
5. Notifications are strictly for Admin audit logs.

## The "Dirty Dozen" Payloads (Attacker Strategy)
1. **Identity Spoofing**: User A tries to update User B's meals.
2. **Privilege Escalation**: User A tries to set `is_admin: true` on their own profile during creation or update.
3. **Resource Poisoning**: Attacker tries to create a member with 1MB of junk in the `name` field.
4. **State Shortcutting**: Attacker tries to set `meals.breakfast: true` without resolving a `pending_off` status.
5. **Orphaned Writes**: Attacker tries to create a member in a non-existent group.
6. **Balance Hijacking**: Attacker tries to increment their own `balance`.
7. **Negative Balance**: Admin tries to set a balance to a negative value.
8. **Immortality Breach**: Attacker tries to change the `name` of a user after creation.
9. **Notification Spam**: Attacker tries to write a notification for another user.
10. **Global Wipe**: Attacker tries to delete the `groups` collection.
11. **PII Leak**: Unauthenticated user tries to list all passwords of member documents.
12. **History Tampering**: Attacker tries to update a past date's history record.

## Test Runner (Logic Check)
The `firestore.rules` must reject all such operations.
