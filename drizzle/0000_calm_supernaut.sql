CREATE TABLE "inquiries" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"message" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "profile" (
	"id" integer PRIMARY KEY DEFAULT 1 NOT NULL,
	"name" text NOT NULL,
	"title" text NOT NULL,
	"location" text NOT NULL,
	"tagline" text NOT NULL,
	"intro" text NOT NULL,
	"about" text NOT NULL,
	"email" text NOT NULL,
	"linkedin" text NOT NULL,
	"github" text NOT NULL,
	"hero_image" text NOT NULL,
	"avatar_image" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "projects" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"role" text NOT NULL,
	"year" text NOT NULL,
	"summary" text NOT NULL,
	"body" text NOT NULL,
	"url" text,
	"thumbnail" text NOT NULL,
	"color" text NOT NULL,
	"sort_order" integer NOT NULL,
	CONSTRAINT "projects_slug_unique" UNIQUE("slug")
);
