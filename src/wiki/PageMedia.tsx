import { useEffect, useId, useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import projection from './media-pages.json';

interface Video {
  type: 'video';
  title: string;
  subject: string;
  url: string;
  provider: string;
  embedUrl?: string;
}
interface MediaProjection { pages: Record<string,string[]>; records: Record<string, Video> }
const data = projection as MediaProjection;

function VideoCard({ video }: { video: Video }) {
  const [active, setActive] = useState(false);
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const update = () => {
      setOnline(navigator.onLine);
      if (!navigator.onLine) setActive(false);
    };
    addEventListener('online', update);
    addEventListener('offline', update);
    return () => {
      removeEventListener('online', update);
      removeEventListener('offline', update);
    };
  }, []);
  return <article className="wk-video" data-watch-url={video.url}>
    <h3>{video.title}</h3>
    <p>{video.subject}</p>
    {video.embedUrl && (active && online
      ? <iframe src={video.embedUrl} title={video.title} allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      : <button disabled={!online} onClick={() => setActive(true)}><Play size={16} /> {online ? 'Load video' : 'Video requires a connection'}</button>)}
    <a href={video.url} target="_blank" rel="noreferrer">Watch on {video.provider.toLowerCase() === 'youtube' ? 'YouTube' : video.provider} <ExternalLink size={14} /></a>
  </article>;
}

export default function PageMedia({ route }: { route: string }) {
  const [query,setQuery] = useState('');
  const label = useId();
  const ids = data.pages[route];
  if (!ids?.length) return null;
  const cards = ids.map(id => data.records[id]);
  const filtered = cards.filter(v => v.title.toLowerCase().includes(query.toLowerCase().trim()));
  return <section className="wk-page-media" aria-labelledby={label}>
    <h2 id={label}>Video</h2>
    {cards.length >= 24 && <label className="wk-media-filter">Find a video among {cards.length} titles
      <input type="search" value={query} onChange={e => setQuery(e.target.value)} />
    </label>}
    {filtered.map(item => <VideoCard key={item.url} video={item} />)}
    {!filtered.length && <p>No matching videos.</p>}
  </section>;
}
