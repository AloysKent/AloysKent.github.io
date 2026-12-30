'use strict';
/* The CV. Edit the text here: **bold** makes bold, [text](link) makes a link. */
const CV = {
  title: 'Game UI Engineer',
  highlight: 'Built the Sci-fi UI Pack for Unreal Engine 5, on sale on Fab',
  summary: 'Game UI engineer working end to end across PC, console and mobile games in Unreal Engine and Unity. I turn user flows and wireframes into clear, playable interfaces, build them as modular widgets, and connect them to game logic. My journey has also taken me through full-stack development and AI engineering, so I build UI the way a programmer does: reusable, data-driven and documented.',
  jobs: [
    { role: 'Game UI Engineer, Sci-fi UI Pack', dates: 'Dec 2023 – Jul 2024', org: 'Chi Graphical Illustrations Limited', source: 'Full-time', engine: 'Unreal Engine 5', points: [
      'Took a full multiplayer shooter UI kit from user flow, wireframes and mood board to working widgets in **Unreal Engine 5.2**, now on sale on [Fab](' + FAB + ').',
      'Designed and implemented the main menu, HUD, weapon wheel, shop, quests, socials, **character and weapon customization** and settings.',
      'Built the UI materials in the Unreal material editor, and **modular widgets** driven by data tables so buyers can change content without rebuilding screens.',
      'Localized the settings menu into **up to five languages** and documented the whole kit for integration into other games.'] },
    { role: 'Game UI Engineer, Warlord', dates: 'Aug 2023 – Nov 2023', org: 'Chi Graphical Illustrations Limited', source: 'Full-time · Client project under NDA', engine: 'Unreal Engine', points: [
      'Built the front end of a client game demo in **Unreal Engine**: title screen, main menu, settings and in-game pause menu.',
      'Created the torn red, black and white art style across buttons, panels and transitions.',
      'Built the sound, graphics and controls panels, with **keyboard and gamepad** layouts on one screen.'] },
    { role: 'Game UI Engineer, Ludo Wins', dates: 'Dec 2022 – May 2023', org: 'Freelance', source: 'Hired through LinkedIn', engine: 'Unity · Mobile', points: [
      'Built the whole interface for a casual mobile Ludo game for **2 to 4 players**, from the first asset to the working screens.',
      'Designed every asset, including the **game board**, buttons, icons, mode cards and pop-ups, as one consistent kit.',
      '**Programmed the UI in Unity** across the full player journey: sign-up, home, shop, friends, wallet, room codes, invites and staking.'] }
  ],
  skills: [
    ['Game UI', 'HUD design, menus, wireframes, user flows, UI animation, icons, localization, UX design'],
    ['UI Engineering', 'C#, Unreal widgets, Blueprints, UE materials, Unity UI Toolkit, Doozy UI, Playmaker'],
    ['Tools', 'Unreal Engine, Unity, Rive Editor, Figma, After Effects, Photoshop, Illustrator'],
    ['Platforms', 'PC, console and mobile · keyboard, mouse, touch and gamepad input']
  ],
  degree: 'B.Sc., Medical Microbiology', years: '2016 – 2021', school: 'Abia State University (ABSU)', extra: []
};
const cvText = s => s.replace(/&/g, '&amp;').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" target="_blank" rel="noopener"><b>$1</b></a>');
const cvLink = (t, u) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const cvHead = t => `<div class="sec" role="heading" aria-level="3">${t}</div>`;
const cvRow = (a, b) => `<div class="row"><b role="heading" aria-level="4">${cvText(a)}</b><span>${b}</span></div>`;
const cvHTML = () => `<div class="cv" id="paper">
<div class="nm" role="heading" aria-level="2">${ME.first} ${ME.last}</div><div class="ti">${CV.title}</div>
<div class="ct">${[ME.place, ME.phone, cvLink(ME.email, 'mailto:' + ME.email)].filter(Boolean).join(' · ')}</div>
<div class="ct">${cvLink('aloyskent-ui.netlify.app', 'https://aloyskent-ui.netlify.app/')} · ${cvLink('artstation.com/aloyskent6', 'https://www.artstation.com/aloyskent6')} · ${cvLink('linkedin.com/in/aloys-kent-5b1261211', 'https://www.linkedin.com/in/aloys-kent-5b1261211/')}</div>
<div class="hi">${CV.highlight}</div>
${cvHead('Summary')}<p>${CV.summary}</p>
${cvHead('Experience')}${CV.jobs.map(j => `<div class="job">${cvRow(j.role, j.dates)}<div class="su">${[j.org, j.engine, j.source].filter(Boolean).join(' · ')}</div><ul>${j.points.map(p => `<li>${cvText(p)}</li>`).join('')}</ul></div>`).join('')}
${cvHead('Skills')}${CV.skills.map(s => `<div class="sk"><b>${cvText(s[0])}</b><span>${s[1]}</span></div>`).join('')}
${cvHead('Education')}${cvRow(CV.degree, CV.years)}<div class="su">${CV.school}</div>${CV.extra.map(x => `<div class="ex">${cvText(x)}</div>`).join('')}</div>`;
