import { baseProcedure, createTRPCRouter, protectedProcedure } from '../init';
import { prisma } from '@/lib/prisma';

export const appRouter = createTRPCRouter({
  getWorkflows: protectedProcedure.query(({ ctx }) => {
    return prisma.workflow.findMany();
  }),
  createWorkflow: protectedProcedure.mutation(async () => {
    // Fetch the video
    await new Promise((resolve) => setTimeout(resolve, 5_000));

    // Transcribe the video
    await new Promise((resolve) => setTimeout(resolve, 5_000));

    // Send the transcription to OpenAI
    await new Promise((resolve) => setTimeout(resolve, 5_000));

    return prisma.workflow.create({
      data: {
        name: "test-workflow"
      },
    });
  }),
});

// export type definition of API
export type AppRouter = typeof appRouter;