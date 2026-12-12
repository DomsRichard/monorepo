-- AlterTable
ALTER TABLE "crazyhair"."contact_message" ADD COLUMN     "handled_at" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "crazyhair"."admin_user" (
    "id" SERIAL NOT NULL,
    "username" VARCHAR(50) NOT NULL,
    "password_hash" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "last_login_at" TIMESTAMP(3),

    CONSTRAINT "admin_user_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "admin_user_username_key" ON "crazyhair"."admin_user"("username");

-- CreateIndex
CREATE INDEX "contact_message_created_at_idx" ON "crazyhair"."contact_message"("created_at" DESC);
