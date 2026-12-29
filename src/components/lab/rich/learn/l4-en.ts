import { hook, guess, go, type Learn } from './h';

/** Level 4: the lesson moves, English */
export const L4_EN: Learn = {
  /* ───── Studio ───── */
  'st-one-light': {
    hook: hook('1950s', 'One light, one face', 'Irving Penn often photographed with a single large light from a north window or softbox, in a corner made of two walls. Artists, workers, tribes of New Guinea, all in the same simple light. Quality does not come from many lights. It comes from where you put one.'),
    predict: guess('A single softbox at 45° to the side. The dark side of the face is too black. What is the simplest fix?', ['A second light', 'A white reflector opposite the light', 'Higher ISO', 'On-camera flash'], 1, 'The reflector «returns» some light to the dark side. Its distance sets how much. It is the cheapest «second light».'),
    why: [
      'With one light you control three things: height, angle, distance. The size of the source (softbox, umbrella) sets the hardness.',
      'Reflectors: white (gentle fill), silver (stronger), black (removes light and deepens shadows; called «negative fill»).',
    ],
    advanced: ['«Feathering»: turn the softbox slightly away from the subject so the edge of the beam lights it. The light becomes softer and more even, and less falls on the background.'],
    mission: go('One light, five positions', 'With a window or a shaded lamp, photograph a face. Then add a white card opposite, at 1 m and at 30 cm. Then a black cloth instead of white.', 'One flash with a softbox or umbrella, 45° to the side and slightly high. White, silver and black reflectors. Try feathering too.',
      ['You see how the reflector opens the shadows depending on distance', 'Bring it closer, or use silver.'],
      ['With the black cloth the shadows got deeper', 'Bring it closer to the face.']),
  },
  'st-three-lights': {
    hook: hook('1930s', 'Hollywood light', 'In 1930s Hollywood, George Hurrell «designed» faces with shadows, using a light on a boom arm that he could move freely. The film studios also left us a system we still use: key light for shape, fill for the shadows, back light for the outline. With three lights the subject separates from the background.'),
    predict: guess('What is the job of the rim/hair light?', ['To light the face from the front', 'To separate the subject from the background with a thin bright line', 'To light the background', 'To fill the shadows'], 1, 'From behind and above, it lights the hair and shoulders. A thin line of light «lifts» the subject off a dark background.'),
    why: [
      'Key: the strongest, sets the mood. Fill: weaker, opens the shadows. Rim: behind, separates from the background. Background: optional, for tone or gradient.',
      'Set up one light at a time. Shoot with each alone so you know what it does.',
    ],
    advanced: ['The rim light must not shine into the lens (flare). Use a grid or a flag (something black between the light and the lens). A very strong rim makes the subject look «cut out and pasted».'],
    mission: go('Build the light', 'With three sources at home (a window as key, a white card as fill, a lamp behind as rim), photograph a face. Add one light at a time.', 'Three flashes or LEDs. Shoot: key only, key + fill, all three. Then with a background light.',
      ['At each step you see what the new light added', 'Keep the shots in order and compare.'],
      ['With the rim the subject stands out from the background', 'Put the light further behind the subject, on the side opposite the key.']),
  },
  'st-ratios': {
    hook: hook('1940s', 'Numbers for mood', 'Portrait photographers often talk in numbers: a 2:1 ratio gives a soft face, while 8:1 gives a dramatic, dark one. The lighting ratio is the difference between the bright and the dark side of the face.'),
    predict: guess('The lit side of the face is 2 stops brighter than the shadow side. What is the ratio?', ['2:1', '4:1', '8:1', '1:1'], 1, 'Each stop is double. 2 stops = 2 × 2 = 4 times more light. A 4:1 ratio, quite dramatic.'),
    why: [
      '1:1 = flat. 2:1 (1 stop) = gentle, flattering. 3:1 (1.5 stops) = classic portrait. 4:1 (2 stops) = dramatic. 8:1 (3 stops) = very dark, film noir.',
      'You set the ratio by changing the power or distance of the fill.',
    ],
    advanced: ['You measure with a handheld meter (next lesson) on both sides of the face. Without a meter, photograph a grey card on one side and the other and compare on the histogram.'],
    mission: go('Three ratios', 'With a window and a white card, photograph a face with the card very close (gentle), at 1 m, and without the card. When editing, measure the brightness on both cheeks with the eyedropper.', 'Key and fill with flash. Set the ratio to 2:1, 4:1 and 8:1 (with a meter or by testing).',
      ['The three photos clearly have different moods', 'Increase the difference between the fill distances.'],
      ['You know which ratio you would use for each kind of portrait', 'Write: wedding, businessman, artistic.']),
  },
  'st-meter': {
    hook: hook('1940s', 'The light that falls, not the light that reflects', 'The camera’s meter measures reflected light, which is why white and black fool it. A handheld meter with a white dome measures the light falling on the subject. The black cat and the white sheet both come out right with the same reading.'),
    predict: guess('Where do you hold a handheld meter for an incident reading in a portrait?', ['At the camera, towards the subject', 'At the face’s position, with the dome pointing at the camera (or the light)', 'High, towards the sky', 'Anywhere'], 1, 'The dome measures the light reaching the subject. Pointed at the camera, it measures all the lights together as the lens will «see» them.'),
    why: [
      'Incident: independent of the subject’s colour, ideal for studio and portraits. Reflected (spot): for landscapes, to measure specific tones.',
      'Meters also read flash: you press, the flash fires, it tells you the aperture.',
    ],
    advanced: ['By metering each light separately (with the dome pointed at it) you get exact lighting ratios. In cinema, cinematographers meter each light, not just the total.'],
    mission: go('Measure the light that falls', 'There are light-meter apps for phones (using the front camera or a small white dome). Meter a scene with a white and a black object. Compare with auto exposure.', 'With a handheld meter (if you have or can borrow one), take an incident reading at the subject and set the camera in M to those values. Compare with matrix.',
      ['With the incident reading, white and black came out right together', 'Make sure the dome was in the same light as the subject.'],
      ['You know the difference between incident and reflected', 'The first measures the light, the second the subject.']),
  },
  'st-modifiers': {
    hook: hook('1960s', 'The beauty dish', 'The beauty dish, a metal bowl with a small cap in the centre, became a classic tool in fashion and beauty photography. It gives light between hard and soft, with clean but gentle shadows. Every light modifier is a different «brush».'),
    predict: guess('You want light on the face only, not the background. What do you add?', ['A bigger softbox', 'A grid (honeycomb) on the light', 'An umbrella', 'Nothing'], 1, 'A grid narrows the beam. Light goes forward, not sideways. The background stays dark.'),
    why: [
      'Softbox: soft, controlled, rectangular catchlight. Umbrella: soft, cheap, spreads everywhere. Beauty dish: medium, crisp but flattering. Grid: narrow beam. Flags: black surfaces that cut light.',
      'More important than the modifier is its size relative to the subject, and its distance.',
    ],
    advanced: ['An «octabox» gives a round catchlight. A strip box (narrow, long) is ideal for rim light. A large white panel (V-flat) is the cheapest big source: bounce light into it and it becomes a softbox.'],
    mission: go('Five brushes', 'With one lamp: bare, through a white sheet (softbox), bounced off a white ceiling (umbrella), through a paper tube (grid). Photograph the same face or object.', 'With the modifiers you have, photograph the same face, same position and distance, with each one.',
      ['You see the difference in hardness and in how much light falls on the background', 'Keep the same position and distance for a clean comparison.'],
      ['You know which you would choose when', 'Write one use for each.']),
  },

  /* ───── Directing ───── */
  'dr-language': {
    hook: hook('1960s', 'Richard Avedon’s words', 'Richard Avedon talked non-stop to the people he photographed. He asked them questions, provoked them, told them stories. His portraits on white look simple, but the expression came from the conversation, not the light.'),
    predict: guess('Which instruction usually works best?', ['«Relax!»', '«Let your shoulders drop, and take a breath»', '«Smile!»', '«Don’t move»'], 1, '«Relax» makes people tenser. A specific, physical instruction works, because it says what to do, not what to feel.'),
    why: [
      'Instructions: specific, physical, positive («turn your chin towards the window» rather than «not like that»). Show with your own body, like a mirror.',
      'Keep talking. Silence behind a camera makes people anxious.',
    ],
    advanced: ['For genuine expressions, give them something to do or think about: «think of someone who makes you laugh», «tell me about your first car». A smile that comes from a memory is different from «smile».'],
    mission: go('Five instructions', 'Write five specific instructions (e.g. «put your weight on your back foot»). Photograph a friend using only those, without «relax» or «smile».', 'The same.',
      ['You used only specific instructions', 'If «relax» slipped out, turn it into a physical instruction.'],
      ['You got at least one natural expression from a question or memory', 'Ask something personal and shoot while they answer.']),
  },
  'dr-posing': {
    hook: hook('1950s', 'The Vogue photographers', '1950s fashion photographers set poses precisely. Lillian Bassman, and later Peter Lindbergh, did the opposite: movement, freedom, «mistakes». The best poses do not look like poses.'),
    predict: guess('A face looks heavy and jawless in a photo. What usually helps?', ['Lift the head high', 'Bring the face slightly forward and the chin slightly down', 'Turn sideways', 'Smile'], 1, 'The classic trick: face forward (like a turtle) and slightly down. It stretches the jawline and removes the «double chin». From the side it looks funny; from the front it works.'),
    why: [
      'Basics: weight on one leg, shoulders slightly turned from the camera, a gap between arms and body, something for the hands to do.',
      'Movement brings naturalness: walking, turning, a laugh between poses. Photograph the transition, not only the pose.',
    ],
    advanced: ['Lens and position change the body: from a little higher the face looks slimmer, from low the legs look longer. Whatever is closest to the lens looks bigger. Keep hands and feet away from the lens unless you want them to grow.'],
    mission: go('From pose to movement', 'Photograph a friend: three classic poses, then ask them to walk towards you, turn, fix their hair. Burst.', 'The same, with 85mm, burst, AF-C.',
      ['The photos from movement look more natural', 'Ask for slower movement and take more shots.'],
      ['You tried «face forward, chin down»', 'Compare with and without.']),
  },
  'dr-client': {
    hook: hook('2000s', 'The wedding photographer as psychologist', 'Wedding photographers often say half their job is psychology: calming an anxious bride, handling relatives, knowing when to disappear. Technique is a given. The client’s trust is built before and during the shoot.'),
    predict: guess('What most reduces a client’s anxiety before a shoot?', ['Telling them nothing so they will not worry', 'Knowing what will happen: where, how long, what to wear, how you will work', 'Showing them your equipment', 'Starting straight away'], 1, 'The unknown causes anxiety. A short talk beforehand (goals, clothes, time, what they will get at the end) makes the client feel part of the work.'),
    why: [
      'Before: a talk about goals and expectations, written confirmation. During: direction, encouragement, show a good shot early. After: keep to the delivery date.',
      'With vulnerable people (children, patients, grief, people self-conscious about their bodies): more time, more kindness, the right to say «stop».',
    ],
    advanced: ['Write a list of the shots the client considers essential (shot list), especially at events. It does not limit creativity: it frees you, because you know the basics are covered.'],
    mission: go('A small shoot', 'Organise a shoot for a friend as if they were a client: write beforehand what they want, what they will wear, where and how long. After the shoot, ask how they felt.', 'The same, with a written shot list and delivery on a set date.',
      ['You had a written agreement on what would happen before starting', 'A simple message with the basics is enough.'],
      ['Your friend felt at ease (ask them)', 'If not, note what you would change in your communication.'],
      ['You delivered on the date you said', 'Consistency is half of professionalism.']),
  },

  /* ───── Retouching ───── */
  'rt-dodge-burn': {
    hook: hook('1900s', 'Retouching the negative', 'Portrait photographers around 1900 retouched with a pencil on the glass negative itself, erasing wrinkles and marks. Today, portrait-level dodge & burn does something gentler: it does not change the face, it just balances light and shadow so the form shows.'),
    predict: guess('What does «micro» dodge & burn do on skin?', ['Blurs the skin', 'Lightens small dark spots and darkens small bright ones, so skin looks even without losing texture', 'Changes colour', 'Erases the eyes'], 1, 'Instead of blurring, it smooths the small brightness differences that look like flaws. Pores and texture remain.'),
    why: [
      'Macro D&B: large areas, to emphasise form (cheekbones, nose, jaw), like contouring in make-up. Micro D&B: small spots, for evenness.',
      'Tool: two curves layers (one lightens, one darkens) with black masks, and you paint with a low-opacity brush. Or a grey layer in Soft Light.',
    ],
    advanced: ['A high-contrast black-and-white «helper layer» on top makes unevenness very visible. You turn it on while working and off at the end. It is the method of professional retouchers.'],
    mission: go('Form with light', 'In Lightroom Mobile or Snapseed, on a portrait, gently lighten the cheekbones, nose and forehead, and darken the sides of the face and under the jaw.', 'In Photoshop: two curves layers with black masks, 5–10% brush, macro D&B. If you like, micro on a small area.',
      ['The face has more volume without looking «painted»', 'Reduce the strength. Good retouching does not show.'],
      ['Skin texture remained', 'Do not use blur. Only light and shadow.']),
  },
  'rt-skin': {
    hook: hook('2000s', '«Plastic» skin', 'Early in the digital age, magazines filled with poreless faces, like dolls. The backlash came from photographers themselves and later from the public. Today good skin retouching respects texture: it removes what is temporary and keeps what is the person.'),
    predict: guess('Which of these is usually acceptable to remove in a portrait without asking?', ['Laugh lines', 'A temporary spot', 'A mole', 'A scar'], 1, 'Whatever is temporary (a spot, redness, a scratch) is usually removed. Whatever is permanent and part of the face (moles, scars, wrinkles) stays, unless the person asks otherwise.'),
    why: [
      'Order: 1. Temporary marks (healing). 2. Evenness (D&B or frequency separation, in moderation). 3. Eyes: gentle brightness in the iris, not glowing whites. 4. Skin colour.',
      'Ask the person what they want. You do not decide what counts as a «flaw» on their face.',
    ],
    advanced: ['Frequency separation splits texture (high frequencies) from colour and tone (low). It lets you fix colour without touching texture, but it is easy to overdo. Use it at very low strength.'],
    mission: go('Remove only the temporary', 'On a portrait (yours or a friend’s, with permission), remove only temporary marks with the Healing tool. Then brighten the eyes a little. Compare with the original at 100%.', 'The same in Photoshop, with healing on a new layer and gentle D&B.',
      ['The person is recognisable exactly as themselves', 'If not, go back and keep more.'],
      ['Skin texture shows at 100%', 'If you cannot see pores, you have overdone it.']),
  },
  'rt-ethics': {
    hook: hook('1930s', 'The people who vanished', 'In Stalin’s Soviet Union, people who fell from favour were erased from official photographs, as if they had never existed. Manipulating photographs is as old as photography. The question is not whether you change something, but what, why, and whether the viewer knows.'),
    predict: guess('In a news photograph, what is usually acceptable?', ['Erasing a person who is in the way', 'Correcting exposure and contrast and cropping, without changing the content', 'Adding smoke for drama', 'Combining two moments'], 1, 'In photojournalism, organisations (e.g. Reuters, AP, World Press Photo) allow basic tonal corrections. They do not allow adding or removing elements. The viewer’s trust is everything.'),
    why: [
      'Documentary / news: only tone, colour, a crop that does not change the meaning. Advertising: almost anything goes, but many countries now require labelling of retouched bodies. Art: freedom, with honesty about what it is.',
      'Retouching bodies and faces affects how people see themselves, especially young people.',
    ],
    advanced: ['Since 2017 France has required the label «photographie retouchée» on commercial images where a model’s body has been altered. Norway has had a similar law for advertising since 2022. Standards such as C2PA let a file record what changes were made.'],
    mission: go('Where is your line?', 'Write three rules for what you do and do not do to your photos: in documentary, in portraiture, in artistic work. Find a news example where a photo was withdrawn because of editing.', 'The same.',
      ['You have three written rules for your work', 'Keep them simple and specific.'],
      ['You found a real example and know why it was a problem', 'Search «photo manipulation scandal» or «World Press Photo disqualified».']),
  },

  /* ───── Workflow ───── */
  'wf-tether': {
    hook: hook('2000s', 'The big screen in the studio', 'In fashion and advertising studios, the camera is connected by cable to a computer. Every shot appears immediately on a big screen. The art director, the client and the stylist look together, fixing a hair or a fold before the next frame.'),
    predict: guess('What is the biggest advantage of tethering?', ['A faster camera', 'You see every shot on a big screen at once and catch focus errors or details missed on the small screen', 'Better colours', 'Less light'], 1, 'On the camera’s small screen you cannot tell whether focus is on the eye or the eyebrow. On a big one, you see it at once.'),
    why: [
      'You need: a cable (USB-C), software (Capture One, Lightroom Classic or the maker’s), a computer nearby.',
      'Advantages: focus check, teamwork, settings applied at once. Disadvantages: a cable, less mobility.',
    ],
    advanced: ['Secure the cable with a clip to the tripod or camera (there are special ones), so a tug does not wreck the port. Many cameras also tether wirelessly, slower but cable-free.'],
    mission: go('The photo on a big screen', 'Many maker apps (Canon Camera Connect, SnapBridge, Imaging Edge) show the camera’s view on your phone. Without a camera, cast your phone camera to a TV via AirPlay/Cast.', 'Connect the camera by cable to Lightroom Classic or Capture One (or the maker’s software) and do a small still-life shoot.',
      ['You saw the shots on a bigger screen straight away', 'If it does not work, check the software supports your camera.'],
      ['You found an error (focus, a detail) you would have missed on the small screen', 'Zoom to 100% on each shot.']),
  },
  'wf-catalog': {
    hook: hook('1990s', 'The Magnum archive', 'Agencies like Magnum have huge archives of negatives, and they can find an old photograph thanks to strict filing: film number, date, place, subject. Your digital archive needs the same discipline, or in ten years you will find nothing.'),
    predict: guess('What is the best way to name photo folders?', ['«Holidays», «Wedding», «Misc»', 'Date first: 2026-12-28_Chios_Harbour', 'Numbers: 1, 2, 3', 'No name needed'], 1, 'A date in YYYY-MM-DD form sorts correctly on any computer, and the subject after it helps you remember.'),
    why: [
      'Structure: Year / YYYY-MM-DD_Subject. Metadata: name, copyright, contact (set them in the camera and on import). Keywords: who, what, where.',
      'Stars and colours: a system you always use the same way (e.g. 3★ = good, 5★ = portfolio).',
    ],
    advanced: ['IPTC metadata (title, caption, copyright, keywords) stays inside the file and travels with it. Agencies and newspapers read it automatically. Lightroom can also write it to .xmp sidecars next to RAW files.'],
    mission: go('Order in the archive', 'Make an album or folder for 2026 with subfolders YYYY-MM-DD_Subject. Put a month’s photos in it. Add a caption or location to the best 10.', 'Set your name and copyright in the camera. In Lightroom, make a metadata preset and import a month with it.',
      ['The folders sort correctly by date', 'Always write month and day with two digits (01, 02).'],
      ['Your photos have name and copyright in their metadata', 'Check in the file’s «Info».']),
  },
  'wf-backup': {
    hook: hook('2000s', 'The drive that stopped', 'Almost every photographer has a story: the hard drive that stopped, the stolen laptop, the corrupted card. Hard drives do not fail «if» but «when». Professionals follow a simple rule so they never lose anything.'),
    predict: guess('What does the 3-2-1 rule say?', ['3 cards, 2 cameras, 1 computer', '3 copies, on 2 different media, 1 off-site', '3 photos per subject', '3 days to deliver'], 1, 'Three copies (the original + two), on two different kinds of media (e.g. drive and cloud), and one in another place (in case of fire or theft at home).'),
    why: [
      'Example: photos on the computer (1), automatic copy to an external drive (2), copy in the cloud or on a drive at someone else’s home (3).',
      'Sync is not backup: delete something and it is deleted everywhere. You need a copy with history.',
    ],
    advanced: ['Test your backups: every few months, open random files from them. A backup you have not tested is a hope, not a backup. In professional work, do not wipe cards until the job is delivered.'],
    mission: go('Set up 3-2-1', 'Write down where your photos are today (phone, cloud, computer). Count how many copies you have. Fill in what is missing for 3-2-1.', 'The same for your whole archive. Set up automatic backup to an external drive and one off-site.',
      ['You have three copies on two kinds of media', 'If you only have cloud, add an external drive.'],
      ['One copy is off-site', 'Cloud, or a drive at a relative’s or at work.'],
      ['You opened random files from the backup and they work', 'Check at least 5.']),
  },
  'wf-delivery': {
    hook: hook('2010s', 'The client gallery', 'Photographers once delivered albums and negatives. Then CDs and DVDs. Today they send links to online galleries where the client views, selects and downloads. The medium changes, but the essence stays: the right size, the right colour, the right format for each use.'),
    predict: guess('The client wants photos for Instagram and for an A3 print. What do you give them?', ['One file for everything', 'Two versions: a small sRGB JPEG for web, and a large full-resolution file for print', 'Only RAW', 'Only the small one'], 1, 'Each use has needs. For web, small files (2048 px, sRGB). For print, full resolution, with the profile the lab asks for.'),
    why: [
      'Web/social: 2048 px on the long side, JPEG quality 80–90, sRGB. Print: full resolution, JPEG 100 or TIFF, sRGB or Adobe RGB (ask the lab). Client: both, with clear names.',
      'File names: ClientDate_001.jpg. Never «IMG_4523_final_final2».',
    ],
    advanced: ['Add gentle output sharpening for the use (screen or paper, matte or glossy). Lightroom does it automatically on export. Sharpening for screen differs from sharpening for paper.'],
    mission: go('Two exports', 'Take 5 of your photos. Export a web version (2048 px) and a full-resolution one. Name them properly and put them in two folders.', 'The same, with two export presets in Lightroom (Web, Print) and output sharpening.',
      ['You have two folders with correct sizes and names', 'Check the dimensions in the file info.'],
      ['The web file is in sRGB', 'Check in the export settings.']),
  },

  /* ───── Print ───── */
  'pr-resolution': {
    hook: hook('1980s', 'The dot and the pixel', 'When desktop publishing arrived, everyone started talking about dpi. The confusion stuck: dpi is the printer’s ink dots, ppi is image pixels per inch of paper. Your photo has no dpi. It has pixels, and you decide how big they print.'),
    predict: guess('A 6000 × 4000 pixel photo. How big does it print at 300 ppi?', ['About 50 × 33 cm', 'About 20 × 13 cm', 'About 1 × 1 metre', 'About 10 × 7 cm'], 0, '6000 ÷ 300 = 20 inches ≈ 50.8 cm. 4000 ÷ 300 = 13.3 inches ≈ 33.9 cm. And at lower ppi it prints bigger.'),
    why: [
      '300 ppi: for prints viewed up close (books, small prints). 150–200 ppi: for large prints on a wall. 50–100 ppi: for posters and billboards seen from afar.',
      'Viewing distance matters: the further away, the fewer ppi you need.',
    ],
    advanced: ['Modern upscaling (e.g. Super Resolution, Topaz) can double the dimensions with good results. It does not add real detail, though. For most wall prints, a modern camera is more than enough.'],
    mission: go('How big?', 'Find the pixel dimensions of a photo from your phone. Work out how big it prints at 300, 200 and 150 ppi.', 'The same for your camera. Also work out how much you can crop and still print A4 at 300 ppi.',
      ['You know the maximum print size for your device', 'Pixels ÷ ppi = inches, × 2.54 = centimetres.'],
      ['You know that «72 dpi» in the settings means nothing for quality', 'Only the pixel dimensions matter.']),
  },
  'pr-papers': {
    hook: hook('1850s', 'From albumen to cotton', 'The first photographs were printed on salted paper and then on paper coated with egg white (albumen). Each paper had its own character: matte, glossy, warm, cool. Today cotton inkjet papers are made to last many decades and have a texture like watercolour paper. The paper is part of the photograph.'),
    predict: guess('You want deep blacks and vivid colours. Which paper do you usually choose?', ['Matte cotton', 'Glossy or satin', 'Copier paper', 'It does not matter'], 1, 'Glossy and satin papers give the deepest black (high Dmax) and more vivid colours. Matte gives a softer, «painterly» feel, with no reflections.'),
    why: [
      'Glossy: deep blacks, vivid colours, reflections. Satin/pearl: a compromise, very popular. Matte: soft, no reflections, good for black and white and art. Cotton (fine art): texture, longevity, precision.',
      'Inks: pigment lasts decades; dye gives vivid colours but fades faster.',
    ],
    advanced: ['Many bright-white papers contain optical brighteners (OBAs) that make them look very white under UV light but yellow over time. For archival prints, look for «OBA-free» papers. Wilhelm Imaging Research publishes longevity tests.'],
    mission: go('One file, three papers', 'Print the same photo on three different papers at a lab (or ask for samples). Look at them in daylight and under a lamp.', 'The same, with the right profile for each paper on your printer or at the lab.',
      ['You see the difference in black, colours and reflections', 'Look at the prints at an angle for reflections.'],
      ['You know which paper suits your style', 'Think about where it will hang: behind glass, in a bright room, in a book.']),
  },
  'pr-proof': {
    hook: hook('2000s', 'The proof before the print', 'Printers always ran a «proof» before the real print, a test the client checked. Soft proofing does the same on screen: it shows how the photo will look on a particular paper and printer, before you spend paper and ink.'),
    predict: guess('You turn on soft proofing for matte paper and the photo suddenly looks duller. What does it mean?', ['The photo is broken', 'That is what you will see on paper: matte cannot show as deep a black and as vivid colours as the screen', 'A wrong setting', 'Nothing'], 1, 'The screen emits light. Paper only reflects it. Soft proofing shows you the difference, so you can correct before printing.'),
    why: [
      'You need: a calibrated screen and the ICC profile for the paper and printer (from the maker or the lab).',
      'Workflow: make a proof copy, turn on the profile, correct (usually a little more brightness and contrast), and print from that.',
    ],
    advanced: ['«Rendering intent» says how to translate colours that do not fit on the paper. Perceptual: compresses everything proportionally, keeping relationships. Relative colorimetric: keeps exactly what fits and clips the rest. Try both in the soft proof.'],
    mission: go('See before you print', 'In Lightroom Classic or Photoshop (if you have them), turn on Soft Proofing with a paper profile (download one from the lab you use). See what changes.', 'The same, correcting on the proof copy, and print both versions (with and without correction). Compare.',
      ['You saw how the image changes with the profile', 'Turn on the gamut warning too, to see what does not fit.'],
      ['The corrected print looks more like the screen', 'If not, check your screen calibration.']),
  },
  'pr-present': {
    hook: hook('1905', 'Gallery 291', 'Alfred Stieglitz opened Gallery 291 in New York in 1905 and hung photographs with the same care then given to paintings. Simple frames, lots of white space, careful light. He wanted to show photography was art. How you present a photograph changes how people see it.', 'steerage', 'The Steerage, Alfred Stieglitz'),
    predict: guess('What does a mat (the board around the photo inside the frame) mainly do?', ['Makes it smaller', 'Gives it room to «breathe» and keeps it away from the glass', 'Changes its colour', 'Nothing, it is decorative'], 1, 'The white space isolates the image from the wall. And the gap from the glass protects the surface from moisture and sticking.'),
    why: [
      'Frame: simple, not competing with the photo. Mat: white or off-white, archival (acid-free), often slightly wider at the bottom. Glass: anti-reflective and UV-filtering if the photo hangs somewhere bright.',
      'Hanging: the photo’s centre at about 145–155 cm from the floor. In a series, the same gap between all.',
    ],
    advanced: ['In an exhibition, order, rhythm and gaps on the wall work like sequencing in a book. Light (usually 50–200 lux for sensitive prints, without UV) affects both appearance and longevity.'],
    mission: go('Hang one photo', 'Print one of your photos (a lab or printer), put it in a simple frame with a mat, and hang it at the right height.', 'The same, with three photos as a series, same frame, equal gaps.',
      ['The photo’s centre is at about eye level', 'Measure from the floor: 145–155 cm.'],
      ['The photo has white space around it and does not touch the glass', 'Use a mat or spacers.']),
  },

  /* ───── Business ───── */
  'bz-markets': {
    hook: hook('1900s', 'From the neighbourhood studio to Instagram', 'In the 19th century almost every town had a portrait studio. Then came newspaper, fashion, advertising and wedding photographers. Today there are markets that did not exist 15 years ago: social media content, products for e-shops, properties for Airbnb. Specialisations change. The need for good images stays.'),
    predict: guess('Which strategy usually works best for a new professional?', ['Doing everything for everyone', 'Choosing one or two specialisations and becoming known for them', 'Doing only art', 'Working for free forever'], 1, 'When you do everything, nobody remembers you for anything. A specialisation lets you build a portfolio, a reputation and fitting prices.'),
    why: [
      'Markets: weddings and events, portraits/family, commercial (products, food, property), corporate, editorial (magazines), fashion, news, stock, art, teaching.',
      'Each market has different clients, prices, pace. Look for where what you love meets what your area needs.',
    ],
    advanced: ['Many professionals have a «main» market that brings steady income and «personal» work that builds their name. A local market (e.g. tourism on an island) can be more profitable than a large, competitive one.'],
    mission: go('Your market', 'Write 3 kinds of photography you like and 3 that are needed in your area (look at ads, local shops, hotels). Find where they overlap.', 'The same. Also find 3 professionals in that market and note what they do differently.',
      ['You found a market you like that has demand near you', 'If you find no overlap, look in nearby towns or online.'],
      ['You know what others in that market do', 'Look at their sites and prices.']),
  },
  'bz-portfolio': {
    hook: hook('1970s', 'The box with 20 prints', 'Photographers used to visit magazines with a box or folder of 15–20 prints. The art director looked through them in five minutes. There was no room for «average». Today the portfolio is online, but the rule remains: you are judged by your weakest photo.'),
    predict: guess('What makes a portfolio stronger?', ['More photos', 'Fewer, better ones, for a specific audience', 'Every kind of photography', 'Lots of effects'], 1, 'The client wants to see that you can do what they need, consistently. 15 excellent photos persuade more than 100 good ones.'),
    why: [
      '15–25 photos per category. Open and close with the best. Show consistency of style. If you do two very different kinds, make separate portfolios.',
      'Keep it updated: every few months remove the weakest and add new ones.',
    ],
    advanced: ['Build the portfolio for the client you want, not for photographers. A hotelier wants to see you make rooms look spacious and bright, not that you can photograph stars. If you have no paid work in a genre, make your own (personal projects).'],
    mission: go('From 100 to 20', 'Gather your 100 best photos. Pick an audience (e.g. hotels, families). Keep 20 for that audience only. Put them in order.', 'The same, and make a simple page (Adobe Portfolio, Squarespace or whatever you prefer).',
      ['You have 20 photos for one specific audience', 'Ask of each: would this client want it?'],
      ['The first and last are among the best', 'Those are what the viewer remembers.']),
  },
  'bz-social': {
    hook: hook('2010', 'The square frame returns', 'Instagram launched in 2010 with square photos and filters reminiscent of Polaroids. Within a few years it became most photographers’ shop window. Algorithms keep changing: square, vertical, video. What lasts is quality and consistency.'),
    predict: guess('What usually helps a photographer most on social media in the long run?', ['Following every trend', 'Consistency: a recognisable style, regular posts, real engagement with the audience', 'Buying followers', 'Posting everything'], 1, 'Trends bring short-term attention. A steady style and engagement build an audience that will become clients or supporters.'),
    why: [
      'Basics: a steady style, captions that say something (story, technique, context), replies to comments, collaborations with local businesses.',
      'Social media is a shop window, not property. Keep your own site and contact list (email), because platforms change their rules.',
    ],
    advanced: ['Rights: read each platform’s terms. Usually you grant them a licence to display the photo, but copyright stays yours. If you fear theft, upload smaller versions (e.g. 1080 px) with a discreet signature.'],
    mission: go('A plan for one month', 'Look at your last 12 posts. Do they share a style? Write a one-month plan: 8 photos, same style, a caption with a story or technique for each.', 'The same.',
      ['The plan’s 8 photos share a recognisable style', 'View them in a grid. If one sticks out badly, swap it.'],
      ['Each caption adds something (story, place, technique)', 'Avoid «Good morning!» with nothing else.']),
  },
  'bz-pricing': {
    hook: hook('2000s', 'The low-price trap', 'Many new photographers start with very low prices to «get into the market». They often end up working a lot for little and unable to raise prices later. A price is not just the hours of the shoot. It is also editing, equipment, taxes, experience, and the usage licence.'),
    predict: guess('A company wants a photo for an international ad campaign, and a shop wants the same photo for its Facebook page. Should they cost the same?', ['Yes, it is the same photo', 'No, value also depends on use: where, how long, how widely', 'The campaign should cost less', 'It does not matter'], 1, 'In commercial photography you are paid for the creation and for the usage licence. An international campaign is worth much more to the client than a post.'),
    why: [
      'Cost: shooting hours + editing hours + preparation + travel + equipment (depreciation) + taxes and insurance. Then add profit.',
      'Licensing: where (web, print, billboard), how long, in which countries, exclusive or not.',
    ],
    advanced: ['I am not an accountant or lawyer: for taxes and invoicing in your country, ask your accountant. In general, work out your annual cost (living + business) and divide by realistic «billable» days. That is your minimum day rate.'],
    mission: go('Find your minimum price', 'Write down the annual costs you would have as a professional (equipment, software, travel, insurance, taxes, and your living costs). Work out how many days a year you would really work. Divide.', 'The same. Then write a package for a specific job (e.g. 20 product photos) with every element.',
      ['You have a number: your minimum day rate', 'If it scares you, it is realistic. Most people underestimate costs.'],
      ['You know what your price includes (hours, editing, licence)', 'Write it clearly in every quote.']),
  },
  'bz-contracts': {
    hook: hook('2000s', 'A handshake is not enough', 'Many disputes between photographers and clients start with a verbal agreement: «you’ll give me all the photos, right?». A simple written agreement, saying what will happen, when, for how much, and what each side may do with the photos, protects both.'),
    predict: guess('You photographed someone for a personal project. A company wants to buy the photo for an ad. What do you need?', ['Nothing, the photo is yours', 'A written model release from the person for commercial use', 'Just to tell the person', 'Permission from the platform'], 1, 'Copyright is yours, but the person’s image is theirs. For commercial use of a recognisable person you almost always need written permission.'),
    why: [
      'Client agreement: what (service, number of photos), when (dates, delivery), how much (price, deposit, cancellation), rights (who may do what).',
      'Model release: the subject’s permission to use their image. Property release: for recognisable private property or works.',
    ],
    advanced: ['I am not a lawyer. Rules on image rights and personal data (GDPR) in the EU are strict, and for minors you need a guardian’s consent. For a standard contract template, it is worth having a lawyer review it once. Professional photographers’ associations often have templates.'],
    mission: go('A simple agreement', 'Write a simple one-page agreement for an imaginary portrait shoot: what, when, how much, deposit, cancellation, delivery time, usage rights.', 'The same, plus a simple model release.',
      ['The agreement answers what, when, how much and who may do what with the photos', 'Read it as a client: is anything unclear?'],
      ['You know when you need a model release', 'For commercial or advertising use of a recognisable person.']),
  },
  'bz-rights': {
    hook: hook('1884', 'The photograph of Oscar Wilde', 'Napoleon Sarony photographed Oscar Wilde. The Burrow-Giles company made and sold lithographs of the photograph without permission. Sarony went all the way to the US Supreme Court and won in 1884: a photograph is the creative work of the photographer, who chooses light, pose and composition. Since then photographs have been protected as works.'),
    predict: guess('In the EU, when do you get copyright in a photo you took?', ['When you register it somewhere', 'Automatically, the moment you create it', 'When you publish it', 'When you sell it'], 1, 'In the EU copyright arises automatically on creation, without registration. In the US, registration gives extra legal advantages in court.'),
    why: [
      'Rights have two parts: economic (who may use and sell) and moral (being credited, the work not being distorted).',
      'When someone uses your photo without permission: keep evidence (screenshots, dates, original RAW files), get in touch politely, ask for credit, removal or payment.',
    ],
    advanced: ['I am not a lawyer: for serious infringement, ask one. Reverse image search (Google Lens, TinEye) finds where your photo is used. Platforms have reporting procedures. RAW files are often the best proof a photo is yours.'],
    mission: go('Search for your photos', 'Take 5 of your most popular photos and run a reverse image search (Google Lens or TinEye). See whether they appear anywhere without permission.', 'The same, and add your name and copyright to the metadata of all your photos.',
      ['You ran a reverse search on 5 photos', 'If you found unauthorised use, keep a dated screenshot.'],
      ['You know the first steps if you find theft', 'Evidence, polite contact, and if needed a report or legal advice.']),
  },

  /* ───── Gear ───── */
  'gr-choose': {
    hook: hook('1950s', 'One camera, one life', 'Vivian Maier photographed for decades, mostly with a Rolleiflex, showing her pictures to almost no one. More than 100,000 of her negatives were bought at auction in 2007, and her work became known after her death in 2009. She did not need much equipment. She needed a camera she knew perfectly and always had with her.'),
    predict: guess('What matters most when choosing your first «serious» camera?', ['The most megapixels', 'The lenses you will use, the size, and whether you will always have it with you', 'The most expensive one', 'The brand your friends have'], 1, 'The best camera is the one you have with you. And lenses outlast bodies, so the «system» matters more than the model.'),
    why: [
      'Ask: what do I photograph (subject), where (travel, studio, street), how much do I want to carry, which lenses do I need, what can I spend.',
      'Lenses often make more difference than the body. An average body with a good lens usually beats the reverse.',
    ],
    advanced: ['The used market is excellent: 2–3-year-old bodies and lenses in good condition cost much less. Check the shutter count, the sensor for dust and scratches, and the lens for fungus and haze.'],
    mission: go('What is your equipment?', 'Look at your last 100 phone photos. Which lens (0.5×, 1×, tele) did you use most? That focal length is the one you need first in a camera.', 'Check the EXIF of your last 500 shots (Lightroom filters by focal length). Which focal lengths do you really use?',
      ['You know which focal length you use most', 'Measure, do not guess. It is often surprising.'],
      ['You have a list of what you really need', 'Write 1 body and 1–2 lenses.']),
  },
  'gr-upgrade': {
    hook: hook('2010s', 'GAS', 'Photographers have a joke name for the urge to keep buying new gear: GAS, Gear Acquisition Syndrome. Every new model promises better photos. Usually, though, the problem is not the camera.'),
    predict: guess('When is an upgrade usually worth it?', ['When a new model comes out', 'When your gear limits you in something specific you need, and you know exactly what you will gain', 'Every year', 'When you get bored'], 1, 'If you can say «I cannot do X with what I have, and the new one does», the upgrade is worth it. Otherwise a course or a trip will improve you more.'),
    why: [
      'Good reasons: autofocus cannot keep up with what you shoot, noise limits you in the light you work in, you need a lens you lack, the gear broke.',
      'Bad reasons: a new model, reviews, «it will make me more creative».',
    ],
    advanced: ['A useful exercise: rent the gear you are considering for a weekend. Often you realise the difference is smaller than expected. Other times you confirm it is worth it.'],
    mission: go('The list of limits', 'Write 3 photos you could not take in the last month. For each: was it about equipment or about knowledge/practice?', 'The same. If one is about equipment, write exactly what you need and whether you can rent it first.',
      ['You split the limits into equipment and knowledge', 'Be honest: it is often knowledge.'],
      ['If you need something, you know exactly what and why', 'Write one sentence: «I need X to do Y».']),
  },
  'gr-care': {
    hook: hook('1930s', 'The lenses that survived', 'There are Leica and Zeiss lenses from the 1930s that still work perfectly, and five-year-old lenses ruined by fungus. The difference is often not quality but care: where they were stored, how they were cleaned, whether damp got to them.'),
    predict: guess('What is the biggest enemy of lenses on a humid island?', ['Dust', 'Fungus from humidity, when stored closed in a dark place', 'Light', 'Cold'], 1, 'Fungus grows above 60% humidity, in the dark, without ventilation. A dry cabinet or a box with silica gel prevents it.'),
    why: [
      'Lenses: a blower for dust, a microfibre cloth for fingerprints, never clothes or paper. Store somewhere dry (40–50% humidity), with silica gel you replace.',
      'Sensor: a blower with the camera pointing down. For stubborn dust, special swabs or professional cleaning. Batteries: do not leave them fully flat or in the sun.',
    ],
    advanced: ['When going from cold to warm (e.g. from air conditioning into heat), put the camera in a bag before going in and let it warm up. Otherwise moisture condenses inside the lens. By the sea, salt air and sand are enemies. Wipe with a slightly damp cloth afterwards.'],
    mission: go('Maintenance', 'Clean your phone lens with a microfibre cloth. Check the case for sand. Photograph a light before and after: do you see a difference in the haze around it?', 'Clean lenses (blower, then cloth), check the sensor (photograph the sky at f/16 and look for dots), put silica gel in your bag.',
      ['The lens is clean and lights have no hazy halo', 'Clean in circles from the centre outwards.'],
      ['The equipment is stored somewhere dry', 'Put silica gel in a box that closes.']),
  },

  /* ───── Eye IV ───── */
  'pro-style': {
    hook: hook('1970s', 'Eggleston’s colours, Moriyama’s shadow', 'See a photograph by William Eggleston, Daido Moriyama or Nan Goldin and you recognise it at once, even if you have never seen it. It is not a filter. It is how they see: what they choose, from where, in what light, how close. You do not «find» a style. You build it.'),
    predict: guess('Where does a personal style usually come from?', ['From a preset', 'From a lot of work, choices you repeat, and what genuinely interests you', 'From expensive gear', 'From copying a famous photographer'], 1, 'Style is the sum of choices you make again and again: subjects, distance, light, colour, frame. It emerges when you photograph a lot and recognise what draws you.'),
    why: [
      'Learn from others: study 3–5 photographers you love. What do they share? What of that is you?',
      'Look at your own work: which of your photos stand out? What do they share? That is already the start of your style.',
    ],
    advanced: ['Imitation is a natural stage of learning. Many greats began by copying. The difference is moving from imitation to synthesis: take elements from many, mix them with what you live, and let them become yours.'],
    mission: go('The common thread', 'Pick the 20 photos of yours you love most (from all years). Put them in a grid. Write 5 things they share (subject, light, colour, distance, mood).', 'The same.',
      ['You found at least 3 shared elements', 'If it is hard, ask someone what they see in common.'],
      ['You know which element you want to strengthen', 'That is your next project.']),
  },
  'pro-algorithm': {
    hook: hook('2010s', 'Photos for the feed', 'Social media brought a new pressure: photos that «work» for the algorithm. Strong colours, the same frames, the same landscapes, the same spots going viral. Many photographers noticed they had started shooting for likes, not for what they felt.'),
    predict: guess('A photo of yours that you love got few likes. What does that mean?', ['That it is bad', 'Nothing for certain: likes measure what works quickly on a screen, not an image’s worth', 'That you should delete it', 'That you should change your style'], 1, 'Likes depend on timing, algorithm, audience, screen size. Many important photographs in history would get few likes in a feed.'),
    why: [
      'The algorithm favours: quick recognition, strong colours, familiar subjects. A good photograph often needs time, quiet, ambiguity.',
      'You do not have to choose one. You need to know when you are shooting for yourself and when for the feed.',
    ],
    advanced: ['A useful experiment: photograph a project for a month without posting it. See whether the way you shoot changes when no one is watching. Many photographers say that is when they make their most personal work.'],
    mission: go('A month off the feed', 'For a month, photograph a subject that interests you without posting any of it. At the end, keep 10 and write what changed in how you photographed.', 'The same.',
      ['You photographed for a month without posting', 'If you posted, start again. The exercise is the disconnection.'],
      ['You know whether anything changed in your choices', 'Compare with the photos you posted before.']),
  },
  'pro-book': {
    hook: hook('1950s', 'The book as the work', 'For many photographers, from Robert Frank to Alec Soth, the book is the main work, not the individual photographs. Zines, cheap, photocopied or printed in small runs, let thousands of young photographers do the same without a publisher. A series becomes something else when it enters pages.'),
    predict: guess('What is usually the best first step to making a photobook?', ['Finding a publisher', 'A small, simple 16–24-page zine with a series you already have', 'A 300-page book', 'Waiting until you have 10 years of work'], 1, 'A small zine teaches you sequencing, design, printing and costing, at low risk. And it is already a finished work.'),
    why: [
      'Zine: small, cheap, quick, experimental. Book: more permanent, pricier, often with a publisher or self-published. Exhibition: physical space, scale, experience.',
      'Key decisions: size, paper, order, rhythm (one or two photos per page, blank pages), text.',
    ],
    advanced: ['A simple dummy from photocopies, folded and stapled, teaches you more than weeks on screen. Turn the pages: you feel the rhythm and see which page «talks» to the one opposite.'],
    mission: go('A zine', 'Take your project’s 12 photos (Level 3). Print them small on plain paper, make a 16-page booklet (cover, 12 photos, blanks), fold and staple it.', 'The same, with design software (InDesign, Affinity, or an online service) and print 5–10 copies.',
      ['You have a physical zine in your hands', 'It need not be perfect. The first dummy is for learning.'],
      ['Facing pages «talk» to each other', 'If not, change the order. Look at the pairs.']),
  },
  'pro-critique': {
    hook: hook('1930s', 'Critique as a skill', 'In art workshops, work is discussed openly, in front of everyone. Useful critique does not just say «nice» or «bad». It asks «what are you trying to do?» and «does it work?». Critique is a skill, and it starts with how you look at your own work.'),
    predict: guess('What is the most useful question for judging a photo, yours or someone else’s?', ['«Do I like it?»', '«What is it trying to do, and does it succeed?»', '«Is it technically perfect?»', '«Will it get likes?»'], 1, 'Judging by intent is fair and useful. A blurred photo can be excellent if the blur serves what it wants to say.'),
    why: [
      'For your own work: describe first (what is there), then ask what you wanted, then whether you achieved it, and what you would change. Leave time between the shot and the judgement.',
      'If you decide to ask others for their opinion, listen without defending. Keep what helps. Every comment is one view, not a verdict.',
    ],
    advanced: ['A self-critique tool: write about one of your photos as if it were someone else’s, in the third person. The distance of the language helps you see more clearly, without the memory of the moment fooling you.'],
    mission: go('Critique yourself', 'Pick 5 of your photos from at least a month ago. For each write: what I see, what I wanted, did I achieve it?, what I would change. Write in the third person («the photographer chose…»).', 'The same.',
      ['For each photo you wrote all four', 'If you got stuck on «what I wanted», maybe there was no intent. Note it.'],
      ['You found a pattern in the «what I would change»', 'That is the next thing to work on.']),
  },
  'pro-ethics': {
    hook: hook('1993', 'The child and the vulture', 'Kevin Carter photographed a starving child in Sudan with a vulture behind. The photo won a Pulitzer and shook the world. At the same time, many asked: what did the photographer do for the child? A few months later, Carter took his own life. The story shows how heavy photography’s ethical questions can be.'),
    predict: guess('Which question helps most before photographing someone in a vulnerable situation?', ['«Will it be a good photo?»', '«How would I feel in their place? Does this photo help or harm?»', '«Will anyone see me?»', '«Is it legal?»'], 1, 'Legality is the minimum. Ethics asks about the person’s dignity, the consequences for them, and whether the image serves something bigger than the photographer’s career.'),
    why: [
      'Power: the photographer chooses what to show and how. Representation: who is shown, how, and who is missing. Honesty: you do not stage or alter something you present as real.',
      'Especially in other cultures or communities not your own: respect, time, consent, and returning the photos to the people.',
    ],
    advanced: ['Many photographers follow codes of ethics, such as the NPPA’s (National Press Photographers Association): accuracy, respect for subjects, no manipulation, special care with the vulnerable. Even if you are not a photojournalist, they are worth reading.'],
    mission: go('Your code', 'Write five rules for how you photograph people. What do you do and what do you never do? Review 10 of your photos of people and check whether they follow them.', 'The same. Also read the NPPA code of ethics.',
      ['You have five written rules', 'Make them specific: «I always ask before photographing children».'],
      ['You checked your photos and know whether you would keep or delete any', 'If you found one that breaks your rules, think about what you will do with it.']),
  },
  'pro-ai': {
    hook: hook('2023', 'The photograph that was not a photograph', 'In 2023 the German artist Boris Eldagsen won a prize at the Sony World Photography Awards with an image he had made with artificial intelligence. He refused the prize, saying he wanted to open the debate. The question remained: what is photography when an image can be made without light and without a camera?'),
    predict: guess('What makes a photograph different from an AI-made image?', ['Nothing, it is the same', 'A photograph is a trace of something that existed in front of the lens, at a moment', 'Resolution', 'Colours'], 1, 'A photograph records light from a real subject. That gives it the power of testimony. An AI image can be beautiful or useful, but it is not testimony.'),
    why: [
      'AI is already inside cameras and phones: noise, focus, subject recognition, masks, frame merging. The question is not whether you use it, but how much, and whether you say so.',
      'Honesty: if an image was made or significantly changed with AI, say so. Especially in news, documentary and competitions.',
    ],
    advanced: ['The C2PA standard (Content Credentials), supported by cameras from Leica, Sony and Nikon as well as Photoshop, records in the file when and how a shot was taken and what changes followed. For documentary photographers it is becoming a tool of trust.'],
    mission: go('Where is AI in your photos?', 'List every place where AI helped your photos in the last month (Portrait mode, night mode, object removal, masks). Note which you would disclose openly and which not, and why.', 'The same, including AI tools in Lightroom/Photoshop. Check whether your camera supports Content Credentials.',
      ['You have a list of AI uses in your work', 'Do not forget what happens automatically on your phone.'],
      ['You know where your line is on what you would disclose', 'Write one rule, e.g. «I always say when something is added or removed».']),
  },
};
