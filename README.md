# Prisma & PostgreSQL – Learning Notes

This README contains my learnings and understanding of **PostgreSQL** and **Prisma ORM** while building backend projects using **Node.js + Express**.

---

## 📌 PostgreSQL Concepts I Learned

### 1. Relational Database Basics

- PostgreSQL is a **relational database**.
- Data is stored in **tables** with rows and columns.
- Tables are related using **foreign keys**.

---

### 2. Tables & Schemas

- A table defines the structure of stored data.
- Common column types:

  - `VARCHAR`, `TEXT`
  - `INT`, `SERIAL`
  - `BOOLEAN`
  - `TIMESTAMP`

Example:

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

### 3. Primary Key & Foreign Key

- **Primary Key** uniquely identifies a row.
- **Foreign Key** creates a relationship between tables.

Example:

```sql
user_id INTEGER REFERENCES users(id)
```

---

### 4. SQL Joins

- `INNER JOIN` → only matching rows
- `LEFT JOIN` → all left table rows + matching right rows
- `RIGHT JOIN` → all right table rows + matching left rows

---

### 5. GROUP BY

- Used with aggregate functions like `COUNT`, `SUM`.

Example:

```sql
SELECT users.name, COUNT(posts.id)
FROM users
LEFT JOIN posts ON users.id = posts.user_id
GROUP BY users.name;
```

---

## 📌 Prisma ORM Concepts I Learned

### 1. What is Prisma?

- Prisma is an **ORM (Object Relational Mapper)**.
- It helps interact with databases using **JavaScript/TypeScript** instead of raw SQL.

---

### 2. Prisma Schema

- Defined in `schema.prisma`.
- Contains:

  - `datasource` (database connection)
  - `generator` (Prisma Client)
  - `models`

Example:

```prisma
model User {
  id        String   @id @default(uuid())
  email     String   @unique
  name      String
  createdAt DateTime @default(now())
}
```

---

### 3. Models

- Prisma models map directly to database tables.
- Fields represent columns.
- Relations define foreign key connections.

---

### 4. Relations in Prisma

Example:

```prisma
model Movie {
  id          String @id @default(uuid())
  title       String
  createdById String
  createdBy   User   @relation(fields: [createdById], references: [id])
}
```

- `@relation` defines relationships.
- `fields` → foreign key
- `references` → primary key

---

### 5. Prisma Client

- Auto-generated after running:

```bash
npx prisma generate
```

- Used to query the database:

```js
const user = await prisma.user.findUnique({
  where: { id: userId },
});
```

---

### 6. Prisma Migrations

- Used to sync schema changes with the database.

Commands:

```bash
npx prisma migrate dev --name init
npx prisma migrate reset
```

---

### 7. Prisma Studio

- GUI tool to view and edit data.

```bash
npx prisma studio
```

---

### 8. Common Prisma Queries

- `findUnique`
- `findMany`
- `create`
- `update`
- `delete`

Example:

```js
await prisma.movie.create({
  data: {
    title: "Inception",
    createdById: userId,
  },
});
```

---

### 9. Error Handling

- Prisma throws validation errors when:

  - Required fields are missing
  - `where` clause is invalid

- Example error:

  - `UserWhereUniqueInput needs at least one of id or email`

---

## 📌 Prisma + Express Integration

- Prisma Client is used inside controllers and middleware.
- Authentication middleware uses Prisma to fetch users.
- Validation handled using **Zod** before Prisma queries.

---

## 📌 Key Learnings

- Prisma enforces **type safety** and **schema consistency**.
- PostgreSQL handles **data integrity and relations**.
- Prisma migrations are crucial for schema changes.
- Proper validation avoids runtime database errors.

---

## 🚀 Next Goals

- Advanced Prisma relations
- Transactions
- Indexing for performance
- Production-ready Prisma setup

---

✅ This README reflects my hands-on learning with **PostgreSQL + Prisma ORM**.
