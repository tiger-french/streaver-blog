import "dotenv/config";
import { PrismaClient } from "@prisma/client";

type ApiUser = {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone?: string;
  website?: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
};

type ApiPost = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

const USERS_URL = "https://jsonplaceholder.typicode.com/users";
const POSTS_URL = "https://jsonplaceholder.typicode.com/posts";

const prisma = new PrismaClient();

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status}`);
  }
  return (await response.json()) as T;
}

async function main() {
  const [users, posts] = await Promise.all([
    fetchJson<ApiUser[]>(USERS_URL),
    fetchJson<ApiPost[]>(POSTS_URL),
  ]);

  await prisma.post.deleteMany();
  await prisma.address.deleteMany();
  await prisma.user.deleteMany();
  await prisma.company.deleteMany();

  const companyIdByName = new Map<string, number>();

  for (const user of users) {
    let companyId = companyIdByName.get(user.company.name);
    if (!companyId) {
      const company = await prisma.company.upsert({
        where: { name: user.company.name },
        update: {
          catchPhrase: user.company.catchPhrase,
          bs: user.company.bs,
        },
        create: {
          name: user.company.name,
          catchPhrase: user.company.catchPhrase,
          bs: user.company.bs,
        },
      });
      companyId = company.id;
      companyIdByName.set(user.company.name, companyId);
    }

    await prisma.user.create({
      data: {
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        phone: user.phone ?? null,
        website: user.website ?? null,
        companyId,
        address: {
          create: {
            street: user.address.street,
            suite: user.address.suite,
            city: user.address.city,
            zipcode: user.address.zipcode,
            lat: user.address.geo.lat,
            lng: user.address.geo.lng,
          },
        },
      },
    });
  }

  await prisma.post.createMany({
    data: posts.map((post) => ({
      id: post.id,
      userId: post.userId,
      title: post.title,
      body: post.body,
    })),
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
