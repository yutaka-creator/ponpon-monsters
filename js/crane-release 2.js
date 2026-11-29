// Remove inherited transport momentum without teleporting the prize.
export function releasePrize(prize){
 const body=prize?.userData?.body;
 if(!body)return;
 body.setLinvel({x:0,y:0,z:0},true);
 body.setAngvel({x:0,y:0,z:0},true);
}
