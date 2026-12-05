-- Borracharia Silva Campos: esquema do banco (Supabase / Postgres)
create table clients (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null default auth.uid() references auth.users(id),
  name text not null,
  phone text,
  neighborhood text,
  vehicle text,
  plate text,
  created_at timestamptz default now()
);
create table products (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null default auth.uid() references auth.users(id),
  name text not null,
  category text default 'Outros',
  price numeric(10,2) not null default 0,
  stock integer,            -- null = não controla estoque
  min_stock integer default 0
);
create table sales (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null default auth.uid() references auth.users(id),
  client_id uuid not null references clients(id) on delete cascade,
  sale_date date not null default current_date,
  due_date date not null,
  total numeric(10,2) not null,
  paid boolean not null default false,
  paid_at date
);
create table sale_items (
  id uuid primary key default gen_random_uuid(),
  sale_id uuid not null references sales(id) on delete cascade,
  product_id uuid references products(id) on delete set null,
  name text not null,
  qty numeric(10,2) not null,
  price numeric(10,2) not null
);
create index on sales (owner, paid, due_date);

-- Cada usuário só enxerga os próprios dados
alter table clients enable row level security;
alter table products enable row level security;
alter table sales enable row level security;
alter table sale_items enable row level security;
create policy own_clients  on clients  for all using (owner = auth.uid()) with check (owner = auth.uid());
create policy own_products on products for all using (owner = auth.uid()) with check (owner = auth.uid());
create policy own_sales    on sales    for all using (owner = auth.uid()) with check (owner = auth.uid());
create policy own_items    on sale_items for all
  using (exists (select 1 from sales s where s.id = sale_id and s.owner = auth.uid()))
  with check (exists (select 1 from sales s where s.id = sale_id and s.owner = auth.uid()));
