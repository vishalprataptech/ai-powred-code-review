import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@/src/index"; // your drizzle instance
import { nextCookies } from "better-auth/next-js";
import * as schema from "@/src/db/schema";
export const auth = betterAuth({
   database: drizzleAdapter(db, {
        provider: "pg", // or "mysql", "sqlite"
        schema,
    }),
     socialProviders: { 
    github: { 
      clientId: process.env.GITHUB_CLIENT_ID as string, 
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string, 
    }, 
  }, 
   plugins: [nextCookies()] // make sure this is the last plugin in the array 
});