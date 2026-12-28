import React, { Suspense, lazy, useState } from 'react';
const LightStudio = lazy(() => import('./LightStudio'));
import { useLanguage } from '../../../i18n/LanguageContext';
import { exampleUrl } from './Examples';

/**
 * «Direction and quality of light» explained with real portraits:
 * each photo carries a small plan view (camera, person, light) so you can see where the light was.
 */

type Dir = 'front' | 'side' | 'back';

const TXT = {
  el: {
    dirTitle: '1 · Από πού έρχεται το φως',
    dirSub: 'Πάνω δεξιά σε κάθε φωτογραφία, η κάτοψη: η μηχανή κάτω, ο άνθρωπος στη μέση, ο ήλιος δείχνει πού ήταν το φως.',
    qTitle: '2 · Πόσο μεγάλη είναι η πηγή',
    qSub: 'Το ίδιο πλάγιο φως, με μικρή ή μεγάλη πηγή. Κοίτα το όριο ανάμεσα σε φως και σκιά στο μάγουλο.',
    dir: {
      front: ['Μπροστινό', 'Το φως έρχεται από τη μηχανή.', 'Το πρόσωπο φωτίζεται ομοιόμορφα, σχεδόν χωρίς σκιές: φαίνεται επίπεδο. Η σκιά πέφτει πίσω, στον τοίχο.'],
      side: ['Πλάγιο', 'Το φως έρχεται από το πλάι.', 'Η μισή πλευρά στο φως, η άλλη στη σκιά. Οι σκιές δείχνουν το σχήμα: το πρόσωπο αποκτά όγκο.'],
      back: ['Κόντρα', 'Το φως έρχεται από πίσω.', 'Φωτίζεται μόνο το περίγραμμα και τα μαλλιά. Το πρόσωπο είναι σκοτεινό ή γίνεται σιλουέτα.'],
    } as Record<Dir, [string, string, string]>,
    hard: ['Σκληρό', 'Μικρή πηγή, π.χ. ο ήλιος ή μια γυμνή λάμπα.', 'Κοφτό όριο: η σκιά «κόβεται» σαν με μαχαίρι.'],
    soft: ['Μαλακό', 'Μεγάλη πηγή κοντά, π.χ. ένα παράθυρο ή συννεφιά.', 'Απαλό πέρασμα: το φως «σβήνει» σιγά-σιγά στη σκιά.'],
    edge: 'Το όριο φωτός–σκιάς',
    cam: 'μηχανή',
    tap: 'Πάτα μια φωτογραφία για να τη δεις μεγαλύτερη',
  },
  en: {
    dirTitle: '1 · Where the light comes from',
    dirSub: 'Top right of each photo, the plan view: camera at the bottom, person in the middle, the sun shows where the light was.',
    qTitle: '2 · How big the source is',
    qSub: 'The same side light, from a small or a large source. Look at the edge between light and shadow on the cheek.',
    dir: {
      front: ['Front', 'Light comes from the camera.', 'The face is lit evenly, almost without shadows: it looks flat. The shadow falls behind, on the wall.'],
      side: ['Side', 'Light comes from the side.', 'Half the face in light, half in shadow. Shadows show the shape: the face gains volume.'],
      back: ['Back', 'Light comes from behind.', 'Only the outline and the hair are lit. The face is dark or becomes a silhouette.'],
    } as Record<Dir, [string, string, string]>,
    hard: ['Hard', 'A small source, e.g. the sun or a bare bulb.', 'A sharp edge: the shadow is cut as if with a knife.'],
    soft: ['Soft', 'A large source close by, e.g. a window or an overcast sky.', 'A gentle transition: light fades slowly into shadow.'],
    edge: 'The light–shadow edge',
    cam: 'camera',
    tap: 'Tap a photo to see it larger',
  },
};

const PHOTO: Record<Dir, string> = { front: '07_p05_218.jpg', side: '07_p12_320.jpg', back: '07_p18_366.jpg' };
const CREDIT: Record<Dir, string> = { front: 'Mike Von · Unsplash', side: 'Kirill Balobanov · Unsplash', back: 'Bruno Altea · Unsplash' };

/** Plan view: camera at the bottom, a head (with nose pointing to the camera) in the middle, the light around it. */
const Plan: React.FC<{ dir: Dir; cam: string }> = ({ dir, cam }) => {
  const L = { front: [50, 86], side: [88, 46], back: [50, 10] }[dir];
  return (
    <svg viewBox="0 0 100 100" className="w-[78px] h-[78px]" aria-hidden="true">
      <rect x="0" y="0" width="100" height="100" rx="12" fill="rgba(0,0,0,0.62)" />
      {/* rays from the light to the head */}
      {[-6, 0, 6].map((o) => (
        <line key={o} x1={L[0] + (dir === 'side' ? 0 : o)} y1={L[1] + (dir === 'side' ? o : 0)} x2={50 + (dir === 'side' ? 8 : o * 0.6)} y2={48 + (dir === 'side' ? o * 0.6 : dir === 'front' ? 8 : -8)} stroke="#f5c76b" strokeWidth="1.6" strokeDasharray="3 3" />
      ))}
      {/* head seen from above, nose towards the camera */}
      <circle cx="50" cy="48" r="11" fill="#e7d8c6" />
      <path d="M46 58 L50 64 L54 58 Z" fill="#e7d8c6" />
      {/* camera */}
      <rect x="40" y={dir === 'front' ? 78 : 82} width="20" height="11" rx="2" fill="#fff" />
      <circle cx="50" cy={dir === 'front' ? 83.5 : 87.5} r="3" fill="#111" />
      {dir !== 'front' && (
        <text x="50" y="98" textAnchor="middle" fontSize="7" fill="#fff" opacity="0.7">
          {cam}
        </text>
      )}
      {/* the light: a small sun */}
      <g transform={`translate(${dir === 'front' ? 50 : L[0]} ${dir === 'front' ? 70 : L[1]})`}>
        <circle r="6" fill="#f5c76b" />
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i * Math.PI) / 4;
          return <line key={i} x1={Math.cos(a) * 8} y1={Math.sin(a) * 8} x2={Math.cos(a) * 11} y2={Math.sin(a) * 11} stroke="#f5c76b" strokeWidth="1.6" />;
        })}
      </g>
    </svg>
  );
};

/** A strip showing the edge between light and shadow: sharp or gradual. */
const Edge: React.FC<{ soft: boolean }> = ({ soft }) => (
  <div
    className="h-5 rounded-md border border-stone-700"
    style={{ background: soft ? 'linear-gradient(90deg,#f3e6d4 0%,#f3e6d4 20%,#1c1917 80%,#1c1917 100%)' : 'linear-gradient(90deg,#f3e6d4 0%,#f3e6d4 50%,#1c1917 50%,#1c1917 100%)' }}
    aria-hidden="true"
  />
);

/** Small or large source, shown from the side: lamp size and distance. */
const Source: React.FC<{ soft: boolean }> = ({ soft }) => (
  <svg viewBox="0 0 120 60" className="w-[110px] h-[55px]" aria-hidden="true">
    <rect width="120" height="60" rx="10" fill="rgba(0,0,0,0.62)" />
    {soft ? <rect x="10" y="8" width="16" height="44" rx="2" fill="#f5c76b" opacity="0.9" /> : <circle cx="14" cy="30" r="4.5" fill="#f5c76b" />}
    <circle cx={soft ? 62 : 92} cy="30" r="11" fill="#e7d8c6" />
    {(soft ? [10, 20, 30, 40, 50] : [30]).map((y) => (
      <line key={y} x1={soft ? 27 : 19} y1={y} x2={soft ? 50 : 80} y2={30 + (y - 30) * 0.3} stroke="#f5c76b" strokeWidth="1.2" strokeDasharray="3 3" />
    ))}
  </svg>
);

export const LightGuide: React.FC = () => {
  const { lang } = useLanguage();
  const T = TXT[lang === 'en' ? 'en' : 'el'];
  const [big, setBig] = useState<string | null>(null);
  const Card: React.FC<{ src: string; children: React.ReactNode; overlay: React.ReactNode; credit: string; ratio?: string }> = ({ src, children, overlay, credit, ratio = 'aspect-[3/4]' }) => (
    <figure className="min-w-0">
      <button onClick={() => setBig(src)} className={`relative block w-full overflow-hidden rounded-xl bg-black ${ratio}`} aria-label={T.tap}>
        <img src={exampleUrl(src)} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <span className="absolute top-2 right-2">{overlay}</span>
      </button>
      <figcaption className="mt-2">{children}</figcaption>
      <p className="text-[10px] text-stone-500 mt-1">{credit}</p>
    </figure>
  );
  return (
    <div className="space-y-8">
      <section>
        <h5 className="font-display font-bold text-lg text-stone-100">{T.dirTitle}</h5>
        <p className="text-sm text-stone-400 mt-1">{T.dirSub}</p>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {(['front', 'side', 'back'] as Dir[]).map((d) => (
            <Card key={d} src={PHOTO[d]} overlay={<Plan dir={d} cam={T.cam} />} credit={CREDIT[d]}>
              <span className="block font-semibold text-stone-100">{T.dir[d][0]}</span>
              <span className="block text-sm text-amber-400">{T.dir[d][1]}</span>
              <span className="block text-sm text-stone-400 leading-snug mt-1">{T.dir[d][2]}</span>
            </Card>
          ))}
        </div>
      </section>
      <section>
        <h5 className="font-display font-bold text-lg text-stone-100">{T.qTitle}</h5>
        <p className="text-sm text-stone-400 mt-1">{T.qSub}</p>
        <div className="mt-4 grid grid-cols-2 gap-4 max-w-2xl">
          {[
            { k: T.hard, src: '06_p29_579.jpg', soft: false, credit: 'Adrian "Rosco" Stef · Unsplash' },
            { k: T.soft, src: '06_p12_260.jpg', soft: true, credit: 'see plus · Unsplash' },
          ].map(({ k, src, soft, credit }) => (
            <Card key={src} src={src} overlay={<Source soft={soft} />} credit={credit} ratio="aspect-[4/5]">
              <span className="block font-semibold text-stone-100">{k[0]}</span>
              <span className="block text-sm text-amber-400">{k[1]}</span>
              <span className="block text-[11px] uppercase tracking-[0.12em] text-stone-500 mt-2 mb-1">{T.edge}</span>
              <Edge soft={soft} />
              <span className="block text-sm text-stone-400 leading-snug mt-1.5">{k[2]}</span>
            </Card>
          ))}
        </div>
      </section>
      <Suspense fallback={<div className="h-64 rounded-2xl bg-stone-900 animate-pulse" />}>
        <LightStudio />
      </Suspense>
      {big && (
        <div className="fixed inset-0 z-[90] bg-black/90 flex items-center justify-center p-4" onClick={() => setBig(null)} role="dialog" aria-modal="true">
          <img src={exampleUrl(big)} alt="" className="max-w-full max-h-full object-contain" />
        </div>
      )}
    </div>
  );
};
