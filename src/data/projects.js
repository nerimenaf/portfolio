// ADD A PROJECT = add an object here (+ optional image in /public/projects). Nothing else.
// category: "AI" | "Web" | "Full Stack" | "Gaming" | "Data" | "Other"   orbit: 1 (inner) .. 3 (outer)
// github/demo: real https URL, or "#"/"" when not available yet (GitHub hidden / "Coming soon").
export const categories=["AI","Web","Full Stack","Gaming","Data","Other"];
export const categoryColors={AI:"#a78bfa",Web:"#5fd0e6","Full Stack":"#7c9cff",Gaming:"#6ee7b7",Data:"#f0abfc",Other:"#cbd5e1"};
const p=(id,title,category,orbit,technologies)=>({id,title,category,orbit,technologies,
 description:"PLACEHOLDER: one-line summary of this project.",longDescription:"PLACEHOLDER: longer overview.",
 problem:"PLACEHOLDER: what problem does it solve?",solution:"PLACEHOLDER: how does it solve it?",
 features:["PLACEHOLDER feature one","PLACEHOLDER feature two"],learned:"PLACEHOLDER: what you learned.",
 image:"",screenshots:[],github:"#",demo:"#",status:"In progress",featured:true});
export const projects=[
 p("fifa-ultimate-hub","FIFA Ultimate Hub","Gaming",1,["React","Vite"]),
 p("area7","Area7","Web",1,["React"]),
 p("ai-quiz-generator","AI Quiz Generator","AI",2,["Python","NLP"]),
 p("formation-management","Formation Management","Full Stack",2,["React","Node.js"]),
 p("drop-n-go","Drop'n Go","Full Stack",2,["React","Node.js"]),
 p("mini-store","Mini Store","Web",3,["React","CSS"]),
 p("smart-agriculture","Smart Agriculture","AI",3,["Python","Machine Learning"])
];
