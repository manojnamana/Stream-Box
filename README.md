This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## StreamBox - Streaming Dashboard

A Netflix-inspired streaming dashboard built with Next.js 14 (App Router), TypeScript, and Tailwind CSS. Fetches movie data from the OMDb API.

## Setup

1. **Get an OMDb API Key**: Visit [OMDb API](http://www.omdbapi.com/apikey.aspx) and request a free API key.

2. **Configure Environment Variables**: Create a `.env.local` file in the root directory:

```bash
OMDB_API_KEY=your_actual_api_key_here
```

3. **Install Dependencies**:

```bash
npm install
```

4. **Run the Development Server**:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Features

- Server-side data fetching with Next.js 14 App Router
- Hero banner with featured movie
- Multiple movie category rows with horizontal scrolling
- Dynamic movie detail pages
- Optimized images using Next.js `<Image>` component
- Fully typed with TypeScript
- Responsive design with Tailwind CSS

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
