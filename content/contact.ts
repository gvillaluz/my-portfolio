import { testContent } from "./build";

// Set only after Kian confirms the public inquiry address.
const verifiedEmail: string | undefined = undefined;

export const email =
  testContent === "full"
    ? "inquiries@example.com"
    : testContent === "partial"
      ? undefined
      : verifiedEmail;
