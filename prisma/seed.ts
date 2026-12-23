import "dotenv/config";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../app/generated/prisma/client";

interface CsvParticipant {
  name: string;
  teamName: string;
  domain: string;
  email: string;
}

function parseCsvLine(line: string): string[] {
  const fields: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      fields.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  fields.push(current.trim());
  return fields;
}

function parseParticipantsCsv(filePath: string): CsvParticipant[] {
  const raw = fs.readFileSync(filePath, "utf8");
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    return [];
  }

  const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase());
  const nameIdx = headers.indexOf("name");
  const teamIdx =
    headers.indexOf("teamname") !== -1
      ? headers.indexOf("teamname")
      : headers.indexOf("team");
  const domainIdx = headers.indexOf("domain");
  const emailIdx = headers.indexOf("email");

  if (nameIdx === -1 || teamIdx === -1 || domainIdx === -1 || emailIdx === -1) {
    throw new Error(
      "CSV must include headers: name, teamName (or team), domain, email"
    );
  }

  const participants: CsvParticipant[] = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i]);
    const email = (cols[emailIdx] ?? "").toLowerCase().trim();
    if (!email) continue;

    participants.push({
      name: (cols[nameIdx] ?? "").trim(),
      teamName: (cols[teamIdx] ?? "").trim(),
      domain: (cols[domainIdx] ?? "").trim(),
      email,
    });
  }
  return participants;
}

function computeQrHash(normalizedEmail: string, secret: string): string {
  return crypto
    .createHmac("sha256", secret)
    .update(normalizedEmail)
    .digest("hex");
}

async function main() {
  const connectionString = process.env.DATABASE_URL;
  const qrSecret = process.env.QR_SECRET;
  const coordPassword = process.env.SEED_COORD_PASSWORD;
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;

  if (!connectionString) throw new Error("Missing DATABASE_URL");
  if (!qrSecret) throw new Error("Missing QR_SECRET");
  if (!coordPassword) throw new Error("Missing SEED_COORD_PASSWORD");
  if (!adminPassword) throw new Error("Missing SEED_ADMIN_PASSWORD");

  const adapter = new PrismaPg({ connectionString });
  const prisma = new PrismaClient({ adapter });

  try {
    // 1. Seed singleton Settings row with hashed staff passwords
    const [coordHash, adminHash] = await Promise.all([
      bcrypt.hash(coordPassword, 12),
      bcrypt.hash(adminPassword, 12),
    ]);

    await prisma.settings.upsert({
      where: { id: 1 },
      update: { coordHash, adminHash },
      create: {
        id: 1,
        currentDay: 1,
        currentMeal: "BREAKFAST",
        coordHash,
        adminHash,
      },
    });
    console.log("Upserted Settings (id: 1) with hashed staff passwords.");

    // 2. Seed participants from CSV if present
    const csvPath = path.resolve(
      process.cwd(),
      process.env.SEED_CSV_PATH || "prisma/participants.csv"
    );

    if (!fs.existsSync(csvPath)) {
      console.log(
        `No CSV found at ${csvPath}. Skipping participant import. (See prisma/participants.example.csv for format.)`
      );
      return;
    }

    const participants = parseParticipantsCsv(csvPath);
    console.log(`Found ${participants.length} participants in ${csvPath}.`);

    for (const p of participants) {
      const qrHash = computeQrHash(p.email, qrSecret);
      await prisma.participant.upsert({
        where: { email: p.email },
        update: {
          name: p.name,
          teamName: p.teamName,
          domain: p.domain,
          qrHash,
        },
        create: {
          name: p.name,
          teamName: p.teamName,
          domain: p.domain,
          email: p.email,
          qrHash,
        },
      });
    }

    console.log(`Successfully upserted ${participants.length} participants.`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
