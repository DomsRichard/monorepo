-- CreateTable
CREATE TABLE "crazyhair"."service_photo" (
    "id" SERIAL NOT NULL,
    "service" VARCHAR(20) NOT NULL,
    "kind" VARCHAR(10) NOT NULL DEFAULT 'work',
    "caption" VARCHAR(120) NOT NULL DEFAULT '',
    "position" INTEGER NOT NULL DEFAULT 0,
    "is_cover" BOOLEAN NOT NULL DEFAULT false,
    "mime" VARCHAR(20) NOT NULL,
    "width" INTEGER NOT NULL,
    "height" INTEGER NOT NULL,
    "data" BYTEA NOT NULL,
    "thumb" BYTEA NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "service_photo_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "service_photo_service_position_idx" ON "crazyhair"."service_photo"("service", "position");
