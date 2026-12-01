export const CLUES=['Manager\'s note: "Night shift headcount: 0. Keep it that way. — H."','Whiteboard: a list of names, each crossed out. Yours is last.','Fridge note: "Never answer the 3rd floor phone after 8 pm."','The mirror fogs over: "YOU CLOCKED IN AT 9. YOU NEVER CLOCKED OUT."','Printer jam: a staff photo. Everyone smiles. One chair is empty — yours.'];
export const NPCS=[{n:'Maya',c:'#c0576b',hx:195,hy:162,leave:1020},{n:'Omar',c:'#3f6fa8',hx:355,hy:162,leave:1050},{n:'Dana',c:'#7a5ea8',hx:485,hy:162,leave:1080},{n:'Leo',c:'#4f9a77',hx:225,hy:302,leave:1000},{n:'Mr. Halvorsen',c:'#222',hx:780,hy:125,leave:1140}];
const L={Maya:[['Morning! The coffee machine is broken again.','Deadlines, deadlines. You finished the report?'],['Still here? The lights hum after dark. I would not stay.']],
Omar:[['Great quarter, right? Management loves us.','Dana says the third floor was closed years ago.'],['Did you hear footsteps upstairs? There is no upstairs.']],
Dana:[['Need a hand with the deck? Ask me.','If the phone rings after eight… let it ring.'],['Go home. Please. Before he notices you.']],
Leo:[['Free pizza Friday. Best part of the job.','I keep finding my coffee cold. And my chair turned around.'],['I am leaving. You should too. The corridor is longer at night.']],
'Mr. Halvorsen':[['Targets, people. Targets.','Stay late if you must. The building… appreciates dedication.'],['Overtime is a privilege. Do not make me repeat it.']]};
export const talk=(n,d,late)=>{const a=L[n][late?1:0];return a[(d+n.length)%a.length]};
const T=(id,name,type,due,cost)=>({id,name,type,due,cost,done:0});
export const mkTasks=d=>[T('m','Triage inbox','mail',660,15),T('r','Finish the report','type',810,25),T('s','Build presentation','slides',960,25),...(d>1?[T('m2','Client emails','mail',900,15)]:[]),...(d>2?[T('r2','Incident report','type',1000,20)]:[])];
export const ENDS={absorbed:['Absorbed','The building keeps you. Tomorrow, your desk is warm for the next shift.'],
whistle:['Whistleblower','You walk out with the photographs. By morning the company is gone — and so is your file.'],
promoted:['Employee of the Month','Flawless numbers. You never asked what the night shift was. Perhaps you should have.'],
together:['The Night Shift Ends','With your coworkers\' trust and the truth in hand, you all leave. The lights stay off for good.'],
quit:['Resignation','You hand in your badge. Some questions stay unanswered.']};
export const pick=S=>S.san<=0?'absorbed':S.truth>=4&&S.san>30?'whistle':S.rel>=3&&S.truth>=2?'together':S.perf>=9?'promoted':'quit';
