import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Film } from 'lucide-react';
import { track } from '../analytics';
import TextDecode from './TextDecode';
import ErpLink from './ErpLink';
import BrandLoader from './BrandLoader';
import { Arrow } from './Arrow';
import './ProductFilm.css';

const chapters = [
  [
    0,
    'Campus overview',
    'The campus dashboard brings admissions, staffing and fee balances together.',
  ],
  [
    10,
    'Class attendance',
    'A teacher opens the class list and marks each student present or absent.',
  ],
  [
    16,
    'Student timetable',
    'Students check their schedule and review attendance by subject on a phone.',
  ],
  [
    22,
    'Parent portal',
    'Parents switch between children and open a subject to see how marks were earned.',
  ],
  [28, 'Fee collections', 'The accounts team checks payments received and outstanding balances.'],
  [34, 'Payment receipts', 'Families review their payment history and download a receipt.'],
];

export default function ProductFilm({ onBrief }) {
  const player = useRef(null);
  const demoStarted = useRef(false);
  const [near, setNear] = useState(false);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const [chapter, setChapter] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const video = player.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && !video.paused && !document.pictureInPictureElement)
        video.pause();
    });
    const poster = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNear(true);
      poster.disconnect();
    }, { rootMargin: '500px 0px' });
    observer.observe(video);
    poster.observe(video);
    return () => {
      observer.disconnect();
      poster.disconnect();
    };
  }, []);

  async function play(index) {
    const video = player.current;
    const bounds = video.getBoundingClientRect();
    if (bounds.top < 74 || bounds.bottom > window.innerHeight) {
      video.scrollIntoView({ block: 'center', behavior: 'instant' });
    }
    if (index !== undefined) {
      video.currentTime = chapters[index][0];
      setChapter(index);
    }
    try {
      await video.play();
    } catch (error) {
      if (error.name !== 'AbortError') setFailed(true);
    }
  }

  return (
    <section className="section-container product-film" id="work" aria-labelledby="erp-title">
      <div className="film-intro">
        <div>
          <div id="erp-title">
            <span className="label-text">Featured application</span>
            <TextDecode text={'Educational\nERP.'} />
          </div>
          <ErpLink />
        </div>
        <p className="section-subheading">
          Follow a school day through Vebgenix ERP. Teachers take attendance, students check their
          timetable and families download fee receipts from their phones.
        </p>
      </div>
      <div className="film-layout reveal">
        <div className="film-media">
          <video
            ref={player}
            width="1280"
            height="720"
            playsInline
            preload="none"
            controls={started}
            poster={near || !('IntersectionObserver' in window) ? '/media/educational-erp.jpg' : undefined}
            src="/media/educational-erp.mp4"
            aria-label="Vebgenix Educational ERP walkthrough, silent video"
            aria-describedby="erp-transcript"
            onPlay={() => {
              setPlaying(true);
              setStarted(true);
            }}
            onWaiting={() => setBuffering(true)}
            onPlaying={() => {
              setBuffering(false);
              if (!demoStarted.current) track('erp_demo_start');
              demoStarted.current = true;
            }}
            onTimeUpdate={(event) => {
              const time = event.currentTarget.currentTime;
              setChapter(chapters.findLastIndex(([start]) => start <= time));
            }}
            onPause={() => {
              setBuffering(false);
              setPlaying(false);
            }}
            onEnded={() => {
              setStarted(false);
              demoStarted.current = false;
              track('erp_demo_complete');
            }}
            onError={() => setFailed(true)}
          />
          {playing && buffering && !failed && (
            <div className="film-loading" role="status" aria-label="Loading ERP video">
              <BrandLoader />
            </div>
          )}
          {!started && !failed && (
            <button
              className="play-demo"
              onClick={() => play(0)}
              aria-label="Play Educational ERP demo"
            >
              <span>
                <Play size={22} fill="currentColor" /> Play demo
              </span>
            </button>
          )}
          {failed && (
            <div className="film-error" role="alert">
              <p>This browser couldn’t play the preview.</p>
              <a href="/media/educational-erp.mp4" className="text-link">
                Open the MP4 <Arrow diagonal />
              </a>
            </div>
          )}
        </div>
        <div className="film-chapters" role="group" aria-label="Video chapters">
          <div className="film-length">
            <Film size={16} /> Product tour <span>00:44</span>
          </div>
          {chapters.map(([start, title], i) => (
            <button
              key={title}
              disabled={failed}
              aria-current={started && chapter === i ? 'true' : undefined}
              aria-label={(playing && chapter === i ? 'Pause ' : 'Play ') + title}
              onClick={() => (playing && chapter === i ? player.current.pause() : play(i))}
            >
              <small>00:{String(start).padStart(2, '0')}</small>
              {title}
              {playing && chapter === i ? <Pause /> : <Play />}
            </button>
          ))}
        </div>
      </div>
      <div className="film-foot">
        <details>
          <summary>Video description · Sample data</summary>
          <p id="erp-transcript">{chapters.map(([, , sentence]) => sentence).join(' ')}</p>
        </details>
        <a
          href="#contact"
          className="text-link"
          onClick={() =>
            onBrief(
              'software',
              'We need an educational ERP for our institution. We would like to discuss attendance, student and parent portals, and fee collection.',
            )
          }
        >
          Discuss a school ERP <Arrow diagonal />
        </a>
      </div>
    </section>
  );
}
