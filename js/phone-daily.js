export const dailyLines=['今日も上品に、のんびりと。','未来でも、ひと休みは大切。','虹が出たら教えてね。','今日も地球は回ってるよ。','カレーでも食べていこう！','今日も好きなことを大切に。','無理せず、できることから。','のんびりいこうよ。','まあ、お茶でも飲んでいきなさい。','今日も美容に余念がないよ！'];
export function dailyHome(date=new Date()){
 const day=Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000);
 const id=((day%10)+10)%10,h=date.getHours();
 return {id,line:dailyLines[id],period:h>=5&&h<11?'morning':h>=11&&h<18?'day':'night'};
}
