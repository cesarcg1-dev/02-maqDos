import { createClient } from "@insforge/sdk";

const ENV = import.meta.env as Record<string, string | undefined>;

export const insforge = createClient({
  baseUrl: ENV["VITE_INSFORGE_URL"] ?? "https://8m64ptyg.us-east.insforge.app",
  anonKey: ENV["VITE_INSFORGE_ANON_KEY"] ?? "anon_d0493038ab2f8646862c2e841c19d49864f9de3e375b166aded9ac9e783fcae7",
});
