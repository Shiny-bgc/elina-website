# Enquiry database setup

1. Create a Supabase project and open **SQL Editor**.
2. Run `customer_enquiries.sql` from this folder.
3. In Supabase project settings, copy the **Project URL** and the **service_role** key. Keep the service key private.
4. In the Vercel project, open **Settings → Environment Variables** and add:
   - `SUPABASE_URL` = the Supabase Project URL
   - `SUPABASE_SERVICE_ROLE_KEY` = the private service role key
5. Apply the variables to Production (and Preview if wanted), then redeploy.

New submissions will appear in Supabase **Table Editor → customer_enquiries**. The website sends them through its server API; the service role key is never sent to visitors' browsers. The email draft fallback remains available if database saving is not configured or temporarily fails.
