create table public.learner_profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null check (char_length(btrim(display_name)) between 1 and 60),
  age smallint not null check (age between 5 and 100),
  class_name text not null check (char_length(btrim(class_name)) between 1 and 40),
  selected_exam_standard text,
  selected_department text,
  selected_subject text,
  selected_exam_track text,
  selected_question_count integer check (selected_question_count in (20, 50, 60)),
  guardian_approved boolean not null,
  consent_version text not null,
  consented_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.learner_profiles enable row level security;

create policy "Learners can read their own profile"
  on public.learner_profiles for select
  to authenticated
  using (user_id = (select auth.uid()));

create policy "Learners can create their own profile"
  on public.learner_profiles for insert
  to authenticated
  with check (user_id = (select auth.uid()));

create policy "Learners can update their own profile"
  on public.learner_profiles for update
  to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

grant select, insert on public.learner_profiles to authenticated;
grant update (
  display_name,
  age,
  class_name,
  selected_exam_standard,
  selected_department,
  selected_subject,
  selected_exam_track,
  selected_question_count,
  updated_at
) on public.learner_profiles to authenticated;

create table public.user_entitlements (
  user_id uuid primary key references auth.users (id) on delete cascade,
  active boolean not null default false,
  plan text check (plan in ('weekly', 'monthly')),
  expires_at timestamptz,
  approved_at timestamptz,
  updated_at timestamptz not null default now()
);

alter table public.user_entitlements enable row level security;

create policy "Learners can read their own entitlement"
  on public.user_entitlements for select
  to authenticated
  using (user_id = (select auth.uid()));

grant select on public.user_entitlements to authenticated;

create table public.quiz_trials (
  user_id uuid primary key references auth.users (id) on delete cascade,
  started_at timestamptz not null default now()
);

alter table public.quiz_trials enable row level security;

create table public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  requested_questions integer not null check (requested_questions in (20, 50, 60)),
  allowed_questions integer not null check (allowed_questions in (20, 50, 60)),
  subject text not null check (char_length(subject) between 1 and 80),
  department text not null check (char_length(department) between 1 and 40),
  status text not null default 'started' check (status in ('started', 'completed')),
  completed_questions integer not null default 0 check (completed_questions >= 0),
  correct_answers integer not null default 0 check (correct_answers >= 0),
  score_percent numeric(5, 2),
  recommended_topic text,
  created_at timestamptz not null default now(),
  completed_at timestamptz,
  check (allowed_questions <= requested_questions),
  check (completed_questions <= allowed_questions),
  check (correct_answers <= completed_questions)
);

create index quiz_attempts_user_created_at_idx
  on public.quiz_attempts (user_id, created_at desc);

alter table public.quiz_attempts enable row level security;

create policy "Learners can read their own quiz attempts"
  on public.quiz_attempts for select
  to authenticated
  using (user_id = (select auth.uid()));

grant select on public.quiz_attempts to authenticated;

create table public.access_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  plan text not null check (plan in ('weekly', 'monthly')),
  country text not null check (char_length(btrim(country)) between 1 and 80),
  account_type text not null check (account_type in ('Individual', 'School', 'Organization')),
  organization_name text,
  quiz_subject text,
  quiz_department text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'declined')),
  created_at timestamptz not null default now(),
  check (
    (account_type = 'Individual' and organization_name is null)
    or (account_type <> 'Individual' and char_length(btrim(coalesce(organization_name, ''))) between 1 and 120)
  )
);

alter table public.access_requests enable row level security;

create policy "Learners can read their own access requests"
  on public.access_requests for select
  to authenticated
  using (user_id = (select auth.uid()));

create policy "Learners can submit their own access requests"
  on public.access_requests for insert
  to authenticated
  with check (user_id = (select auth.uid()));

grant select, insert on public.access_requests to authenticated;

create function public.get_quiz_access()
returns table (
  has_full_access boolean,
  trial_started_at timestamptz,
  trial_expires_at timestamptz,
  trial_expired boolean
)
language plpgsql
security definer
set search_path = pg_catalog, public, auth, pg_temp
as $$
declare
  v_user_id uuid := auth.uid();
  v_full_access boolean;
  v_trial_started_at timestamptz;
begin
  if v_user_id is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;

  select exists (
    select 1
    from public.user_entitlements entitlement
    where entitlement.user_id = v_user_id
      and entitlement.active
      and (entitlement.expires_at is null or entitlement.expires_at > now())
  )
  into v_full_access;

  select trial.started_at
  into v_trial_started_at
  from public.quiz_trials trial
  where trial.user_id = v_user_id;

  return query
  select
    v_full_access,
    v_trial_started_at,
    v_trial_started_at + interval '7 days',
    not v_full_access
      and v_trial_started_at is not null
      and now() >= v_trial_started_at + interval '7 days';
end;
$$;

create function public.begin_quiz_attempt(
  p_requested_questions integer,
  p_subject text,
  p_department text
)
returns table (
  attempt_id uuid,
  allowed_questions integer,
  has_full_access boolean,
  trial_started_at timestamptz,
  trial_expires_at timestamptz,
  trial_expired boolean
)
language plpgsql
security definer
set search_path = pg_catalog, public, auth, pg_temp
as $$
declare
  v_user_id uuid := auth.uid();
  v_full_access boolean;
  v_trial_started_at timestamptz;
  v_trial_expired boolean;
  v_allowed_questions integer;
  v_attempt_id uuid;
begin
  if v_user_id is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;
  if p_requested_questions not in (20, 50, 60) then
    raise exception 'Unsupported question count' using errcode = '22023';
  end if;
  if char_length(coalesce(p_subject, '')) not between 1 and 80
    or char_length(coalesce(p_department, '')) not between 1 and 40 then
    raise exception 'Invalid quiz selection' using errcode = '22023';
  end if;

  insert into public.quiz_trials (user_id)
  values (v_user_id)
  on conflict (user_id) do nothing;

  select trial.started_at
  into v_trial_started_at
  from public.quiz_trials trial
  where trial.user_id = v_user_id
  for update;

  select exists (
    select 1
    from public.user_entitlements entitlement
    where entitlement.user_id = v_user_id
      and entitlement.active
      and (entitlement.expires_at is null or entitlement.expires_at > now())
  )
  into v_full_access;

  v_trial_expired := not v_full_access
    and now() >= v_trial_started_at + interval '7 days';
  v_allowed_questions := case
    when v_trial_expired then least(p_requested_questions, 20)
    else p_requested_questions
  end;

  insert into public.quiz_attempts (
    user_id,
    requested_questions,
    allowed_questions,
    subject,
    department
  )
  values (
    v_user_id,
    p_requested_questions,
    v_allowed_questions,
    btrim(p_subject),
    btrim(p_department)
  )
  returning id into v_attempt_id;

  return query
  select
    v_attempt_id,
    v_allowed_questions,
    v_full_access,
    v_trial_started_at,
    v_trial_started_at + interval '7 days',
    v_trial_expired;
end;
$$;

create function public.complete_quiz_attempt(
  p_attempt_id uuid,
  p_completed_questions integer,
  p_correct_answers integer,
  p_recommended_topic text default null
)
returns void
language plpgsql
security definer
set search_path = pg_catalog, public, auth, pg_temp
as $$
declare
  v_user_id uuid := auth.uid();
  v_updated_rows integer;
begin
  if v_user_id is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;
  if p_completed_questions < 0
    or p_correct_answers < 0
    or p_correct_answers > p_completed_questions then
    raise exception 'Invalid quiz result' using errcode = '22023';
  end if;

  update public.quiz_attempts attempt
  set
    status = 'completed',
    completed_questions = p_completed_questions,
    correct_answers = p_correct_answers,
    score_percent = case
      when p_completed_questions = 0 then 0
      else round(p_correct_answers::numeric * 100 / p_completed_questions, 2)
    end,
    recommended_topic = nullif(left(btrim(coalesce(p_recommended_topic, '')), 80), ''),
    completed_at = now()
  where attempt.id = p_attempt_id
    and attempt.user_id = v_user_id
    and attempt.status = 'started'
    and p_completed_questions <= attempt.allowed_questions;

  get diagnostics v_updated_rows = row_count;
  if v_updated_rows = 0 then
    raise exception 'Quiz attempt was not found or is already complete' using errcode = 'P0002';
  end if;
end;
$$;

revoke all on function public.get_quiz_access() from public, anon;
revoke all on function public.begin_quiz_attempt(integer, text, text) from public, anon;
revoke all on function public.complete_quiz_attempt(uuid, integer, integer, text) from public, anon;
grant execute on function public.get_quiz_access() to authenticated;
grant execute on function public.begin_quiz_attempt(integer, text, text) to authenticated;
grant execute on function public.complete_quiz_attempt(uuid, integer, integer, text) to authenticated;
