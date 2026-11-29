import { prisma } from "@/lib/prisma"
import { createTRPCRouter, protectedProcedure } from "@/trpc/init"

export const workflowsRouter = createTRPCRouter({
  create: protectedProcedure.mutation(({ ctx }) => {
    return prisma.workflow.create({
      data: {
        name: "TODO",
        userId: ctx.auth.user.id,
      },
    });
  }),
});