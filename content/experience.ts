import type { CompanyInput } from '@/types/experience';

// Newest first. Each chapter is one thing I built or learned, in order.
export const experience = [
	{
		slug: 'rockfeller',
		company: 'Rockfeller',
		href: 'https://rockfeller.com.br',
		role: 'Software Engineer',
		start: '2026-07',
		location: 'On-site',
		summary:
			'A franchise network of language schools runs on software nobody outside it ever sees. I build the parts that decide whether a lead gets answered, a unit knows what its marketing returned, and an engineer ships this week or next.',
		chapters: [
			{
				at: '2026-07',
				title: 'Day one: the platform and the CLI',
				description:
					'Started on the main platform, which carries the member area, public checkout, commercial operation, automations and the WhatsApp SDR worker. On the same day I started the CLI, because the first thing I hit was that every new service began by copying another repository and inheriting whatever that one had wrong. Now `rock new` scaffolds web, API or monolith with quality tooling, CI workflows, environment validation and conventions already in place.',
				tech: ['TypeScript', 'NestJS', 'Next.js', 'BullMQ'],
			},
			{
				at: '2026-07',
				title: 'Rock Flow, because spreadsheets are not a system',
				description:
					'IT assets, contracts, services, projects and tasks were tracked in spreadsheets that disagreed with each other. Flow turned that into a system with real ownership and history, so nobody has to ask three people which machine went where.',
				tech: [
					'Next.js',
					'NestJS',
					'Prisma',
					'PostgreSQL',
					'shadcn/ui',
					'Turborepo',
				],
			},
			{
				at: '2026-07',
				title: 'Rock Assets: store an id, not a URL',
				description:
					'Each product had written its own upload, its own storage layout and its own permission rules, then saved the resulting URL into its database. The day delivery changed, every one of those URLs was wrong. Assets made the application store one identifier while the platform owns the URL, the visibility, the variants and the versions, with immutable caching behind Cloudflare.',
				tech: [
					'Elysia',
					'Bun',
					'Drizzle ORM',
					'Better Auth',
					'Cloudflare',
				],
			},
			{
				at: '2026-08',
				title: 'Growth, and an MCP so you can just ask',
				description:
					'Answering "did this campaign work" meant opening Google Ads, then Meta Ads, then reconciling both in a spreadsheet, usually after the month had closed. Growth connects the accounts once and reads acquisition, spend, conversions and attributed revenue per project in one dashboard, with goals and alerts. It also runs an MCP server on its own host, so an AI assistant can query the same operational data under the same permissions, and the answer arrives in the conversation instead of in a report someone has to build.',
				tech: [
					'NestJS',
					'Fastify',
					'Next.js',
					'Drizzle ORM',
					'PostgreSQL',
					'Dragonfly',
					'Better Auth',
					'Recharts',
					'MCP',
					'Railway',
				],
			},
			{
				at: '2026-08',
				title: 'Telemetry, so a bug has one shape',
				description:
					'Every service logged in its own format, and nothing tied a single request across them. Debugging meant reading four log styles and guessing which line belonged to which user. franchising/telemetry gave all of them structured JSON logs, a request identifier that survives the hop, traces, metrics, and sanitisation so an attribute never carries something it should not.',
				tech: ['OpenTelemetry', 'NestJS', 'Pino', 'Fastify'],
			},
			{
				at: '2026-08',
				title: 'SDR Manager, one operation per school',
				description:
					'A lead arriving on a Sunday used to wait until Monday, and by Monday it had gone somewhere else. The SDR Manager gives each unit its own agents, its own knowledge base, its own handoff rules and its own shared inbox, answering on WhatsApp. The same conversation installs on the school website through one script tag, with allowlisted origins and a rotatable public key, so the easy install is not the insecure one.',
				tech: [
					'NestJS',
					'Fastify',
					'Next.js',
					'WebSocket',
					'Better Auth',
					'RAG',
				],
			},
			{
				at: '2026-08',
				title: 'franchising/ui, one button instead of four',
				description:
					'The same component existed in four products, each a little different, each with its own accessibility bugs. A shared React library fixed the drift: accessible primitives, semantic theme tokens and a stylesheet that ships ready, so a new screen looks like the company instead of looking like whoever built it.',
				tech: ['React', 'Tailwind CSS'],
			},
			{
				at: '2026-09',
				title: 'Messaging, one contract for three channels',
				description:
					'Email, WhatsApp and SMS meant a different provider per channel, a different contract per provider and a different webhook format for each, reimplemented in every product that needed to send anything. The messaging platform put one SDK in front of all of them: the same call shape per channel, errors by code, cursor pagination, and provider choice, delivery tracking and domain verification kept out of product code entirely.',
				tech: [
					'NestJS',
					'Fastify',
					'Drizzle ORM',
					'BullMQ',
					'Resend',
					'Better Auth',
				],
			},
			{
				at: '2026-09',
				title: 'A backup you have never restored is not a backup',
				description:
					'Each database kept its backups wherever its own provider put them, on its own schedule, under its own retention rule. That arrangement answers the easy question, is there a backup, and dodges the two that matter on a bad day: which one is newest and complete, and has anyone here ever actually restored it? I am building the platform that collects them in one place, keeps the artifacts in object storage, and reports coverage and freshness so a gap is visible before it is needed. Restoring is a first-class operation in it, with a lock, because the worst moment to discover two people triggered a restore at once is during the incident that made you want one.',
				tech: [
					'NestJS',
					'Fastify',
					'Next.js',
					'Drizzle ORM',
					'Amazon S3',
					'Redis',
					'Railway',
				],
			},
			{
				at: '2026-09',
				title: 'One account for the whole network',
				description:
					'Every internal product had its own login, so a coordinator carried four passwords and nobody could answer who still had access to what after someone left. I designed and built the corporate identity provider: authorization code with PKCE, a consent screen and an account picker, passkeys and two-factor with lockout, email one-time codes, and refresh tokens that rotate with replay detection. Permissions are scoped per unit and per role and are edited without a deploy, signing keys rotate on a schedule with a grace window so nobody is logged out, and the audit trail is append-only, on a database role that has no permission to update or delete it.',
				tech: [
					'NestJS',
					'Fastify',
					'Better Auth',
					'PostgreSQL',
					'Drizzle ORM',
					'Dragonfly',
					'BullMQ',
					'OAuth 2.0',
					'OpenID Connect',
				],
			},
			{
				at: '2026-10',
				title: 'Built the video platform, not bought it',
				description:
					'The network needed somewhere to put its own video, and the options were paying per seat forever or publishing internal material on a public site. So I built it. The interesting half is the encoder: a 1080, 720 and 480 ladder measured on the short side so portrait footage is not upscaled, all three rungs produced by a single ffmpeg pass that decodes the source once, packaged as fragmented MP4 served by byte range instead of thousands of segments, and a top rung that is remuxed rather than re-encoded when the source already conforms. Before committing to an encode, a six second sample taken past the intro renders every quality preset at once, so the person uploading sees the size tradeoff instead of guessing. Previews run on their own queue so a six second job never waits behind an hour long one. It signs in through the identity provider above.',
				tech: [
					'ffmpeg',
					'NestJS',
					'Next.js',
					'BullMQ',
					'Cloudflare R2',
					'PostgreSQL',
					'Drizzle ORM',
				],
			},
			{
				at: '2026-10',
				title: 'Then I let the agents log in',
				description:
					'An AI assistant that touches company data has the same problem a person does: who is it, what may it reach, and who revokes that. Most teams answer it with a shared API key in a config file. I made the identity provider the authorization server for agents as well, so an agent gets scoped, revocable, audited access through the same consent and permission model as a human. On top of it the provider exposes its own tool surface, fifteen operations an assistant can call to look up a person, a school or an audit trail, or to grant and revoke access. Clients identify themselves by URL against an allowlist rather than by a secret somebody pasted.',
				tech: ['MCP', 'OAuth 2.0', 'NestJS', 'TypeScript'],
			},
		],
	},
	{
		slug: 'rewrite',
		company: 'Rewrite',
		href: 'https://rewritetoday.com',
		role: 'Co-founder, CTO & Founding Engineer',
		start: '2026-02',
		end: '2026-05',
		location: 'Remote',
		summary:
			'In Brazil, sending your first SMS meant a carrier contract and a few weeks of waiting. We made it an API key and ten minutes, and sold the company four months in.',
		chapters: [
			{
				at: '2026-02',
				title: 'Wrote the documentation before the product',
				description:
					'The first repository was the docs, a week before any SDK existed. An API designed in code and documented afterwards ends up with endpoints that only make sense to whoever wrote them. Writing the reference first forced every decision through the question a stranger would ask, and the awkward parts got fixed while they were still free to change.',
				tech: ['Mintlify', 'OpenAPI', 'MDX'],
			},
			{
				at: '2026-02',
				title: 'Made the contract impossible to drift',
				description:
					'A REST core with no dependencies at all, typed definitions on top, and the Node SDK on top of that. Nothing is declared twice, so an API change cannot leave the SDK promising a field that no longer exists. The core handles rate limits and errors once, and every SDK inherits that behaviour instead of reinventing it slightly differently.',
				tech: ['TypeScript', 'Bun'],
			},
			{
				at: '2026-02',
				title: 'Killed the ngrok step',
				description:
					'Testing a webhook used to mean deploying, or opening a tunnel, or both, every time you changed one line of the handler. The CLI forwards real delivery events straight to localhost. Written in Go so it ships as one binary, with profile management, shell completion, API keys masked in output and a graceful shutdown, because a tool people run fifty times a day cannot be the flaky part.',
				tech: ['Go'],
			},
			{
				at: '2026-02',
				title: 'Put the support answer where the question is',
				description:
					'A two-person company cannot staff a support rotation, and an integration question at 2am either gets answered or becomes a churned customer by morning. So the Discord got an AI bot with a job queue behind it: it greets new members, picks up threads in the support channel and answers from the same documentation the API ships with.',
				tech: ['TypeScript', 'BullMQ', 'Bun'],
			},
			{
				at: '2026-03',
				title: 'Stopped asking people to rewrite their server',
				description:
					'Receiving a webhook safely means parsing a raw body, verifying a signature and answering fast enough not to trigger a retry, and every framework makes you do that differently. One shared handler core with adapters for Elysia, Hono, Express, Fastify and the web standard turned it into a few lines wherever you already are. Signature verification comes built in, because the part everyone skips is the part that matters.',
				tech: ['Elysia', 'Hono', 'Express', 'Fastify'],
			},
			{
				at: '2026-03',
				title: 'Let people rehearse the bad outcome',
				description:
					'Nobody writes the error branch for SMS, because triggering a real delivery failure costs money and a second phone. A sandbox with magic numbers made failure something you request on purpose: an expired code, a carrier rejection, a message that never lands. Alongside it, schemas in Zod and TypeBox, SDKs in Python and Elixir, runnable examples and editor themes, so the platform felt finished in the places people actually touch it.',
				tech: ['Zod', 'TypeBox', 'Go'],
			},
			{
				at: '2026-04',
				title: 'Made the outage somebody else’s problem',
				description:
					'A carrier going down should not be a customer losing a login. Sending sits behind a queue with concurrency control, backoff retries and idempotency, decoupled from the providers so a spike gets absorbed instead of dropped. Nine webhook events cover the message lifecycle, signed and with their own retry policy, so a customer can always reconstruct what happened and when.',
				tech: [
					'Bun',
					'NestJS',
					'BullMQ',
					'Redis',
					'PostgreSQL',
					'Drizzle ORM',
				],
			},
			{
				at: '2026-05',
				title: 'Sold the company',
				description:
					'A Better Auth plugin landed last, so adding phone login became installing a package. Then it was over: past R$ 10k in revenue and sold for R$ 40k, four months after the first commit. The short version of what I took from it is that build versus buy is a product decision, not a technical one, and the fastest way to validate a developer tool is to make the first ten minutes impossible to get wrong.',
				tech: ['Better Auth'],
			},
		],
	},
	{
		slug: 'abacatepay',
		company: 'AbacatePay',
		href: 'https://abacatepay.com',
		role: 'Open Source & Backend Engineer',
		start: '2025-12',
		end: '2026-04',
		location: 'Remote',
		summary:
			'I made accepting payments in Brazil a same-afternoon job instead of a sprint, then taught the platform to do the work for you.',
		chapters: [
			{
				at: '2025-12',
				title: 'Typed the API for a language nobody had covered',
				description:
					'My first contribution was the Go typings, and nobody asked for them. A Go developer integrating payments was transcribing structs by hand from an HTML page, which works right up until the API adds a field and nothing tells you. I wrote the type definitions, then the route builders, then the REST layer, all three alone. After that, an API change reaches Go code as a compile error instead of a production surprise.',
				tech: ['Go'],
			},
			{
				at: '2026-01',
				title: 'Made the ecosystem findable',
				description:
					'A payments platform can have good packages and still lose the developer who never learns they exist. I built the awesome list, the Go SDK and the editor theme, and contributed to the official CLI. Small surface, real effect: the first search a developer runs now returns something maintained instead of a three-year-old gist.',
				tech: ['Go', 'TypeScript'],
			},
			{
				at: '2026-01',
				title: 'Built the ecosystem a Saturday project can use',
				description:
					'Thirteen published packages in one monorepo: the SDK, a REST core with no dependencies, type definitions, Zod and TypeBox schemas, an ESLint plugin and the framework adapters. The target was one install to a real charge the same afternoon. Every call returns data, error and success instead of throwing, so a failure gets handled where it happens rather than three layers up in a try/catch nobody remembered to write.',
				tech: ['TypeScript', 'Bun', 'Zod', 'TypeBox'],
			},
			{
				at: '2026-01',
				title: 'One adapters core, six places to land',
				description:
					'Handling a payment webhook correctly means a raw body, a verified signature and a fast response, and every framework spells that differently. Elysia, Hono, Express, Fastify, Supabase and Better Auth all got the same integration on one shared core, with signature verification exported as a util. That single decision removed the most common way a payments integration quietly goes wrong in production.',
				tech: [
					'Elysia',
					'Hono',
					'Express',
					'Fastify',
					'Supabase',
					'Better Auth',
				],
			},
			{
				at: '2026-01',
				title: 'Turned the docs into something you run',
				description:
					'Documentation that can go stale silently always does. I moved a large part of it into review like code and wrote a versioned collection of executable HTTP requests, so the integration path is something a developer runs against a sandbox rather than reads and retypes. Skills for AI coding agents came out of the same idea: the assistant should answer from the current contract, not from whatever it memorised last year.',
				tech: ['MDX', 'OpenAPI'],
			},
			{
				at: '2026-02',
				title: 'Made it survive the bad night',
				description:
					'An indie hacker has no on-call rotation, so the system has to be the thing that stays awake. Timeouts retry with backoff against an explicit list of statuses worth retrying. Unions became discriminated unions so a wrong branch is a type error. And v2 shipped as its own namespace beside v1, which meant a breaking API version reached nobody who had not asked for it.',
				tech: ['TypeScript'],
			},
			{
				at: '2026-02',
				title: 'The open source turned into a contract',
				description:
					'Four months of unpaid pull requests ended with the company hiring me, and the brief was the harder half: let the platform act on an account, not just answer questions about it. I architected the plugin system, a typed tool-execution layer close in spirit to MCP, where an integration registers itself as a capability the AI can discover and run, with input validation, context injection and uniform errors around it.',
				tech: [
					'TypeScript',
					'Bun',
					'ElysiaJS',
					'MongoDB',
					'BullMQ',
					'MCP',
				],
			},
			{
				at: '2026-03',
				title: 'One sentence, and the work is done',
				description:
					'"Move my billing off Stripe." "Email everyone who abandoned checkout last week, through Resend, with the sem_renovacao template." The AI reads the intent, queries the account, picks the plugin and runs it, while authentication, parameters and validation never reach the person asking. Work that used to be a migration script or a spreadsheet export became something a founder does between two meetings, which is the only unit of time most of them actually have.',
				tech: ['MCP', 'Resend', 'Stripe'],
			},
		],
	},
] satisfies CompanyInput[];
