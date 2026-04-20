import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";
import type { User, Ping } from "./types";

const DATA_DIR = join(process.cwd(), ".data");
const USERS_FILE = join(DATA_DIR, "users.json");
const PINGS_FILE = join(DATA_DIR, "pings.json");

const ensureDir = () => {
  if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });
};

// Generics allows to pass in the type (T), it can be used for any type of data we want to store
const readJSON = <T>(file: string): Record<string, T> => {
  ensureDir();
  if (!existsSync(file)) return {};
  try {
    return JSON.parse(readFileSync(file, "utf-8"));
  } catch {
    return {};
  }
};

const writeJSON = <T>(file: string, data: Record<string, T>) => {
  ensureDir();
  writeFileSync(file, JSON.stringify(data, null, 2));
};

export const db = {
  // The users object has methods to find a user by email, find a user by id, and create a new user. It uses the readJSON and writeJSON functions to read and write data to the users.json file.
  users: {
    findByEmail: (email: string): User | undefined => {
      const all = readJSON<User>(USERS_FILE);
      return Object.values(all).find(
        (u) => u.email.toLowerCase() === email.toLowerCase(),
      );
    },
    findById: (id: string): User | undefined => readJSON<User>(USERS_FILE)[id],
    create: (user: User): User => {
      const all = readJSON<User>(USERS_FILE);
      all[user.id] = user;
      writeJSON(USERS_FILE, all);
      return user;
    },
  },

  // The pings object has methods to find pings by user id, find a ping by id, and create a new ping. It uses the readJSON and writeJSON functions to read and write data to the pings.json file.
  pings: {
    findByUser: (userId: string): Ping[] =>
      Object.values(readJSON<Ping>(PINGS_FILE))
        .filter((p) => p.userId === userId)
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        ),

    findById: (id: string): Ping | undefined => readJSON<Ping>(PINGS_FILE)[id],

    create: (ping: Ping): Ping => {
      const all = readJSON<Ping>(PINGS_FILE);
      all[ping.id] = ping;
      writeJSON(PINGS_FILE, all);
      return ping;
    },
  },
};
