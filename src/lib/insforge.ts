import { createClient } from "@insforge/sdk";

const ENV = import.meta.env as Record<string, string | undefined>;

export const insforge = createClient({
  baseUrl: ENV["VITE_INSFORGE_URL"]!,
  anonKey: ENV["VITE_INSFORGE_ANON_KEY"]!,
});
