// Case-study content. Every statement here was checked against the project's
// source code. "Next improvements" are honest notes on what I would change.

export const caseStudies = {
  quickshow: {
    tagline:
      "A full-stack movie ticket booking app with Stripe payments and an admin dashboard.",
    overview:
      "Users browse movies, pick seats for a show and pay with Stripe Checkout. Admins manage movies, shows, users and bookings from a separate dashboard. I built the React client, the Express API and the MongoDB data model, and deployed both to Vercel.",
    facts: [
      { label: "Type", value: "Full-stack web app" },
      { label: "Client", value: "React, Vite, Tailwind CSS" },
      { label: "Server", value: "Node.js, Express, MongoDB" },
      { label: "Payments", value: "Stripe Checkout + webhook" },
    ],
    flows: [
      {
        title: "Booking and payment",
        steps: [
          "User picks seats in the React app",
          "Express API checks the seats are still free",
          "Booking saved in MongoDB, seats marked occupied",
          "Stripe Checkout session created (30-minute expiry)",
          "Stripe sends a signed webhook after payment",
          "API marks the booking as paid",
        ],
      },
      {
        title: "Access control",
        steps: [
          "Login returns a JWT",
          "Client sends it as a Bearer token",
          "protect middleware verifies it and reloads the user's role",
          "protectAdmin guards the admin routes",
        ],
      },
    ],
    decisions: [
      {
        title: "The server re-checks every seat",
        text: "The API looks up each selected seat in the show's occupied-seats map before it creates a booking, so a stale screen can't book a seat that is already taken. Each show stores its schedule by date and time, with a price and occupied seats per slot.",
      },
      {
        title: "Stripe confirms payment, not the browser",
        text: "The Checkout session carries the booking ID in its metadata, and a booking is only marked paid when Stripe's signed webhook arrives. Closing the tab or faking the redirect can't mark an order as paid.",
      },
      {
        title: "Roles are read from the database on every request",
        text: "The auth middleware reloads the user's role each time instead of trusting the token alone, so promoting or demoting an admin takes effect immediately without waiting for a token to expire.",
      },
    ],
    improvements: [
      "Release held seats when a Checkout session expires or is cancelled. Today seats are marked occupied when the booking is created, and the webhook only handles successful payments.",
      "Make seat reservation atomic with a single conditional update, so two simultaneous bookings can't both pass the availability check.",
      "Push live seat-map updates to other visitors (for example with WebSockets).",
    ],
  },

  hirix: {
    tagline:
      "A job portal where candidates search, save and apply, and recruiters post jobs and review applicants.",
    overview:
      "Hirix has two sides. Candidates browse jobs with filters, save the ones they like and apply. Recruiters add companies, post jobs and look through applications. Authentication is handled by Clerk and the data lives in Supabase.",
    facts: [
      { label: "Type", value: "Web app with two user roles" },
      { label: "Client", value: "React, Vite, Tailwind CSS, shadcn/ui (Radix)" },
      { label: "Auth", value: "Clerk" },
      { label: "Data", value: "Supabase (PostgreSQL)" },
    ],
    flows: [
      {
        title: "Auth and data access",
        steps: [
          "User signs in with Clerk",
          "Clerk issues a JWT from a Supabase template",
          "A small useFetch hook attaches it to each request",
          "Supabase receives the request as the signed-in user",
        ],
      },
      {
        title: "Loading the job list",
        steps: [
          "Page calls useFetch with the jobs query",
          "One Supabase query joins jobs, company and saved flag",
          "Location, company and title filters run in the query",
          "UI renders loading, error and data states",
        ],
      },
    ],
    decisions: [
      {
        title: "Clerk for sign-in, Supabase for data, joined by a JWT",
        text: "Clerk issues a token from a \"supabase\" template and the app passes it to the Supabase client as a Bearer token, so database requests are made as the signed-in user. That is the setup row-level security depends on.",
      },
      {
        title: "One query instead of three round trips",
        text: "The job list asks Supabase for the jobs, their company and whether the current user saved each one in a single select with joins, instead of fetching each separately and merging in the browser.",
      },
      {
        title: "A tiny hook for loading, error and data",
        text: "A reusable useFetch hook fetches the session token, runs the API function and exposes data, loading and error. Pages share one pattern and don't repeat token and state handling.",
      },
      {
        title: "Validated forms and a role-aware flow",
        text: "Forms use React Hook Form with Zod schemas. New users pick candidate or recruiter in an onboarding step, and a protected-route wrapper keeps signed-out visitors away from private pages.",
      },
    ],
    improvements: [
      "Paginate the job list. The query currently returns every matching job.",
      "Add automated tests around the data-fetching hook and the forms.",
    ],
  },

  sumit: {
    tagline:
      "An article and PDF summariser with a language option and a history of recent summaries.",
    overview:
      "Paste an article link, or upload a PDF, and get a short summary in the language you choose. PDFs are read in the browser, and only the extracted text is sent to a summarization API. It is a TypeScript React app built around Redux Toolkit and RTK Query.",
    facts: [
      { label: "Type", value: "Single-page web app" },
      { label: "Client", value: "React, TypeScript, Vite, Tailwind CSS" },
      { label: "State & data", value: "Redux Toolkit, RTK Query" },
      { label: "Services", value: "RapidAPI summarizer, pdf.js" },
    ],
    flows: [
      {
        title: "Summarise a link",
        steps: [
          "User pastes an article URL",
          "RTK Query lazy query calls the summarization API",
          "Result is cached and added to history",
          "Summary shown with copy and share",
        ],
      },
      {
        title: "Summarise a PDF",
        steps: [
          "User uploads a PDF",
          "pdf.js extracts the text in the browser",
          "Text goes to the summarize-text endpoint (mutation)",
          "Summary shown and added to history",
        ],
      },
    ],
    decisions: [
      {
        title: "RTK Query for server state",
        text: "A lazy query handles link summaries, which only run when the user asks, and a mutation handles pasted or PDF text. Caching and loading and error states come from RTK Query, so there are no hand-written fetch effects.",
      },
      {
        title: "PDFs are read in the browser",
        text: "pdf.js extracts the text on the user's device, and only that text is sent to the API. The PDF file itself is never uploaded, which keeps requests small and the file private.",
      },
      {
        title: "Small details that prevent bugs",
        text: "URLs are encoded before they go into the request, which fixed a bug with special characters. Summaries support a language option, and the history lets users re-run, copy, share or delete earlier summaries.",
      },
    ],
    improvements: [
      "Move the API call behind a small serverless function so the API key never ships in the browser bundle.",
      "Add clear messages for API errors and rate limits, and tests for the PDF and URL flows.",
    ],
  },
};
