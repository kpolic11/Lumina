import type { StudioProps } from './LightStudio';

const t = (el: string, en: string) => ({ el, en });

/** Lessons that get the 3D light studio as their first picture (exp-light has it inside LightGuide). */
export const STUDIOS: Record<string, StudioProps> = {
  'light-quality': {
    init: { az: 70, el: 20, size: 0 },
    goals: [4, 1],
    title: t('Μίκρυνε και μεγάλωσε την πηγή', 'Shrink and grow the source'),
    sub: t('Η λάμπα μένει στη θέση της. Άλλαξε μόνο το μέγεθος της πηγής, από γυμνή λάμπα σε μεγάλο παράθυρο, και κοίτα το όριο της σκιάς στη μύτη και στο μάγουλο.', 'The lamp stays where it is. Change only the size of the source, from a bare bulb to a big window, and watch the shadow edge on the nose and cheek.'),
  },
  'light-portrait': {
    init: { az: 30, el: 25, size: 2 },
    goals: [6, 5, 1, 0],
    title: t('Τα σχήματα φωτισμού στο γύψινο κεφάλι', 'The lighting patterns on the plaster head'),
    sub: t('Πεταλούδα, θηλιά, Rembrandt, διαχωρισμός: μετακίνησε τη λάμπα και δες το σχήμα της σκιάς της μύτης να αλλάζει. Τα κουμπιά σε πάνε κατευθείαν σε κάθε σχήμα.', 'Butterfly, loop, Rembrandt, split: move the lamp and watch the nose shadow change shape. The buttons take you straight to each pattern.'),
  },
  'st-one-light': {
    init: { az: 50, el: 35, size: 3 },
    goals: [5, 4, 2],
    title: t('Ένα φως, πολλές φωτογραφίες', 'One light, many photographs'),
    sub: t('Με ένα μόνο φως: γωνία για το σχήμα, μέγεθος για τη μαλακότητα. Δοκίμασε όλες τις προκλήσεις χωρίς να προσθέσεις δεύτερο φως.', 'With just one light: angle for the pattern, size for softness. Try all the challenges without adding a second light.'),
  },
  'st-modifiers': {
    init: { az: 45, el: 35, size: 0 },
    goals: [4],
    title: t('Από γυμνό φλας σε softbox', 'From bare flash to softbox'),
    sub: t('Το μέγεθος πηγής είναι το εξάρτημα: γυμνή λάμπα, μικρός προβολέας, ομπρέλα, softbox, μεγάλο παράθυρο. Ίδια θέση, άλλο φως.', 'The source size is the modifier: bare bulb, small spot, umbrella, softbox, big window. Same position, different light.'),
  },
  'fl-offcamera': {
    init: { az: 0, el: 5, size: 0 },
    goals: [0, 5, 4],
    title: t('Βγάλε το φλας από τη μηχανή', 'Take the flash off the camera'),
    sub: t('Ξεκινάμε με φλας πάνω στη μηχανή: μπροστινό, μικρό, σκληρό. Μετακίνησέ το στο πλάι και ψηλά και μεγάλωσε την πηγή (σαν ανάκλαση σε τοίχο) για να δεις τη διαφορά.', 'We start with flash on the camera: front, small, hard. Move it to the side and up, and enlarge the source (like bouncing off a wall) to see the difference.'),
  },
};
