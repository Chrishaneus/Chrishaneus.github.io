// Everything the site shows. It's built into static pages, so edit this file and rebuild to change it.
// Projects come from my GitHub repositories (github.com/Chrishaneus) and the organizations I've built
// things in; they're listed featured first, then newest first, by `sortedProjects`.

import type { Profile, Project } from '#lib/types.ts';

const GITHUB = 'https://github.com/Chrishaneus';

export const profile: Profile = {
	name: 'Rey Christian Delos Reyes',
	headline: 'Software developer building APIs, compilers and data-driven tools',
	bio: [
		'I like working close to the protocol: standards-compliant REST APIs, network protocols on top ' +
			'of UDP, message queues, and compilers that turn one language into another.',
		'Most of my work is in Python, TypeScript and Go. Recently I built Tributary, a visual editor ' +
			'for AI workflows where Claude is one node among triggers, HTTP, Git, MCP and more; Patchwork, ' +
			'which has a Claude agent make one code change across many repositories and opens the pull ' +
			'requests; an online ' +
			'judge with Go runners fed through RabbitMQ; and a FHIR R5 REST layer with a SvelteKit ' +
			'frontend. Before that: a SvelteKit and Flask scheduling system, an interactive simulator for ' +
			'numerical spiking neural P systems, and deep-learning models that detect harmful text in Filipino.'
	].join('\n\n'),
	location: '',
	email: '',
	skills: [
		'Python',
		'TypeScript',
		'Svelte',
		'SvelteKit',
		'Go',
		'FastAPI',
		'Flask',
		'SQLAlchemy',
		'PostgreSQL',
		'RabbitMQ',
		'Docker',
		'Electron',
		'Rust',
		'MIPS Assembly',
		'Machine Learning',
		'Godot'
	],
	links: [{ label: 'GitHub', url: GITHUB }]
};

export const projects: Project[] = [
	{
		slug: 'tributary',
		title: 'Tributary',
		summary:
			'A visual editor for AI workflows: drag nodes onto a canvas, connect them and run the result, with Claude as the AI step.',
		body: [
			'Drag nodes onto a canvas, connect them, and run the result: each node passes its output to ' +
				'the next. Claude nodes stream their output into the canvas and can return JSON matching a ' +
				'schema, an Agent node works through a task over several turns with tools, and around them ' +
				'sit more than thirty other nodes: HTTP, a headless browser, Git on GitHub, GitLab and ' +
				'Phabricator, Slack, Discord, Teams and email, databases, approvals, branching and list ' +
				'handling. While a run goes, the canvas shows the path its data takes.',
			'Workflows start by hand, from a webhook or on a cron schedule, and the last runs of each are ' +
				'kept to replay on the canvas. It speaks MCP both ways: workflows use the tools, resources and ' +
				'prompts of any MCP server, and Claude Code or Claude Desktop can run saved workflows as tools. ' +
				'Secrets are filled in only where a node names them and hidden in everything a run reports.',
			'It is one SvelteKit project (Svelte Flow, Tailwind, the Claude API or Agent SDK) that runs as a ' +
				'web app, an Electron desktop app or a Docker image, tested with fuzzing, live tests against ' +
				'local services, Playwright screenshots and accessibility checks.'
		].join('\n\n'),
		tags: ['typescript', 'svelte', 'electron', 'ai-agents', 'mcp', 'docker'],
		organization: '',
		repositories: [{ label: 'Tributary', url: `${GITHUB}/Tributary` }],
		liveUrl: '',
		featured: true,
		year: 2026
	},
	{
		slug: 'patchwork',
		title: 'Patchwork',
		summary:
			'Describe a code change once, pick your repositories, and a Claude agent makes it in each and opens the pull requests.',
		body: [
			'Describe a code change once, pick the GitHub or GitLab repositories it applies to, and a ' +
				'Claude agent makes it in an isolated copy of each. You review the diffs, and Patchwork opens ' +
				'the pull requests. It can also review pull requests, address a review by making the changes ' +
				'on the pull request’s branch and replying once they are pushed, answer questions about your ' +
				'code and compare approaches.',
			'It is a SvelteKit UI (Tailwind, shadcn-svelte, Paraglide in English and Spanish) over a Node ' +
				'engine that handles git, worktrees, the agent, checks and pull requests. It runs as an ' +
				'Electron desktop app or as a web app, locally or in Docker.'
		].join('\n\n'),
		tags: ['typescript', 'svelte', 'electron', 'ai-agents', 'docker'],
		organization: '',
		repositories: [{ label: 'patchwork', url: `${GITHUB}/patchwork` }],
		liveUrl: '',
		featured: true,
		year: 2026
	},
	{
		slug: 'online-judge',
		title: 'Online Judge',
		summary:
			'Runs Python, C, C++ and JavaScript submissions in a sandbox: SvelteKit, a Flask API and Go runners fed through RabbitMQ.',
		body: [
			'Submit code in Python, C, C++ or JavaScript and get it judged in a sandbox. A SvelteKit ' +
				'frontend talks to a Flask API, which stores each submission in Postgres and publishes it to a ' +
				'durable RabbitMQ queue. Go runners take jobs from the queue, compile once, run every test in ' +
				'a sandbox and publish the raw results; an API worker compares outputs and records the verdict.',
			'A runner only acknowledges a job once its result is confirmed by the broker, so a runner that ' +
				'dies mid-job has its job redelivered, and after three failed deliveries the submission is ' +
				'marked failed. Protobuf is the shared contract: HTTP JSON types and queue messages are ' +
				'generated into every service. The whole thing starts with one docker compose up.'
		].join('\n\n'),
		tags: ['python', 'go', 'svelte', 'rabbitmq', 'postgresql', 'docker'],
		organization: '',
		repositories: [{ label: 'online-judge', url: `${GITHUB}/online-judge` }],
		liveUrl: '',
		featured: true,
		year: 2026
	},
	{
		slug: 'fhir-rest-layer',
		title: 'FHIR REST Layer',
		summary: 'A FastAPI implementation of the FHIR R5 RESTful API across all 158 resource types.',
		body: [
			'FHIR REST Layer implements the FHIR R5 RESTful HTTP specification: create, read, update, ' +
				'delete, search and history for every one of the 158 R5 resource types, with validation ' +
				'delegated to the official fhir.resources Pydantic v2 models.',
			'Every write is stored as a resource version in Postgres through SQLAlchemy, and per-type ' +
				'projection tables make search fast. It handles ETags, Last-Modified, conditional requests ' +
				'and the Prefer header, returns OperationOutcome errors, builds searchset and history ' +
				'Bundles, and serves a CapabilityStatement at /metadata.',
			'Migrations run through Alembic, a Faker-driven seeder fills it with test data, and the whole ' +
				'stack runs in Docker behind nginx.'
		].join('\n\n'),
		tags: ['python', 'fastapi', 'postgresql', 'fhir', 'docker'],
		organization: '',
		repositories: [{ label: 'fhir-rest-api', url: `${GITHUB}/fhir-rest-api` }],
		liveUrl: '',
		featured: true,
		year: 2026
	},
	{
		slug: 'fhir-web-app',
		title: 'FHIR Web App',
		summary:
			'A SvelteKit frontend for the FHIR REST Layer: search clinical records, a dashboard, version history and role-based editing.',
		body: [
			'Sign in, browse and search ten FHIR R5 resource types (patients, encounters, observations, ' +
				'conditions and more), see a dashboard of the clinical data, and open any record for its ' +
				'summary, raw FHIR JSON and version history.',
			'Access is role-based: viewers read, clinicians create and edit, and admins delete and add ' +
				"users. Edits are checked by the API's $validate and saved with If-Match, so a newer save by " +
				"someone else is never overwritten. The API's token stays in an httpOnly cookie on the server, " +
				'and every page is private unless it is explicitly listed as public.',
			'Built with SvelteKit and shadcn-svelte. It only ever holds synthetic data from the API seeder.'
		].join('\n\n'),
		tags: ['svelte', 'typescript', 'fhir', 'docker'],
		organization: '',
		repositories: [{ label: 'fhir-webapp', url: `${GITHUB}/fhir-webapp` }],
		liveUrl: '',
		featured: true,
		year: 2026
	},
	{
		slug: 'numerical-websnapse',
		title: 'Numerical WebSnapse',
		summary: 'Build, visualize and simulate numerical spiking neural P systems in the browser.',
		body: [
			'Numerical WebSnapse is an interactive tool for numerical spiking neural P systems, a model of ' +
				'computation inspired by how neurons fire. You draw a system as a graph of neurons and ' +
				'synapses, then step through its simulation and watch values move through it.',
			'It is split into two repositories. The client is a Svelte app that renders and edits the ' +
				'graph with AntV G6 and typesets the neurons’ functions with KaTeX. The server is a FastAPI ' +
				'service that validates systems, converts them from the older WebSnapse format, and streams ' +
				'the simulation over WebSockets, computed with the matrix representation of NSN P systems in ' +
				'NumPy. Generators produce test systems such as subset sum.'
		].join('\n\n'),
		tags: ['svelte', 'python', 'fastapi', 'websockets', 'simulation'],
		organization: 'numerical-websnapse',
		repositories: [
			{
				label: 'numerical-websnapse-client',
				url: 'https://github.com/numerical-websnapse/numerical-websnapse-client'
			},
			{
				label: 'numerical-websnapse-server',
				url: 'https://github.com/numerical-websnapse/numerical-websnapse-server'
			}
		],
		liveUrl: 'https://numerical-websnapse-client.vercel.app',
		featured: true,
		year: 2024
	},
	{
		slug: 'item-scheduling',
		title: 'Item Scheduling',
		summary: 'A full-stack system for scheduling items, with a SvelteKit webapp and a Flask API.',
		body: [
			'An item scheduling application built for DGE, split into a webapp, an API and the database ' +
				'scripts.',
			'The webapp is SvelteKit and TypeScript, with Google sign-in, forms validated by Superforms ' +
				'and Zod, data tables, translations through Paraglide, and Playwright tests. The API is Flask ' +
				'with SQLAlchemy and Pydantic over Postgres, organised into controllers, DTOs, handlers, ' +
				'middleware and repositories, and sends email notifications over SMTP. Scripts create the ' +
				'schema and seed the database.'
		].join('\n\n'),
		tags: ['svelte', 'typescript', 'python', 'flask', 'postgresql'],
		organization: '194-PROJECT',
		repositories: [
			{ label: 'webapp', url: 'https://github.com/194-PROJECT/webapp' },
			{ label: 'api', url: 'https://github.com/194-PROJECT/api' },
			{ label: 'SQL-scripts', url: 'https://github.com/194-PROJECT/SQL-scripts' }
		],
		liveUrl: '',
		featured: true,
		year: 2025
	},
	{
		slug: 'worlds-apart',
		title: 'Worlds Apart',
		summary: 'A team game for Global Game Jam 2025, built in Godot around the theme “Bubble”.',
		body: [
			'Our team’s Global Game Jam 2025 submission, made over one weekend around the jam’s theme, ' +
				'“Bubble”.',
			'Built in Godot with GDScript by a team of four.'
		].join('\n\n'),
		tags: ['godot', 'gdscript', 'game-jam'],
		organization: 'clydejallorina',
		repositories: [{ label: 'GGJ-2025', url: 'https://github.com/clydejallorina/GGJ-2025' }],
		liveUrl: '',
		featured: false,
		year: 2025
	},
	{
		slug: 'brainfuck-to-mips-compiler',
		title: 'Brainfuck to MIPS Compiler',
		summary:
			'A compiler, written in Rust, that turns Brainfuck programs into runnable MIPS assembly.',
		body: [
			'A lexer and code generator in Rust that compile Brainfuck source into MIPS assembly, stitched ' +
				'together with a library of assembly macros and a data section so the output runs directly ' +
				'in the MARS simulator.',
			'Built for CS 155, a compilers course.'
		].join('\n\n'),
		tags: ['rust', 'compilers', 'mips'],
		organization: '',
		repositories: [{ label: 'cs155222lab02', url: `${GITHUB}/cs155222lab02-Chrishaneus` }],
		liveUrl: '',
		featured: false,
		year: 2023
	},
	{
		slug: 'expression-evaluator-in-rust',
		title: 'Expression Evaluator in Rust',
		summary:
			'A tree-walking evaluator for arithmetic and boolean expressions, built on Rust enums.',
		body: [
			'Arithmetic and boolean expressions modelled as Rust enums and evaluated by pattern matching: ' +
				'integer arithmetic, comparisons, logical operators and negation.',
			'A CS 155 laboratory exercise on interpreters.'
		].join('\n\n'),
		tags: ['rust', 'interpreters'],
		organization: '',
		repositories: [{ label: 'cs155222lab03', url: `${GITHUB}/cs155222lab03-Chrishaneus` }],
		liveUrl: '',
		featured: false,
		year: 2023
	},
	{
		slug: 'checkhate',
		title: 'CheckHate',
		summary:
			'Deep learning that detects and classifies harmful text in Filipino social media posts.',
		body: [
			'CheckHate detects and classifies harmful texts written in Filipino. We gathered social media ' +
				'data, then compared Naive Bayes and LSTM models on raw text, cleaned and corrected text, and ' +
				'text machine-translated into English.',
			'Built as a team of four (A. Aloveros, C. Encinares, J. Doros and R. Delos Reyes) for CS 180.'
		].join('\n\n'),
		tags: ['python', 'machine-learning', 'nlp', 'jupyter'],
		organization: '',
		repositories: [{ label: 'Kalamares-Checkhate', url: `${GITHUB}/Kalamares-Checkhate` }],
		liveUrl: '',
		featured: false,
		year: 2022
	},
	{
		slug: 'parameter-adaptive-reliable-udp-protocol',
		title: 'Parameter-Adaptive Reliable UDP Protocol',
		summary:
			"The sender side of a pipelined, reliable protocol on UDP that learns the receiver's limits.",
		body: [
			'A pipelined protocol built on top of UDP. The receiver’s payload size limit, queue length and ' +
				'processing interval are all hidden and change from one run to the next, so the sender ' +
				'estimates them as it goes and adapts its packet size and pacing to deliver the whole ' +
				'payload reliably.',
			'Written in Python with raw sockets and hash-based verification, for CS 145 (networking).'
		].join('\n\n'),
		tags: ['python', 'networking', 'udp'],
		organization: '',
		repositories: [{ label: 'cs-145-project', url: `${GITHUB}/cs-145-project-Chrishaneus` }],
		liveUrl: '',
		featured: false,
		year: 2022
	},
	{
		slug: 'rabbitmq-producer-and-consumers',
		title: 'RabbitMQ Producer and Consumers',
		summary:
			'A Python producer and parallel consumers sharing one RabbitMQ queue, run with Docker.',
		body: [
			'A producer publishes a hundred messages to a RabbitMQ queue while two consumer containers read ' +
				'from it in parallel, each acknowledging a message only after processing it.',
			'Written in Python with pika; Docker Compose starts the broker, the producer and the consumers, ' +
				'and the RabbitMQ dashboard shows the queue draining.'
		].join('\n\n'),
		tags: ['python', 'rabbitmq', 'docker'],
		organization: '',
		repositories: [
			{ label: 'rabbitmq-server-client-compiler', url: `${GITHUB}/rabbitmq-server-client-compiler` }
		],
		liveUrl: '',
		featured: false,
		year: 2022
	}
];

/** Where "Get in touch" goes: email when there is one, otherwise the first profile link. */
export const contactUrl = profile.email
	? `mailto:${profile.email}`
	: (profile.links[0]?.url ?? GITHUB);
