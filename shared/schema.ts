import { pgTable, text, serial, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const topics = pgTable("topics", {
  id: serial("id").primaryKey(),
  day: integer("day").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  content: text("content").notNull(),
  completed: boolean("completed").default(false).notNull(),
});

export const insertTopicSchema = createInsertSchema(topics).omit({ id: true });

export type Topic = typeof topics.$inferSelect;
export type InsertTopic = z.infer<typeof insertTopicSchema>;

export type UpdateTopicProgressRequest = {
  completed: boolean;
};

export type TopicResponse = Topic;
export type TopicsListResponse = Topic[];
