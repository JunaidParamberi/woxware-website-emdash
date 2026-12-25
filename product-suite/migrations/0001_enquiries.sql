create table enquiries (
  id integer primary key autoincrement,
  created_at text not null default (datetime('now')),
  name text not null,
  email text not null,
  company text not null default '',
  team_size text not null default '',
  job text not null
);
