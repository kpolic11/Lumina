import type { SimConfig } from './CameraSim';

const t = (el: string, en: string) => ({ el, en });

/** Which lessons get the camera simulator, and how it is set up for each. */
export const SIM: Record<string, SimConfig> = {
  'exp-what': {
    controls: ['aperture', 'shutter', 'iso'],
    panels: ['meter'],
    init: { N: 5.6, t: 1 / 30, iso: 400, sceneEV: 13, lightK: 6500 },
    title: t('Βρες τη σωστή έκθεση', 'Find the right exposure'),
    intro: t(
      'Η φωτογραφία βγαίνει πολύ φωτεινή. Κλείσε λίγο το διάφραγμα, κάνε πιο γρήγορη την ταχύτητα ή χαμήλωσε το ISO, μέχρι το φωτόμετρο να δείξει 0. Και οι τρεις κάνουν το ίδιο πράγμα στο φως, αλλά ο καθένας αφήνει άλλο «σημάδι» στην εικόνα.',
      'The photo is too bright. Close the aperture a little, use a faster shutter or lower the ISO until the meter shows 0. All three do the same thing to the light, but each leaves a different mark on the image.',
    ),
  },
  'exp-stops': {
    controls: ['aperture', 'shutter', 'iso'],
    panels: ['meter', 'histogram'],
    init: { N: 8, t: 1 / 125, iso: 100, sceneEV: 13, lightK: 6500 },
    title: t('Κάθε βήμα είναι ένα stop', 'Every step is one stop'),
    intro: t(
      'Κάθε «κλικ» σε κάθε ρύθμιση είναι ένα stop: διπλάσιο ή μισό φως. Πάνε ένα stop πιο ανοιχτό διάφραγμα και ένα stop πιο γρήγορη ταχύτητα: η βελόνα μένει στη θέση της.',
      'Each click on each setting is one stop: double or half the light. Open the aperture one stop and make the shutter one stop faster: the needle stays put.',
    ),
  },
  'exp-aperture': {
    controls: ['aperture', 'focus'],
    panels: ['dof', 'meter'],
    init: { N: 2, f: 85, focus: 4, sceneEV: 13, lightK: 6500, mode: 'A' },
    title: t('Το διάφραγμα και το θόλωμα', 'Aperture and blur'),
    intro: t(
      'Με 85 mm, εστιασμένο στο κεφάλι στα 4 m. Ανοίξε στο f/1.4 και κοίτα τα λαμπιόνια και τις πινακίδες πίσω να γίνονται κύκλοι και θόλωμα. Κλείσε στο f/16 και όλα καθαρίζουν. Η μηχανή αλλάζει μόνη της την ταχύτητα (πρόγραμμα A), για να μένει σωστή η έκθεση.',
      'At 85 mm, focused on the head at 4 m. Open to f/1.4 and watch the lights and signs behind turn into circles and blur. Close to f/16 and everything sharpens. The camera adjusts the shutter itself (A mode) to keep the exposure right.',
    ),
  },
  'exp-shutter': {
    controls: ['shutter'],
    panels: ['motion', 'meter'],
    init: { t: 1 / 1000, sceneEV: 12, lightK: 7000, mode: 'S' },
    title: t('Πάγωσε ή άφησε να κινηθεί', 'Freeze it or let it move'),
    intro: t(
      'Ο ανεμόμυλος δίπλα στο κεφάλι γυρίζει. Στο 1/1000 τα πτερύγια φαίνονται καθαρά. Κατέβα στο 1/30 και στο 1/4 και δες τα να γίνονται δίσκος. Το κεφάλι, που δεν κινείται, μένει καθαρό. Η μηχανή αλλάζει μόνη της το διάφραγμα (πρόγραμμα S).',
      'The pinwheel next to the head is spinning. At 1/1000 the blades are crisp. Go down to 1/30 and 1/4 and watch them become a disc. The head, which does not move, stays sharp. The camera adjusts the aperture itself (S mode).',
    ),
  },
  'exp-iso': {
    controls: ['iso', 'shutter', 'aperture'],
    panels: ['noise', 'meter'],
    init: { N: 2.8, t: 1 / 15, iso: 100, sceneEV: 9, lightK: 3600 },
    title: t('Λίγο φως: ISO και θόρυβος', 'Low light: ISO and noise'),
    intro: t(
      'Σούρουπο. Η φωτογραφία βγαίνει σκοτεινή. Ανέβασε το ISO μέχρι να δείξει 0 το φωτόμετρο και κοίτα τις σκιές στο γκαζόν: εμφανίζεται κόκκος και χρωματιστές κουκκίδες. Αυτός είναι ο θόρυβος.',
      'Dusk. The photo comes out dark. Raise the ISO until the meter shows 0 and look at the shadows on the grass: grain and coloured specks appear. That is noise.',
    ),
  },
  'exp-equivalent': {
    controls: ['aperture'],
    panels: ['meter', 'dof', 'motion'],
    init: { N: 5.6, f: 85, focus: 4, sceneEV: 13, lightK: 6500, mode: 'A' },
    title: t('Ίδιο φως, άλλη φωτογραφία', 'Same light, a different photo'),
    intro: t(
      'Η έκθεση μένει κλειδωμένη: όσο ανοίγεις το διάφραγμα, η μηχανή κάνει πιο γρήγορη την ταχύτητα. Η φωτεινότητα δεν αλλάζει, αλλά στο f/1.4 το φόντο θολώνει και ο ανεμόμυλος παγώνει, ενώ στο f/22 όλα είναι καθαρά και ο ανεμόμυλος κινείται.',
      'Exposure is locked: as you open the aperture, the camera speeds up the shutter. Brightness does not change, but at f/1.4 the background blurs and the pinwheel freezes, while at f/22 everything is sharp and the pinwheel moves.',
    ),
  },
  'exp-modes': {
    controls: ['mode', 'aperture', 'shutter', 'iso', 'comp'],
    panels: ['meter', 'histogram'],
    init: { N: 4, t: 1 / 250, iso: 200, sceneEV: 13, lightK: 6500, mode: 'A' },
    title: t('Ποιος αποφασίζει τι', 'Who decides what'),
    intro: t(
      'Άλλαξε πρόγραμμα. Στο A διαλέγεις διάφραγμα και η μηχανή ταχύτητα. Στο S το αντίθετο. Στο P διαλέγει και τα δύο. Στο M όλα δικά σου, και το φωτόμετρο απλώς σου λέει πού βρίσκεσαι. Η ρύθμιση που κλειδώνεται είναι αυτή που αποφασίζει η μηχανή.',
      'Change the mode. In A you choose the aperture and the camera the shutter. In S the opposite. In P it chooses both. In M everything is yours, and the meter just tells you where you are. The locked setting is the one the camera decides.',
    ),
  },
  'exp-rules': {
    controls: ['light', 'aperture', 'shutter', 'iso'],
    panels: ['meter'],
    init: { N: 16, t: 1 / 100, iso: 100, sceneEV: 15, lightK: 5300 },
    title: t('Ο κανόνας του f/16 στην πράξη', 'The sunny 16 rule in practice'),
    intro: t(
      'Με λαμπερό ήλιο: f/16 και ταχύτητα 1/ISO. Δοκίμασε και τις άλλες συνθήκες: για κάθε βήμα πιο σκοτεινό, άνοιξε το διάφραγμα ένα stop (f/11, f/8, f/5.6) και έλεγξε το φωτόμετρο.',
      'In bright sun: f/16 and a shutter of 1/ISO. Try the other conditions too: for each darker step, open the aperture one stop (f/11, f/8, f/5.6) and check the meter.',
    ),
  },
  'exp-whitebalance': {
    controls: ['wb'],
    panels: [],
    init: { N: 5.6, t: 1 / 125, iso: 400, sceneEV: 13, lightK: 2800, camK: 5300 },
    title: t('Το χρώμα του φωτός', 'The colour of light'),
    intro: t(
      'Το φως εδώ είναι από λάμπα πυράκτωσης (2800K) και η μηχανή είναι ρυθμισμένη για ήλιο: όλα βγαίνουν πορτοκαλί. Βάλε το white balance στα 2800K και το γύψινο κεφάλι ξαναγίνεται λευκό. Μετά άλλαξε το χρώμα του φωτός.',
      'The light here is from a tungsten bulb (2800K) and the camera is set for sunlight: everything turns orange. Set the white balance to 2800K and the plaster head turns white again. Then change the colour of the light.',
    ),
  },
  'exp-compensation': {
    controls: ['comp', 'light'],
    panels: ['meter', 'histogram'],
    init: { N: 5.6, iso: 100, sceneEV: 15, lightK: 5300, mode: 'A' },
    title: t('Αντιστάθμιση έκθεσης', 'Exposure compensation'),
    intro: t(
      'Στο πρόγραμμα A η μηχανή αποφασίζει. Με την αντιστάθμιση της λες «λίγο πιο φωτεινά» ή «λίγο πιο σκοτεινά». Δες το ιστόγραμμα να μετακινείται δεξιά ή αριστερά, και πότε αρχίζουν να καίγονται τα λευκά.',
      'In A mode the camera decides. With compensation you tell it "a bit brighter" or "a bit darker". Watch the histogram move right or left, and when the whites start to blow out.',
    ),
  },
  'exp-histogram': {
    controls: ['comp', 'light'],
    panels: ['histogram', 'meter'],
    init: { N: 5.6, iso: 100, sceneEV: 15, lightK: 5300, mode: 'A' },
    title: t('Διάβασε το ιστόγραμμα', 'Read the histogram'),
    intro: t(
      'Αριστερά τα σκοτεινά, δεξιά τα φωτεινά. Φέρε την αντιστάθμιση στο +2: το βουνό πάει δεξιά και ο ουρανός καίγεται (κόκκινη γραμμή). Στο −2 πάει αριστερά και οι σκιές κλείνουν (μπλε γραμμή).',
      'Darks on the left, brights on the right. Set compensation to +2: the mountain moves right and the sky blows out (red line). At −2 it moves left and the shadows close up (blue line).',
    ),
  },
  'dynamic-range': {
    controls: ['comp', 'light'],
    panels: ['histogram', 'meter'],
    init: { N: 8, iso: 100, sceneEV: 15, lightK: 5300, mode: 'A' },
    title: t('Ουρανός ή σκιές;', 'Sky or shadows?'),
    intro: t(
      'Με δυνατό ήλιο η διαφορά από τον ουρανό ως τις σκιές των δέντρων είναι μεγάλη. Δοκίμασε: όταν σώζεις τον ουρανό, οι σκιές πάνε στο μαύρο· όταν ανοίγεις τις σκιές, ο ουρανός καίγεται. Στη συννεφιά χωράνε όλα.',
      'In strong sun the range from the sky to the tree shadows is large. Try it: save the sky and the shadows go black; open the shadows and the sky blows out. In overcast light everything fits.',
    ),
  },
  'dof-what': {
    controls: ['aperture', 'focus'],
    panels: ['dof'],
    init: { N: 2, f: 85, focus: 4, sceneEV: 13, lightK: 6500, mode: 'A' },
    title: t('Η ζώνη καθαρότητας', 'The zone of sharpness'),
    intro: t(
      'Ό,τι βρίσκεται μέσα στην πράσινη ζώνη φαίνεται καθαρό. Κοίτα τις πινακίδες με τα μέτρα: ποιες είναι καθαρές και ποιες όχι; Άλλαξε διάφραγμα και εστίαση και δες τη ζώνη να μεγαλώνει ή να μετακινείται.',
      'Everything inside the green zone looks sharp. Look at the distance signs: which are sharp and which are not? Change aperture and focus and watch the zone grow or move.',
    ),
  },
  'dof-aperture': {
    controls: ['aperture'],
    panels: ['dof'],
    init: { N: 1.4, f: 85, focus: 4, sceneEV: 13, lightK: 6500, mode: 'A' },
    title: t('Διάφραγμα: ο πιο γρήγορος έλεγχος', 'Aperture: the quickest control'),
    intro: t('Μόνο το διάφραγμα αλλάζει. Από f/1.4 ως f/16, δες τα λαμπιόνια να μικραίνουν από μεγάλους δίσκους σε κουκκίδες.', 'Only the aperture changes. From f/1.4 to f/16, watch the lights shrink from big discs to dots.'),
  },
  'dof-distance': {
    controls: ['focus', 'aperture'],
    panels: ['dof'],
    init: { N: 2.8, f: 50, focus: 1.5, sceneEV: 13, lightK: 6500, mode: 'A' },
    title: t('Όσο πιο κοντά, τόσο πιο ρηχό', 'The closer, the shallower'),
    intro: t('Εστίασε στην πινακίδα του 1,5 m: το βάθος πεδίου είναι λίγα εκατοστά. Εστίασε στα 10 m: με το ίδιο διάφραγμα καθαρίζουν σχεδόν όλα.', 'Focus on the 1.5 m sign: the depth of field is a few centimetres. Focus at 10 m: with the same aperture almost everything is sharp.'),
  },
  'dof-lens-sensor': {
    controls: ['sensor', 'focal', 'aperture'],
    panels: ['dof'],
    init: { N: 2.8, f: 50, focus: 4, sceneEV: 13, lightK: 6500, mode: 'A' },
    title: t('Φακός και αισθητήρας', 'Lens and sensor'),
    intro: t('Με το ίδιο f/2.8, άλλαξε αισθητήρα: ο μικρότερος κόβει το κάδρο (σαν τηλεφακό) και δίνει περισσότερο βάθος πεδίου για το ίδιο κάδρο. Γι’ αυτό τα κινητά δυσκολεύονται να θολώσουν το φόντο χωρίς «πορτρέτο».', 'At the same f/2.8, change the sensor: a smaller one crops the frame (like a telephoto) and gives more depth of field for the same framing. That is why phones struggle to blur backgrounds without "portrait mode".'),
  },
  'dof-hyperfocal': {
    controls: ['focus', 'aperture', 'focal'],
    panels: ['dof'],
    init: { N: 8, f: 24, focus: 2.5, sceneEV: 15, lightK: 5300, mode: 'A' },
    title: t('Υπερεστιακή απόσταση', 'Hyperfocal distance'),
    intro: t('Ευρυγώνιος 24 mm στο f/8. Βρες την εστίαση όπου η πράσινη ζώνη φτάνει μέχρι το άπειρο και ξεκινά όσο πιο κοντά γίνεται: αυτή είναι η υπερεστιακή. Όλο το τοπίο καθαρό.', 'A 24 mm wide angle at f/8. Find the focus where the green zone reaches infinity and starts as close as possible: that is the hyperfocal distance. The whole landscape sharp.'),
  },
  'lens-focal': {
    controls: ['focal'],
    panels: [],
    init: { N: 8, f: 50, focus: 4, sceneEV: 15, lightK: 5300, mode: 'A' },
    title: t('Από ευρυγώνιο σε τηλεφακό', 'From wide angle to telephoto'),
    intro: t('Στέκεσαι στο ίδιο σημείο. Στα 14 mm χωράει όλος ο κήπος· στα 200 mm μόνο το πρόσωπο. Ο φακός δεν σε πάει πιο κοντά, απλώς κόβει λιγότερο ή περισσότερο από τη σκηνή.', 'You stand in the same spot. At 14 mm the whole garden fits; at 200 mm only the face. The lens does not take you closer, it just crops more or less of the scene.'),
  },
  'lens-perspective': {
    controls: ['focal', 'dolly'],
    panels: [],
    init: { N: 8, f: 24, focus: 4, sceneEV: 15, lightK: 5300, mode: 'A' },
    title: t('Η προοπτική αλλάζει με την απόσταση', 'Perspective changes with distance'),
    intro: t('Εδώ το κεφάλι μένει πάντα ίδιο μέγεθος: με ευρυγώνιο πας κοντά, με τηλεφακό απομακρύνεσαι. Κοίτα τα δέντρα και τα λαμπιόνια πίσω: στον τηλεφακό «έρχονται» κοντά και μεγαλώνουν. Αυτή είναι η «συμπίεση».', 'Here the head always stays the same size: with a wide angle you go close, with a telephoto you step back. Look at the trees and lights behind: with the telephoto they "come closer" and grow. That is "compression".'),
  },
  'fmt-crop': {
    controls: ['sensor'],
    panels: [],
    init: { N: 5.6, f: 50, focus: 4, sceneEV: 15, lightK: 5300, mode: 'A' },
    title: t('Ο συντελεστής κοπής', 'The crop factor'),
    intro: t('Ίδιος φακός 50 mm, άλλος αισθητήρας. Ο μικρότερος «βλέπει» μόνο το κέντρο: στο APS-C το 50 mm μοιάζει με 75 mm, στο Micro 4/3 με 100 mm.', 'Same 50 mm lens, different sensor. A smaller one sees only the centre: on APS-C the 50 mm looks like 75 mm, on Micro 4/3 like 100 mm.'),
  },
  'fmt-equivalence': {
    controls: ['sensor', 'focal', 'aperture'],
    panels: ['dof'],
    init: { N: 2.8, f: 50, focus: 4, sceneEV: 13, lightK: 6500, mode: 'A' },
    title: t('Ισοδυναμία', 'Equivalence'),
    intro: t('Για το ίδιο κάδρο και το ίδιο θόλωμα: σε APS-C βάλε 35 mm και f/2 αντί για 50 mm f/2.8 της full frame. Σύγκρινε την πράσινη ζώνη.', 'For the same framing and blur: on APS-C use 35 mm at f/2 instead of full frame 50 mm f/2.8. Compare the green zone.'),
  },
  'sensor-noise': {
    controls: ['iso', 'sensor', 'shutter'],
    panels: ['noise', 'meter'],
    init: { N: 2.8, t: 1 / 60, iso: 3200, sceneEV: 7, lightK: 3200 },
    title: t('Από πού έρχεται ο θόρυβος', 'Where noise comes from'),
    intro: t('Λίγο φως σημαίνει λίγα φωτόνια σε κάθε pixel, και ο θόρυβος είναι η τυχαιότητά τους. Δοκίμασε τον ίδιο φωτισμό σε μικρό αισθητήρα κινητού: πολύ περισσότερος θόρυβος.', 'Little light means few photons per pixel, and noise is their randomness. Try the same light on a small phone sensor: much more noise.'),
  },
  'sensor-iso': {
    controls: ['iso', 'shutter', 'aperture'],
    panels: ['noise', 'meter', 'histogram'],
    init: { N: 2.8, t: 1 / 30, iso: 1600, sceneEV: 7, lightK: 3200 },
    title: t('Τι κάνει πραγματικά το ISO', 'What ISO really does'),
    intro: t('Το ISO δεν μαζεύει περισσότερο φως, απλώς ενισχύει το σήμα. Ο θόρυβος έρχεται από το λίγο φως. Δώσε πιο αργή ταχύτητα με χαμηλό ISO και σύγκρινε.', 'ISO does not gather more light, it only amplifies the signal. Noise comes from too little light. Use a slower shutter with low ISO and compare.'),
  },
  'sharp-diffraction': {
    controls: ['aperture', 'loupe'],
    panels: [],
    init: { N: 5.6, f: 85, focus: 4, sceneEV: 15, lightK: 5300, mode: 'A', loupe: true },
    title: t('Περίθλαση: όταν το πολύ κλειστό χαλάει', 'Diffraction: when too closed spoils it'),
    intro: t('Μεγέθυνση 100% στο πρόσωπο. Από f/5.6 ως f/8 είναι το πιο καθαρό. Στο f/22 και f/32 όλα «μαλακώνουν», ακόμα και ό,τι είναι στην εστίαση.', '100% zoom on the face. From f/5.6 to f/8 is the sharpest. At f/22 and f/32 everything softens, even what is in focus.'),
  },
  'sharp-shake': {
    controls: ['shutter', 'focal', 'shake'],
    panels: ['meter'],
    init: { t: 1 / 15, f: 135, sceneEV: 11, lightK: 6500, mode: 'S', shake: true },
    title: t('Κούνημα χεριού', 'Camera shake'),
    intro: t('Στο χέρι, με 135 mm. Κανόνας: ταχύτητα τουλάχιστον 1/(εστιακή), δηλαδή 1/125 εδώ. Δοκίμασε 1/15 και 1/250, και μετά ευρυγώνιο.', 'Hand-held at 135 mm. Rule: a shutter of at least 1/(focal length), here 1/125. Try 1/15 and 1/250, then a wide angle.'),
  },
  'sh-long': {
    controls: ['shutter'],
    panels: ['motion', 'meter'],
    init: { t: 1 / 4, sceneEV: 9, lightK: 3600, mode: 'S' },
    title: t('Μεγάλη έκθεση', 'Long exposure'),
    intro: t('Σούρουπο, σε τρίποδο. Με 1, 2, 4 δευτερόλεπτα ό,τι κινείται γίνεται ομίχλη, ενώ ό,τι μένει ακίνητο μένει απόλυτα καθαρό.', 'Dusk, on a tripod. At 1, 2, 4 seconds whatever moves turns to mist, while whatever stays still remains perfectly sharp.'),
  },
};
