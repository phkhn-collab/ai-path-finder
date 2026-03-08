import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { Topic, UpdateTopicProgressRequest } from "@shared/schema";
import { z } from "zod";

function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

export function useTopics() {
  return useQuery({
    queryKey: [api.topics.list.path],
    queryFn: async () => {
      const res = await fetch(api.topics.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch topics");
      const data = await res.json();
      return parseWithLogging(api.topics.list.responses[200], data, "topics.list");
    },
  });
}

export function useTopic(id: number | null) {
  return useQuery({
    queryKey: [api.topics.get.path, id],
    queryFn: async () => {
      if (id === null) return null;
      const url = buildUrl(api.topics.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch topic");
      const data = await res.json();
      return parseWithLogging(api.topics.get.responses[200], data, "topics.get");
    },
    enabled: id !== null,
  });
}

export function useToggleTopicProgress() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, completed }: { id: number } & UpdateTopicProgressRequest) => {
      const validated = api.topics.toggleProgress.input.parse({ completed });
      const url = buildUrl(api.topics.toggleProgress.path, { id });
      
      const res = await fetch(url, {
        method: api.topics.toggleProgress.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 404) throw new Error("Topic not found");
        throw new Error("Failed to update topic progress");
      }
      
      const data = await res.json();
      return parseWithLogging(api.topics.toggleProgress.responses[200], data, "topics.toggle");
    },
    onMutate: async ({ id, completed }) => {
      await queryClient.cancelQueries({ queryKey: [api.topics.list.path] });
      await queryClient.cancelQueries({ queryKey: [api.topics.get.path, id] });

      const previousTopics = queryClient.getQueryData<Topic[]>([api.topics.list.path]);
      const previousTopic = queryClient.getQueryData<Topic>([api.topics.get.path, id]);

      if (previousTopics) {
        queryClient.setQueryData<Topic[]>([api.topics.list.path], (old) => {
          return old?.map(t => t.id === id ? { ...t, completed } : t) ?? [];
        });
      }

      if (previousTopic) {
        queryClient.setQueryData<Topic>([api.topics.get.path, id], {
          ...previousTopic,
          completed
        });
      }

      return { previousTopics, previousTopic };
    },
    onError: (err, variables, context) => {
      if (context?.previousTopics) {
        queryClient.setQueryData([api.topics.list.path], context.previousTopics);
      }
      if (context?.previousTopic) {
        queryClient.setQueryData([api.topics.get.path, variables.id], context.previousTopic);
      }
    },
    onSettled: (data, error, variables) => {
      queryClient.invalidateQueries({ queryKey: [api.topics.list.path] });
      queryClient.invalidateQueries({ queryKey: [api.topics.get.path, variables.id] });
    },
  });
}
