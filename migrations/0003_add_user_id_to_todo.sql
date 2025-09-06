-- Migration number: 0003 	 2025-09-06T02:21:11.413Z
-- Add user_id column to Todo and create unique index

-- Add the column (nullable first to avoid failing on existing rows)
ALTER TABLE "Todo" ADD COLUMN "user_id" TEXT;

-- Create a unique index enforcing one todo per user
CREATE UNIQUE INDEX IF NOT EXISTS "Todo_user_id_key" ON "Todo"("user_id");

-- Note: If you already have data and want to backfill user_id, do it here.
-- After backfilling, you can make the column NOT NULL if desired:
-- ALTER TABLE "Todo" ALTER COLUMN "user_id" SET NOT NULL;
