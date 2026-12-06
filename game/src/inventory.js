import {names} from './state.js';
import {say} from './dialogue.js';
export function add(s,item){if(!s.inventory.includes(item))s.inventory.push(item);}
export function remove(s,item){s.inventory=s.inventory.filter(i=>i!==item);s.selected=null;}
export function inventoryClick(s,index,audio){const item=s.inventory[index];if(!item)return;if(s.selected==='cog'&&item==='watch'||s.selected==='watch'&&item==='cog'){if(!s.repaired){say(s,'WREN','The cog’s missing tooth would jam the watch. I need the workbench.');return;}remove(s,'cog');s.fixed=true;s.selected=null;audio.chime();say(s,'WREN','A tooth of new brass. An old promise, ticking again. I should return the watch.');return;}s.selected=s.selected===item?null:item;audio.tone(460,.05);say(s,'WREN',s.selected?`${names[item==='watch'&&s.fixed?'fixed':item==='cog'&&s.repaired?'repaired':item]} selected. Choose something in the scene, or another item.`:'Hands free.');}
