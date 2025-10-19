import { auth } from "@/auth";
import { initTRPC, TRPCError } from "@trpc/server";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { NextRequest } from "next/server";

export async function createTRPCContent() {
  const session = await auth();

  console.log("session ---- ", session);

  if (!session?.user) {
    throw new TRPCError({
      code: "FORBIDDEN",
    });
  }

  return {
    session,
  };
}

const t = initTRPC.context<typeof createTRPCContent>().create();

const { router, procedure } = t;

const middleware = t.middleware(async ({ ctx, next }) => {
  const start = Date.now();
  const result = await next();

  console.log("-----> api time", Date.now() - start);

  return result;
});

const loggedProcedure = procedure.use(middleware);

export const testRouter = router({
  hello: loggedProcedure.query(async ({ ctx }) => {
    // console.log("ctx", ctx.session);
    // console.log("ctx", ctx);

    await new Promise((resolve) => {
      setTimeout(() => {
        resolve(null);
      }, 999);
    });
    return {
      hello: "world",
    };
  }),
});


export type TestRouter = typeof testRouter;
