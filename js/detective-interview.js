const chatter=['お茶の時間も大切ですわ。お気に入りのカップで飲むと格別ですの。','未来でも、今日の思い出は大切にしたいね。','虹を見つけると、ちょっと得した気分になるよ。','今日は雲を眺めてのんびりしたいな。','カレーの香りって元気が出るよね！','大切な人にありがとうを伝えたいな。','今日の素敵な出来事も記録しておこう。','お昼寝の場所を探しているんだ。','まあ、お茶でも飲んでいきなさい。','美容の話なら何時間でもできるよ！'];
export function smallTalk(person){return chatter[person?.image]??'ゆっくり話を聞いてくれてありがとう。';}
export function interviewProgress(c,seen){return c.suspects.map(p=>({id:p.id,heard:seen.includes(p.id)}));}
export function availableEvidence(c,seen){return c.clues.filter(x=>seen.includes(x.id));}
export function neutralReaction(person){return `${person.name}「その証拠については、新しく話せることはないよ。」`;}
