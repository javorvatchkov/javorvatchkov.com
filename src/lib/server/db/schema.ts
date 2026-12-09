import { integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const profile = pgTable('profile', {
	id: integer('id').primaryKey().default(1),
	name: text('name').notNull(),
	title: text('title').notNull(),
	location: text('location').notNull(),
	tagline: text('tagline').notNull(),
	intro: text('intro').notNull(),
	about: text('about').notNull(),
	email: text('email').notNull(),
	linkedin: text('linkedin').notNull(),
	github: text('github').notNull(),
	heroImage: text('hero_image').notNull(),
	avatarImage: text('avatar_image').notNull()
});

export const projects = pgTable('projects', {
	id: serial('id').primaryKey(),
	slug: text('slug').notNull().unique(),
	title: text('title').notNull(),
	role: text('role').notNull(),
	year: text('year').notNull(),
	summary: text('summary').notNull(),
	body: text('body').notNull(),
	url: text('url'),
	thumbnail: text('thumbnail').notNull(),
	color: text('color').notNull(),
	sortOrder: integer('sort_order').notNull()
});

export const inquiries = pgTable('inquiries', {
	id: serial('id').primaryKey(),
	name: text('name').notNull(),
	email: text('email').notNull(),
	message: text('message').notNull(),
	createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
});
