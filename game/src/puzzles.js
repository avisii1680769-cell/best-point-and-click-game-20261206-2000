import {say,sailor} from './dialogue.js';
import {add,remove} from './inventory.js';
export function activate(s,id,audio){const item=s.selected;
if(id==='door'){s.scene=s.scene==='workshop'?'square':'workshop';s.player.x=s.scene==='square'?220:960;s.player.targetX=s.player.x;s.selected=null;say(s,'WREN',s.scene==='square'?'Rain holds the square in silver threads. The sailor left a cart beside the fountain.':'The workshop smells of warm brass and cedar.');return;}
if(id==='sailor'){if(item==='watch'&&s.fixed){remove(s,'watch');s.mode='win';s.flash=2;audio.chime();sailor(s);}else sailor(s);return;}
if(id==='heart'){if(item==='key'&&!s.wound){s.wound=true;s.selected=null;s.flash=.5;audio.chime();audio.slide();say(s,'WREN','The Heart is beating! A little drawer has slipped open beneath the pendulum.');}else if(item==='watch'&&s.fixed){remove(s,'watch');s.mode='win';s.flash=2;audio.chime();sailor(s);}else say(s,'WREN',s.wound?'Every clock follows its heartbeat. The open drawer smells faintly of the sea.':'Aldous’s note: “Wind the Heart before midnight, or the town’s time stops.” The Brass Key fits.');return;}
if(id==='drawer'){add(s,'cog');s.cog=true;audio.tone(700,.13);say(s,'WREN','A cogwheel, wrapped in a letter: “One lost tooth. A new beginning. Use the bench.”');return;}
if(id==='bench'){if(item==='cog'&&!s.repaired){s.repaired=true;s.selected=null;s.flash=.3;audio.slide();say(s,'WREN','File, fit, polish. A new brass tooth sits snugly in the old cog.','Now select the repaired cog and then the pocket watch in my bag.');}else say(s,'WREN','A file, spare brass, a tiny vise. Everything needed to mend a cog’s missing tooth.','A pencilled note: “Oil silences friction. Patience mends the teeth.”');return;}
if(id==='cart'){if(!s.oil){s.oil=true;add(s,'oil');say(s,'WREN','Clock Oil. The sailor’s label reads: “For a quieter Heart. Never for the fountain.”');audio.tone(600,.1);}else say(s,'WREN','A salt-stained coat. Two tickets for tomorrow’s tide. He was expecting someone.');return;}
if(id==='window'){say(s,'WREN','The rain runs downward. For now, so does time.','On the glass, Aldous traced a little ship. I thought he never left this room.');return;}
if(id==='fountain'){say(s,'WREN','The water hangs between one second and the next. The Heart must keep beating.');return;}
if(id==='notice'){say(s,'WREN','“ALDOUS: passage booked on the morning tide. Apprentice to mind the shop.”','He did not disappear. He trusted me to open the next chapter.');return;}
if(id==='watch'){say(s,'WREN','The cradle is empty; his watch is already in my bag. A repaired cog will fit it.');return;}
}
export function useOil(s,id,audio){if(s.selected==='oil'&&id==='heart'){s.oiled=true;s.selected=null;audio.tone(350,.2);say(s,'WREN','One drop. The Heart’s rough ticking softens into a purr. Aldous would approve.');return true;}return false;}
