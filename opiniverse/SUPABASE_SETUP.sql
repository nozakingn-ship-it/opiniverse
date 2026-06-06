-- Run this in your Supabase SQL editor

-- Profiles table
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  username text unique not null,
  user_type text check (user_type in ('Nova','Anchor','Bridge','Drifter')),
  creed_level int default 1,
  creed_entries text[] default '{}',
  planet_ids text[] default '{}',
  clash_count int default 0,
  created_at timestamptz default now()
);

-- Planets table
create table planets (
  id text primary key,
  name text not null,
  category text not null,
  color text not null,
  description text,
  core_creed text[],
  member_count int default 0,
  clash_count int default 0,
  stability int default 100,
  position_x float,
  position_y float,
  created_at timestamptz default now()
);

-- Posts table
create table posts (
  id uuid default gen_random_uuid() primary key,
  planet_id text references planets(id) on delete cascade,
  user_id uuid references profiles(id) on delete cascade,
  content text not null,
  user_type text,
  username text,
  agree_count int default 0,
  disagree_count int default 0,
  created_at timestamptz default now()
);

-- Clash events table
create table clash_events (
  id uuid default gen_random_uuid() primary key,
  planet_a text references planets(id),
  planet_b text references planets(id),
  description text,
  status text check (status in ('active','resolved','merged')) default 'active',
  created_at timestamptz default now(),
  resolved_at timestamptz
);

-- Planet memberships
create table memberships (
  user_id uuid references profiles(id) on delete cascade,
  planet_id text references planets(id) on delete cascade,
  joined_at timestamptz default now(),
  primary key (user_id, planet_id)
);

-- Row Level Security
alter table profiles enable row level security;
alter table posts enable row level security;
alter table memberships enable row level security;

-- Policies
create policy "Public profiles are viewable by everyone" on profiles for select using (true);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);
create policy "Posts are viewable by everyone" on posts for select using (true);
create policy "Authenticated users can post" on posts for insert with check (auth.uid() = user_id);
create policy "Users can delete own posts" on posts for delete using (auth.uid() = user_id);

-- Seed initial planets
insert into planets (id, name, category, color, description, core_creed, member_count, clash_count, stability, position_x, position_y) values
('utilitarian-core', 'Utilitarian Core', 'Ethics & Morality', '#7F77DD', 'The greatest good for the greatest number.', array['The right action maximizes well-being for all.','Rules exist to serve outcomes, not the reverse.','Every life counts equally in the moral calculus.'], 4821, 7, 84, 0.26, 0.36),
('duty-virtue', 'Duty & Virtue', 'Ethics & Morality', '#7F77DD', 'Moral rules exist independent of consequences.', array['Duty is not conditional on outcomes.','A good will is the only unconditional good.','Treat people as ends, never merely as means.'], 2103, 3, 91, 0.52, 0.22),
('libertarian-space', 'Libertarian Space', 'Politics & Society', '#1D9E75', 'Maximize individual freedom.', array['Self-ownership is the foundation of all rights.','Voluntary exchange is the basis of society.','Coercion is never justified by good intentions.'], 3340, 5, 78, 0.17, 0.63),
('existential-front', 'Existential Front', 'Life Philosophy', '#D85A30', 'You define your own meaning.', array['You are condemned to be free.','Bad faith is the only true moral failure.','Meaning is made, never found.'], 3901, 9, 61, 0.68, 0.55),
('stoic-order', 'Stoic Order', 'Life Philosophy', '#D85A30', 'Focus only on what you can control.', array['Tranquility comes from accepting what you cannot change.','Virtue is sufficient for a good life.','The obstacle is the way.'], 987, 2, 95, 0.82, 0.30),
('synthesis-node', 'Synthesis Node', 'Merged Planet', '#D4537E', 'Born from a clash between Utilitarian Core and Duty & Virtue.', array['Consequences matter — so do the principles behind them.','Ethics lives in the tension, not the resolution.','Hold both and act anyway.'], 290, 0, 100, 0.55, 0.44);
