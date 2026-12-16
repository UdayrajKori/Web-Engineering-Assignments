import { createHash, randomBytes } from "node:crypto";

// Generate a PKCE verifier and challenge.
export function createPkcePair() {
  const verifier = randomBytes(32).toString("base64url");

  const challenge = createHash("sha256").update(verifier).digest("base64url");

  return { verifier, challenge };
}

// Generate a random state value for CSRF protection.
export const createState = () => randomBytes(16).toString("base64url");
