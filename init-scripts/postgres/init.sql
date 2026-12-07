-- Criação de tipos
CREATE TYPE "Status" AS ENUM ('pending', 'active', 'blocked');
CREATE TYPE "AuthenticationType" AS ENUM ('google', 'local');
CREATE TYPE "Role" AS ENUM ('admin', 'user');
CREATE TYPE "AuditActionType" AS ENUM ('ADMIN_ADD', 'ADMIN_UPDATE', 'ADMIN_DELETE', 'ADMIN_LOGIN', 'ADMIN_LOGOUT', 'SYSTEM_CHANGE');
CREATE TYPE "inviteStatus" AS ENUM ('pending', 'active', 'blocked');

-- Tabela User
CREATE TABLE IF NOT EXISTS "User" (
    "id"                 VARCHAR(30)          NOT NULL,
    "name"               VARCHAR(50)          NOT NULL,
    "email"              VARCHAR(50)          NOT NULL,
    "password"           VARCHAR(100),
    "role"               "Role"               NOT NULL DEFAULT 'user',
    "createdAt"          TIMESTAMP(3)         NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "sub"                VARCHAR(50),
    "authenticationType" "AuthenticationType" NOT NULL DEFAULT 'local',
    "status"             "Status"             NOT NULL DEFAULT 'pending',
    "isEmailVerified"    BOOLEAN              NOT NULL DEFAULT false,
    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- Tabela Comment
CREATE TABLE IF NOT EXISTS "Comment" (
    "id"           VARCHAR(30)  NOT NULL,
    "post"         TEXT         NOT NULL,
    "userName"     TEXT         NOT NULL,
    "userId"       TEXT         NOT NULL,
    "articleSlug"  TEXT         NOT NULL,
    "creationDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Comment_pkey" PRIMARY KEY ("id")
);

-- Tabela Like
CREATE TABLE IF NOT EXISTS "Like" (
    "id"          VARCHAR(30)  NOT NULL,
    "articleSlug" TEXT         NOT NULL,
    "userId"      TEXT         NOT NULL,
    "dateCreated" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Like_pkey" PRIMARY KEY ("id")
);

-- Tabela Audit
CREATE TABLE IF NOT EXISTS "Audit" (
    "id"          VARCHAR(30)      NOT NULL,
    "action"      "AuditActionType" NOT NULL,
    "actorId"     TEXT             NOT NULL,
    "actorName"   TEXT             NOT NULL,
    "actorRole"   TEXT             NOT NULL,
    "description" TEXT             NOT NULL,
    "createdAt"   TIMESTAMP(3)     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Audit_pkey" PRIMARY KEY ("id")
);

-- Tabela Invite
CREATE TABLE IF NOT EXISTS "Invite" (
    "id"         VARCHAR(30)   NOT NULL,
    "email"      TEXT          NOT NULL,
    "senderId"   TEXT          NOT NULL,
    "senderName" TEXT          NOT NULL,
    "senderEmail" TEXT         NOT NULL,
    "sentAt"     TIMESTAMP(3)  NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "acceptedAt" TIMESTAMP(3),
    "status"     "inviteStatus" NOT NULL DEFAULT 'pending',
    "createdAt"  TIMESTAMP(3)  NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt"  TIMESTAMP(3)  NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Invite_pkey" PRIMARY KEY ("id")
);

-- Índices
CREATE UNIQUE INDEX IF NOT EXISTS "User_name_key"  ON "User" ("name");
CREATE UNIQUE INDEX IF NOT EXISTS "User_email_key" ON "User" ("email");
CREATE UNIQUE INDEX IF NOT EXISTS "User_sub_key"   ON "User" ("sub");

CREATE INDEX IF NOT EXISTS "User_name_idx"  ON "User" ("name");
CREATE INDEX IF NOT EXISTS "User_email_idx" ON "User" ("email");
CREATE INDEX IF NOT EXISTS "User_sub_idx"   ON "User" ("sub");

CREATE INDEX IF NOT EXISTS "Comment_articleSlug_idx" ON "Comment" ("articleSlug");
CREATE INDEX IF NOT EXISTS "Like_articleSlug_idx"    ON "Like" ("articleSlug");

-- Insert de dados iniciais
INSERT INTO "User" ("id", "name", "email", "password", "role", "authenticationType", "status", "isEmailVerified")
VALUES
    ('cmx7lzgvh000008ju1rm52p46', 'admin', 'admin@example.com', -- password: Admin@123
     '$argon2id$v=19$m=512,t=4,p=2$Z3VpNGhxdWlzdm8wMDAwMA$gmm5AdQhA/F2cM0Os9VUyA', 'admin', 'local', 'active', true),
    ('cmx7lzgvh000008ju1rm52p47', 'user', 'user@example.com', -- password: User@123
     '$argon2id$v=19$m=512,t=4,p=2$b3kxbWtsZjloeGwwMDAwMA$CRl5L9l3KeY3+P04uLW6qA', 'user', 'local', 'active', true)
ON CONFLICT DO NOTHING;