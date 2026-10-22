/**
 * Photography Calculations and Pure Helper Functions
 * Decoupled logic for testing and interactive simulators.
 */

export interface ExposureResult {
  ev: number;
  diffFromTarget: number;
  status: 'underexposed' | 'balanced' | 'overexposed';
  indicatorColor: string;
  summary: string;
}

export interface DepthOfFieldResult {
  blurRadiusPx: number;
  label: string;
  depthDescription: string;
}

export interface MotionBlurResult {
  blurAmountPx: number;
  isFrozen: boolean;
  label: string;
  description: string;
}

export interface GrainNoiseResult {
  noiseOpacity: number;
  grainIntensity: number;
  label: string;
  description: string;
}

/**
 * Calculates Exposure Value (EV 100 adjusted for ISO)
 * EV = log2(N^2 / t) - log2(ISO / 100)
 * where N = aperture f-number, t = shutter speed in seconds
 */
export function calculateEV(aperture: number, shutterSpeed: number, iso: number): number {
  if (aperture <= 0 || shutterSpeed <= 0 || iso <= 0) {
    throw new Error('Aperture, shutter speed, and ISO must be positive numbers');
  }
  const rawEV = Math.log2((aperture * aperture) / shutterSpeed);
  const isoOffset = Math.log2(iso / 100);
  return Number((rawEV - isoOffset).toFixed(2));
}

/**
 * Determines exposure balance given an EV and scene brightness target.
 * Standard daytime outdoor target is ~12 to 14 EV.
 */
export function evaluateExposure(ev: number, targetEV: number = 13): ExposureResult {
  // Diff: If scene target is 13, and our settings yield EV 11, we let in MORE light (overexposed).
  // In photography: EV decreases with wider aperture / slower shutter / higher ISO -> brighter image.
  // When camera EV < targetEV, image is brighter (overexposed). When camera EV > targetEV, image is darker (underexposed).
  const diff = Number((targetEV - ev).toFixed(2));

  let status: 'underexposed' | 'balanced' | 'overexposed';
  let indicatorColor: string;
  let summary: string;

  if (diff < -0.7) {
    status = 'underexposed';
    indicatorColor = '#3b82f6'; // Blue / dark
    summary = `Υποέκθεση κατά ${Math.abs(diff)} EV (πολύ σκοτεινή εικόνα, χάνεται λεπτομέρεια στις σκιές)`;
  } else if (diff > 0.7) {
    status = 'overexposed';
    indicatorColor = '#ef4444'; // Red / blown out
    summary = `Υπερέκθεση κατά +${diff} EV (πολύ φωτεινή εικόνα, καμένα λευκά highlights)`;
  } else {
    status = 'balanced';
    indicatorColor = '#10b981'; // Emerald green
    summary = `Ισορροπημένη έκθεση (${diff === 0 ? '0' : diff > 0 ? `+${diff}` : diff} EV) - πλούσιοι τόνοι και ισορροπία`;
  }

  return {
    ev,
    diffFromTarget: diff,
    status,
    indicatorColor,
    summary,
  };
}

/**
 * Calculate simulated background blur (Bokeh / Depth of Field)
 * Lower f-stop = larger aperture = shallower depth of field = higher background blur.
 */
export function calculateDepthOfField(aperture: number): DepthOfFieldResult {
  if (aperture <= 0) throw new Error('Aperture must be positive');
  // At f/1.4 blur is maximum (~16px), at f/22 blur is virtually zero (~0.2px)
  const blurRadiusPx = Math.max(0.2, Number(((22 - aperture) / 20.6 * 14).toFixed(1)));
  
  let label: string;
  let depthDescription: string;

  if (aperture <= 2.8) {
    label = 'Πολύ ρηχό βάθος πεδίου (Έντονο Bokeh)';
    depthDescription = 'Ιδανικό για πορτρέτα. Το πρόσωπο ξεχωρίζει έντονα από το ονειρικό θολό φόντο.';
  } else if (aperture <= 5.6) {
    label = 'Μέτριο βάθος πεδίου';
    depthDescription = 'Ισορροπημένο πορτρέτο ή street photography με ευανάγνωστο περιβάλλον.';
  } else if (aperture <= 11) {
    label = 'Βαθύ πεδίο (Καθαρό κάδρο)';
    depthDescription = 'Τοπία και αρχιτεκτονική. Μεγάλο μέρος του κάδρου παραμένει σε οξεία εστίαση.';
  } else {
    label = 'Μέγιστο βάθος πεδίου (f/64 στυλ)';
    depthDescription = 'Όλα καθαρά από το πρώτο πλάνο μέχρι τον ορίζοντα (Group f/64 & Ansel Adams).';
  }

  return { blurRadiusPx, label, depthDescription };
}

/**
 * Calculates motion freeze vs motion blur for moving subjects
 * Shutter speed in seconds: e.g. 1/1000 = 0.001s, 1/2 = 0.5s
 */
export function calculateMotionBlur(shutterSpeed: number): MotionBlurResult {
  if (shutterSpeed <= 0) throw new Error('Shutter speed must be positive');

  // Freeze threshold: >= 1/500s freezes fast action; >= 1/125 freezes walking humans
  const blurAmountPx = Math.min(24, Math.max(0, Number((shutterSpeed * 40).toFixed(1))));
  const isFrozen = shutterSpeed <= 0.004; // 1/250s or faster

  let label: string;
  let description: string;

  if (shutterSpeed <= 0.001) {
    label = 'Απόλυτο πάγωμα κίνησης (1/1000s+)';
    description = 'Παγώνει σταγόνες νερού, πτηνά εν πτήσει και αθλητές στον αέρα (Edward Muybridge).';
  } else if (shutterSpeed <= 0.008) {
    label = 'Σταθερό πάγωμα κίνησης (1/125s - 1/500s)';
    description = 'Καθαρή λήψη ανθρώπων που περπατούν ή κινούνται στους δρόμους (Cartier-Bresson).';
  } else if (shutterSpeed <= 0.033) {
    label = 'Ήπιο motion blur (1/30s - 1/60s)';
    description = 'Αισθητή κίνηση στα άκρα, απαιτεί σταθερό χέρι για να μην κουνηθεί ολόκληρη η μηχανή.';
  } else {
    label = 'Έντονη μεταξένια κίνηση (Long Exposure)';
    description = 'Το νερό γίνεται σαν μετάξι, τα φώτα των αυτοκινήτων γίνονται φωτεινές γραμμές.';
  }

  return { blurAmountPx, isFrozen, label, description };
}

/**
 * Calculates digital noise / film grain based on ISO sensitivity
 */
export function calculateGrainNoise(iso: number): GrainNoiseResult {
  if (iso <= 0) throw new Error('ISO must be positive');

  // ISO 100: virtually 0 noise. ISO 6400: noticeable grit
  const noiseOpacity = Math.min(0.85, Math.max(0.02, Number(((iso - 100) / 6300 * 0.7 + 0.02).toFixed(2))));
  const grainIntensity = Math.min(100, Math.round((iso / 6400) * 100));

  let label: string;
  let description: string;

  if (iso <= 200) {
    label = 'Κρυστάλλινη καθαρότητα (ISO 100 - 200)';
    description = 'Μηδενικός θόρυβος, μέγιστο δυναμικό εύρος και πλούσιες διαβαθμίσεις χρωμάτων.';
  } else if (iso <= 800) {
    label = 'Ιδανική ευαισθησία ημέρας & εσωτερικών (ISO 400 - 800)';
    description = 'Εξαιρετικά ισορροπημένο αποτέλεσμα, ελάχιστος ανεπαίσθητος κόκκος.';
  } else if (iso <= 3200) {
    label = 'Μέτριος κόκκος / θόρυβος (ISO 1600 - 3200)';
    description = 'Χρήσιμο σε νυχτερινές λήψεις ή χαμηλό φωτισμό. Θυμίζει κλασικό φιλμ υψηλής ευαισθησίας.';
  } else {
    label = 'Έντονος ψηφιακός θόρυβος (ISO 6400+)';
    description = 'Εμφανείς χρωματικές κηλίδες και κόκκος. Επιτρέπει λήψεις στο σχεδόν σκοτάδι.';
  }

  return { noiseOpacity, grainIntensity, label, description };
}

/**
 * Formats fractional seconds to standard photographic shutter speed
 */
export function formatShutterSpeed(seconds: number): string {
  if (seconds >= 1) {
    return `${seconds}s`;
  }
  const denominator = Math.round(1 / seconds);
  return `1/${denominator}s`;
}

/**
 * Splits text into logical reading / TTS chunks by punctuation
 */
export function splitIntoTTSChunks(text: string, maxChunkLength: number = 280): string[] {
  if (!text || !text.trim()) return [];

  // Match sentences ending in ., !, or ?
  const sentences = text.match(/[^.!?]+[.!?]+(\s+|$)|[^.!?]+$/g) || [text];
  const chunks: string[] = [];
  let current = '';

  for (const sentence of sentences) {
    const trimmed = sentence.trim();
    if (!trimmed) continue;

    if (current && (current.length + trimmed.length + 1) > maxChunkLength) {
      chunks.push(current);
      current = trimmed;
    } else {
      current = current ? `${current} ${trimmed}` : trimmed;
    }
  }

  if (current) {
    chunks.push(current);
  }

  return chunks;
}
