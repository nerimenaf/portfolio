// ADD A PROJECT = add an object here (+ optional image in /public/projects). Nothing else.
// category: "AI" | "Web" | "Full Stack" | "Gaming" | "Data" | "Other"   orbit: 1 (inner) .. 3 (outer)
// github/demo: real https URL, or "#"/"" when not available yet (GitHub hidden / "Coming soon").
export const categories=["AI","Web","Full Stack","Gaming","Data","Other"];
export const categoryColors={AI:"#a78bfa",Web:"#5fd0e6","Full Stack":"#7c9cff",Gaming:"#6ee7b7",Data:"#f0abfc",Other:"#cbd5e1"};

const p=project=>({
 description:"",
 longDescription:"",
 problem:"",
 solution:"",
 features:[],
 learned:"",
 image:"",
 screenshots:[],
 github:"#",
 demo:"#",
 status:"In progress",
 featured:true,
 ...project
});

export const projects=[
 p({
  id:"fifa-ultimate-hub",
  title:"FIFA Ultimate Hub",
  category:"Gaming",
  orbit:1,
  technologies:["React","React Router","Bootstrap","Chart.js","Framer Motion","localStorage","Vite"],
  description:"A football hub for exploring players, teams and matches, with analytics and a Fantasy XI builder.",
  longDescription:"FIFA Ultimate Hub is a React football dashboard inspired by the FIFA games. It brings players, teams, matches and analytics into one responsive interface, with favorite players, squad views and a Fantasy XI builder that tracks budget and team chemistry.",
  problem:"Football fans have to jump between different sites to compare players, check squads, follow matches and build a fantasy lineup.",
  solution:"The app centralises football data in one dashboard with searchable players, team pages, match filters, interactive charts and a saved Fantasy XI lineup.",
  features:[
   "Player directory with filters for nation, team and favorites, plus rating, age and name sorting.",
   "Player comparison and favorite players saved in the browser.",
   "Team pages with squad rosters, club details and key player stats.",
   "Matches page with live, upcoming and finished filters and kick-off details.",
   "Analytics dashboard with goals scored/conceded, team form, top scorers and win percentage charts.",
   "Fantasy XI builder with formations, budget tracking, team chemistry and saved lineups.",
   "Responsive Bootstrap layout with a light/dark theme toggle."
  ],
  learned:"Building a multi-page React application with routing, data-driven components, Chart.js visualisations, localStorage persistence and state-heavy features such as budget and chemistry calculations.",
  demo:"https://fifa-ultimate-hub-2027-l1i1.vercel.app/",
  status:"Live"
 }),
 p({id:"area7",title:"Area7",category:"Web",orbit:1,technologies:["React"]}),
 p({id:"ai-quiz-generator",title:"AI Quiz Generator",category:"AI",orbit:2,technologies:["Python","NLP"]}),
 p({id:"formation-management",title:"Formation Management",category:"Full Stack",orbit:2,technologies:["React","Node.js"]}),
 p({id:"drop-n-go",title:"Drop'n Go",category:"Full Stack",orbit:2,technologies:["React","Node.js"]}),
 p({
  id:"mini-store",
  title:"Mini Store",
  category:"Web",
  orbit:3,
  technologies:["React","React-Bootstrap","Bootstrap","CSS","Vite"],
  description:"A responsive e-commerce storefront with a promotional carousel, product grid and cart-style interactions.",
  longDescription:"Mini Store is a front-end e-commerce demo built with React and React-Bootstrap. It includes a promotional carousel, featured products with quick-view modals, category navigation and an add-to-cart interaction.",
  problem:"A small online shop needs a clean, responsive storefront that presents promotions and products clearly.",
  solution:"The store uses reusable product cards and modals, a promotional carousel and Bootstrap's responsive grid to create a familiar shopping experience on any screen size.",
  features:[
   "Hero carousel with Summer Collection, Best Deals and New Arrivals.",
   "Featured products grid with images, names and prices.",
   "Quick-view product modal with an Add to Cart action.",
   "Navigation for Home, Products, Categories, About and Contact.",
   "Responsive layout built with React-Bootstrap."
  ],
  learned:"Practising reusable React components, props-driven product data, modal interactions and responsive UI composition with React-Bootstrap.",
  demo:"https://my-store-frontend-ochre.vercel.app/",
  status:"Live"
 }),
 p({
  id:"travel-destinations",
  title:"Wanderlist – Travel Destinations",
  category:"Web",
  orbit:2,
  technologies:["React 18","Vite","React Router","React-Bootstrap","localStorage"],
  description:"A travel discovery app for browsing, searching and adding curated destinations.",
  longDescription:"Wanderlist is a React travel guide where you can explore curated destinations, compare trip details and add your own places. Every destination has a detail page with price, flight duration, airline, best season and rating.",
  problem:"Planning a trip often means piecing together destination ideas, prices and travel details from scattered sources.",
  solution:"Wanderlist brings destinations into one browsable catalogue with search, rating filters, detailed trip pages and a form for adding new places that stay saved in the browser.",
  features:[
   "Browse a curated catalogue of destinations with featured escapes.",
   "Search by destination name and filter by minimum rating.",
   "Detail pages with price, flight duration, airline, best season and description.",
   "Add new destinations with a photo, country, price and rating.",
   "User-added destinations persist in localStorage after a refresh.",
   "Five routes built with React Router and a responsive React-Bootstrap layout."
  ],
  learned:"Working with React Hooks, client-side routing, controlled forms, image uploads as data URLs and localStorage to build a complete CRUD-style experience without a backend.",
  demo:"https://travel-destinations-kappa.vercel.app/",
  status:"Live"
 }),
 p({
  id:"contact-book",
  title:"ContactBook",
  category:"Web",
  orbit:3,
  technologies:["React","Axios","JSONPlaceholder API","CSS","Vite"],
  description:"A searchable contact directory powered by the JSONPlaceholder API.",
  longDescription:"ContactBook is a French-language React app that fetches users from the JSONPlaceholder API and presents them as a clean contact directory. Each contact card shows the person's email, phone, website, address and company.",
  problem:"Finding a specific person in a long contact list is slow without quick search and well-organised contact details.",
  solution:"The app loads contacts from an API, displays them in responsive cards and filters the list instantly as the user types a name.",
  features:[
   "Loads contacts from the JSONPlaceholder API with Axios.",
   "Instant search by contact name.",
   "Contact cards with email, phone, website, address and company.",
   "Avatar initials and a responsive card layout.",
   "Loading and error states for the API request."
  ],
  learned:"Fetching remote data with Axios, handling loading and error states, and building a searchable list interface in React.",
  demo:"https://contact-book-bay.vercel.app/",
  status:"Live"
 }),
 p({
  id:"game-library",
  title:"Game Library",
  category:"Gaming",
  orbit:3,
  technologies:["React","Redux Toolkit","React-Redux","Vite","CSS"],
  description:"A Redux Toolkit game collection manager for adding, editing and deleting games.",
  longDescription:"Game Library is a React and Redux Toolkit app for managing a personal game collection. It starts with sample games and lets you add new titles, update their details or remove them from the library.",
  problem:"Keeping track of games across different platforms, genres and prices is difficult without a single organised list.",
  solution:"The app keeps the collection in a Redux Toolkit slice and provides a form plus game cards to create, edit and delete entries with immediate UI updates.",
  features:[
   "Add games with title, genre, platform, price and cover image.",
   "Edit existing game details in an inline form.",
   "Delete games from the collection.",
   "Redux Toolkit store for predictable state updates.",
   "Game cards showing cover, genre, platform and price.",
   "Sample library with FIFA 24, The Legend of Zelda and Minecraft.",
   "Empty state when the library has no games."
  ],
  learned:"Using Redux Toolkit slices and reducers, connecting React components with React-Redux hooks, and handling CRUD flows in a structured way.",
  demo:"https://tp-6-redux.vercel.app/",
  status:"Live"
 }),
 p({
  id:"whatsapp-web",
  title:"WhatsApp Web Clone",
  category:"Web",
  orbit:1,
  technologies:["React","Vite","CSS"],
  description:"A responsive WhatsApp Web-inspired chat interface with conversations, search and message interactions.",
  longDescription:"A front-end recreation of the WhatsApp Web experience, built with reusable React components and mock conversation data. It includes a chat sidebar, conversation view, contact search, message search, emoji picker, attachment menu and chat actions.",
  problem:"Recreating a familiar messaging interface is a practical way to practise complex UI state and responsive layout work.",
  solution:"The clone uses React state to switch between chats, filter conversations, search messages and send new messages, with a desktop layout that adapts to mobile screens.",
  features:[
   "Conversation list with All, Unread, Favorites and Groups filters.",
   "Search chats and search inside messages.",
   "Chat view with sent and received bubbles, timestamps and read receipts.",
   "New chat panel with contact search and a group option.",
   "Emoji picker, attachment menu and voice message button.",
   "Chat actions for contact info, mute/unmute, close, delete and report.",
   "Responsive layout with a back-to-chats control on smaller screens."
  ],
  learned:"Managing complex UI state in React, building reusable chat components, handling search and filters, and recreating a familiar responsive interface.",
  demo:"https://whatsappweb-eight.vercel.app",
  status:"Live"
 }),
 p({id:"smart-agriculture",title:"Smart Agriculture",category:"AI",orbit:3,technologies:["Python","Machine Learning"]})
];
