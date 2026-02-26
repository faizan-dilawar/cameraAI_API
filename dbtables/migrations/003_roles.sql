create table if not exists roles (
   id                bigserial primary key,
  key               varchar(50) unique not null, -- super_admin, branch_admin, manager, hr, viewer
  name              varchar(80) not null

);
