-- CreateTable
CREATE TABLE "crazyhair"."opening_hours" (
    "weekday" SMALLINT NOT NULL,
    "open1" VARCHAR(5),
    "close1" VARCHAR(5),
    "open2" VARCHAR(5),
    "close2" VARCHAR(5),
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "opening_hours_pkey" PRIMARY KEY ("weekday")
);

-- CreateTable
CREATE TABLE "crazyhair"."opening_exception" (
    "id" SERIAL NOT NULL,
    "start_date" DATE NOT NULL,
    "end_date" DATE NOT NULL,
    "label" VARCHAR(60) NOT NULL DEFAULT '',
    "open1" VARCHAR(5),
    "close1" VARCHAR(5),
    "open2" VARCHAR(5),
    "close2" VARCHAR(5),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "opening_exception_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "opening_exception_end_date_idx" ON "crazyhair"."opening_exception"("end_date");
