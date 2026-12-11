import fs from "fs";
import path from "path";

function loadEnvFile(filePath: string) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx <= 0) continue;
    const key = line.slice(0, eqIdx).trim();
    let value = line.slice(eqIdx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

async function main() {
  const cwd = process.cwd();
  loadEnvFile(path.join(cwd, ".env"));
  loadEnvFile(path.join(cwd, ".env.local"));

  // Dynamic import AFTER .env is loaded so Supabase initializes with real credentials.
  const { syncYouTubeChannel } = await import("../src/lib/youtubeService");
  const { readAutoSyncConfigFromDb, saveAutoSyncConfig } = await import("../src/lib/videoStore");

  const force = process.argv.includes("--force");
  const config = await readAutoSyncConfigFromDb();
  const now = Date.now();

  if (!force && !config.enabled) {
    console.log(`[${new Date(now).toISOString()}] Auto-sync is paused in settings; skipping.`);
    return;
  }

  const nextRunMs = config.nextRunAt ? Date.parse(config.nextRunAt) : 0;
  if (!force && Number.isFinite(nextRunMs) && nextRunMs > now) {
    const minsLeft = Math.ceil((nextRunMs - now) / 60_000);
    console.log(`[${new Date(now).toISOString()}] Next auto-sync not due yet (~${minsLeft}m left); skipping.`);
    return;
  }

  console.log(`[${new Date().toISOString()}] Starting scheduled YouTube latest-uploads sync...`);

  const result = await syncYouTubeChannel({
    maxPages: config.syncScope === "full" ? 5 : 2,
    includeAllHistorical: true,
    skipFileWrite: true,
  });

  const endNow = new Date();
  const intervalMs = Math.max(5, config.intervalMinutes || 60) * 60_000;
  const nextRun = new Date(endNow.getTime() + intervalMs).toISOString();

  await saveAutoSyncConfig({
    ...config,
    lastRunAt: endNow.toISOString(),
    nextRunAt: nextRun,
    lastRunStatus: result.success ? "success" : "error",
    lastRunMessage: result.message,
    history: [
      {
        executedAt: endNow.toISOString(),
        newVideos: result.newVideosCount || 0,
        updatedVideos: result.updatedVideosCount || 0,
        status: (result.success ? "success" : "error") as "success" | "error",
      },
      ...(config.history || []).slice(0, 9),
    ],
  });

  console.log(
    `[${endNow.toISOString()}] Sync complete: +${result.newVideosCount} new, ${result.updatedVideosCount} existing checked, ${result.stats.totalFound} total stored.`
  );
}

main().catch((err) => {
  console.error(
    `[${new Date().toISOString()}] Scheduled YouTube sync failed:`,
    err instanceof Error ? err.message : err
  );
  process.exit(1);
});
