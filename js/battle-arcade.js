export function createArcade(player){return {player,stage:0,opponents:[...Array.from({length:10},(_,i)=>i).filter(i=>i!==player),player],cleared:false};}
export function arcadeDifficulty(stage){return stage<2?0:stage<5?1:stage<8?2:stage===8?3:4;}
export function advanceArcade(a,winner){if(a.cleared)return 'clear';if(winner!==0)return 'retry';if(a.stage===9){a.cleared=true;return 'clear';}a.stage++;return 'next';}
export const ENDINGS=['品格ある言葉で、みんなのお茶会を開いた。','未来にも優しい言葉を届けに旅立った。','虹の下でみんなの素敵なところを見つけた。','世界中にありがとうを届けた。','心まで温まるカレー会を開いた。','みんなに愛情いっぱいの手紙を書いた。','感謝の言葉を大切に保存した。','みんなでのんびり昼寝した。','ライバル全員にお茶をいれた。','みんなの素敵なところを美容ノートに書いた。'];
