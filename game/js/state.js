export const S={};
export const fresh=()=>Object.assign(S,{day:1,t:540,view:'office',px:100,py:168,tasks:[],perf:0,truth:0,rel:0,san:100,clues:[],talked:{},over:0});
export const save=()=>localStorage.setItem('overtime-save',JSON.stringify(S));
export const has=()=>!!localStorage.getItem('overtime-save');
export const load=()=>has()&&(Object.assign(S,JSON.parse(localStorage.getItem('overtime-save'))),true);
