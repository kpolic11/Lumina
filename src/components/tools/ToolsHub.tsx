import React, { Suspense, lazy } from 'react';
import { ArrowLeft, ArrowRight, Box, Calculator, Camera, Clock, Crop, Droplet, Gauge, Grid3X3, Lightbulb, Moon, Palette, Printer, Ruler, Sliders, Sparkles, Sun, Thermometer, Zap } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { href } from '../../router';
import { ExposureSimulator } from '../ExposureSimulator';
import { CompositionTool } from '../CompositionTool';
import { AstroCalc, CropCalc, DofCalc, EquivCalc, FlashCalc, NdCalc, PrintCalc, SunCalc, TimelapseCalc } from './Calculators';
import { ReframeTool, WbTool } from './PhotoTools';
import { PhotoLab } from '../lab/school/PhotoLab';
import { LABS } from '../lab/school/labs';
import { ColorWheelWidget } from '../lab/LabWidgets2';
import { moduleImg } from '../lab/school/art';

const CameraSim = lazy(() => import('../lab/school/sim/CameraSim'));
const LightStudio = lazy(() => import('../lab/school/LightStudio'));

type Cat = 'sim' | 'calc' | 'eye';
type Tool = { id: string; cat: Cat; icon: React.ReactNode; img?: string; el: [string, string]; en: [string, string]; render: () => React.ReactNode };

const Lazy: React.FC<{ children: React.ReactNode }> = ({ children }) => <Suspense fallback={<div className="aspect-[3/2] rounded-2xl bg-stone-900 animate-pulse" />}>{children}</Suspense>;

export const TOOLS: Tool[] = [
  {
    id: 'camera',
    cat: 'sim',
    icon: <Camera className="w-5 h-5" />,
    img: 'exposure',
    el: ['Μηχανή 3D', 'Μια πραγματική μηχανή σε 3D κήπο: διάφραγμα, ταχύτητα, ISO, εστίαση, φακός, αισθητήρας, προγράμματα M/A/S/P, ιστόγραμμα.'],
    en: ['3D camera', 'A real camera in a 3D garden: aperture, shutter, ISO, focus, lens, sensor, M/A/S/P modes, histogram.'],
    render: () => (
      <Lazy>
        <CameraSim
          config={{
            controls: ['mode', 'light', 'aperture', 'shutter', 'iso', 'comp', 'focus', 'focal', 'sensor', 'wb', 'shake', 'loupe'],
            panels: ['meter', 'histogram', 'dof', 'motion', 'noise'],
            init: { N: 5.6, t: 1 / 250, iso: 100, focus: 4, f: 50, sceneEV: 13, lightK: 6500, camK: 6500, mode: 'M' },
          }}
        />
      </Lazy>
    ),
  },
  {
    id: 'light',
    cat: 'sim',
    icon: <Lightbulb className="w-5 h-5" />,
    img: 'light',
    el: ['Στούντιο φωτός', 'Γύψινο κεφάλι από πραγματική σάρωση: σέρνεις τη λάμπα, αλλάζεις ύψος και μέγεθος πηγής, λύνεις προκλήσεις.'],
    en: ['Light studio', 'A plaster head from a real scan: drag the lamp, change height and source size, solve challenges.'],
    render: () => (
      <Lazy>
        <LightStudio />
      </Lazy>
    ),
  },
  {
    id: 'exposure',
    cat: 'sim',
    icon: <Sliders className="w-5 h-5" />,
    img: 'metering',
    el: ['Προσομοιωτής έκθεσης', 'Το τρίγωνο της έκθεσης σε έξι σκηνές, από λαμπερό ήλιο ως νύχτα.'],
    en: ['Exposure simulator', 'The exposure triangle in six scenes, from bright sun to night.'],
    render: () => <ExposureSimulator />,
  },
  {
    id: 'meter',
    cat: 'sim',
    icon: <Gauge className="w-5 h-5" />,
    img: 'eye-4',
    el: ['Φωτόμετρο', 'Η μηχανή κάνει τα πάντα γκρι: δες το σε πραγματικές φωτογραφίες και διόρθωσέ το με αντιστάθμιση.'],
    en: ['Light meter', 'The camera turns everything grey: see it on real photos and fix it with compensation.'],
    render: () => <PhotoLab lab={LABS['exp-metering']} />,
  },
  {
    id: 'wb',
    cat: 'sim',
    icon: <Thermometer className="w-5 h-5" />,
    img: 'color-mgmt',
    el: ['White balance', 'Άλλαξε το χρώμα του φωτός και τη ρύθμιση της μηχανής, πάνω σε πραγματικές φωτογραφίες.'],
    en: ['White balance', 'Change the colour of the light and the camera setting, on real photos.'],
    render: () => <WbTool />,
  },
  {
    id: 'composition',
    cat: 'eye',
    icon: <Grid3X3 className="w-5 h-5" />,
    img: 'comp-basics',
    el: ['Εργαστήριο σύνθεσης', 'Ξανακαδράρισμα πραγματικών φωτογραφιών με τρίτα, χρυσή τομή, διαγώνιους και κάθε αναλογία.'],
    en: ['Composition lab', 'Reframe real photos with thirds, golden ratio, diagonals and any aspect ratio.'],
    render: () => <ReframeTool />,
  },
  {
    id: 'spiral',
    cat: 'eye',
    icon: <Sparkles className="w-5 h-5" />,
    img: 'comp-advanced',
    el: ['Χρυσή σπείρα', 'Γύρνα και σύρε τη σπείρα πάνω σε μια πραγματική φωτογραφία μέχρι να ταιριάξει.'],
    en: ['Golden spiral', 'Turn and drag the spiral over a real photo until it fits.'],
    render: () => <PhotoLab lab={LABS['comp-golden']} />,
  },
  {
    id: 'horizon',
    cat: 'eye',
    icon: <Ruler className="w-5 h-5" />,
    img: 'eye-3',
    el: ['Ίσιωμα ορίζοντα', 'Ίσιωσε μια θάλασσα που γέρνει και βάλε τον ορίζοντα σε ένα τρίτο.'],
    en: ['Level the horizon', 'Straighten a tilted sea and put the horizon on a third.'],
    render: () => <PhotoLab lab={LABS['comp-horizon']} />,
  },
  {
    id: 'grid-old',
    cat: 'eye',
    icon: <Crop className="w-5 h-5" />,
    img: 'eye-1',
    el: ['Πλέγματα σύνθεσης', 'Το κλασικό εργαλείο: πλέγματα πάνω σε σκηνές.'],
    en: ['Composition grids', 'The classic tool: grids over scenes.'],
    render: () => <CompositionTool />,
  },
  {
    id: 'color',
    cat: 'eye',
    icon: <Palette className="w-5 h-5" />,
    img: 'color-theory',
    el: ['Χρωματικός τροχός', 'Συμπληρωματικά, ανάλογα, τριαδικά: βρες χρώματα που ταιριάζουν.'],
    en: ['Colour wheel', 'Complementary, analogous, triadic: find colours that go together.'],
    render: () => (
      <div className="keep-dark rounded-2xl border border-stone-800 bg-stone-950 p-4 sm:p-5">
        <ColorWheelWidget />
      </div>
    ),
  },
  {
    id: 'dof',
    cat: 'calc',
    icon: <Calculator className="w-5 h-5" />,
    img: 'focus-dof',
    el: ['Βάθος πεδίου & υπερεστιακή', 'Από πού ως πού θα είναι καθαρό, για κάθε φακό, διάφραγμα και απόσταση.'],
    en: ['Depth of field & hyperfocal', 'From where to where it will be sharp, for any lens, aperture and distance.'],
    render: () => <DofCalc />,
  },
  {
    id: 'equivalent',
    cat: 'calc',
    icon: <Sun className="w-5 h-5" />,
    img: 'exposure',
    el: ['Ισοδύναμες εκθέσεις', 'Όλοι οι συνδυασμοί διαφράγματος και ταχύτητας για μια σκηνή, και ο κανόνας του f/16.'],
    en: ['Equivalent exposures', 'Every aperture–shutter combination for a scene, and the sunny 16 rule.'],
    render: () => <EquivCalc />,
  },
  {
    id: 'nd',
    cat: 'calc',
    icon: <Droplet className="w-5 h-5" />,
    img: 'shutter',
    el: ['Φίλτρα ND & μεγάλη έκθεση', 'Πόσο θα κρατήσει η έκθεση με φίλτρο ND, με χρονόμετρο.'],
    en: ['ND filters & long exposure', 'How long the exposure lasts with an ND filter, with a timer.'],
    render: () => <NdCalc />,
  },
  {
    id: 'sun',
    cat: 'calc',
    icon: <Clock className="w-5 h-5" />,
    img: 'eye-2',
    el: ['Χρυσή & μπλε ώρα', 'Ανατολή, δύση, χρυσή και μπλε ώρα για κάθε μέρα, σε πόλεις της Ελλάδας.'],
    en: ['Golden & blue hour', 'Sunrise, sunset, golden and blue hour for any day, in Greek cities.'],
    render: () => <SunCalc />,
  },
  {
    id: 'print',
    cat: 'calc',
    icon: <Printer className="w-5 h-5" />,
    img: 'print',
    el: ['Μέγεθος εκτύπωσης', 'Πόσο μεγάλα τυπώνεις με τα megapixel σου, σε κάθε χαρτί.'],
    en: ['Print size', 'How big you can print with your megapixels, on every paper.'],
    render: () => <PrintCalc />,
  },
  {
    id: 'crop',
    cat: 'calc',
    icon: <Box className="w-5 h-5" />,
    img: 'formats',
    el: ['Συντελεστής κοπής', 'Ισοδύναμη εστιακή, ισοδύναμο διάφραγμα και γωνία λήψης για κάθε αισθητήρα.'],
    en: ['Crop factor', 'Equivalent focal length, equivalent aperture and angle of view for any sensor.'],
    render: () => <CropCalc />,
  },
  {
    id: 'astro',
    cat: 'calc',
    icon: <Moon className="w-5 h-5" />,
    img: 'workshop-2',
    el: ['Αστέρια χωρίς γραμμές', 'Κανόνας NPF και κανόνας 500: η πιο αργή ταχύτητα για κουκκίδες αντί για γραμμές.'],
    en: ['Stars without trails', 'NPF and 500 rules: the slowest shutter for dots instead of trails.'],
    render: () => <AstroCalc />,
  },
  {
    id: 'flash',
    cat: 'calc',
    icon: <Zap className="w-5 h-5" />,
    img: 'flash',
    el: ['Φλας & απόσταση', 'Οδηγός αριθμός, διάφραγμα και ο νόμος του αντιστρόφου τετραγώνου.'],
    en: ['Flash & distance', 'Guide number, aperture and the inverse square law.'],
    render: () => <FlashCalc />,
  },
  {
    id: 'timelapse',
    cat: 'calc',
    icon: <Clock className="w-5 h-5" />,
    img: 'sensor',
    el: ['Time-lapse', 'Κάθε πόσο να τραβάς, για όσο διαρκεί το γεγονός και όσο θέλεις το βίντεο.'],
    en: ['Time-lapse', 'How often to shoot, for the event length and the clip you want.'],
    render: () => <TimelapseCalc />,
  },
];

const CATS: { k: Cat; el: string; en: string; sel: string; sen: string }[] = [
  { k: 'sim', el: 'Προσομοιωτές', en: 'Simulators', sel: 'Δες τι κάνει κάθε ρύθμιση, ζωντανά.', sen: 'See what each setting does, live.' },
  { k: 'eye', el: 'Σύνθεση & χρώμα', en: 'Composition & colour', sel: 'Δούλεψε πάνω σε πραγματικές φωτογραφίες.', sen: 'Work on real photographs.' },
  { k: 'calc', el: 'Υπολογιστές για το πεδίο', en: 'Calculators for the field', sel: 'Γρήγορες απαντήσεις πριν ή κατά τη λήψη.', sen: 'Quick answers before or during a shoot.' },
];

export const ToolsHub: React.FC<{ tool?: string }> = ({ tool }) => {
  const { lang } = useLanguage();
  const L = lang === 'en' ? 'en' : 'el';
  const t = TOOLS.find((x) => x.id === tool);
  if (t) {
    const i = TOOLS.indexOf(t);
    const next = TOOLS[(i + 1) % TOOLS.length];
    return (
      <div>
        <a href={href('tools')} className="inline-flex items-center gap-1.5 text-sm text-stone-400 hover:text-amber-400">
          <ArrowLeft className="w-4 h-4" />
          {L === 'en' ? 'All tools' : 'Όλα τα εργαλεία'}
        </a>
        <div className="mt-3 flex items-center gap-2 text-amber-400">
          {t.icon}
          <h2 className="font-display font-bold text-2xl md:text-3xl text-stone-100">{t[L][0]}</h2>
        </div>
        <p className="text-stone-400 mt-1 max-w-2xl">{t[L][1]}</p>
        <div className="mt-5">{t.render()}</div>
        <a href={href('tools', next.id)} className="mt-6 inline-flex items-center gap-2 rounded-full border border-stone-700 px-4 py-2 text-sm text-stone-200 hover:border-amber-500">
          {L === 'en' ? 'Next tool' : 'Επόμενο εργαλείο'}: {next[L][0]} <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    );
  }
  return (
    <div className="space-y-10">
      {CATS.map((c) => (
        <section key={c.k}>
          <h3 className="font-display font-bold text-xl md:text-2xl text-stone-100">{c[L]}</h3>
          <p className="text-sm text-stone-400">{L === 'en' ? c.sen : c.sel}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS.filter((x) => x.cat === c.k).map((x) => (
              <a key={x.id} href={href('tools', x.id)} className="group rounded-2xl overflow-hidden border border-stone-800 bg-stone-900/60 hover:border-amber-500/70 transition-colors flex flex-col">
                {x.img && c.k !== 'calc' && (
                  <div className="relative h-32 bg-black overflow-hidden">
                    <img src={moduleImg(x.img, 600)} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-105 transition duration-500" />
                  </div>
                )}
                <div className="p-4 flex-1">
                  <span className="flex items-center gap-2 text-amber-400">
                    {x.icon}
                    <span className="font-semibold text-stone-100">{x[L][0]}</span>
                  </span>
                  <span className="block text-sm text-stone-400 mt-1.5 leading-snug">{x[L][1]}</span>
                </div>
              </a>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};
