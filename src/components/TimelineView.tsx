import React, { useState } from 'react';
import { Calendar, ChevronRight, Sparkles, Filter } from 'lucide-react';

interface TimelineEvent {
  year: string;
  title: string;
  protagonist: string;
  category: 'invention' | 'art' | 'culture';
  description: string;
  impact: string;
}

const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: '1826',
    title: 'Η Πρώτη Φωτογραφία στην Ιστορία',
    protagonist: 'Ζοζέφ Νικεφόρ Νιεπς',
    category: 'invention',
    description: 'Θέα από το παράθυρο στο Le Gras. Χρησιμοποίησε άσφαλτο Ιουδαίας πάνω σε μεταλλική πλάκα με έκθεση 8+ ωρών.',
    impact: 'Απέδειξε για πρώτη φορά ότι το φως μπορεί να αφήσει μόνιμο ίχνος σε υλικό.',
  },
  {
    year: '1839',
    title: 'Η Νταγκεροτυπία & Ο Πρώτος Άνθρωπος',
    protagonist: 'Λουί Νταγκέρ',
    category: 'invention',
    description: 'Επάργυρη χάλκινη πλάκα με ασύλληπτη λεπτομέρεια. Στη λήψη του Boulevard du Temple εμφανίζεται ο πρώτος άνθρωπος που γυάλιζε τα παπούτσια του.',
    impact: 'Η Γαλλική κυβέρνηση προσφέρει την εφεύρεση ως «δώρο στον κόσμο» (19 Αυγούστου 1839).',
  },
  {
    year: '1841',
    title: 'Η Καλοτυπία: Αρνητικό & Θετικό',
    protagonist: 'Ουίλιαμ Χένρι Φοξ Τάλμποτ',
    category: 'invention',
    description: 'Χημική μέθοδος σε χαρτί που παρήγαγε ένα αρνητικό, από το οποίο μπορούσαν να τυπωθούν άπειρα θετικά αντίτυπα.',
    impact: 'Καθιέρωσε το θεμέλιο της αναπαραγωγιμότητας της φωτογραφίας για τα επόμενα 150 χρόνια.',
  },
  {
    year: '1851',
    title: 'Υγρό Κολλόδιο & Γυάλινες Πλάκες',
    protagonist: 'Φρέντερικ Σκοτ Άρτσερ',
    category: 'invention',
    description: 'Συνδύασε την οξύτητα της νταγκεροτυπίας με την αναπαραγωγιμότητα του αρνητικού. Ο χρόνος έκθεσης έπεσε σε λίγα δευτερόλεπτα.',
    impact: 'Οι φωτογράφοι βγήκαν στον κόσμο με φορητά σκοτεινά εργαστήρια και σκηνές.',
  },
  {
    year: '1861',
    title: 'Η Πρώτη Έγχρωμη Φωτογραφία (RGB)',
    protagonist: 'Τζέιμς Κλαρκ Μάξγουελ',
    category: 'invention',
    description: 'Φωτογράφιση μιας κορδέλας μέσα από 3 φίλτρα (Κόκκινο, Πράσινο, Μπλε) και υπέρθεση των εικόνων.',
    impact: 'Η ίδια αρχή των 3 βασικών χρωμάτων χρησιμοποιείται μέχρι σήμερα σε όλους τους ψηφιακούς αισθητήρες.',
  },
  {
    year: '1878',
    title: 'Το Καλπάζον Άλογο & το Πάγωμα της Κίνησης',
    protagonist: 'Έντουαρντ Μάιμπριτζ',
    category: 'art',
    description: 'Σειρά καμερών με κλείστρα σε ιππόδρομο απέδειξαν ότι το άλογο σηκώνει και τα 4 πόδια στον αέρα.',
    impact: 'Γέννηση της ανάλυσης της κίνησης και προπομπός του κινηματογράφου.',
  },
  {
    year: '1888',
    title: 'Η Πρώτη Κάμερα Kodak',
    protagonist: 'Τζορτζ Ίστμαν',
    category: 'culture',
    description: '«Εσύ πατάς το κουμπί, εμείς κάνουμε τα υπόλοιπα». Κουτί φορτωμένο με ρολό φιλμ για 100 φωτογραφίες.',
    impact: 'Δημοκρατικοποίηση της φωτογραφίας: δεν χρειαζόταν πλέον γνώση χημείας.',
  },
  {
    year: '1900',
    title: 'Kodak Brownie: Η Κάμερα του 1 Δολαρίου',
    protagonist: 'Kodak Company',
    category: 'culture',
    description: 'Προσιτή σε κάθε οικογένεια και παιδί. Γέννηση του οικογενειακού άλμπουμ, των διακοπών και των γενεθλίων.',
    impact: 'Η φωτογραφία γίνεται κομμάτι της καθημερινής ανθρώπινης μνήμης.',
  },
  {
    year: '1925',
    title: 'Η Leica 35mm: Η Επανάσταση του Δρόμου',
    protagonist: 'Όσκαρ Μπάρνακ',
    category: 'invention',
    description: 'Μικρή, συμπαγής κάμερα με φιλμ κινηματογράφου 35mm. Αθόρυβη, γρήγορη, χωρίς ανάγκη τρίποδου.',
    impact: 'Γέννησε το σύγχρονο φωτορεπορτάζ και τη Street Photography.',
  },
  {
    year: '1932',
    title: 'Ίδρυση της Ομάδας «f/64»',
    protagonist: 'Άνσελ Άνταμς, Έντουαρντ Γουέστον',
    category: 'art',
    description: 'Υπέρμαχοι της «Ευθείας Φωτογραφίας» (Straight Photography) με μέγιστο βάθος πεδίου και κρυστάλλινη οξύτητα.',
    impact: 'Απελευθέρωση της φωτογραφίας από τη μίμηση της ζωγραφικής (τέλος του Πικτοριαλισμού).',
  },
  {
    year: '1947',
    title: 'Ίδρυση του Πρακτορείου Magnum',
    protagonist: 'Ρόμπερτ Κάπα, Ανρί Καρτιέ-Μπρεσόν',
    category: 'art',
    description: 'Συνεταιρισμός ανεξάρτητων φωτογράφων που διατηρούν τα πνευματικά δικαιώματα του έργου τους.',
    impact: 'Το πιο επιδραστικό πρακτορείο φωτορεπορτάζ στον κόσμο μέχρι σήμερα.',
  },
  {
    year: '1975',
    title: 'Η Πρώτη Ψηφιακή Μηχανή',
    protagonist: 'Στίβεν Σάσον (Kodak)',
    category: 'invention',
    description: 'Πρωτότυπο βάρους 4 κιλών, με ανάλυση 0,01 megapixel που αποθήκευε την εικόνα σε κασέτα ήχου σε 23 δευτερόλεπτα.',
    impact: 'Η αρχή του τέλους για το χημικό φιλμ και η αυγή των pixels.',
  },
  {
    year: '1976',
    title: 'Έκθεση William Eggleston στο MoMA',
    protagonist: 'Ουίλιαμ Έγκλεστον & John Szarkowski',
    category: 'art',
    description: 'Η πρώτη σοβαρή έκθεση έγχρωμης φωτογραφίας σε κορυφαίο μουσείο τέχνης. Καθημερινά αντικείμενα του αμερικανικού Νότου.',
    impact: 'Νομιμοποίηση του χρώματος ως υψηλής καλλιτεχνικής έκφρασης.',
  },
  {
    year: '1990',
    title: 'Κυκλοφορία του Adobe Photoshop 1.0',
    protagonist: 'Thomas & John Knoll',
    category: 'culture',
    description: 'Ο σκοτεινός θάλαμος μεταφέρεται στην οθόνη του υπολογιστή, φέρνοντας επανάσταση στο ρετούς.',
    impact: 'Επαναπροσδιορισμός της έννοιας της φωτογραφικής πιστότητας και αλήθειας.',
  },
  {
    year: '2000s - Σήμερα',
    title: 'Smartphones, Υπολογιστική Φωτογραφία & AI',
    protagonist: 'Σύγχρονη Τεχνολογία & Νέοι Δημιουργοί',
    category: 'culture',
    description: 'Κάθε άνθρωπος κουβαλά ένα υπερσύγχρονο φωτογραφικό στούντιο στην τσέπη. Παράλληλα, άνθιση της αναβίωσης του αναλογικού φιλμ.',
    impact: 'Η φωτογραφία είναι η παγκόσμια κοινή γλώσσα επικοινωνίας της ανθρωπότητας.',
  },
];

export const TimelineView: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'invention' | 'art' | 'culture'>('all');
  const [activeYear, setActiveYear] = useState<string>('1839');

  const filteredEvents = TIMELINE_EVENTS.filter(
    (ev) => filter === 'all' || ev.category === filter
  );

  return (
    <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 md:p-8 shadow-2xl my-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-stone-800">
        <div>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-400 border border-amber-500/30">
            Χρονολόγιο 200 Ετών
          </span>
          <h3 className="text-xl md:text-2xl font-display font-bold text-stone-100 mt-1">
            Η Εξέλιξη της Φωτογραφίας στον Χρόνο
          </h3>
          <p className="text-sm text-stone-400">
            Από τις μεταλλικές πλάκες του Νιεπς έως τους αλγορίθμους του smartphone.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex items-center gap-1.5 self-start md:self-auto bg-stone-950 p-1 rounded-xl border border-stone-800">
          <button
            onClick={() => setFilter('all')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
              filter === 'all' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            Όλα
          </button>
          <button
            onClick={() => setFilter('invention')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
              filter === 'invention' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            Εφευρέσεις
          </button>
          <button
            onClick={() => setFilter('art')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
              filter === 'art' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            Τέχνη & Ρεύματα
          </button>
          <button
            onClick={() => setFilter('culture')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
              filter === 'culture' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            Κοινωνία
          </button>
        </div>
      </div>

      {/* Horizontal / Grid Timeline Cards */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredEvents.map((event) => (
          <div
            key={event.year}
            onClick={() => setActiveYear(event.year)}
            className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
              activeYear === event.year
                ? 'bg-amber-950/30 border-amber-500/70 shadow-lg shadow-amber-950/40 ring-1 ring-amber-500/50'
                : 'bg-stone-950/70 border-stone-800 hover:border-stone-700 hover:bg-stone-950'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xl font-display font-extrabold text-amber-400">
                  {event.year}
                </span>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded ${
                    event.category === 'invention'
                      ? 'bg-cyan-950 text-cyan-400 border border-cyan-800/40'
                      : event.category === 'art'
                      ? 'bg-purple-950 text-purple-400 border border-purple-800/40'
                      : 'bg-emerald-950 text-emerald-400 border border-emerald-800/40'
                  }`}
                >
                  {event.category === 'invention' ? 'Εφεύρεση' : event.category === 'art' ? 'Κίνημα Τέχνης' : 'Κοινωνία'}
                </span>
              </div>

              <h4 className="text-base font-semibold text-stone-100 mb-1">
                {event.title}
              </h4>
              <p className="text-xs text-amber-300 font-medium mb-2">
                {event.protagonist}
              </p>
              <p className="text-xs text-stone-400 leading-relaxed">
                {event.description}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-stone-800/80 text-[11px] text-stone-400 italic">
              <strong>Επίδραση:</strong> {event.impact}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
