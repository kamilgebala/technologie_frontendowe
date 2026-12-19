import type { MetadataRoute } from "next";
import { getPosts, getUsers } from "@/lib/api";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, users] = await Promise.all([getPosts(), getUsers()]);

  return [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/posts`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/about`, changeFrequency: "yearly", priority: 0.5 },
    ...posts.map((post) => ({
      url: `${SITE_URL}/posts/${post.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...users.map((user) => ({
      url: `${SITE_URL}/posts?author=${user.id}`,
      changeFrequency: "weekly" as const,
      priority: 0.4,
    })),
  ];
}
