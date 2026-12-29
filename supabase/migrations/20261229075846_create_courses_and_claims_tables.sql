create table public.providers (
  id bigint generated always as identity primary key,
  name text not null unique check (btrim(name) <> '')
);

create table public.courses (
  id bigint generated always as identity (start with 101) primary key,
  provider_id bigint not null references public.providers (id) on delete restrict,
  title text not null check (btrim(title) <> ''),
  start_date date not null,
  end_date date not null,
  trainees integer not null check (trainees > 0),
  cost numeric(12,3) not null check (cost > 0),
  approved_amount numeric(12,3) not null check (approved_amount > 0),
  check (end_date >= start_date)
);
create index on public.courses (provider_id);

create table public.claims (
  id bigint generated always as identity (start with 1001) primary key,
  course_id bigint not null references public.courses (id) on delete restrict,
  title text not null check (btrim(title) <> ''),
  type text not null check (type in ('fees', 'trainer', 'venue', 'materials', 'travel', 'other')),
  department text not null check (department in ('maintenance', 'it', 'hr', 'stores', 'services', 'training')),
  amount numeric(12,3) not null check (amount > 0),
  received_date date not null,
  due_date date not null,
  status text not null default 'received' check (status in ('received', 'review', 'hold', 'approval', 'payment', 'completed')),
  priority text not null default 'normal' check (priority in ('normal', 'high', 'urgent')),
  employee_id text not null,
  notes text,
  check (due_date >= received_date)
);
create index on public.claims (course_id);

create table public.claim_documents (
  id bigint generated always as identity primary key,
  claim_id bigint not null references public.claims (id) on delete cascade,
  kind text not null check (kind in ('invoice', 'approval', 'attendance')),
  file_name text not null,
  file_path text not null
);
create index on public.claim_documents (claim_id);

create table public.claim_history (
  id bigint generated always as identity primary key,
  claim_id bigint not null references public.claims (id) on delete cascade,
  event_date date not null,
  kind text not null check (kind in ('status', 'assign')),
  status text not null check (status in ('received', 'review', 'hold', 'approval', 'payment', 'completed')),
  employee_id text not null
);
create index on public.claim_history (claim_id);

comment on column public.claims.employee_id is 'App employee code (e1 to e4) until sign-in is added.';

-- Closed to everyone until sign-in is added: no policies yet on purpose.
alter table public.providers enable row level security;
alter table public.courses enable row level security;
alter table public.claims enable row level security;
alter table public.claim_documents enable row level security;
alter table public.claim_history enable row level security;
