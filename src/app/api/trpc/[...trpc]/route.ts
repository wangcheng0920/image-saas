import { initTRPC } from "@trpc/server";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { NextRequest } from "next/server";
import { testRouter ,createTRPCContent} from "@/utils/trpc";
import { auth } from "@/auth";

const handler = (request: NextRequest) => {
  return fetchRequestHandler({
    endpoint: "/api/trpc",
    req: request,
    router: testRouter,
    createContext:createTRPCContent
  });
};

export { handler as GET, handler as POST };
