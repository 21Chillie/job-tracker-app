import { toNextJsHandler } from "better-auth/next-js";

import { auth } from "@/lib/auth";

// TODO: refactor later, add rate limit and bot prevention
export const { POST, GET } = toNextJsHandler(auth);
