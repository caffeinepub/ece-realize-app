import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Topic, UserStats } from "../backend.d";
import { useActor } from "./useActor";
import { useInternetIdentity } from "./useInternetIdentity";

export function useUserStats() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();

  return useQuery<UserStats>({
    queryKey: ["userStats"],
    queryFn: async () => {
      if (!actor || !identity) {
        return { quizzesTaken: [], averageScore: BigInt(0), badges: [] };
      }
      return actor.getUserStats(identity.getPrincipal());
    },
    enabled: !!actor && !isFetching && !!identity,
  });
}

export function useSubmitQuiz() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ topic, score }: { topic: Topic; score: number }) => {
      if (!actor) throw new Error("Not connected");
      await actor.submitQuiz(topic, BigInt(score));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["userStats"] });
    },
  });
}

export function useSolveDoubt() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (doubtText: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.solveDoubt(doubtText);
    },
  });
}
