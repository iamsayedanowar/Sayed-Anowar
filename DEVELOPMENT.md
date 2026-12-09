# Development

This guide provides instructions on how to set up and run the project locally.

## Prerequisites

Ensure you have the following installed:

- [Node.js](https://nodejs.org/) (Latest LTS version recommended)
- [pnpm](https://pnpm.io/)
- [Git](https://git-scm.com/)

## Setup

### 1. Install dependencies

```bash
pnpm i
```

### 2. Configure Environment Variables

Create a `.env.local` file based on `.env.example` if applicable.

### 3. Run the development server

```bash
pnpm dev
```

The application should now be available at `http://localhost:3000`.

## Building for Production

```bash
pnpm build
```

After building, start the application with:

```bash
NODE_ENV=production pnpm start
```

## Quality Checks

Run local checks before pushing:

```bash
pnpm lint
pnpm format:check
pnpm build
pnpm check-types
pnpm test:run
```
