/* Blind strategies: no player board, guess outcomes or remaining count enter this module. */
(function(root){
"use strict";
const levels=["easy","normal","hard","expert"];
function create(level="normal",rng=Math.random){
 if(!levels.includes(level))throw new Error("Unknown difficulty");
 const pick=n=>Math.floor(rng()*n);
 const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=pick(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
 const order=()=>shuffle(Array.from({length:10},(_,i)=>i));
 let cycle=[],history=[],focus=order();
 function defense(){
  if(level==="easy")return order();
  if(level==="normal")return Array.from({length:10},()=>pick(10));
  if(level==="hard"){const pool=order().slice(0,3);return Array.from({length:10},(_,i)=>i<4?pool[0]:pool[pick(3)])}
  // Monochrome or two-color repeated core, randomized independently.
  const colors=order();return rng()<.5?Array(10).fill(colors[0]):Array.from({length:10},(_,i)=>i<7?colors[0]:colors[1]);
 }
 function guess(){
  let c;
  if(level==="easy")c=pick(10);
  else if(level==="normal"){if(!cycle.length)cycle=order();c=cycle.shift()}
  else if(level==="hard"){if(!cycle.length)cycle=order().flatMap(x=>[x,x]);c=cycle.shift()}
  else{
   // Alternate broad exploration with repeated-color sweeps. No outcome feedback.
   if(!cycle.length){const pass=Math.floor(history.length/10);cycle=pass%3===0?order():focus.flatMap(x=>Array(pass%3===1?3:5).fill(x));focus=order()}
   c=cycle.shift()
  }
  history.push(c);return c
 }
 return Object.freeze({defense,guess});
}
const api=Object.freeze({create,levels:Object.freeze(levels)});
if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.MindAI=api;
})(typeof globalThis!=="undefined"?globalThis:this);
