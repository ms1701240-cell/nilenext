import { db } from "@/lib/db";
import { cacheTag, cacheLife } from "next/cache";

export async function getposts(search: string = "", page: number = 1) {
  'use cache';
  cacheTag('posts');
  cacheLife('hours');

  const limit = 10;
  const skip = (page - 1) * limit;

  return db.post.findMany({
    where: search
      ? {
          title: {
            contains: search,
            mode: 'insensitive', // بحث غير حساس لحالة الحروف
          },
        }
      : undefined,
    orderBy: {
      createdAt: 'desc', // ترتيب تنازلي: الأحدث يظهر أولاً فوراً
    },
    take: limit,
    skip,
    include: {
      author: {
        select: { name: true, email: true },
      },
    },
  });
}

export async function getallposts() {
  'use cache';
  cacheTag('posts');
  cacheLife('hours');

  return db.post.findMany({
    orderBy: {
      createdAt: 'desc',
    },
    include: {
      author: {
        select: { name: true },
      },
    },
  });
}

export async function getpostbyslug(id: string) {
  'use cache';
  cacheTag('posts');
  cacheLife('hours');

  return db.post.findUnique({
    where: { id },
    include: {
      author: {
        select: { name: true, email: true },
      },
    },
  });
}
