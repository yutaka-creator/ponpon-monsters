export function createArcade(player){return {player,stage:0,opponents:[...Array.from({length:10},(_,i)=>i).filter(i=>i!==player),player],cleared:false};}
export function arcadeDifficulty(stage){return stage<2?0:stage<5?1:stage<8?2:stage===8?3:4;}
export function advanceArcade(a,winner){if(a.cleared)return 'clear';if(winner!==0)return 'retry';if(a.stage===9){a.cleared=true;return 'clear';}a.stage++;return 'next';}
export const ENDINGS=['品格ある言葉で、みんなのお茶会を開いた。','未来にも優しい言葉を届けに旅立った。','虹の下でみんなの素敵なところを見つけた。','世界中にありがとうを届けた。','心まで温まるカレー会を開いた。','みんなに愛情いっぱいの手紙を書いた。','感謝の言葉を大切に保存した。','みんなでのんびり昼寝した。','ライバル全員にお茶をいれた。','みんなの素敵なところを美容ノートに書いた。'];
export const MISSIONS=['世界一素敵なお茶会を開く','未来から失われた褒め言葉を探す','世界中に虹と笑顔を届ける','世界中のありがとうを集める','世界一味のあるポンポンになる','みんなに愛を届ける','優しさのデータを収集する','最高のお昼寝場所を探す','みんなの頑張りを褒めて回る','世界一の褒め上手になる'];
export function loadArcade(storage,player){const a=createArcade(player);try{const v=JSON.parse(storage?.getItem('ponpon-arcade-progress-'+player));if(v&&Number.isInteger(v.stage)&&v.stage>=0&&v.stage<10)a.stage=v.stage;}catch{}return a;}
export function saveArcade(storage,a){try{if(a.cleared)storage?.removeItem('ponpon-arcade-progress-'+a.player);else storage?.setItem('ponpon-arcade-progress-'+a.player,JSON.stringify({stage:a.stage}));}catch{}}
export function storyLine(a){return a.stage===9?'最後の相手は自分自身。自分の素敵なところも見つけよう。':a.stage===0?`旅の目的：${MISSIONS[a.player]}`:'新しい出会い。相手の素敵なところを見つけよう。';}
