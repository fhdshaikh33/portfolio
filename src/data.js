// All the words on the site live here.
export const email = 'fhdshaikh33hp@gmail.com'
export const resume = '/Shaikh_Fahad_Alam_Resume.pdf'
export const links = [
  ['LinkedIn', 'https://www.linkedin.com/in/fahad-alam-mohammad-shahid-shaikh/'],
  ['GitHub', 'https://github.com/fhdshaikh33'],
  ['LeetCode', 'https://leetcode.com/u/ZTXNyaU2XT/'],
]
export const intro = 'Software engineer in Noida. I build the APIs, payments and background jobs a business runs on, and the AI agents that work on top of them.'

export const builds = [
  ['AI', 'Agents on real tools', 'An Ask Your CRM agent that sets itself up when a customer connects Zoho, using MCP tools and a 550-line system prompt.'],
  ['Control', 'Kill switches', 'Feature flags across 15 subsystems, with per-organization overrides, so a failing part can be shut off without a redeploy.'],
  ['Concurrency', 'Races with one winner', 'A vendor allocation engine with timed windows and SELECT FOR UPDATE row locks, so exactly one vendor wins an order.'],
  ['Payments', 'Checkout that adds up', 'Razorpay with server-side pricing, HMAC-SHA256 signature checks and idempotent webhooks.'],
  ['Data', 'Usage rollups', 'Hourly jobs on EventBridge and SQS that turn millions of raw events into summary tables.'],
  ['Platform', 'Local setup', 'Docker Compose for two services with Keycloak, LocalStack, seed scripts and 500+ lines of docs.'],
  ['Recovery', 'Finding lost payments', 'When a customer pays but the result never arrives, the server asks Razorpay directly and picks the order back up.'],
  ['Budgets', 'Limits that hold', 'Daily, weekly and monthly caps on AI usage, checked against live spend before an agent runs.'],
  ['Accounts', 'Sessions and alerts', 'Rotating refresh tokens, a list of active devices, log out everywhere, and push notifications through Firebase.'],
]

export const projects = [
  { id: 'agentiq', name: 'AgentIQ', kind: 'AI agent platform', place: 'Prismberry', bg: '#1c1c21', fg: '#ffd60a', demo: 'crm',
    lead: 'I shipped 14 features end to end: 12k+ backend and 1.7k frontend lines, with 3,000+ lines of pytest tests.',
    points: [
      'Built an Ask Your CRM agent, auto-provisioned when a customer connects Zoho CRM, so new organizations start with zero setup.',
      'Designed feature flags and kill switches across 15 subsystems, with admin APIs and a production runbook.',
      'Built a Monitoring API with hourly rollups. Moved the job from Celery to AWS EventBridge Scheduler and SQS, with a fallback to raw-event reads.',
      'Added intent detection to the chat, fixed duplicate file cards, and introduced on-demand Excel files with links that refresh when they expire.',
      'Built the admin dashboard for tenants, LLM spend, budget, storage and audit logs, plus monitor history with 90-day retention.',
      'Enforced budgets and quotas against live usage, counting credits from chat, reports, monitors and drafts.',
      'Enforced weekly and monthly token caps as well as the daily one, with clear messages in the chat.',
      'Set up Docker Compose for AgentIQ and the Java-based Pluggy, with a sanitized production data catalog.',
    ], stack: 'Python, FastAPI, React, TypeScript, OpenAI, MCP, Temporal, AWS, Docker, Keycloak', links: [['Live site', 'https://agentiq.prismberry.com/en']] },
  { id: 'exhibitiongear', name: 'ExhibitionGear', kind: 'B2B exhibition rentals', place: 'Prismberry', bg: '#ffd60a', fg: '#0b0b0d', img: '/gear.webp', demo: 'race',
    lead: 'I built 110+ REST APIs for checkout, orders, vendor allocation, inventory and payments.',
    points: [
      'Built the vendor allocation engine: paid orders split by category, then a timed race decided by row locks.',
      'Integrated Razorpay with signature checks and idempotent webhooks. Order splitting, invoicing and allocation run as background jobs.',
      'Automated invoice PDFs, stored in S3 and emailed through SES, cutting manual invoice work by 70%.',
      'Added presigned S3 uploads for delivery-proof photos.',
      'Ran APScheduler with a Postgres job store in its own Kubernetes pod to prevent duplicate runs.',
      'Built JWT auth with rotating refresh tokens, Google OAuth, OTP, active-session lists and log out everywhere.',
      'Added payment recovery for orders that were paid but never confirmed, checked directly with Razorpay.',
      'Added push notifications with Firebase Cloud Messaging, with credentials kept in AWS SSM.',
      'Built invite-based onboarding for vendors and organizers, a 22-endpoint catalogue system, and Excel exports of orders.',
    ], stack: 'Python, FastAPI, PostgreSQL, SQLAlchemy, Alembic, Razorpay, Firebase, AWS, Kubernetes, Helm',
    links: [['Live site', 'https://exhibitiongear.com/'], ['API docs', 'https://rent-gear.prismberry.com/docs']] },
  { id: 'itjobxs', name: 'ITJOBXS', kind: 'Jobs and education site', place: 'Internship, remote', bg: '#55555f', img: '/jobs.webp',
    lead: 'I built web modules for a site with 5,000+ monthly users.',
    points: [
      'Developed responsive modules in PHP, JavaScript, MySQL, HTML and CSS.',
      'Built authentication, session management and reCAPTCHA filtering, reducing spam and fake job postings by 60%.',
      'Optimized MySQL queries in a 4-member team, improving overall page load performance by 30%.',
    ], stack: 'PHP, JavaScript, MySQL, HTML, CSS', links: [['Visit site', 'https://www.itjobxs.com']] },
  { id: 'shopper', name: 'Shopper', kind: 'eCommerce store', place: 'Personal project', bg: '#dcdce2', fg: '#0b0b0d', img: '/shop.webp',
    lead: 'A full-stack store with products, cart and orders.',
    points: ['Built 15+ REST APIs secured by JWT auth and role-based access.', 'Built the storefront in React with Redux Toolkit and TailwindCSS.'],
    stack: 'React, Redux Toolkit, Node.js, Express, MongoDB, TailwindCSS', links: [['Open the store', 'https://ecommerce-website-w79n.vercel.app/']] },
]

export const stats = [['110+', 'REST APIs on ExhibitionGear'], ['14', 'features shipped on AgentIQ'], ['3,000+', 'lines of pytest tests']]
export const tools = ['Python', 'FastAPI', 'PostgreSQL', 'TypeScript', 'React', 'MCP', 'OpenAI', 'AWS', 'Docker', 'Kubernetes', 'Temporal', 'Node.js', 'MongoDB', 'MySQL', 'Keycloak', 'C++']

export const stops = [
  { when: 'Jan 2023 to Jun 2023', name: 'ITJOBXS', role: 'Software Developer Intern, remote', points: ['Web modules for 5,000+ monthly users', '60% less spam and fake postings'] },
  { when: 'Aug 2024 to May 2026', name: 'University of Delhi', role: 'Master of Computer Applications', points: ['Department of Computer Science, North Delhi'] },
  { when: 'Mar 2026 to now', name: 'Prismberry', role: 'Software Engineer, full time, Noida', points: ['AgentIQ, the AI agent platform', 'ExhibitionGear, the rental marketplace', 'Company acquired by eYantra Ventures'] },
]
export const education = stops[1]
export const skills = [
  ['Languages', 'Python, C++, JavaScript, TypeScript'],
  ['AI', 'OpenAI API, AI agents, Model Context Protocol (MCP), prompt engineering'],
  ['Backend and databases', 'FastAPI, Node.js, Express, REST APIs, PostgreSQL, MySQL, MongoDB'],
  ['Frontend', 'React, Redux Toolkit, HTML, CSS, TailwindCSS, Bootstrap'],
  ['Cloud and tools', 'AWS (S3, SQS, SES, EventBridge), Docker, Kubernetes, Keycloak, LocalStack, Temporal, Git, Linux, Postman, Swagger UI'],
  ['Core concepts', 'Data structures and algorithms, OOP, DBMS, operating systems'],
]
// Giant words the ball bounces across; `stop` picks the panel shown.
export const track = [['2023', 0, 0], ['ITJOBXS', 1, 0], ['2024', 0, 1], ['DELHI UNI', 1, 1], ['2026', 0, 2], ['PRISMBERRY', 1, 2], ['NOW', 1, 2]]

export const wins = [
  ['400+', 'problems solved on LeetCode, including graphs and dynamic programming'],
  ['5 stars', 'for Problem Solving on HackerRank'],
  ['AIR 807', 'All India Rank in NIMCET'],
  ['99.3', 'percentile in MAH-CET'],
  ['Under 200', 'All India Rank in CUET-PG'],
]
