# next-withdraw

В этом репозитории используется
- shadcn для компонентов (связка Tailwind CSS + Radix UI + lucide react),
- react hook form для форм,
- zod для валидации.
- vitest + testing library для тестов

Я сделал два эндпоинта, как требовалось в задании, но `GET` не использую. Просто возвращаю созданную сущность из `POST`.
Авторизации тоже нет, но вот, как бы все работало в реальных условиях: авторизация, например, по email + password, создание httpOnly secure cookie с SameSite=strict. BFF на Next читает куку на сервере и форвардит ее через заголовок `Authorization: Bearer <token>` сервису, который занимается withdrawal. Соответственно браузерный JS никогда не трогает токен, XSS нам не страшны.

Просили использовать `Zustand`, но я не придумал, что в него положить, так как тут данных по сути и нет.
Далее идет стандартный README.md с описанием того, как все это дело запускать, добавлю лишь то, что тесты запускаются

```bash
bun run test
```

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
