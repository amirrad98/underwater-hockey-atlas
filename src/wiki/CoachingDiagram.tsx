import coaching from '../../research/uwh_coaching_equipment.json' with { type: 'json' };
type Diagram = typeof coaching.diagramSpecs[number];
function Marker({x,y,label}:{x:number;y:number;label:string}) {
  return <g><circle cx={x} cy={y} r="7" fill="#18666c"/><text x={x} y={y+16} textAnchor="middle">{label}</text></g>;
}
function Drawing({spec}:{spec:Diagram}) {
  if(spec.id==='gear-system' && spec.nodes) {
    return <>{spec.nodes.map((node,i)=>{
      if(typeof node==='string') return null;
      const x=8+(i%2)*147, y=12+Math.floor(i/2)*51;
      return <g key={node.label}><rect x={x} y={y} width="137" height="44" rx="5" fill="#cde4e7"/>
        <text x={x+68} y={y+17} textAnchor="middle">{node.label}</text>
        <text x={x+68} y={y+33} textAnchor="middle">{node.group}</text></g>;
    })}</>;
  }
  if(spec.nodes){
    const nodes = spec.nodes.map(n=>typeof n === 'string' ? n : n.label);
    if(spec.kind==='cycle'){
      const layout=nodes.map((label,i)=>{
        const angle=i*2*Math.PI/nodes.length-Math.PI/2;
        return {label,x:150+90*Math.cos(angle),y:90+63*Math.sin(angle)};
      });
      return <><polygon points={layout.map(n=>[n.x,n.y].join(',')).join(' ')} fill="none" stroke="#23767a" strokeWidth="2"/>{layout.map(n=><g key={n.label}><circle cx={n.x} cy={n.y} r="6" fill="#18666c"/><text x={n.x} y={n.y+17} textAnchor="middle">{n.label}</text></g>)}</>;
    }
    if(spec.kind==='decision-map' || spec.kind==='decision-tree'){
      const branch=spec.kind==='decision-map'?2:3;
      return <>{nodes.map((label,i)=>{
        const y=18+i*29, outcome=i>=branch;
        return <g key={label}><path d={outcome ? `M14 ${18+(branch-1)*29} V${y} H38` : `M14 18 V${y}`} fill="none" stroke="#23767a"/><circle cx={outcome?38:14} cy={y} r="4" fill="#18666c"/><text x={outcome?48:24} y={y+3}>{label}</text></g>;
      })}</>;
    }
    if(spec.kind==='exploded-equipment-map' || spec.kind==='source-badges'){
      return <>{nodes.map((label,i)=>{
        const x=8+(i%2)*147, y=12+Math.floor(i/2)*45;
        return <g key={label}><rect x={x} y={y} width="137" height="34" rx="5" fill="#cde4e7"/><text x={x+68} y={y+20} textAnchor="middle">{label}</text></g>;
      })}</>;
    }
    return <>{nodes.map((name,i)=>{
      const y=20+i*30;
      return <g key={name}>{i>0 && <path d={`M18 ${y-24}v20`} stroke="#23767a"/>}<circle cx="18" cy={y} r="5" fill="#23767a"/><text x="32" y={y+4}>{name}</text></g>;
    })}</>;
  }
  if(spec.frames) return <>{spec.frames.map((frame,i)=><g key={i} transform={`translate(${i*100} 0)`}>
    <rect x="1" y="1" width="96" height="108" fill="#d7ecf0"/>
    {frame.players.map(([x,y],j)=><Marker key={j} x={x*95} y={y*100} label={String(j+1)}/>)}
    {(frame.playerPath ?? frame.puckPath) && <polyline points={(frame.playerPath ?? frame.puckPath)!.map(([x,y])=>[x*95,y*100].join(',')).join(' ')} stroke="#0c2a52" strokeDasharray="3 2"/>}
    <circle cx={frame.puck[0]*95} cy={frame.puck[1]*100} r="3" fill="#bd471f"/>
    <text x="48" y="126" textAnchor="middle">Stage {i+1}</text></g>)}</>;
  if(spec.shapes) return <><rect x="60" y="45" width="180" height="108" rx="48" fill="none" stroke="#23767a" strokeDasharray="5 4"/><ellipse cx="150" cy="99" rx="12" ry="19" fill="#18666c"/><circle cx="120" cy="90" r="4" fill="#bf4114"/></>;
  const links=spec.lines?.filter((l):l is string[]=>Array.isArray(l)) ?? [];
  return <>{links.map(pair=>{
    const a=spec.players?.find(p=>p.id===pair[0]), b=spec.players?.find(p=>p.id===pair[1]);
    return a&&b&&<line key={pair.join('-')} x1={a.x*290} y1={a.y*170} x2={b.x*290} y2={b.y*170} stroke="#23767a" strokeDasharray="3 2"/>;
  })}{spec.players?.map(player=><Marker key={player.id} x={player.x*290} y={player.y*170} label={'label' in player?player.label:String(player.id)}/>)}{spec.puck && <circle cx={spec.puck[0]*290} cy={spec.puck[1]*170} r="4" fill="#b33b0a"/>}</>;
}
export function CoachingDiagram({id}:{id:string}) {
 const spec=coaching.diagramSpecs.find(d=>d.id===id);
 if(!spec)return null;
 return <figure className="wk-diagram"><svg role="img" aria-label={spec.id==='gear-system' ? 'Six groups of playing equipment paired with their purposes, from vision to protection and movement.' : spec.id==='source-confidence' ? 'Six source types including official rules, research studies and vendor information.' : spec.alt} viewBox={'0 0 300 '+(spec.kind==='cycle' ? 180 : spec.nodes ? spec.nodes.length*30+10 : spec.frames ? 136 : 180)}><Drawing spec={spec}/></svg><figcaption>{spec.id==='gear-system' ? 'Compare the purpose of each piece of kit. Check your event rules for equipment requirements.' : spec.caption}</figcaption>{spec.annotations && <ul>{spec.annotations.map(n=><li key={n}>{n}</li>)}</ul>}</figure>;
}
