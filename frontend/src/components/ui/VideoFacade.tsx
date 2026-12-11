import { Play } from 'lucide-react';
import { useState } from 'react';
import type { SiteVideo } from '@/content/site';

interface VideoFacadeProps {
  video: SiteVideo;
}

// Vídeo do YouTube com "fachada": mostra só a capa e carrega o player (youtube-nocookie)
// quando a pessoa clica. Assim o site não fica mais lento e não envia dados ao YouTube
// de quem não assiste. Inclui os dados estruturados (VideoObject) para o Google.
export function VideoFacade({ video }: VideoFacadeProps) {
  const [playing, setPlaying] = useState(false);
  const thumbnail = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${video.id}`;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.title,
    description: video.description,
    thumbnailUrl: [thumbnail],
    uploadDate: video.uploadDate,
    duration: video.duration,
    embedUrl,
    contentUrl: `https://www.youtube.com/watch?v=${video.id}`,
    inLanguage: 'pt-BR',
  };

  return (
    <div>
      <div className="relative aspect-video w-full overflow-hidden rounded border-2 border-ink bg-ink">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`${embedUrl}?autoplay=1&rel=0&modestbranding=1`}
            title={video.title}
            allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 flex h-full w-full items-center justify-center"
            aria-label={`Assistir ao vídeo: ${video.title}`}
          >
            <img
              src={thumbnail}
              alt=""
              width={480}
              height={360}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
            />
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-signal text-ink shadow-lg transition-transform group-hover:scale-110 md:h-20 md:w-20">
              <Play size={30} fill="currentColor" aria-hidden="true" />
            </span>
            <span className="absolute bottom-3 right-3 rounded bg-ink/85 px-2 py-0.5 font-mono text-xs text-paper">
              {video.durationLabel}
            </span>
          </button>
        )}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </div>
  );
}
