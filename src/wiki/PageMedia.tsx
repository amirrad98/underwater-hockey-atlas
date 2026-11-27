import { useEffect, useId, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import projection from './media-pages.json';

interface Video {
  type: 'video';
  title: string;
  subject: string;
  url: string;
  provider: string;
  embedUrl?: string;
  group: string;
  titleOnly?: boolean;
  playbackNote?: string;
  clause?: string;
  clauseText?: string;
  showUploaderNote?: boolean;
}
interface Picture {
  type: 'image';
  title: string;
  subject: string;
  url: string;
  alt: string;
  file: string;
  width: number;
  height: number;
  provider: string;
  credit: string;
  licence: string;
  licenceUrl: string;
  changes: string;
}

function CreditedPicture({picture}: {picture: Picture}) {
  const base = import.meta.env.BASE_URL;
  const supplementary = picture.provider === 'Wikimedia Commons';
  const rights = picture.licenceUrl.startsWith('https://') ? picture.licenceUrl : base + picture.licenceUrl;
  return <figure className="wk-media-picture" data-picture={picture.file}>
    <img src={base + picture.file} alt={picture.alt} width={picture.width} height={picture.height} loading="lazy" decoding="async" />
    <figcaption>
      <p>{picture.subject}</p>
      {supplementary && <p>Supplementary illustration from Wikimedia Commons, provided separately from the publisher’s material.</p>}
      <small>{picture.credit} · <a href={rights}>{picture.licence}</a> · <a href={picture.url}>{supplementary ? 'Wikimedia Commons file and attribution' : 'Image source'}</a><br />{picture.changes}</small>
    </figcaption>
  </figure>;
}
interface MediaProjection { pages: Record<string,string[]>; records: Record<string, Video | Picture> }
const data = projection as MediaProjection;

function VideoCard({ video, online, expanded = true }: { video: Video; online: boolean; expanded?: boolean }) {
  return <article className="wk-video" data-watch-url={video.url}>
    <h3>{video.title}</h3>
    {(!video.clause || video.showUploaderNote) && <p>{video.titleOnly && <small>Title only · </small>}{video.subject}</p>}
    {video.playbackNote && <p>Provider status · {video.playbackNote}</p>}
    {expanded && video.embedUrl && (online
      ? <iframe
          src={video.embedUrl}
          title={video.title}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      : <p>Video requires a connection</p>)}
    <a href={video.url} target="_blank" rel="noreferrer">Watch on {video.provider} <ExternalLink size={14} /></a>
    {video.clause && <p><a href={'#/atlas/wiki/source/cmas-rules-v13?view=reading&clause=' + video.clause}>Rule {video.clause}</a> · {video.clauseText}</p>}
  </article>;
}

function VideoGroup({ name, videos, searching, online }: {
  name: string; videos: Video[]; searching: boolean; online: boolean;
}) {
  const [expanded, setExpanded] = useState(searching);
  return <details className="wk-video-group" open={expanded} onToggle={event => setExpanded(event.currentTarget.open)}>
    <summary>{name} <span>({videos.length})</span></summary>
    {videos.map(video => <VideoCard key={video.url} video={video} online={online} expanded={expanded} />)}
  </details>;
}

export default function PageMedia({route}: {route:string}) {
  return <MediaList key={route} route={route} />;
}

function MediaList({ route }: { route: string }) {
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    addEventListener('online', update);
    addEventListener('offline', update);
    return () => {
      removeEventListener('online', update);
      removeEventListener('offline', update);
    };
  }, []);
  const [query,setQuery] = useState('');
  const label = useId();
  const ids = data.pages[route];
  if (!ids?.length) return null;
  const cards = ids.map(id => data.records[id]);
  const videos = cards.filter((card): card is Video => card.type === 'video');
  const pictures = cards.filter((card): card is Picture => card.type === 'image');
  const filtered = videos.filter(v => v.title.toLowerCase().includes(query.toLowerCase().trim()));
  const rulesCategory = route.split('?')[0] === '#/atlas/wiki/category/rules-refereeing';
  const grouped = videos.length >= 24 || (rulesCategory && videos.length > 1);
  const groups = new Map<string, Video[]>();
  if (grouped) {
    for (const video of filtered) {
      const items = groups.get(video.group) ?? [];
      items.push(video);
      groups.set(video.group, items);
    }
  }
  return <div className="wk-page-media">
    {pictures.length > 0 && <section aria-label="Illustrations and photographs">
      <h2>Images</h2>
      <div className="wk-media-pictures">{pictures.map(p => <CreditedPicture key={p.file} picture={p} />)}</div>
    </section>}
    {videos.length > 0 && <section aria-labelledby={label}>
      <h2 id={label}>Video</h2>
      {grouped && <label className="wk-media-filter">Find a video among {videos.length} titles
        <input type="search" value={query} onChange={e => setQuery(e.target.value)} />
      </label>}
      {grouped ? [...groups].sort(([a],[b]) => Number(a.startsWith('Other ')) - Number(b.startsWith('Other ')) || a.localeCompare(b)).map(([name,items]) =>
        <VideoGroup key={name + query} name={name} searching={Boolean(query.trim())} online={online}
          videos={items.sort((a,b) => Number(Boolean(a.titleOnly)) - Number(Boolean(b.titleOnly)))} />
      ) : filtered.map(item => <VideoCard key={item.url} video={item} online={online} />)}
      {!filtered.length && <p>No matching videos.</p>}
    </section>}
  </div>;
}
