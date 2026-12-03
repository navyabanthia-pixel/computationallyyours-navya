// Earlier Chhaya experiments: the original paths and emotion colours.
const feelings={Anger:['#76202B','#A82930','#C63737','#DF533D','#E77C5D','#EEA080'],Sadness:['#1C365E','#224B7E','#2866A4','#4785B9','#759FCA','#A1BDDA'],Joy:['#98600A','#B77708','#D99A08','#E9AF24','#F0C455','#F3D989'],Anxiety:['#48235F','#67357E','#8851AB','#A168BC','#B992CC','#D1B6DC'],'Feeling left out':['#6F315F','#9D3C7A','#C45999','#D475AD','#DF99BE','#E8BBD1'],Calm:['#184E4A','#246A60','#358577','#53A18E','#80B9A8','#AAD1C2']};
export function drawEarlier(pen,p,chance,page,version){
 const left=page.margin,top=page.margin,width=page.width-2*left,height=page.height-2*top,count=Math.round(p.swirls??(version==='1'?3:7)),strength=p.strength??1,lines=Math.round(p.lines??2100),centres=[];
 for(let i=0;i<count;i++)centres.push({x:version==='1'?(i+1)/(count+1):0.12+0.76*((i+0.5)/count),y:version==='1'?0.42+chance.random()*0.16:0.26+chance.random()*0.48,direction:i%2?-1:1});
 const mixed=Object.values(feelings),selected=feelings[p.emotion],palettes=selected?mixed.map(()=>selected):mixed,groups=version==='1'?1:6;
 for(let c=0;c<groups;c++)for(let i=c;i<lines;i+=groups){
  pen.stroke(version==='1'?'#111111':palettes[c][Math.floor(i/groups)%6]).weight(version==='1'?0.06:0.22);
  let x=chance.random(),y=chance.random();const points=[];
  for(let step=0;step<210;step++){if(x<0||x>1||y<0||y>1)break;points.push([left+x*width,top+y*height]);let vx=0.34,vy=0.04*Math.sin(x*7+y*5);for(const centre of centres){const dx=x-centre.x,dy=y-centre.y,d2=dx*dx+dy*dy+0.00085;vx+=centre.direction*-dy*0.085*strength/d2;vy+=centre.direction*dx*0.085*strength/d2}const size=Math.hypot(vx,vy)||1;x+=vx/size*0.0023;y+=vy/size*0.0023}if(points.length>1)pen.polyline(points);
 }
}
