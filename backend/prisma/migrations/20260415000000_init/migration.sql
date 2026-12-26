-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "Attendance_notifications" (
    "id" SERIAL NOT NULL,
    "id_signup_player" VARCHAR(40) NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT false,
    "confirmed" BOOLEAN NOT NULL DEFAULT false,
    "cancel" BOOLEAN NOT NULL DEFAULT false,
    "update_on" TIMESTAMP(0),
    "create_at" TIMESTAMP(0) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Attendance_notifications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Roles" (
    "id" INTEGER NOT NULL,
    "name" VARCHAR(18) NOT NULL,
    "permissions" JSONB NOT NULL,

    CONSTRAINT "Roles_pkey" PRIMARY KEY ("name")
);

-- CreateTable
CREATE TABLE "Servers" (
    "name" VARCHAR(10) NOT NULL,

    CONSTRAINT "Servers_pkey" PRIMARY KEY ("name")
);

-- CreateTable
CREATE TABLE "Signup_players" (
    "id" VARCHAR(40) NOT NULL,
    "nick" VARCHAR(10) NOT NULL,
    "ctr" VARCHAR(4) NOT NULL,
    "attendance" BOOLEAN NOT NULL DEFAULT false,
    "isTeam" BOOLEAN NOT NULL DEFAULT false,
    "update_on" TIMESTAMP(0),
    "create_at" TIMESTAMP(0) DEFAULT CURRENT_TIMESTAMP,
    "id_signIn" VARCHAR(40) NOT NULL,

    CONSTRAINT "Signup_players_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Team_players" (
    "id" VARCHAR(40) NOT NULL,
    "leader" BOOLEAN NOT NULL DEFAULT false,
    "id_signup_player" VARCHAR(40) NOT NULL,
    "id_team" VARCHAR(40) NOT NULL,

    CONSTRAINT "Team_players_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Team" (
    "id" VARCHAR(40) NOT NULL,
    "name_tactic" VARCHAR(10) NOT NULL,
    "server" VARCHAR(10) NOT NULL,

    CONSTRAINT "Team_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Signup_users" (
    "id" VARCHAR(40) NOT NULL,
    "email" VARCHAR(30) NOT NULL,
    "password" VARCHAR(90) NOT NULL,
    "name" VARCHAR(10) NOT NULL,
    "country" VARCHAR(15) NOT NULL,
    "phone" VARCHAR(30) NOT NULL,
    "update_on" TIMESTAMP(0),
    "create_at" TIMESTAMP(0) DEFAULT CURRENT_TIMESTAMP,
    "user_role" VARCHAR(18) NOT NULL,
    "role_permissions" JSONB NOT NULL,
    "status" BOOLEAN NOT NULL DEFAULT false,
    "token" VARCHAR(200) NOT NULL,
    "server" VARCHAR(15) NOT NULL,

    CONSTRAINT "Signup_users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Tactic" (
    "name" VARCHAR(10) NOT NULL,

    CONSTRAINT "Tactic_pkey" PRIMARY KEY ("name")
);

-- CreateIndex
CREATE UNIQUE INDEX "Attendance_notifications_id_key" ON "Attendance_notifications"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Roles_id_key" ON "Roles"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Servers_name_key" ON "Servers"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Signup_players_id_key" ON "Signup_players"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Signup_players_nick_key" ON "Signup_players"("nick");

-- CreateIndex
CREATE UNIQUE INDEX "Team_players_id_key" ON "Team_players"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Team_id_key" ON "Team"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Signup_users_id_key" ON "Signup_users"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Signup_users_email_key" ON "Signup_users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Tactic_name_key" ON "Tactic"("name");

-- AddForeignKey
ALTER TABLE "Attendance_notifications" ADD CONSTRAINT "Attendance_notifications_id_signup_player_fkey" FOREIGN KEY ("id_signup_player") REFERENCES "Signup_players"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Signup_players" ADD CONSTRAINT "Signup_players_id_signIn_fkey" FOREIGN KEY ("id_signIn") REFERENCES "Signup_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Team_players" ADD CONSTRAINT "Team_players_id_signup_player_fkey" FOREIGN KEY ("id_signup_player") REFERENCES "Signup_players"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Team_players" ADD CONSTRAINT "Team_players_id_team_fkey" FOREIGN KEY ("id_team") REFERENCES "Team"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Team" ADD CONSTRAINT "Team_name_tactic_fkey" FOREIGN KEY ("name_tactic") REFERENCES "Tactic"("name") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Team" ADD CONSTRAINT "Team_server_fkey" FOREIGN KEY ("server") REFERENCES "Servers"("name") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Signup_users" ADD CONSTRAINT "Signup_users_server_fkey" FOREIGN KEY ("server") REFERENCES "Servers"("name") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Signup_users" ADD CONSTRAINT "Signup_users_user_role_fkey" FOREIGN KEY ("user_role") REFERENCES "Roles"("name") ON DELETE RESTRICT ON UPDATE CASCADE;

