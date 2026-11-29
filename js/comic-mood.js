// Gentle visual cues inferred from dialogue; no changes to character photos.
export function comicMood(line){
 const s=String(line??'');
 if(/寝|休憩|のんびり|お茶|昼寝/.test(s))return {kind:'calm',symbol:'♪'};
 if(/大好き|恋|告白|愛情/.test(s))return {kind:'love',symbol:'♡'};
 if(/[？?]|どうして|なぜ/.test(s))return {kind:'question',symbol:'？'};
 if(/……|困|失敗|できない|足り/.test(s))return {kind:'awkward',symbol:'…'};
 if(/ありがとう|嬉し|素敵|最高|すごい|お祝い/.test(s))return {kind:'happy',symbol:'✦'};
 if(/[！!]/.test(s))return {kind:'surprise',symbol:'！'};
 return {kind:'neutral',symbol:''};
}
