import { CoachingDiagram } from './CoachingDiagram';
import { citedSource, type Raw, type Value } from './research';
import {entryHref, sourceByRecord} from './navigation';
import { articleTitle, places } from '../data';
import {resolveArticleId} from './catalog';
import {collectionNotes, directoryConsequences} from './collection-copy';

const list = (v?: Value):string[] => Array.isArray(v) ? v.filter((x):x is string=>typeof x==='string') : [];
const str = (v?: Value) => typeof v==='string' ? v : '';
function Bullets({value}:{value:Value}) {
  return <ul>{list(value).map(s=><li key={s}>{s}</li>)}</ul>;
}
export function CollectionItem({record:r,kind,catalog,index,href}:{record:Raw;kind:string;catalog:string;index:number;href?:string}) {
  const citations=list(r.sourceIds ?? r.source_ids).map(id=>citedSource(catalog,id)).filter(s=>!!s);
  let body;
  switch(kind) {
    case 'diagramSpecs': body=<CoachingDiagram id={str(r.id)}/>;break;
    case 'practiceCards': body=<><h4>Purpose</h4><p>{str(r.purpose)}</p><h4>Format</h4><p>{str(r.level)} · {str(r.format)}</p><h4>Players</h4><p>{str(r.players)}</p><h4>Equipment</h4><Bullets value={r.equipment}/><p>{str(r.concept)}</p><h4>Watch for</h4><Bullets value={r.observe}/><h4>Adjust</h4><p>{str(r.adapt)}</p><p>{str(r.safety)}</p><CoachingDiagram id={str(r.diagramId)}/></>;break;
    case 'chapters': body=<><p>{str(r.summary)}</p>{catalog==='coaching' && (r.sections as Raw[]).map(s=><section key={str(s.heading)}><h4>{str(s.heading)}</h4><p>{str(s.text).replace('Do not rehost or publish identifiable coaching clips by default.', 'Players and their guardians should know who can view an identifiable coaching clip.')}</p></section>)}</>;break;
    case 'equipmentChecklist':body=<><p>{str(r.function)}</p><Bullets value={r.compare}/></>;break;
    case 'wiki_sections':body=<><p>{str(r.intro)}</p><Bullets value={r.subtopics}/></>;break;
    case 'qualityFlags':body=<p><strong>{str(r.severity)} priority</strong> · {collectionNotes.qualityFlags[index]}</p>;break;
    case 'quality_findings':body=<p><strong>{str(r.severity)} priority</strong> · {collectionNotes.quality_findings[index]}</p>;break;
    case 'data_quality_flags':body=<p><strong>{directoryConsequences[str(r.id)]}</strong> · {r.id === 'q-web-failures' ? 'Some club websites and interactive maps could not be opened. Contact the club before travelling.' : str(r.finding)}</p>;break;
    case 'national_organizations':case 'representative_locations': {
      const place = places.find(p => p.id === r.id);
      const rows=kind==='national_organizations'?[['Federation',r.umbrella_organization],['Hockey organisation',r.hockey_organization],['Directory listing',r.status]]:[['City',r.city],['Country',r.country],['Venue',r.venue_or_area],['Map location',place?.precision],['Activity',place?.description]];
      body=<table><tbody>{rows.filter(([,v])=>str(v)).map(([k,v])=><tr key={str(k)}><th scope="row">{str(k)}</th><td>{str(v)}</td></tr>)}</tbody></table>;break;
    }
    case 'readingPaths':body=<ol>{list(r.chapterIds).map(id=><li key={id}><a href={'#/atlas/wiki/'+resolveArticleId(id)}>{articleTitle(resolveArticleId(id))}</a></li>)}</ol>;break;
    case 'notIncluded':body=<p>{sourceByRecord.get('suppliers:notIncluded:excluded-' + index)?.summary}</p>;break;
    case 'importantCorrections':body=<p>{str(r.detail)}</p>;break;
    default:body=<p>{str(r.definition ?? r.explanation ?? r.body ?? r.summary ?? r.purpose ?? r.note)}</p>;
  }
  return <>{body}{href && <p><a href={href}>{kind === 'chapters' && catalog === 'wiki' ? articleTitle(resolveArticleId(str(r.id))) : 'Read the full page →'}</a></p>}{citations.length>0 && <ul className="wk-citations">{citations.map(s=><li key={s.id}><a href={entryHref(s.id)}>{s.title}</a></li>)}</ul>}</>;
}
