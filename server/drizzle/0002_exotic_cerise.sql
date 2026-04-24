ALTER TYPE "public"."flight_status" ADD VALUE 'flying' BEFORE 'delayed';--> statement-breakpoint
ALTER TYPE "public"."flight_status" ADD VALUE 'awaiting_arrival' BEFORE 'delayed';--> statement-breakpoint
ALTER TYPE "public"."flight_status" ADD VALUE 'arrived' BEFORE 'delayed';--> statement-breakpoint
ALTER TABLE "trips" RENAME TO "routes";--> statement-breakpoint
ALTER TABLE "routes" RENAME COLUMN "origin" TO "from";--> statement-breakpoint
ALTER TABLE "routes" RENAME COLUMN "destination" TO "to";--> statement-breakpoint
ALTER TABLE "routes" DROP CONSTRAINT "trips_flight_number_unique";--> statement-breakpoint
ALTER TABLE "flights" DROP CONSTRAINT "flights_trip_id_trips_id_fk";
--> statement-breakpoint
ALTER TABLE "flights" ADD CONSTRAINT "flights_trip_id_routes_id_fk" FOREIGN KEY ("trip_id") REFERENCES "public"."routes"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "routes" ADD CONSTRAINT "routes_flight_number_unique" UNIQUE("flight_number");