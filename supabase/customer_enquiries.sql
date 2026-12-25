create table if not exists public.customer_enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  company text,
  interest text not null,
  message text not null,
  status text not null default 'new' check (status in ('new', 'contacted', 'closed'))
);

create index if not exists customer_enquiries_created_at_idx
  on public.customer_enquiries (created_at desc);

alter table public.customer_enquiries enable row level security;

-- Public visitors submit through the server endpoint. Only the server's
-- Supabase service-role key can insert; keep that key out of browser code.
