# Accounts, roles and the log of changes

Code: `api/src/modules/accounts`, `api/src/modules/audit`, `web/components/dashboard/team`.

## Roles

| Role   | May do                                                                            |
| ------ | --------------------------------------------------------------------------------- |
| Owner  | Everything, including settings, the team and the log                              |
| Editor | Articles, photos, tours, packages, places, SEO, publishing. Sees no customer data |
| Sales  | Requests, bookings, availability, booking sites. Reads payments, edits no content |

The table that decides is `accounts/permissions.ts`, one line per area of `/api/admin`. An area without a line is the
owner's only, so forgetting one closes it rather than opens it. The dashboard hides what a role cannot use, but that is
a courtesy: the API refuses on its own.

## Signing in

- **First owner**: on the sign-in page, "first sign-in", with the server key (`ADMIN_TOKEN`). The same form lets an
  owner who lost the password back in.
- **Everyone else**: the owner adds them and sends the link shown once. It works one time, for 72 hours. The person
  picks their own password; nobody else sees it. A forgotten password is a new link.
- Passwords are at least 12 characters and stored with scrypt. Sessions last 12 hours; only their fingerprint is stored.
- Eight wrong tries lock an email for 15 minutes. The count is in memory, so it is per API process.
- Closing an account ends its sessions; a new password ends all but the one it was changed from. The role is read on
  every request, so a change of role counts at once.
- The last active owner cannot be closed or lose the role.

## The log

Every change through `/api/admin` leaves a line: who, when, which area, what was done, to what, and the names of the
fields that changed. **Never the values**, because they can hold a customer's data. Lines are deleted after a year.
Changes made by a script with the server key appear under "server".

## Not built

A second step at sign-in (authenticator app), and sending the invitation by email: the owner sends the link himself.
