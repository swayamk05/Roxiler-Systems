import bcrypt from "bcryptjs";
import { PrismaClient, Role } from "@prisma/client";
import 'dotenv/config';
const prisma = new PrismaClient();

const password = "Password@1";

const named = (name, email, address, role = Role.USER) => ({
  name,
  email,
  address,
  role,
  password
});

const userSeeds = [
  named("System Administrator Prime", "admin@storerating.com", "100 Enterprise Circle, Admin District, Metropolitan City", Role.ADMIN),
  named("Northern Avenue StoreOwner", "owner1@storerating.com", "200 Northern Avenue, Owner Quarter, Metropolitan City", Role.STORE_OWNER),
  named("Southern Market StoreOwner", "owner2@storerating.com", "210 Southern Market Road, Owner Quarter, Metropolitan City", Role.STORE_OWNER),
  named("Jonathan Walker Customer", "user1@storerating.com", "1 Orchard Lane, Springfield Heights, Metropolitan City"),
  named("Melissa Carter Customer", "user2@storerating.com", "2 Orchard Lane, Springfield Heights, Metropolitan City"),
  named("Patrick Nelson Customer", "user3@storerating.com", "3 Orchard Lane, Springfield Heights, Metropolitan City"),
  named("Vanessa Turner Customer", "user4@storerating.com", "4 Orchard Lane, Springfield Heights, Metropolitan City"),
  named("Christopher Hughes Buyer", "user5@storerating.com", "5 Orchard Lane, Springfield Heights, Metropolitan City"),
  named("Alexandra Bennett Buyer", "user6@storerating.com", "6 Orchard Lane, Springfield Heights, Metropolitan City"),
  named("Nicholas Harper Shopper", "user7@storerating.com", "7 Orchard Lane, Springfield Heights, Metropolitan City"),
  named("Charlotte Simmons Shopper", "user8@storerating.com", "8 Orchard Lane, Springfield Heights, Metropolitan City"),
  named("Benjamin Foster Patron", "user9@storerating.com", "9 Orchard Lane, Springfield Heights, Metropolitan City"),
  named("Samantha Reynolds Patron", "user10@storerating.com", "10 Orchard Lane, Springfield Heights, Metropolitan City")
];

const storeSeeds = [
  {
    name: "Northern Avenue Grocery",
    email: "store1@storerating.com",
    address: "501 Northern Avenue, Market Square, Metropolitan City",
    ownerEmail: "owner1@storerating.com"
  },
  {
    name: "Southern Market Essentials",
    email: "store2@storerating.com",
    address: "502 Southern Market Road, Market Square, Metropolitan City",
    ownerEmail: "owner2@storerating.com"
  },
  {
    name: "Eastern Plaza Retail Hub",
    email: "store3@storerating.com",
    address: "503 Eastern Plaza, Market Square, Metropolitan City",
    ownerEmail: null
  },
  {
    name: "Western Corner Super Shop",
    email: "store4@storerating.com",
    address: "504 Western Corner, Market Square, Metropolitan City",
    ownerEmail: null
  },
  {
    name: "Central Boulevard Mart",
    email: "store5@storerating.com",
    address: "505 Central Boulevard, Market Square, Metropolitan City",
    ownerEmail: null
  }
];

const ratingPairs = [
  ["user1@storerating.com", "store1@storerating.com", 5],
  ["user2@storerating.com", "store1@storerating.com", 4],
  ["user3@storerating.com", "store1@storerating.com", 3],
  ["user4@storerating.com", "store2@storerating.com", 4],
  ["user5@storerating.com", "store2@storerating.com", 5],
  ["user6@storerating.com", "store2@storerating.com", 2],
  ["user7@storerating.com", "store3@storerating.com", 4],
  ["user8@storerating.com", "store3@storerating.com", 5],
  ["user9@storerating.com", "store3@storerating.com", 3],
  ["user10@storerating.com", "store3@storerating.com", 4],
  ["user1@storerating.com", "store4@storerating.com", 2],
  ["user2@storerating.com", "store4@storerating.com", 4],
  ["user3@storerating.com", "store4@storerating.com", 5],
  ["user4@storerating.com", "store4@storerating.com", 3],
  ["user5@storerating.com", "store5@storerating.com", 5],
  ["user6@storerating.com", "store5@storerating.com", 4],
  ["user7@storerating.com", "store5@storerating.com", 3],
  ["user8@storerating.com", "store5@storerating.com", 5],
  ["user9@storerating.com", "store1@storerating.com", 4],
  ["user10@storerating.com", "store2@storerating.com", 5]
];

async function main() {
  const hashed = await bcrypt.hash(password, 10);

  for (const seed of userSeeds) {
    await prisma.user.upsert({
      where: { email: seed.email },
      update: {
        name: seed.name,
        address: seed.address,
        role: seed.role,
        password: hashed
      },
      create: {
        name: seed.name,
        email: seed.email,
        address: seed.address,
        role: seed.role,
        password: hashed
      }
    });
  }

  for (const store of storeSeeds) {
    const owner = store.ownerEmail
      ? await prisma.user.findUnique({ where: { email: store.ownerEmail } })
      : null;

    await prisma.store.upsert({
      where: { email: store.email },
      update: {
        name: store.name,
        address: store.address,
        ownerId: owner?.id ?? null
      },
      create: {
        name: store.name,
        email: store.email,
        address: store.address,
        ownerId: owner?.id ?? null
      }
    });
  }

  for (const [userEmail, storeEmail, value] of ratingPairs) {
    const user = await prisma.user.findUniqueOrThrow({ where: { email: userEmail } });
    const store = await prisma.store.findUniqueOrThrow({ where: { email: storeEmail } });

    await prisma.rating.upsert({
      where: {
        userId_storeId: {
          userId: user.id,
          storeId: store.id
        }
      },
      update: { rating: value },
      create: {
        userId: user.id,
        storeId: store.id,
        rating: value
      }
    });
  }

  console.log("Seed completed");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
