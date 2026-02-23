

import {
    pgTable,
    serial,
    varchar,
    text,
    timestamp,
    boolean,
    integer,
    uniqueIndex,
    index,
    pgSchema,
    uuid,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";



export const neonAuth = pgSchema("neon_auth");

export const neonAuthUsers = neonAuth.table("user", {
    id: uuid("id").primaryKey(),
});



export const topics = pgTable(
    "topics",
    {
        id: serial("id").primaryKey(),

        name: varchar("name", { length: 100 }).notNull(),

        slug: varchar("slug", { length: 120 }).notNull(),

        description: text("description"),

        createdAt: timestamp("created_at", { withTimezone: true })
            .defaultNow()
            .notNull(),
    },
    (table) => {
        return {
            slugUnique: uniqueIndex("topics_slug_unique").on(table.slug),
        };
    }
);

/* =========================
   Phrasal Verbs
========================= */

export const phrasalVerbs = pgTable(
    "phrasal_verbs",
    {
        id: serial("id").primaryKey(),

        fullVerb: varchar("full_verb", { length: 150 }).notNull(),

        baseVerb: varchar("base_verb", { length: 100 }),

        particle: varchar("particle", { length: 50 }),

        videoUrl: varchar("videourl", { length: 500 }).notNull(),

        meaning: text("meaning").notNull(),

        example1: text("example_1").notNull(),

        example2: text("example_2"),

        formality: varchar("formality", { length: 50 }),

        separable: boolean("separable").default(false),

        topicId: integer("topic_id")
            .notNull()
            .references(() => topics.id, {
                onDelete: "cascade",
            }),

        createdAt: timestamp("created_at", { withTimezone: true })
            .defaultNow()
            .notNull(),
    },
    (table) => {
        return {
            fullVerbIndex: index("phrasal_verbs_full_verb_index").on(table.fullVerb),
            topicIndex: index("phrasal_verbs_topic_id_index").on(table.topicId),
        };
    }
);



export const savedVerbs = pgTable(
    "saved_verbs",
    {
        id: serial("id").primaryKey(),

        userId: uuid("user_id")
            .notNull()
            .references(() => neonAuthUsers.id, {
                onDelete: "cascade",
            }),

        phrasalVerbId: integer("phrasal_verb_id")
            .notNull()
            .references(() => phrasalVerbs.id, {
                onDelete: "cascade",
            }),

        savedAt: timestamp("saved_at", { withTimezone: true })
            .defaultNow()
            .notNull(),
    },
    (table) => ({
        uniqueSave: uniqueIndex("saved_verbs_unique_user_verb").on(
            table.userId,
            table.phrasalVerbId
        ),
        userIndex: index("saved_verbs_user_index").on(table.userId),
        verbIndex: index("saved_verbs_verb_index").on(table.phrasalVerbId),
    })
);


export const neonAuthUsersRelations = relations(
    neonAuthUsers,
    ({ many }) => ({
        savedVerbs: many(savedVerbs),
    })
);

export const topicsRelations = relations(topics, ({ many }) => ({
    phrasalVerbs: many(phrasalVerbs),
}));

export const phrasalVerbsRelations = relations(
    phrasalVerbs,
    ({ one, many }) => ({
        topic: one(topics, {
            fields: [phrasalVerbs.topicId],
            references: [topics.id],
        }),
        savedByUsers: many(savedVerbs),
    })
);

export const savedVerbsRelations = relations(
    savedVerbs,
    ({ one }) => ({
        user: one(neonAuthUsers, {
            fields: [savedVerbs.userId],
            references: [neonAuthUsers.id],
        }),
        phrasalVerb: one(phrasalVerbs, {
            fields: [savedVerbs.phrasalVerbId],
            references: [phrasalVerbs.id],
        }),
    })
);