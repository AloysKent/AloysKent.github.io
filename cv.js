'use strict';
/* The CV. Edit the text here: **bold** makes bold, [text](link) makes a link. */
const CV = {
  title: 'Game UI Engineer',
  highlight: 'Built the Sci-fi UI Pack for Unreal Engine 5, on sale on Fab',
  summary: 'Game UI engineer with a full-stack development background, working end to end across PC, console and mobile games. I turn user flows and wireframes into clear, playable interfaces, build them on modular Unreal Engine and Unity widgets, and connect them to game logic through to a working build.',
  jobs: [
    { role: 'AI Automation Engineer & Full-stack Developer, Freelance', dates: 'Jan 2026 – Present', sub: 'Upwork and independent clients', points: [
      '**JohaHQ**: built AI agents that answer and qualify enquiries across WhatsApp, Instagram, web chat, email and SMS, with CRM updates, follow-ups and calendar bookings tied to real availability.',
      '**Choice Fitz**: developed the e-commerce app for a bicycle, fashion and footwear business, and connected its Shopify store to Amazon Multi-Channel Fulfillment.',
      'Built n8n systems for sales outreach, customer support and marketing, plus **client intake for a law firm**, tested against real past cases before going live.'] },
    { role: 'Full-stack Developer, My Box Valet', dates: 'Aug 2025 – Sep 2025', sub: 'Storage and moving business · Ongoing maintenance', points: [
      'Developed the web app from customer registration and address validation to booking and **Stripe subscriptions**, with customer and driver dashboards.',
      'Built an **AI voice agent** that answers customer calls, captures the enquiry, summarizes each call and creates the lead.'] },
    { role: 'Marketplace Developer, BEXHUB', dates: 'Jan 2025 – Mar 2025', sub: 'Skill-exchange marketplace', points: [
      'Designed and built the marketplace **from scratch**: frontend, backend, database, member economy, Stripe payments and deployment.'] },
    { role: 'Game UI Developer, Chi Graphical Illustrations Limited', dates: 'Jun 2022 – Aug 2024', sub: 'Full-time · Game interfaces and marketplace assets', points: [
      '[Sci-fi UI Pack](' + FAB + '), Unreal Engine 5: took a full UI kit from user flow and wireframes to working widgets, including HUD, weapon wheel, shop, character select and settings in **up to five languages**.',
      '[Warlord](https://www.artstation.com/artwork/aokK58), Unreal Engine: designed and built the title screen, settings, controls and pause menu.',
      '[Ludo Wins](https://www.artstation.com/artwork/yDLYz9), Unity: designed the mobile UI for a 2 to 4 player game, covering sign-up, wallet, shop, match rooms and staking.',
      'Built level maps, weapon shops, power-ups and pause flows in Unity with **Doozy UI**, wired to game logic with **Playmaker**.'] }
  ],
  skills: [
    ['Game UI', 'HUD design, menus, wireframes, user flows, UI animation, icons, localization, UX design'],
    ['UI Engineering', 'Unreal widgets, Blueprints, UE materials, Unity UI Toolkit, Doozy UI, Playmaker'],
    ['Tools', 'Unreal Engine, Unity, Figma, Photoshop, Illustrator, Git'],
    ['Build & AI', 'JavaScript, TypeScript, React, Next.js, Node.js, Python · n8n, OpenAI and Claude APIs']
  ],
  degree: 'B.Sc., Medical Microbiology', years: '2016 – 2021', school: 'Abia State University (ABSU)',
  extra: ['**Certificates**: Bubble.io Frontend Developer (April 2026) · Claude Certification, Anthropic (April 2026)']
};
const cvText = s => s.replace(/&/g, '&amp;').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" target="_blank" rel="noopener"><b>$1</b></a>');
const cvLink = (t, u) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const cvHead = t => `<div class="sec" role="heading" aria-level="3">${t}</div>`;
const cvRow = (a, b) => `<div class="row"><b role="heading" aria-level="4">${cvText(a)}</b><span>${b}</span></div>`;
const cvHTML = () => `<div class="cv" id="paper">
<div class="nm" role="heading" aria-level="2">${ME.first} ${ME.last}</div><div class="ti">${CV.title}</div>
<div class="ct">${[ME.place, ME.phone, cvLink(ME.email, 'mailto:' + ME.email)].filter(Boolean).join(' · ')}</div>
<div class="ct">${cvLink('aloys-kent-site.vercel.app', 'https://aloys-kent-site.vercel.app/')} · ${cvLink('artstation.com/aloyskent6', 'https://www.artstation.com/aloyskent6')} · ${cvLink('linkedin.com/in/aloys-kent-5b1261211', 'https://www.linkedin.com/in/aloys-kent-5b1261211/')}</div>
<div class="hi">${CV.highlight}</div>
${cvHead('Summary')}<p>${CV.summary}</p>
${cvHead('Experience')}${CV.jobs.map(j => `<div class="job">${cvRow(j.role, j.dates)}<div class="su">${j.sub}</div><ul>${j.points.map(p => `<li>${cvText(p)}</li>`).join('')}</ul></div>`).join('')}
${cvHead('Skills')}${CV.skills.map(s => `<div class="sk"><b>${cvText(s[0])}</b><span>${s[1]}</span></div>`).join('')}
${cvHead('Education')}${cvRow(CV.degree, CV.years)}<div class="su">${CV.school}</div>${CV.extra.map(x => `<div class="ex">${cvText(x)}</div>`).join('')}</div>`;
