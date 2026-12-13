-- CreateTable
CREATE TABLE "crazyhair"."app_flag" (
    "key" VARCHAR(50) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "app_flag_pkey" PRIMARY KEY ("key")
);
