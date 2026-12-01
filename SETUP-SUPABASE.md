# Step 5: Turn on member accounts, donations and the admin panel

1. Go to supabase.com, create a free account and a **New project**. Save the database password.
2. In the project, open **SQL Editor > New query**, paste all of `supabase/schema.sql`, and click **Run**.
3. Open **Project Settings > API**. Copy the **Project URL** and the **anon public** key into `js/config.js`.
   Never use the `service_role` key in this website.
4. Open **Authentication > Providers > Email**. While testing, turn **Confirm email** off. Turn it on again before launch.
5. Run the site with Live Server, open `account.html`, and register yourself.
6. Make yourself the first administrator: in **SQL Editor** run
   `update profiles set role = 'admin' where id = (select id from auth.users where email = 'YOUR_EMAIL');`
   To add finance staff later, set their role to `'finance'` the same way.
7. Test the full flow with two accounts: a member reports a donation on `dashboard.html`, an admin confirms it on `admin.html`, and the member sees the receipt number.

## Rules built into the database
- Members can only see their own profile and donations. Staff can see all.
- Members cannot confirm donations or change their own role. Only staff can confirm, through one function that records who did it.
- A staff member cannot confirm their own donation. A second staff member must.
- Each transaction ID can be reported once per method.
- Every confirm and reject is recorded in `audit_log`.

## Not included yet
Phone-number login (needs an SMS provider and has a cost), online payments, automatic reminders, printable receipts.
