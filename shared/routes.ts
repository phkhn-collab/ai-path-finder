import { z } from 'zod';
import { topics } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  topics: {
    list: {
      method: 'GET' as const,
      path: '/api/topics' as const,
      responses: {
        200: z.array(z.custom<typeof topics.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/topics/:id' as const,
      responses: {
        200: z.custom<typeof topics.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    toggleProgress: {
      method: 'PATCH' as const,
      path: '/api/topics/:id/toggle' as const,
      input: z.object({
        completed: z.boolean(),
      }),
      responses: {
        200: z.custom<typeof topics.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
