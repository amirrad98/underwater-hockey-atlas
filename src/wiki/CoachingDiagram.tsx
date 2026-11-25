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
    return <>{spec.id==='learning-path' && <g>
      <defs><marker id="coach-feedback-tip" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#23767a"/></marker></defs>
      <path aria-label="Return to equipment confidence with coach feedback" d="M18 145 V154 H202 V8 H18 V14" stroke="#23767a" strokeWidth="2" fill="none" markerEnd="url(#coach-feedback-tip)"/>
      <text x="210" y="75">Coach feedback</text>
    </g>}{nodes.map((name,i)=>{
      const y=20+i*30;
      return <g key={name}>{i>0 && <path d={`M18 ${y-24}v20`} stroke="#23767a"/>}<circle cx="18" cy={y} r="5" fill="#23767a"/><text x="32" y={y+4}>{name}</text></g>;
    })}</>;
  }
  if(spec.frames) return <>{spec.frames.map((frame,i)=><g key={i} transform={`translate(${i*100} 0)`}>
    <rect x="1" y="1" width="96" height="108" fill="#d7ecf0"/>
    {frame.players.map(([x,y],j)=><Marker key={j} x={x*95} y={y*100} label={String(j+1)}/>)}
    {frame.puckPath && <polyline aria-label="Puck route" points={frame.puckPath.map(([x,y])=>[x*95,y*100].join(',')).join(' ')} fill="none" stroke="#0c2a52" strokeWidth="2"/>}
    {frame.playerPath && <polyline aria-label="Player movement" points={frame.playerPath.map(([x,y])=>[x*95,y*100].join(',')).join(' ')} fill="none" stroke="#0c2a52" strokeWidth="2" strokeDasharray="3 2"/>}
    <circle cx={frame.puck[0]*95} cy={frame.puck[1]*100} r="3" fill="#bd471f"/>
    <text x="48" y="126" textAnchor="middle">Stage {i+1}</text></g>)}</>;
  if(spec.shapes) return <><rect x="60" y="45" width="180" height="108" rx="48" fill="none" stroke="#23767a" strokeDasharray="5 4"/><ellipse cx="150" cy="99" rx="12" ry="19" fill="#18666c"/><circle cx="120" cy="90" r="4" fill="#bf4114"/></>;
  if(spec.id==='two-versus-one' && spec.players && spec.puck) {
    const carrier=spec.players.find(p=>p.id==='A')!;
    const receiver=spec.players.find(p=>p.id==='B')!;
    const x=carrier.x*290, y=carrier.y*170, targetX=receiver.x*290, targetY=receiver.y*170;
    return <>
      <defs><marker id="choice-tip" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#155d64"/></marker></defs>
      <path aria-label="Pass to teammate" d={`M${x+9} ${y-2} L${targetX-9} ${targetY+1}`} fill="none" stroke="#155d64" strokeWidth="2" markerEnd="url(#choice-tip)"/>
      <path aria-label="Carry into open water" d={`M${x-6} ${y-8} Q46 90 62 57`} fill="none" stroke="#155d64" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#choice-tip)"/>
      <text x="140" y="99">Pass</text><text x="28" y="87">Carry</text>
      {spec.players.map(player=><Marker key={player.id} x={player.x*290} y={player.y*170} label={player.id==='D'?'Defender':player.id==='A'?'Carrier':'Teammate'}/>)}
      <circle cx={spec.puck[0]*290} cy={spec.puck[1]*170} r="4" fill="#b33b0a"/>
    </>;
  }
  const links=spec.lines?.filter((l):l is string[]=>Array.isArray(l)) ?? [];
  return <>{links.map(pair=>{
    const a=spec.players?.find(p=>p.id===pair[0]), b=spec.players?.find(p=>p.id===pair[1]);
    return a&&b&&<line key={pair.join('-')} x1={a.x*290} y1={a.y*170} x2={b.x*290} y2={b.y*170} stroke="#23767a" strokeDasharray="3 2"/>;
  })}{spec.players?.map(player=><Marker key={player.id} x={player.x*290} y={player.y*170} label={'label' in player?player.label:String(player.id)}/>)}{spec.puck && <circle cx={spec.puck[0]*290} cy={spec.puck[1]*170} r="4" fill="#b33b0a"/>}</>;
}
export function CoachingDiagram({id}:{id:string}) {
 const spec=coaching.diagramSpecs.find(d=>d.id===id);
 if(!spec)return null;
 return <figure className="wk-diagram"><p className="wk-diagram-hint">Scroll sideways to see the full diagram <span aria-hidden="true">↔</span></p><div className="wk-diagram-scroll" role="region" aria-label="Coaching diagram" tabIndex={0}><svg role="img" aria-label={spec.id==='gear-system' ? 'Six groups of playing equipment paired with their purposes, from vision to protection and movement.' : spec.id==='source-confidence' ? 'Six source types including official rules, research studies and vendor information.' : spec.alt} viewBox={'0 0 300 '+(spec.kind==='cycle' ? 180 : spec.nodes ? spec.nodes.length*30+10 : spec.frames ? 136 : 180)}><Drawing spec={spec}/></svg></div><figcaption>{spec.id==='gear-system' ? 'Compare the purpose of each piece of kit. Check your event rules for equipment requirements.' : spec.caption}</figcaption>{spec.annotations && <ul>{spec.annotations.map(n=><li key={n}>{n}</li>)}</ul>}</figure>;
}
