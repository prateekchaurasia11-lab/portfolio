<div align="center">

# Prateek Chaurasiya · Portfolio

**Projects, practical AI work, and the story behind the code.**

![Project status](https://img.shields.io/badge/status-Personal%20portfolio-2563eb?style=flat-square)
![Technology](https://img.shields.io/badge/built_with-TanStack%20Start%20%2B%20React-334155?style=flat-square)

[Explore the code](https://github.com/prateekchaurasia11-lab/portfolio) · [Future plans](#future-plans) · [About me](#about-me)

</div>

---

## About the project

My personal portfolio brings together selected projects, education, experience, and a contact page. It is built around Markdown content so that project stories and experience can evolve without rewriting the page components.

The site focuses on full-stack development and practical AI workflows, with dedicated pages for projects, a resume, blog entries, and contact.

## About me

I'm **Prateek Chaurasiya**, a B.Tech Information Technology student at **HBTU Kanpur** and a full-stack developer working with React, Next.js, REST APIs, Supabase, AWS, and practical AI workflows. I enjoy turning project ideas into useful web experiences and learning through implementation.

[GitHub](https://github.com/prateekchaurasia11-lab) · [Portfolio source](https://github.com/prateekchaurasia11-lab/portfolio) · [LinkedIn](https://www.linkedin.com/in/prateek-chaurasiya-5b113b20b)

## What is inside

- A responsive home page introducing my work and capabilities.
- Project case studies, education, and leadership entries sourced from Markdown.
- Dedicated projects and resume routes.
- Blog article routing and Markdown content.
- A contact form that submits through FormSubmit.
- A custom Tailwind-based visual system with reusable UI components.

## Content becomes pages

```mermaid
flowchart LR
    A[Markdown content] --> B[Content Collections schemas]
    B --> C[TanStack routes]
    C --> D[Home and project pages]
    C --> E[Resume and blog]
    F[Contact form] --> G[FormSubmit]
```

## Tech stack

**TanStack Start and Router · React · TypeScript · Vite · Tailwind CSS · Content Collections · FormSubmit**

## Run locally

```bash
git clone https://github.com/prateekchaurasia11-lab/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To create a production build:

```bash
npm run build
```

The existing README identifies `dist` as the build output. Use the project's Vite configuration and deployment runtime when choosing hosting.

## Update the content

| Location | What to edit |
| --- | --- |
| [content/projects](content/projects) | Project descriptions and case studies |
| [content/jobs](content/jobs) | Experience and leadership entries |
| [content/education](content/education) | Education details |
| [content/blog](content/blog) | Blog posts |
| [src/routes](src/routes) | Page composition and routing |
| [src/styles.css](src/styles.css) | Shared styling and responsive behavior |
| [content-collections.ts](content-collections.ts) | Content schemas |

Prefer Markdown changes for project and experience updates. Keep entries consistent with the schemas and preserve accessible navigation, visible focus states, and reduced-motion behavior.

## Future plans

Proposed improvements:

- [ ] Add deeper case studies with screenshots, architecture, tradeoffs, and measured outcomes.
- [ ] Keep live demo links and repository status current.
- [ ] Expand technical writing with lessons from building and evaluating AI products.
- [ ] Improve contact delivery feedback so success reflects the service response.
- [ ] Review accessibility, mobile layouts, and performance as content grows.

## Long-term aim

Make this portfolio a useful record of how I think, build, and improve software. Each project should explain the problem, the implementation, what works today, and what I would change next.

## Selected repositories

[Sourcewise](https://github.com/prateekchaurasia11-lab/sourcewise) · [Website Error Reporter](https://github.com/prateekchaurasia11-lab/website-error-reporter) · [EcoSort AI](https://github.com/prateekchaurasia11-lab/EcoSort-AI) · [Interview Coach](https://github.com/prateekchaurasia11-lab/mock-interview-coach) · [Gradient Generator](https://github.com/prateekchaurasia11-lab/gradient-generator)

## Contact and status

[LinkedIn](https://www.linkedin.com/in/prateek-chaurasiya-5b113b20b) · [Email](mailto:prateekchaurasia11@gmail.com)

The contact form uses FormSubmit; submission and email delivery depend on that external service. A hosted portfolio URL is not documented in the current project README.

## Contributing

For an issue or suggestion about this site, [open an issue](https://github.com/prateekchaurasia11-lab/portfolio/issues). See [AGENTS.md](AGENTS.md) for project conventions.
