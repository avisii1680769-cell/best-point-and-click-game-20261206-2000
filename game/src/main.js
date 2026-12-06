import {createState} from './state.js';
import {createAudio} from './audio.js';
import {bindInput} from './input.js';
import {updateCharacter} from './character.js';
import {render} from './render.js';
import {hotspots} from './hotspots.js';
import {say,sailor} from './dialogue.js';
const canvas=document.querySelector('#game'),g=canvas.getContext('2d'),s=createState(),audio=createAudio();
function restart(){const muted=s.muted;Object.assign(s,createState());s.muted=muted;s.mode='play';say(s,'THE SAILOR','Take my stopped pocket watch. Only the Brass Key can wake the Heart Clock.');}
bindInput(canvas,s,audio,restart);
function update(dt){if(s.mode==='play'&&!s.help){const old=Math.floor(s.time);s.time+=dt;if(Math.floor(s.time)!==old)audio.tick();updateCharacter(s,dt,audio);}s.reveal=Math.min(s.line.length,s.reveal+dt*65);s.flash=Math.max(0,s.flash-dt);}
const shot=new URLSearchParams(location.search).get('shot');if(shot){s.mode='play';say(s,'THE SAILOR','Take my stopped pocket watch. Only your master’s Brass Key can wake the Heart Clock.');s.reveal=999;if(shot.includes('play')){s.wound=true;s.cog=true;s.inventory.push('cog');s.selected='cog';s.time=84;s.clicks=7;say(s,'WREN','The Heart is beating. This cog has lost a tooth — the workbench has spare brass and a file.');s.reveal=999;}if(shot.includes('end')){s.wound=true;s.cog=true;s.repaired=true;s.fixed=true;s.mode='win';s.inventory=['key','oil'];s.time=217;s.clicks=24;s.lines=16;sailor(s);s.reveal=999;}}
let last=0;function frame(now){const dt=last?Math.min((now-last)/1000,.05):0;last=now;update(dt);render(g,s);requestAnimationFrame(frame);}requestAnimationFrame(frame);
window.advanceTime=ms=>{for(let t=0;t<ms;t+=1000/60)update(Math.min(1000/60,ms-t)/1000);render(g,s);};
window.render_game_to_text=()=>JSON.stringify({mode:s.mode,scene:s.scene,coordinateSystem:'1200x800; origin top left; x right, y down',player:s.player,hotspots:hotspots(s),inventory:s.inventory,selected:s.selected,wound:s.wound,cog:s.cog,repaired:s.repaired,fixed:s.fixed,oiled:s.oiled,dialogue:s.line,dialogueStage:s.mode==='win'?'end':s.fixed?'watch fixed':s.wound?'heart wound':'before winding',clicks:s.clicks,lines:s.lines,muted:s.muted,help:s.help});
