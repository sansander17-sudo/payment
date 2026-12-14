function brush(canvas) {
  const ctx = canvas.getContext('2d');
  return (x,y,w,h,color) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
  };
}
const draw = brush(document.querySelector('#cat'));
const palette = {x:'#392938',w:'#fffefa',s:'#f3dccc',p:'#ff9ca9',o:'#ff955c',d:'#df6149',r:'#fa4865'};
const sprite = [
'....xxx.............xxx....',
'....xwxx...........xxwx....',
'...xxwwxx.........xxwwxx...',
'...xwppwxxxxxxxxxxxwppwx...',
'...xwppwwwwwwwwwwwwwppwx...',
'...xwwwwwwwwwwwwwwwwwwwx...',
'..xxwwwwwwwwwwwwwwwwwwwxx..',
'..xwwwwwwwwwwwwwwwwwwwwwx..',
'..xwwwwxxwwwwwwwwwxxwwwwx..',
'..xwwwwxxwwwwwwwwwxxwwwwx..',
'..xwwwwxxwwwwxwwwwxxwwwwx..',
'..xwpppwwwxwwxwwxwwpppwwx..',
'..xswwwwwwwxxwxxwwwwwwwsx..',
'...xswwwwwwwwwwwwwwwwwsx...',
'.xxxxxxxxxxxxxxxxxxxxxxxxx.',
'.xooooxxxxoooooooooxxxxoxx.',
'.xoooxwwwwxoooooooxwwwwxox.',
'.xxxxxswwsxxxxxxxxxswwsxxx.',
'..xoooxxxxoooooooooxxxxox..',
'..xowooooooooooooooooooodx.',
'..xowooooooooooooooooooodx.',
'..xowoooowwwooowwwoooooodx.',
'..xowooowwwwwowwwwwooooodx.',
'..xooooowwwwwwwwwwwooooodx.',
'..xoooooowwwwwwwwwoooooodx.',
'...xoooooowwwwwwwoooooodx..',
'...xdoooooowwwwwooooooddx..',
'....xdoooooowwwooooooddx...',
'.....xxdddddowdddddddxx....',
'.......xxxxxxxxxxxxxx......'
];
draw(12,30,32,2,'#eddbca');
draw(36,20,9,8,palette.x);
draw(37,21,7,6,palette.o);
draw(37,22,6,4,palette.x);
draw(38,23,4,2,'#fffaf0');
sprite.forEach((row,y)=>[...row].forEach((c,x)=>{
  if(palette[c]) draw(x+13,y+1,1,1,palette[c]);
}));
function sparkle(x,y,size,color) {
  draw(x-size,y,size*2+1,1,color);
  draw(x,y-size,1,2*size+1,color);
  if(size>2)draw(x-1,y-1,3,3,color);
}
sparkle(7,11,3,'#ffa830');
sparkle(47,16,2,'#ffa830');
sparkle(10,23,1,'#ff8075');
['.rr.rr.','rrrrrrr','rrrrrrr','.rrrrr.','..rrr..','...r...'].forEach((row,y)=>[...row].forEach((c,x)=>{
  if(c==='r')draw(41+x,y+3,1,1,palette.r);
}));
draw(42,4,1,1,'white');

function landscape() {
  const canvas = document.querySelector('#scene');
  const scale = Math.max(3,Math.round(innerHeight/235));
  const w = canvas.width = Math.ceil(innerWidth/scale);
  const h = canvas.height = Math.ceil(innerHeight/scale);
  const rect = brush(canvas);
  let seed=123;
  const random = () => (seed=seed*16807%2147483647)/2147483647;
  const sky=canvas.getContext('2d').createLinearGradient(0,0,0,h*.8);
  sky.addColorStop(0,'#79c6fa');
  sky.addColorStop(1,'#e2faff');
  rect(0,0,w,h,sky);
  function disk(x,y,r,color) {
    for(let j=-r;j<=r;j++){
      const a=Math.round(Math.sqrt(r*r-j*j));
      rect(x-a,y+j,a*2+1,1,color);
    }
  }
  function cloud(x,y,r) {
    const puffs=[[0,.32],[.65,.65],[1.45,1],[2.3,.68],[3,.39]];
    for(const [offset,color] of [[3,'#c5ebff'],[0,'#fffef8']]){
      for(const [dx,size] of puffs){
        const radius=Math.round(size*r);
        disk(x+dx*r,y-radius+offset,radius,color);
      }
      rect(x-r*.42,y-r*.27+offset,r*3.9,r*.3+1,color);
    }
    rect(x-r,y+3,5,1,'white');
    rect(x+3.8*r,y+2,8,1,'white');
  }
  cloud(w*.12-25,h*.19,15);
  cloud(w*.81-18,h*.28,19);
  cloud(-23,h*.46,18);
  cloud(w*.9,h*.54,13);
  cloud(w*.31,h*.08,7);
  for(let i=0;i<w/11;i++){
    const x=random()*w,y=random()*h*.6;
    rect(x-1,y,3,1,'#ffffffac');rect(x,y-1,1,3,'#ffffffac');
  }
  for(let layer=0;layer<3;layer++){
    for(let x=0;x<w;x++){
      const y=h*(.66+layer*.085)+Math.sin(x*.035+layer*3)*10+Math.cos(x*.067+layer)*3;
      rect(x,y,1,h,['#87c8c6','#66ba9e','#479e83'][layer]);
      if(layer && random()<.16){
        const r=4+Math.floor(random()*8);
        disk(x,y,r,layer===1?'#66ba9e':'#479e83');
        disk(x,y-2,r-2,layer===1?'#7ccba0':'#57b47e');
      }
    }
  }
  for(let x=0;x<w;x++){
    const y=h*.85+7*Math.sin(x*.026-1);
    rect(x,y,1,h,'#a3dc70');rect(x,y,1,3,'#d5ee83');
    rect(x,h*.93+4*Math.cos(x*.041),1,h,'#83cc69');
  }
  for(let i=0;i<w*.85;i++){
    const x=random()*w,y=h*(.89+random()*.12);
    rect(x,y,2,1,random()<.5?'#c9ef79':'#64b95f');
    if(i%8===0){
      const c=['#fffdf4','#ffacc8','#ffe761'][i%3];
      rect(x,y,1,4,'#419956');
      rect(x-1,y+2,1,1,'#419956');
      rect(x-1,y,3,1,c);rect(x,y-1,1,3,c);rect(x,y,1,1,'#ff9445');
    }
  }
}
landscape();
window.addEventListener('resize',landscape);
