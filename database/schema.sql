-- =====================================================================
-- Omnes Viae - schema do banco (PostgreSQL / Supabase)
-- Rodar no SQL Editor do Supabase ANTES do seed.sql.
-- Os ids são texto ("ag-01", "mod-01") para manter as URLs do site
-- (modelo.html?id=mod-03, catalogo.html?agencia=ag-02) e a lista salva
-- no localStorage funcionando sem mudanças.
-- =====================================================================

-- ---------- TABELAS ----------

create table agencia (
  id                      text primary key check (id ~ '^ag-[0-9]{2}$'),
  nome                    text not null unique,
  cidades                 text not null,            -- ex.: 'Milão / São Paulo'
  especialidades_destaque text not null,            -- ex.: 'Editorial & Alta-Costura'
  descricao               text not null,
  ordem                   int  not null default 0   -- número exibido no card (01, 02...)
);

create table especialidade (
  id   bigint generated always as identity primary key,
  nome text not null unique
);

create table talento (
  id               text primary key check (id ~ '^mod-[0-9]{2}$'),
  agencia_id       text not null references agencia(id),
  nome             text not null,
  altura_cm        smallint not null check (altura_cm between 140 and 220), -- site mostra "1,79 m"
  cidade           text not null,
  foto_url         text,                            -- caminho em public/ (ex.: assets/imagens/clara-valente.jpg)
  placeholder_nota text,                            -- legenda do quadro quando a foto não existe
  bio              text,
  ativo            boolean not null default true,
  ordem            int     not null default 0
);
create index talento_agencia_idx on talento(agencia_id);

create table talento_especialidade (
  talento_id       text   not null references talento(id) on delete cascade,
  especialidade_id bigint not null references especialidade(id) on delete cascade,
  primary key (talento_id, especialidade_id)
);
create index talento_especialidade_esp_idx on talento_especialidade(especialidade_id);

create table orcamento (
  id        uuid primary key default gen_random_uuid(),
  nome      text not null check (char_length(nome) between 3 and 120),
  email     text not null check (email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 254),
  telefone  text check (telefone is null or char_length(telefone) <= 15),  -- "(11) 91234-5678"
  projeto   text check (projeto  is null or char_length(projeto)  <= 200), -- "Empresa ou projeto"
  mensagem  text check (mensagem is null or char_length(mensagem) <= 3000),
  criado_em timestamptz not null default now()
);

-- Um orçamento tem 1 ou mais talentos (o formulário exige ao menos um;
-- essa regra é validada no JS, pois o Postgres não impõe "mínimo 1" em N:N).
create table orcamento_talento (
  orcamento_id uuid not null references orcamento(id) on delete cascade,
  talento_id   text not null references talento(id),
  primary key (orcamento_id, talento_id)
);

create table special_thanks (
  id             bigint generated always as identity primary key,
  imagem_url     text not null,
  alt            text,
  texto          text not null,
  rotacao        numeric not null default 0,         -- graus no desktop (--rot)
  rotacao_mobile numeric not null default 0,         -- graus no celular (--rot-mobile)
  lado           text not null default 'esquerda' check (lado in ('esquerda','direita')), -- lado da FOTO
  ordem          int  not null default 0
);

-- ---------- SEGURANÇA (Row Level Security) ----------

alter table agencia               enable row level security;
alter table especialidade         enable row level security;
alter table talento               enable row level security;
alter table talento_especialidade enable row level security;
alter table special_thanks        enable row level security;
alter table orcamento             enable row level security;
alter table orcamento_talento     enable row level security;

-- visitantes só LEEM o conteúdo público
create policy "leitura publica" on agencia               for select using (true);
create policy "leitura publica" on especialidade         for select using (true);
create policy "leitura publica" on talento               for select using (ativo = true);
create policy "leitura publica" on talento_especialidade for select using (true);
create policy "leitura publica" on special_thanks        for select using (true);

-- visitantes só ENVIAM orçamentos (não leem, não alteram, não apagam)
create policy "enviar orcamento"         on orcamento         for insert to anon with check (true);
create policy "enviar orcamento talento" on orcamento_talento for insert to anon with check (true);