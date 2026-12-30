'use strict';
/* EDIT ME: every word, link and project on the site lives in this file. */
const ME = {
  first: 'Aloys', last: 'Kent', role: 'Game UI Engineer', place: 'Abuja, Nigeria',
  email: 'buildwithaloys@gmail.com',
  phone: '', /* set in private.js, which stays off GitHub */
  about: "I'm a game UI engineer with over 3 years designing and building interfaces for console, PC and mobile. I also build software and AI automation. Arcane, Blood of Zeus and the Overwatch cinematics shaped my taste.",
  patch: 'Abuja, Nigeria. Open to full-time, contract and freelance work. Pick a line to connect.'
};
const FAB = 'https://www.fab.com/listings/8e5727a5-20f0-46e7-8f07-c262feeff415';

/* Videos: put an .mp4 beside the site and set file:'assets/name.mp4' to host it yourself. Otherwise it uses Vimeo. */
/* "solved" is hidden while empty. Write one real problem you fixed on each project. */
const PROJECTS = [
  { id: 'scifi', title: 'Sci-fi UI Pack', tags: ['unreal'], sub: 'Unreal Engine 5, UI kit on Fab', cover: 'sf-quest',
    lead: 'A sci-fi multiplayer UI kit for a studio that sells game assets. I took it from user flow and wireframes to working widgets in Unreal Engine 5.2.',
    solved: '',
    stats: [['UE 5.2', 'Engine'], ['Fab', 'Marketplace'], ['Design + build', 'My part']],
    did: [['Materials', 'UI materials built in the Unreal material editor'], ['Widgets', 'Modular widgets made for reuse'], ['Data', 'Data tables, so buyers can change content'], ['HUD', 'HUD behaviour and interactions'], ['Screens', 'Shop, character select, quests, settings, socials'], ['Localization', 'Settings translated into up to five languages'], ['Docs', 'Documentation for dropping the kit into a game']],
    videos: [{ id: '996345679', title: 'Full walkthrough', len: '1:58', frames: ['v-sf1', 'v-sf2', 'v-sf3', 'v-sf4'], file: '' }],
    shots: ['v-sf2', 'v-sf1', 'sf-home', 'sf-quest', 'sf-settings', 'sf-wheel', 'sf-wire'], wheel: true,
    links: [['See it on Fab', FAB], ['ArtStation', 'https://www.artstation.com/artwork/rlE5vG']],
    credit: 'Published on Fab by Chiaka Chima. Weapons are the property of Chigraphical Illustrations.' },
  { id: 'warlord', title: 'Warlord', tags: ['unreal'], sub: 'Unreal Engine, menus and pause flow', cover: 'v-wl2',
    lead: 'Game UI for Warlord: title screen, settings and pause menu, in torn red, black and white.',
    solved: '',
    stats: [['Unreal', 'Engine'], ['PC', 'Preview build'], ['Menus', 'My part']],
    did: [['Title', 'Start screen'], ['Settings', 'Sound, graphics and controls'], ['Pause', 'Current mission with resume, settings and exit']],
    videos: [{ id: '995757408', title: 'Menus in motion', len: '1:32', frames: ['v-wl1', 'v-wl2', 'v-wl3', 'v-wl4'], file: '' }],
    shots: ['v-wl3', 'v-wl4', 'wl-title', 'wl-pause'],
    links: [['ArtStation', 'https://www.artstation.com/artwork/aokK58']],
    credit: 'Warlord is the property of Just Art Animation Studio.' },
  { id: 'ludobet', title: 'Ludo Wins', tags: ['unity', 'mobile'], sub: 'Unity, casual mobile game UI', cover: 'lb-kit',
    lead: 'UI for a casual Ludo game for 2 to 4 players with a betting wallet. I covered navigation, the wallet, buttons, icons and cards.',
    solved: '',
    stats: [['Unity', 'Engine'], ['Mobile', 'Platform'], ['2 to 4', 'Players']],
    did: [['Wallet', 'Funding and withdrawal screens'], ['Match', 'Room codes, invites and placing a stake'], ['Kit', 'Buttons, tabs, icons and mode cards'], ['Flow', 'Store, home, friends and wallet navigation']],
    videos: [{ id: '998781929', title: 'Shop, staking and rooms', len: '1:19', frames: ['v-l21', 'v-l22', 'v-l23', 'v-l24'], file: '', tall: true }, { id: '998784808', title: 'Sign up and loading', len: '0:39', frames: ['v-l11', 'v-l12', 'v-l13'], file: '', tall: true }],
    shots: ['lb-wallet', 'lb-kit'],
    links: [['ArtStation', 'https://www.artstation.com/artwork/yDLYz9']],
    credit: '' }
];
const MENU = [
  ['work', 'Work', '3 game UI projects'], ['marketplace', 'Marketplace', 'Sci-fi UI Pack on Fab'], ['resume', 'Résumé', 'One page'],
  ['about', 'About', 'Three hats, one toolkit'], ['contact', 'Contact', 'Open to work']
];
const CONTACT = [
  ['Email', 'mailto:' + ME.email, ME.email],
  ['LinkedIn', 'https://www.linkedin.com/in/aloys-kent-5b1261211/', 'aloys-kent'],
  ['Instagram', 'https://www.instagram.com/aloys_kent01/', '@aloys_kent01'],
  ['ArtStation', 'https://www.artstation.com/aloyskent6', 'aloyskent6']
];
const HATS = [['UI artist', 'Panels, buttons, icons and motion'], ['UI programmer', 'Unreal widgets and Blueprints, Unity UI Toolkit'], ['Product developer', 'Software and AI automation']];
const TOOLS = ['Unreal Engine', 'Unreal materials', 'Blueprints', 'Unity', 'UI Toolkit', 'Figma', 'Photoshop', 'Illustrator', 'HUD design', 'UX design', 'Prototyping', 'UI animation'];
