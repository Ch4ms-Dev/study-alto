import {
  sqliteTable,
  text,
  integer,
  uniqueIndex,
  index,
} from "drizzle-orm/sqlite-core";
export const plans = sqliteTable("plans", {
  id: text("id").primaryKey(),
  revision: integer("revision").notNull(),
  data: text("data").notNull(),
});
export const accounts = sqliteTable("accounts", {
  id: text("id").primaryKey(),
  username: text("username").notNull().unique(),
  salt: text("salt").notNull(),
  verifier: text("verifier").notNull(),
});
export const sessions = sqliteTable(
  "sessions",
  {
    digest: text("digest").primaryKey(),
    account: text("account").notNull(),
    binding: text("binding").notNull(),
    expires: integer("expires").notNull(),
  },
  (t) => [index("expires").on(t.expires), index("by_account").on(t.account)],
);
export const limits = sqliteTable(
  "limits",
  {
    key: text("key").primaryKey(),
    count: integer("count").notNull(),
    expires: integer("expires").notNull(),
  },
  (t) => [index("reset_time").on(t.expires)],
);
export const members = sqliteTable(
  "members",
  {
    account: text("account").primaryKey(),
    room: text("room").notNull(),
    alias: text("alias").notNull(),
    host: integer("host").notNull(),
  },
  (t) => [uniqueIndex("room_alias").on(t.room, t.alias)],
);

export const recovery = sqliteTable("recovery", {
  account: text("account").primaryKey(),
  digest: text("digest").notNull(),
});
