import { Hono } from 'hono'

const universePage = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1.0"/>
<meta name="theme-color" content="#080d16"/>
<meta name="description" content="Harsh Mishra — Full Stack Developer exploring MERN, AI integrations and thoughtful digital products."/>
<meta property="og:title" content="Harsh's Developer Universe | Harsh Mishra"/>
<meta property="og:description" content="Explore the work, skills and journey of Harsh Mishra — Full Stack Developer."/>
<meta property="og:type" content="website"/>
<title>Harsh's Developer Universe | Harsh Mishra</title>
<link rel="icon" type="image/svg+xml" href="/static/favicon.svg"/>
<link rel="stylesheet" href="/static/universe.css"/>
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
</head>
<body>
<div id="root"><main style="min-height:100vh;display:grid;place-items:center;color:#9aa8b9;font-family:Arial,sans-serif">Entering the developer universe…</main></div>
<script type="module" src="/static/universe.js"></script>
</body>
</html>`

const classicPage = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1.0"/>
<meta name="theme-color" content="#123c75"/>
<meta name="description" content="harshOS — Harsh Mishra's interactive desktop portfolio."/>
<title>Harsh Mishra — harshOS Classic</title>
<link rel="icon" type="image/svg+xml" href="/static/favicon.svg"/>
<link rel="stylesheet" href="/static/ui/assets/main.css"/>
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;450;500;550;600;650;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet"/>
</head>
<body>
<div id="root"></div>
<noscript><main><h1>Harsh Mishra — Full Stack Developer</h1><p>Computer Science Engineering student at A.K.S. University. MERN stack, AI integrations and web development.</p><a href="/static/Harsh_Resume.pdf">Download resume</a><a href="mailto:mishraharsh4353@gmail.com">Contact Harsh</a></main></noscript>
<script type="module" src="/static/ui/app.js"></script>
</body>
</html>`

const app = new Hono()

app.get('/', (c) => c.html(universePage))
app.get('/classic', (c) => c.html(classicPage))
app.get('/resume', (c) => c.redirect('/static/Harsh_Resume.pdf', 302))
app.get('/api/health', (c) => c.json({ status: 'ok', name: 'Harsh Developer Universe' }))

export default app
