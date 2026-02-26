create table if not exists role_audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id BIGINT NOT NULL,
  old_roles TEXT[],
  new_roles TEXT[],
  changed_by BIGINT NOT NULL,
  changed_at TIMESTAMP DEFAULT now()
);
