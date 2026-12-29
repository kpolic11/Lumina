import { hook, guess, go, type Learn } from './h';

/** Level 3: the lesson moves, English */
export const L3_EN: Learn = {
  /* ───── Sensor ───── */
  'sensor-pixel': {
    hook: hook('1969', 'A sketch on a blackboard', 'Willard Boyle and George Smith of Bell Labs sketched the CCD in about an hour on a blackboard. Forty years later they won the Nobel Prize in Physics. The idea was simple: each tiny cell catches photons and turns them into electrons, like a bucket catching rain.'),
    predict: guess('What does a sensor pixel actually measure?', ['Colour', 'How much light fell on it', 'Distance', 'Focus'], 1, 'Each pixel measures only how many photons arrived, that is brightness. Colour comes from a filter on top of it (next lesson).'),
    why: [
      'Photons hit the silicon and free electrons. At the end of the exposure, each pixel’s charge is measured and turned into a number.',
      'Each pixel has a limit: once full (full well), it records nothing more. That is how highlights «burn out».',
    ],
    advanced: ['Modern sensors are CMOS, not CCD. Each pixel has its own amplifier and reads out fast, with less power. «Back-side illuminated» (BSI) sensors put the wiring behind, so more light reaches the silicon.'],
    mission: go('Where the bucket fills', 'Photograph a lit lamp. Slide exposure up and down and see when the lamp becomes a white blob with no detail.', 'Photograph a lamp with ±3 EV bracketing. Use the blinkies to see where detail is lost.',
      ['You found the point where the lamp burns out', 'That is full well: the pixels are full.'],
      ['You know why the detail does not come back in editing', 'When a pixel is full, the number is just «maximum». There is no information to recover.']),
  },
  'sensor-bayer': {
    hook: hook('1975', 'Bryce Bayer\'s mosaic', 'Bryce Bayer, a Kodak engineer, filed a patent in 1975 (granted in 1976): a tiny filter over each pixel, red, green or blue, with twice as many greens because the eye is most sensitive there. Almost every digital camera and phone still uses his pattern.'),
    predict: guess('In a Bayer filter, which colour has the most pixels?', ['Red', 'Green', 'Blue', 'Equal'], 1, 'Half the pixels are green, a quarter red, a quarter blue. The eye gets most of its detail information from green.'),
    why: [
      'Each pixel sees only one colour. The processor «guesses» the other two from its neighbours. This is called demosaicing.',
      'That is why a RAW file is not an image but a mosaic, and each program «develops» it a little differently.',
    ],
    advanced: ['Demosaicing can produce moiré (coloured waves in fine patterns, like fabric). That is why many sensors had an anti-aliasing filter. Fujifilm’s X-Trans uses a different, more random pattern for the same reason.'],
    mission: go('Moiré hunt', 'From a distance, photograph a very fine pattern: fabric, a window screen, a monitor. Zoom in. Do you see coloured waves that are not really there?', 'The same at different distances. See whether your editing program has a moiré removal tool.',
      ['You found moiré in at least one shot', 'Try different distances: moiré appears at specific ones.'],
      ['You know where it comes from', 'From the filter pattern «clashing» with the subject’s pattern.']),
  },
  'sensor-noise': {
    hook: hook('1900s', 'Rain in buckets', 'Physicists of the early 20th century found that light comes in grains, photons, and that they arrive randomly, like raindrops. Put ten buckets in the rain for a minute and they will not hold exactly the same water. That randomness is most of what we call noise.'),
    predict: guess('Where does noise mainly come from in a dark photo?', ['From high ISO', 'From too little light, so the randomness of photons shows more', 'From the lens', 'From the memory card'], 1, 'With few photons, random variation is large relative to the signal. ISO just makes visible what is already there.'),
    why: [
      'Photon (shot) noise: the randomness of light. It drops only with more light. Read noise: from the electronics, visible mainly in the very deepest shadows.',
      'Signal-to-noise improves with the square root of light: 4 times more light, half the relative noise.',
    ],
    advanced: ['That is why large sensors have less noise at the same framing. They gather more total light. And that is why phones merge many frames: stacking 8 frames cuts noise to about a third.'],
    mission: go('More light, less noise', 'In a dark room, photograph a subject with your phone with night mode off (if possible), then with night mode. Compare the shadows.', 'Photograph a dark scene at ISO 6400 correctly exposed, and at ISO 400 underexposed by 4 stops and brightened afterwards. Compare.',
      ['The shot with more total light has less noise', 'Zoom to 100% in the shadows.'],
      ['You know why night mode helps', 'It gathers light from many frames and merges them.']),
  },
  'sensor-iso': {
    hook: hook('2010s', 'The sensor without ISO', 'Around 2012, photographers testing the Nikon D800 and later Sony cameras found something strange: an underexposed ISO 100 shot brightened in software looked almost identical to one at ISO 3200. The sensor was «ISO-invariant». On such sensors ISO is mostly a brightness label.'),
    predict: guess('On an ISO-invariant sensor, what does ISO mainly do?', ['Changes how much light comes in', 'Changes only how bright the image looks, not how noisy it is', 'Reduces noise', 'Changes colours'], 1, 'Noise is set by the light that came in. ISO just brightens. You can do that yourself later, keeping headroom for the highlights.'),
    why: [
      'ISO-variant: read noise is higher at low ISO, so raising ISO in camera helps. ISO-invariant: read noise is so low it does not matter where you brighten.',
      'In practice: with an invariant sensor, in scenes with very bright points (lights at night), you can keep ISO low so they do not burn, and brighten later.',
    ],
    advanced: ['Hardly any sensor is fully invariant. There is usually a point (e.g. ISO 400 or 800) above which it becomes so. Tests such as Bill Claff’s (photonstophotos.net) show the curve for each model.'],
    mission: go('Test your camera', 'Phones do not allow a clean test. See whether your phone’s sensor has such a test at photonstophotos.net.', 'Dark scene: one shot at ISO 3200 correct, one at ISO 200 with 4 stops less exposure (same shutter and aperture). Brighten the second +4 in RAW and compare at 100%.',
      ['You know whether your camera is roughly invariant', 'If the two look alike, it is. If the brightened one is much noisier, it is not.'],
      ['You know how you will use it at night', 'If invariant: lower ISO to save the lights, brighten later.']),
  },
  'sensor-dual-iso': {
    hook: hook('2014', 'Two amplifiers in every pixel', 'Cinema cameras such as the 2014 Panasonic VariCam 35 introduced a trick: each pixel has two circuits, one for lots of light and one for little. So the camera has two «base» ISOs, for example 800 and 5000, and both are clean. Many stills cameras have it today too.'),
    predict: guess('A camera with dual native ISO 100 and 800. How does ISO 800 usually compare?', ['Worse than ISO 640', 'Often cleaner than ISO 640, because it switches circuit', 'The same', 'There is never any difference'], 1, 'At the second base ISO the camera switches to a circuit with lower read noise. That is why 800 can be cleaner than 640.'),
    why: [
      'The first base ISO gives maximum dynamic range. The second gives lower noise in little light, with slightly less range.',
      'In practice: in low light, if you are just below the second base ISO, go to it.',
    ],
    advanced: ['Not every maker advertises it. On cameras without official dual ISO, measurements often show a «step» in read noise at some ISO. That is effectively a second base ISO.'],
    mission: go('Find the step', 'Look up whether your phone’s sensor has dual gain (many new ones do). Read what it means for night shots.', 'In a dark scene, shoot at an ISO just below the second base and exactly at it (same brightness). Compare at 100%.',
      ['You know your camera’s base ISOs', 'Find them in the manual or in tests.'],
      ['You saw whether the second base is cleaner than the step before', 'If you see no difference, your camera may not have dual gain.']),
  },
  'sensor-raw-ettr': {
    hook: hook('2003', 'Expose to the right', 'Michael Reichmann of Luminous Landscape spread a tip from Thomas Knoll, Photoshop’s creator: in RAW, expose as bright as you can without burning the highlights, and darken later. You gather more light and so less noise. It is called ETTR.'),
    predict: guess('What do you gain with ETTR?', ['A brighter final photo', 'Less noise in the shadows, because you gathered more light', 'More colours', 'A faster shutter'], 1, 'More light means a better signal-to-noise ratio. When you darken in software, the noise darkens too and hides.'),
    why: [
      'How: open up until the histogram nearly touches the right, without burning highlights you care about. Then, in RAW, lower exposure.',
      'When: low-contrast scenes (fog, overcast), landscapes on a tripod. Not in fast action, where a mistake is costly.',
    ],
    advanced: ['With modern ISO-invariant sensors, ETTR by raising ISO gains little. ETTR with more light (a slower shutter or wider aperture) really gains. The camera’s histogram is from a JPEG, so there is usually a little extra headroom.'],
    mission: go('Right and back', 'If your phone shoots RAW, photograph a low-contrast scene normally and then at +1 (without burning anything). In editing, lower the second by −1 and compare the shadows.', 'On a tripod, one normal exposure and one ETTR (histogram touching the right, no blinkies). Match them in RAW and compare at 100%.',
      ['The ETTR shot has cleaner shadows', 'Make sure you gathered more light, not just raised ISO.'],
      ['Nothing important burned out', 'Watch the blinkies. The sky is usually the first to go.']),
  },

  /* ───── Formats ───── */
  'fmt-history': {
    hook: hook('1925', 'The small camera that changed everything', 'Oskar Barnack of Leitz wanted a small camera for hiking. He took 35mm cinema film, doubled the frame width to 24×36mm, and made the Leica. «Full frame» comes from there. Before that, cameras were boxes with plates the size of your palm.', 'leicaI', 'The Leica I'),
    predict: guess('What does «full frame» mean today?', ['The biggest camera there is', 'A sensor about 36×24mm, the size of a 35mm film frame', 'A camera with no crop', 'A camera with a screen'], 1, 'It is simply the size of the classic 35mm frame. There are larger ones: medium format (e.g. 44×33mm) and large format (4×5 inches on film).'),
    why: [
      'Large format (4×5″ and up): plates, lens movements, huge detail, slow work. Medium (6×6, 6×7 on film, ~44×33 digital): detail, smooth transitions. 35mm/full frame: the sweet spot of flexibility and quality.',
      'Smaller: APS-C (~23×15mm), Micro 4/3 (17×13mm), 1″, and phones (usually 1/1.3″ to 1″).',
    ],
    advanced: ['A larger format does not automatically mean a «better» photo. It means more total light at the same aperture, shallower depth at the same angle, and bigger, heavier lenses.'],
    mission: go('How big is yours?', 'Find your phone’s sensor size in its specs (e.g. 1/1.3″). Draw it life-size on paper next to a 36×24mm rectangle.', 'The same for your camera. Add a 44×33mm medium format for comparison.',
      ['You drew the rectangles to the right scale', '1/1.3″ is about 9.8×7.4mm.'],
      ['You see how many times bigger full frame is in area', 'Multiply width × height for each.']),
  },
  'fmt-crop': {
    hook: hook('2000s', 'The lens that «got longer»', 'When the first affordable digital SLRs came out, like the Canon D30 in 2000, photographers mounted their old lenses and were surprised: the 50mm looked like an 80mm. The lens had not changed. The sensor was smaller and «cropped» the centre of the image.'),
    predict: guess('A 50mm on an APS-C sensor (1.5× crop) gives an angle like…', ['25mm on full frame', '50mm on full frame', '75mm on full frame', '100mm on full frame'], 2, 'The smaller sensor sees only the centre of what the lens projects. 50 × 1.5 = 75mm equivalent.'),
    why: [
      'Crop factor = full-frame diagonal / sensor diagonal. APS-C ~1.5× (Canon 1.6×), Micro 4/3 2×, phones 4–7×.',
      'The lens’s focal length does not change. Only the recorded angle does. That is why phones say «24mm equivalent» while the lens is 6–7mm.',
    ],
    advanced: ['Crop is an advantage for wildlife and sports: a 300mm lens gives a 450mm angle at less weight. It is a disadvantage for wide shots: for 24mm equivalent on APS-C you need a 16mm.'],
    mission: go('Work out equivalents', 'Find your phone lenses’ focal lengths (in EXIF or the photo info) and the «equivalent» focal length. Work out the crop factor.', 'If you have APS-C, work out equivalents for all your lenses. If you have full frame with a crop mode, shoot with and without.',
      ['You know your device’s crop factor', 'Divide the equivalent by the real focal length.'],
      ['You know the «normal» focal length for your sensor', 'About 43mm ÷ crop factor.']),
  },
  'fmt-equivalence': {
    hook: hook('2010s', 'The great forum fight', 'For years photographers on forums argued: «f/2.8 is f/2.8 on any sensor!». Yes, for brightness. No, for depth of field and total light. «Equivalence» settled it: for the same image, multiply both focal length and aperture by the crop factor.'),
    predict: guess('Micro 4/3 (2× crop), 25mm f/1.4. What is the full-frame equivalent for angle and depth?', ['25mm f/1.4', '50mm f/1.4', '50mm f/2.8', '12mm f/0.7'], 2, '25 × 2 = 50mm for the angle. 1.4 × 2 = 2.8 for depth of field and total light. Brightness (exposure), though, stays f/1.4.'),
    why: [
      'For exposure: f/1.4 is f/1.4 on any sensor. Same shutter and ISO give the same brightness.',
      'For angle, depth of field and total light (and so noise): multiply by the crop factor.',
    ],
    advanced: ['Full equivalence: same angle, same depth, same shutter, same total light. The small camera at f/1.4 and ISO 400 gives roughly the same image as the large one at f/2.8 and ISO 1600, with the same noise and depth. The difference is only size and cost.'],
    mission: go('Two devices, one image', 'With your phone in Portrait mode at f/1.8 (digital) and without Portrait, photograph the same subject. Work out: what equivalent f does your phone lens really have?', 'If you have two cameras (or a crop mode), shoot the same framing with equivalent settings and compare depth and noise.',
      ['You worked out your phone’s equivalent aperture', 'Real f × crop factor. E.g. f/1.8 × 6 ≈ f/11.'],
      ['You know why a phone blurs so little optically', 'Its equivalent aperture is very small.']),
  },
  'fmt-pixels': {
    hook: hook('2000s', 'The megapixel war', 'Early in the digital age, ads talked only about megapixels: 3, 5, 8, 12. Then came the backlash: «more pixels make noise, we want big pixels!». The truth is more interesting than both.'),
    predict: guess('Two full-frame cameras, 24MP and 60MP. At the same print size, which has more noise?', ['The 60MP, much more', 'About the same', 'The 24MP, much more', 'It depends on the lens'], 1, 'At the same final size, noise depends mainly on the total light the sensor gathered, not on how many pixels shared it. At 100% the 60MP looks noisier, but its 100% is a much bigger magnification.'),
    why: [
      'More megapixels: more detail, more room to crop, bigger files, more demanding of steadiness and lenses.',
      'A phone screen needs 2–3MP, an A4 print about 9MP, A3 about 18MP (at 300 ppi).',
    ],
    advanced: ['Very small pixels have slightly more read noise per area and a smaller full well. But in modern cameras the difference is small. On phones, «pixel binning» merges 4 or 9 pixels into one for low light.'],
    mission: go('How many do you need?', 'Find how many MP your phone normally shoots and whether it has a 48 or 200MP mode. Shoot in low light in both, then view them at the same size on screen.', 'Shoot at full resolution and a smaller one (if you have S-RAW or M-RAW). View at the same size.',
      ['At the same viewing size the noise is about the same', 'Do not compare at 100%: compare at the same final size.'],
      ['You know how many megapixels you need for the print you want', 'Size in inches × 300 = pixels per side.']),
  },

  /* ───── Sharpness ───── */
  'sharp-what': {
    hook: hook('1950s', 'Two ideas of sharpness', 'Optical engineers of the 1950s realised sharpness is not one number. One lens can resolve very fine lines at low contrast; another fewer lines but very «crisp». The eye often prefers the second. The MTF was born, the curve that describes both.'),
    predict: guess('What makes a photo «look» sharper?', ['Only megapixels', 'Edge contrast (acutance) and resolution together', 'Saturation', 'Brightness'], 1, 'The «feel» of sharpness comes largely from how abruptly tone changes at edges. That is why sharpening in editing raises contrast there.'),
    why: [
      'Resolution: how fine the details that can be told apart. Acutance: how crisp the edges are. A photo can have a lot of one and little of the other.',
      'What reduces sharpness: missed focus, shake, subject motion, diffraction, a poor lens, noise and noise reduction.',
    ],
    advanced: ['A lens’s MTF chart shows how much contrast it keeps at 10 and 30 lines/mm from centre to edges. High, flat curves mean a lens sharp everywhere. Tests with real photos often tell you more, though.'],
    mission: go('What spoiled the sharpness?', 'Find 5 old photos of yours that are not sharp. For each, guess the cause: focus (something else is sharp), shake (everything blurred in one direction), subject motion (only it is blurred).', 'The same, and check the shutter and focal length in EXIF to confirm.',
      ['You found a likely cause for each photo', 'Zoom in and look for any sharp area. If there is one, it was focus.'],
      ['You know what you would do differently for each', 'A faster shutter, better focus, or support.']),
  },
  'sharp-diffraction': {
    hook: hook('1835', 'The Airy disc', 'The astronomer George Airy showed that even a perfect lens cannot focus a point of light to a point. Light passing through a hole spreads into a tiny disc with rings. The smaller the hole, the bigger the disc.'),
    predict: guess('You photograph a landscape. You go from f/8 to f/22 for more depth. What happens to sharpness at the focus point?', ['It improves', 'It drops because of diffraction', 'It stays the same', 'It is lost completely'], 1, 'At f/22 the diffraction disc becomes larger than the pixels, and the whole image softens. You gain depth, you lose detail at the focus point.'),
    why: [
      'Every lens has a «sweet spot», usually 2–3 stops down from wide open (e.g. f/5.6–f/8). There optical flaws have dropped and diffraction has not yet started.',
      'The smaller the sensor, the earlier diffraction shows: full frame around f/11, APS-C f/8, phones from wide open.',
    ],
    advanced: ['The Airy disc is about 2.44 × wavelength × f-number across. For green light at f/16, about 21µm. That is much larger than a 4µm pixel. It is not a disaster: at a sensible print size it often does not show, and sharpening helps a little.'],
    mission: go('Find the sweet spot', 'Phones have a fixed aperture, so this exercise is for a camera. Instead: read your phone’s f and work out (with the crop factor) what equivalent f it works at.', 'On a tripod, photograph a flat detailed subject (a brick wall, a newspaper) at every stop from wide open to f/22. Compare centre and corners at 100%.',
      ['You found the aperture with the best sharpness for your lens', 'Check the corners too: they usually improve more slowly.'],
      ['You see where it starts softening from diffraction', 'Compare f/8 and f/22 side by side.']),
  },
  'sharp-shake': {
    hook: hook('1995', 'The lens that steadies', 'In 1995 Canon released the first image-stabilised lens for SLRs, a 75–300mm. Tiny gyroscopes measured shake and a glass element moved the opposite way. Suddenly you could shoot handheld at speeds that would have blurred before.'),
    predict: guess('With 5 stops of stabilisation and a 50mm lens, you can shoot handheld at about…', ['1/50 s', '1/3 s', '1/1000 s', '10 s'], 1, 'The rule says 1/50 s. Five stops slower: 1/25, 1/12, 1/6, 1/3, 2/3 s. About 1/3 with some margin. But only for still subjects.'),
    why: [
      'Rule: shutter ≥ 1 / (focal length × crop factor). With many megapixels, double it to be safe.',
      'Stabilisation (in the lens or the sensor): corrects hand shake, not subject motion.',
    ],
    advanced: ['Hand techniques: elbows against the body, breathe out and press at the end, a 3-shot burst (the second is often sharpest), lean on a wall or pole. On a tripod, turn stabilisation off on many older lenses.'],
    mission: go('Find your limit', 'Photograph a still, detailed subject in Pro mode at 1/60, 1/30, 1/15, 1/8, 1/4, handheld. Take 3 shots at each speed.', 'The same, with stabilisation ON and OFF, with the lens you use most.',
      ['You know the slowest speed at which you get sharp handheld shots', 'Find the speed that gives at least 2 of 3 sharp.'],
      ['You saw how many stops stabilisation gains', 'Compare the limit with and without.']),
  },
  'sharp-af': {
    hook: hook('2019', 'The camera that finds eyes', 'Around 2019 Sony mirrorless cameras popularised Real-time Eye AF: the camera found a person’s eye and tracked it, even as they turned. Today cameras find the eyes of animals and birds, and drivers’ helmets. Technology helps, but you must know when to tell it what to do.'),
    predict: guess('A bird on a branch among leaves. The camera focuses on the leaves in front. What do you change?', ['More focus points (zone)', 'A small single point or animal detection, on the bird', 'Open the aperture', 'Higher ISO'], 1, 'With many points the camera picks the nearest or most contrasty thing, the leaves. A small point or animal detection tells it exactly what you want.'),
    why: [
      'Modes: AF-S (once), AF-C (continuously), manual. Areas: single point, zone, wide/auto, tracking.',
      'Subject detection: eyes, faces, animals, vehicles. Excellent when the subject stands out, less so in cluttered scenes.',
    ],
    advanced: ['«Back-button focus» separates focus from the shutter button: you focus with a button on the back and shoot with the normal one. You keep AF-C always on, and when you want to lock you simply release the back button. Many professionals work this way.'],
    mission: go('Tell it where', 'Photograph a subject behind something (a flower behind branches, a person behind railings). Tap exactly on the subject. See whether the phone gets it or jumps to the front.', 'The same with zone/auto area, then with a single point or subject detection.',
      ['With the right point the subject is sharp, not what is in front', 'Make the focus point as small as possible.'],
      ['You know which focus area to use when', 'Still: single point. Moving: zone or tracking. Person/animal: detection.']),
  },
  'sharp-stacking': {
    hook: hook('2000s', 'Insects sharp end to end', 'Macro and scientific photographers had a dead end: very close up, even at f/22 an insect does not come out fully sharp, and diffraction softens it. The answer came with computers: many shots with different focus, merged into one.'),
    predict: guess('You want a flower sharp from front to back in macro. What is the best solution?', ['f/32', 'Many shots at f/5.6–f/8 with focus moving a little each time, merged in software', 'Higher ISO', 'A wide-angle lens'], 1, 'f/32 gives depth but you lose sharpness to diffraction. With stacking you keep the best aperture and merge only the sharp parts of each shot.'),
    why: [
      'Steps: tripod, manual exposure, focus from the nearest point to the farthest in small steps, one shot per step. Then merge (Photoshop, Helicon Focus, Zerene).',
      'Many cameras have automatic focus bracketing: you set the number of shots and the step.',
    ],
    advanced: ['The main problem is movement: wind on the flower, an insect moving. That is why stacking is often done indoors. It works in landscapes too, with 3–5 shots (foreground, middle, infinity), for sharpness from 30 cm to the mountains.'],
    mission: go('Five focuses, one photo', 'On a small object (a coin, a flower) take 5 shots, tapping a different spot each time from front to back. If you have Photoshop or a free stacking app, merge them.', 'Tripod, f/8, manual exposure, focus bracketing (if available) or 10 manual steps. Merge in Photoshop (Auto-Blend Layers → Stack Images).',
      ['The final image is sharp from front to back', 'If there are blurred bands, you need more shots with smaller steps.'],
      ['There are no «ghosts» at the edges', 'The subject moved. Try indoors, with no wind.']),
  },
  'sharp-support': {
    hook: hook('1840s', 'The head brace', 'In the first studios, exposures lasted tens of seconds. Photographers had metal braces behind their sitters, hidden, so heads would not move. The need for stillness never went away. It just changed form: tripod, self-timer, electronic shutter.'),
    predict: guess('The camera is on a tripod, but photos at 1/15 s are slightly blurred. What is most likely to blame?', ['The lens', 'Pressing the button or shutter vibration', 'ISO', 'The card'], 1, 'Around 1/15–1/2 s, pressing the button and the slap of a mechanical shutter can shake the camera enough. A 2 s timer and electronic shutter fix it.'),
    why: [
      'Tripod: steady, legs spread, without raising the centre column. Self-timer or remote so you do not touch the camera.',
      'Electronic first curtain (EFCS) or electronic shutter so the shutter does not shake the camera.',
    ],
    advanced: ['In wind, hang your bag from the tripod hook and lower it. With a long telephoto, mount the tripod on the lens collar, not the camera, for balance. Turn off stabilisation if the lens does not detect the tripod automatically.'],
    mission: go('Three supports', 'Photograph a low-light scene with your phone: handheld, resting on a table, and resting with a 3 s timer.', 'On a tripod at 1/8 s: normal press, 2 s timer, and timer + electronic shutter. Compare at 100%.',
      ['The supported shot with the timer is the sharpest', 'Check details at 100%, not on the small screen.'],
      ['You know which settings to always use on a tripod', '2 s timer or remote, electronic shutter or EFCS.']),
  },

  /* ───── Shutter ───── */
  'sh-types': {
    hook: hook('1880s', 'The curtain in front of the plate', 'The first shutters were just a cap the photographer took off and put back on the lens. Fast plates needed something faster: curtains that crossed in front of the film. Today’s cameras have those too, and a shutter that does not move at all, the electronic one.'),
    predict: guess('You need total silence at a ceremony. Which shutter?', ['Mechanical', 'EFCS', 'Electronic', 'It does not matter'], 2, 'The electronic shutter has no moving parts: it is completely silent. With its downsides, which you will see in the next lesson.'),
    why: [
      'Mechanical: two curtains; the first opens and the second closes. Reliable, flash-compatible, noisy. EFCS: the first «curtain» is electronic, the second mechanical. Less vibration. Electronic: the sensor starts and stops by itself. Silent, very fast, but with rolling shutter.',
      'Phones almost always use an electronic shutter.',
    ],
    advanced: ['EFCS can slightly change bokeh at very fast speeds wide open (clipped circles). On many cameras the electronic shutter limits bit depth or does not work with flash. Newer cameras with a «global shutter» read the whole sensor at once.'],
    mission: go('Hear the difference', 'Your phone has an electronic shutter. The sound you hear is fake. Turn it off and shoot. Note when you would want a silent shot.', 'Shoot with mechanical, EFCS and electronic shutters. Listen to the sound and see whether anything changes on a tripod at 1/30.',
      ['You know what shutter your device has and how to change it', 'Look in the menu for «shutter type» or «silent shooting».'],
      ['You know when you would use each', 'Mechanical for flash and fast motion, electronic for silence, EFCS on a tripod.']),
  },
  'sh-rolling': {
    hook: hook('1912', 'The leaning car', 'Jacques-Henri Lartigue, aged 18, photographed a racing car speeding past. In the picture the wheels are oval and lean forward, while the spectators lean back. The shutter slit travelled vertically across the plate while he swung the camera to follow the car, so each part of the image was recorded at a different moment. An electronic shutter does the same today.'),
    predict: guess('Shooting with an electronic shutter under LED lights, you see horizontal bands. What are they?', ['A broken sensor', 'Flicker: the lights pulse and each sensor line was read at a different brightness', 'Wrong WB', 'Noise'], 1, 'Lights pulse 100 times a second (on 50Hz mains). The sensor is read line by line, and each line catches a different moment of the flicker.'),
    why: [
      'Rolling shutter: the sensor is read top to bottom over a few milliseconds. Anything fast bends: propellers, golf clubs, a quick pan.',
      'Fixes: mechanical shutter for fast motion, shutter speeds at multiples of 1/100 (e.g. 1/50, 1/100) under artificial light, the camera’s anti-flicker mode.',
    ],
    advanced: ['Readout speed varies hugely: 1/15 s on old cameras, 1/250 or faster on stacked sensors, and zero with a global shutter. Phones usually read out fast, but not fast enough for propellers.'],
    mission: go('Catch the bend', 'With your phone, photograph a spinning fan, or pan the phone fast sideways past vertical lines (columns, railings). Also shoot under LED lights.', 'The same with electronic and with mechanical shutter. Compare.',
      ['You saw the blades or lines bend', 'Pan faster, or pick a fan on high speed.'],
      ['You found flicker bands under some light', 'Try a very fast shutter (1/2000+) in Pro mode.']),
  },
  'sh-long': {
    hook: hook('1980', 'The sea as mist', 'Since 1980 the Japanese artist Hiroshi Sugimoto has photographed sea horizons around the world, with exposures of up to hours. Michael Kenna photographs landscapes at night, also with very long exposures. The sea turns to glass, the clouds to brushstrokes. A long exposure shows time, not a moment.'),
    predict: guess('You want a 30 s exposure of the sea at midday. What do you need?', ['High ISO', 'A dark ND filter, e.g. 10 stops', 'Flash', 'A wide aperture'], 1, 'In sun, even at f/16 and ISO 100, the shutter would be about 1/100. For 30 s you need 10–12 stops less light: that is what an ND filter does.'),
    why: [
      'ND filters: «sunglasses» for the lens. ND8 = 3 stops, ND64 = 6 stops, ND1000 = 10 stops. They do not change colour (ideally).',
      'Steps: compose and focus without the filter, lock focus in manual, add the filter, work out the new shutter (an app), Bulb mode beyond 30 s.',
    ],
    advanced: ['In very long exposures, light can leak in through the viewfinder (cover it) and the sensor warms up (more noise, «hot pixels»). «Long Exposure NR» takes a second, dark frame and subtracts it. But it doubles the time.'],
    mission: go('Time in one image', 'Use «Live Photo → Long Exposure» (iPhone) or Android’s long-exposure/night mode on running water or a road with cars, with the phone resting on something.', 'Tripod, ND filter (if you have one) or dusk, exposures of 2, 10 and 30 s on a sea or river.',
      ['The water went soft and still things stayed sharp', 'Support the device better and use the timer.'],
      ['You see how the water changes with exposure time', 'Compare the three shots side by side.']),
  },
  'sh-panning': {
    hook: hook('1910s', 'Speed in a still image', 'From the first motor races, photographers found that if they follow the car with the camera during the shot, the car comes out sharp and the background becomes lines. The picture shows speed, which a frozen photo cannot.'),
    predict: guess('You want to pan a cyclist. What speed do you start with?', ['1/2000 s', '1/30 s', '5 s', '1/8000 s'], 1, 'At 1/2000 the background freezes and the sense of motion is lost. At 1/30 (or 1/15–1/60 depending on speed) the background smears into lines and the subject stays sharp if you track well.'),
    why: [
      'Technique: stand firm, turn from the waist, follow the subject before, during and after the shot. Continuous focus and burst.',
      'Speeds: walker 1/15, bike 1/30, car in town 1/60, racing car 1/125–1/250.',
    ],
    advanced: ['Many lenses have a «Mode 2» stabilisation for panning: they stabilise only the vertical axis and leave horizontal movement free. A rear-curtain flash freezes the subject at the end of the movement.'],
    mission: go('Follow', 'In Pro mode at 1/30, follow cars or bikes passing sideways in front of you. Take 30 shots.', 'S mode, 1/30, AF-C, burst. Follow 20 subjects. Then try 1/15 and 1/60.',
      ['In at least 3 shots the subject is sharp and the background is lines', 'Panning takes many tries. Even professionals keep few.'],
      ['You know which speed worked best for your subject', 'Slower = stronger blur, but harder.']),
  },

  /* ───── Flash ───── */
  'fl-inverse': {
    hook: hook('1604', 'Kepler’s law', 'Johannes Kepler wrote that light intensity falls with the square of distance. Double the distance, a quarter of the light. Four centuries later, every photographer with a flash lives by this law, usually without knowing it.'),
    predict: guess('A flash lights a face correctly at 1 metre. What about the wall at 2 metres?', ['The same light', 'Half the light (1 stop less)', 'A quarter of the light (2 stops less)', 'Double'], 2, 'Double the distance, a quarter of the light, 2 stops less. That is why with a flash close to the subject the background goes black.'),
    why: [
      'Close to the subject: rapid fall-off, dark background, dramatic. Far from the subject: more even light between subject and background.',
      'This applies to any small source: a lamp, a flash, a candle. Less so to very large sources, like the sky.',
    ],
    advanced: ['The law holds exactly for point sources. A large softbox close to the subject behaves less «steeply». And the sun, so far away, does not change at all if you move a metre. That is why daylight is even.'],
    mission: go('The vanishing background', 'In a dark room, using your phone torch as a flash (or a bare lamp), photograph an object close to the lamp and far from the wall, then the reverse.', 'Flash on or off camera. Photograph a face at 1 m with a wall at 3 m, then a face at 3 m with the wall at 3.5 m.',
      ['With the subject close to the light, the background went dark', 'Bring the light closer to the subject.'],
      ['With the subject close to the wall, the wall lit up almost as much', 'That is the same logic in reverse.']),
  },
  'fl-guide': {
    hook: hook('1930s', 'The bulb that burns once', 'The first «flashes» after magnesium powder were bulbs that burned once. The box gave a number, the guide number. Divide by the distance and you had the aperture. The same number is still printed on flashes.'),
    predict: guess('A flash with GN 40 (metres, ISO 100). Subject at 5 metres. Which aperture?', ['f/4', 'f/8', 'f/16', 'f/2'], 1, 'GN = distance × aperture. 40 / 5 = 8. At f/8 the subject is correctly lit with the flash at full power.'),
    why: [
      'The guide number shows how powerful a flash is. It is usually given for ISO 100 and a specific zoom setting of the flash head (watch the ads).',
      'Double the ISO = GN × 1.4. Half the flash power = GN ÷ 1.4.',
    ],
    advanced: ['Most flashes today work in TTL: the camera fires a small pre-flash, meters and sets the power. The guide number is useful when you work manually, when comparing flashes, or when TTL is fooled by bright or dark subjects.'],
    mission: go('Work it out by hand', 'Find the GN of someone’s flash (or one you are interested in). Work out the aperture for a subject at 2, 4 and 8 metres at ISO 100 and 400.', 'Flash on manual, full power. Photograph a subject at the aperture the formula gives and compare with TTL.',
      ['Your calculations give a correct exposure (or very close)', 'Remember: the maker’s GN is often for the flash’s longest zoom.'],
      ['You know how aperture changes with ISO', 'Each doubling of ISO = one stop smaller aperture.']),
  },
  'fl-sync': {
    hook: hook('1950s', 'The curtains’ limit', 'Focal-plane shutters brought a problem: at fast speeds, the two curtains travel together and leave only a slit. A flash, lasting a millisecond, lights only the slit. The rest of the image stays black. That limit is called the sync speed.'),
    predict: guess('Your camera has a 1/200 sync. You shoot with flash at 1/1000. What do you see?', ['A perfect image', 'A black band across part of the image', 'A brighter image', 'Nothing lit'], 1, 'Above sync, the second curtain starts closing before the first has fully opened. The flash finds part of the sensor covered.'),
    why: [
      'Sync speed: the fastest speed at which the whole sensor is open for a moment. Usually 1/160–1/250.',
      'HSS (High Speed Sync): the flash pulses very fast, like a continuous light, while the slit travels. It allows fast speeds but loses a lot of power.',
    ],
    advanced: ['Leaf shutters, in the lens on medium format and some compacts, sync at any speed. That is why photographers who shoot flash portraits in sunlight love them.'],
    mission: go('Find the limit', 'Phones do not have this problem (electronic shutter, LED). Look up the sync speed of a camera you are interested in.', 'With a flash on manual, shoot at 1/125, 1/200, 1/250, 1/320, 1/500. See where the black band appears. Then turn on HSS.',
      ['You found your camera’s real sync speed', 'It may differ slightly from the manual with third-party flashes.'],
      ['With HSS the band disappeared but the flash lights less', 'That is the price of HSS.']),
  },
  'fl-ambient': {
    hook: hook('1980s', 'The flash you do not see', 'Wedding and news photographers learned at some point that the best flash is one you cannot see. A small fill that opens the shadows while the sky and surroundings stay as they were. The trick is controlling two exposures separately in the same photo.'),
    predict: guess('Flash + ambient light. What does the shutter mainly control?', ['Only the flash light', 'Only the ambient light (background)', 'Both equally', 'Nothing'], 1, 'The flash is much shorter than the shutter, so the shutter does not affect it (below sync). It does affect how much ambient light is recorded. Aperture and ISO affect both.'),
    why: [
      'Steps: 1. Set exposure for the background (shutter, aperture, ISO), usually a little darker. 2. Add flash for the subject (power or FEC).',
      'Slower shutter = brighter background, same subject. Faster = darker background.',
    ],
    advanced: ['«Dragging the shutter» at dusk: a slow shutter (1/15) to show the city lights, flash to freeze the face. If the subject moves, you will see a sharp face with a «ghost» around it.'],
    mission: go('Two exposures in one', 'At dusk, photograph someone against the sky or lights. Once without flash (they will be dark), once with the phone flash. In Pro mode, change the shutter and see how only the background changes.', 'In M: set for the sky −1 EV, add flash in TTL. Then change only the shutter (1/125 → 1/30) and watch the background brighten.',
      ['Both face and background are exposed', 'If the background is black, use a slower shutter.'],
      ['You saw that the shutter changes only the background', 'Keep aperture and ISO fixed to see it clearly.']),
  },
  'fl-offcamera': {
    hook: hook('2006', 'Strobist', 'In 2006 the photojournalist David Hobby started a blog, Strobist, with a simple idea: take the flash off the camera. With a cheap flash on a stand and a wireless trigger, he showed a great many amateurs how to make studio light anywhere.'),
    predict: guess('Why does on-camera flash usually give ugly light?', ['It is too strong', 'It lights from the front, flatly, with a hard shadow behind the subject', 'It is too weak', 'It has the wrong colour'], 1, 'From the camera’s position, light erases volume (as with front light) and throws a shadow on the wall right behind. Move it, and you get direction.'),
    why: [
      'Three ways to improve flash: bounce (point it at a ceiling or wall), diffuse (softbox, umbrella), off camera (wireless, on a stand, 45° to the side).',
      'Bouncing off the ceiling turns the ceiling into a huge source, so soft light. It only works with white, low ceilings.',
    ],
    advanced: ['Bouncing back and to the side, off a wall behind you at 45°, gives something like a window with direction. It is one of the most useful tricks at weddings and events, with no stand.'],
    mission: go('Take the light off the camera', 'In a dark room, photograph a face or object with the phone flash. Then ask someone to hold a second phone’s torch 45° to the side, and shoot without flash.', 'Flash: 1. straight ahead, 2. bounced off the ceiling, 3. bounced off a side wall, 4. off camera with an umbrella if you have one.',
      ['The shot with light from the side has volume and no hard shadow behind', 'Move the subject away from the wall.'],
      ['You know which technique you would use at a house party', 'Usually bouncing off the ceiling or a wall.']),
  },
  'fl-curtain': {
    hook: hook('1970s', 'Trails behind the subject', 'Concert and dance photographers found that if the flash fires at the end of the exposure, not the start, motion trails stay behind the subject, as in comics. With a little coloured gel over the flash, light becomes colour too.'),
    predict: guess('A car with lights moving, long exposure with flash. You want the light trails behind it. Which sync?', ['First curtain', 'Second curtain', 'HSS', 'No flash'], 1, 'With second curtain, the flash freezes the car at the end. The trails are already recorded behind it. With first curtain, the car freezes at the start and the trails go in front, which looks unnatural.'),
    why: [
      'First curtain (default): flash at the start. Second (rear curtain): flash at the end, natural motion.',
      'Gels: coloured filters on the flash. CTO (orange) to match tungsten bulbs. Colours (blue, magenta) for creative effects.',
    ],
    advanced: ['The classic trick: CTO gel on the flash and WB on tungsten. The subject comes out neutral and the dusk sky turns deep blue. Same indoors with bulbs: everything matches in colour.'],
    mission: go('Trails and colour', 'In a dark place, wave a torch or small light in front of the phone in a long exposure (night or Pro mode, 1–2 s). Tape a coloured transparent plastic over the flash for colour.', 'A friend moving with a light in hand, 1 s, flash once on first and once on second curtain. Then a CTO gel with tungsten WB at dusk.',
      ['With second curtain, the trails are behind the subject', 'Make sure the subject moves the same way each time.'],
      ['The coloured light shows clearly in the photo', 'Use a stronger colour or bring the light closer to the subject.']),
  },

  /* ───── Colour management ───── */
  'cm-spaces': {
    hook: hook('1996', 'sRGB', 'HP and Microsoft defined sRGB in 1996 so an image would look the same on every screen and on the internet. It was a small colour space, as many colours as monitors of the time could show. Today screens show far more, and choosing a space has become a decision.'),
    predict: guess('You upload a photo to the web. Which colour space is safest?', ['ProPhoto RGB', 'Adobe RGB', 'sRGB', 'CMYK'], 2, 'Most browsers and apps assume sRGB. A photo in Adobe RGB without proper management will look washed out.'),
    why: [
      'sRGB: the smallest, the web standard. Display P3: about 25% larger, phone and Mac screens. Adobe RGB: more greens–cyans, for print. ProPhoto RGB: huge, for editing.',
      'Workflow: edit in a large space (ProPhoto, 16-bit), export in the destination’s space (sRGB for web, Adobe RGB/printer profile for print).',
    ],
    advanced: ['A large space in 8 bits can give banding, because the 256 tones are spread over more colours. That is why ProPhoto is always used with 16 bits. RAW has no colour space until you process it.'],
    mission: go('See the difference', 'Search for a «Display P3 vs sRGB» test page on your phone (there are many). Can you see the logo hidden in the red?', 'Export the same photo in sRGB and ProPhoto (without embedding the profile) and open them in a browser. See the difference.',
      ['You know which colour space your screen shows', 'Most new phone screens are P3.'],
      ['You know which space to export in for each use', 'Web: sRGB. Print: ask the lab.']),
  },
  'cm-profiles': {
    hook: hook('1976', 'The card with 24 colours', 'The Macbeth ColorChecker, a card with 24 coloured squares, came out in 1976 and became the reference tool for colour. Today you photograph it and a program builds a profile for your camera in that light, so colours are accurate.'),
    predict: guess('You photograph artworks for a catalogue and colours must be accurate. What do you use?', ['A popular preset', 'A colour target (ColorChecker) and a profile for that light', 'Auto WB', 'A filter'], 1, 'The target has known colours. The program compares what the camera recorded with what it should be, and builds a correction.'),
    why: [
      'Every camera «sees» a little differently. A camera profile is the «translation» from sensor data to colours.',
      'Programs have ready profiles (Adobe Color, Camera Standard, etc.). For accuracy you build your own with a target.',
    ],
    advanced: ['A profile is accurate only for the light it was built in. In mixed or unusual light (poor LEDs) accuracy drops. A «dual illuminant» profile, from two shots in different lights, covers a wider range.'],
    mission: go('Compare profiles', 'In Lightroom Mobile, open a RAW photo and switch profiles (Adobe Color, Landscape, Portrait, Vivid). See how colours change without touching anything else.', 'If you have a colour target, build a profile for one light. If not, compare Adobe profiles with the maker’s profiles.',
      ['You saw how much the image changes from the profile alone', 'Pick a photo with skin and sky to see it clearly.'],
      ['You know which profile suits your style', 'Set it as the default on import.']),
  },
  'cm-calibration': {
    hook: hook('2000s', 'The screen that lies', 'Many photographers sent photos for printing and got them back darker and with odd colours. The cause was their screen: too bright and too blue. The lab had not made a mistake. Their screen showed something that was not there.'),
    predict: guess('Your prints always come out darker than the screen. What is most likely to blame?', ['The printer', 'The screen is too bright, so you edit too dark', 'The paper', 'The camera'], 1, 'Screens usually ship at 300–400 cd/m². For print the recommendation is 80–120. When the screen is too bright, you think the image is right when it is dark.'),
    why: [
      'Calibration: an instrument (colorimeter) measures what the screen shows and builds a profile that corrects it. Targets: white 6500K (D65), brightness 80–120 cd/m² for print, gamma 2.2.',
      'Without an instrument: lower brightness, turn off Night Shift / True Tone when editing, and compare with a print.',
    ],
    advanced: ['Room light matters too. A window behind the screen or an orange lamp changes how you see colours. Professionals edit in neutral, low light, with grey walls.'],
    mission: go('Check your screen', 'Turn off Night Shift / True Tone / Eye comfort and auto-brightness. Open a photo with white and grey. Does it look neutral?', 'If you have a colorimeter, calibrate to the targets above. If not, print a photo and compare it next to the screen in daylight, lowering brightness until they match.',
      ['White on screen looks neutral, not blue or yellow', 'Turn off the system colour effects.'],
      ['Screen brightness is at a sensible level for editing', 'About 50% or below in a normal room.']),
  },
  'cm-mixed': {
    hook: hook('1980s', 'The green office', 'Corporate photographers of the 1980s had a daily problem: offices with fluorescents on the ceiling, windows at the side and desk lamps. Three colours of light in one scene. Skin came out green, the background blue, the lamps orange.'),
    predict: guess('A face next to a window, room lamps behind. Which WB do you choose?', ['Tungsten', 'For the face (window light), and let the lamps stay orange', 'Auto, always', 'Nothing can be done'], 1, 'You cannot correct every light at once with one WB. Correct for the subject, and let the rest stay as atmosphere, or fix them locally when editing.'),
    why: [
      'Options: 1. Correct for the subject. 2. Turn off or hide the lights that bother you. 3. Gel the flash to match the ambient. 4. Correct locally with masks in software.',
      'Mixed light is not always a mistake. A warm interior and a blue exterior are often the most beautiful part of a photo.',
    ],
    advanced: ['Cheap LEDs and old fluorescents have «gaps» in their spectrum (low CRI). WB cannot fully fix them, because some colours are simply missing. For professional work, measure CRI or bring your own light.'],
    mission: go('Three lights in one room', 'Find a room with a window and lamps on. Shoot with auto WB, then tapping on a face. When editing, locally correct (mask) one of the two lights.', 'The same in RAW. Also try flash with a CTO gel + tungsten WB.',
      ['Skin has a natural colour', 'Set WB with the eyedropper on something neutral near the face.'],
      ['You decided consciously whether to keep the other lights warm or cool', 'Both are right, if it is a choice.']),
  },

  /* ───── Advanced editing ───── */
  'ed-curves': {
    hook: hook('1990', 'The line that does everything', 'Photoshop 1.0 in 1990 brought tonal adjustment of photographs to the computer. The most powerful tonal tool is Curves: a diagonal line where the bottom axis is the tone you have and the side axis the tone you want. If you learn only one tool well, learn this one.'),
    predict: guess('What does an S-shaped curve (shadows down, highlights up) do?', ['Reduces contrast', 'Increases contrast in the midtones', 'Changes only colour', 'Nothing'], 1, 'By darkening shadows and brightening highlights, the line gets steeper in the middle: that is where contrast rises.'),
    why: [
      'Raise a point and you brighten that tone. Lower it and you darken it. Steeper slope = more contrast there, flatter = less.',
      'Raising the bottom-left point turns blacks grey: the «matte» or «filmic» look.',
    ],
    advanced: ['Per-channel curves (R, G, B) change colour by tone: a little blue in the shadows and a little yellow in the highlights gives precise «split toning». In Luminosity mode only brightness changes, without changing saturation.'],
    mission: go('Three curves', 'In Snapseed (Curves) or Lightroom Mobile, make on one photo: a gentle S for contrast, a «matte» (raise the black point), and an inverted S. Compare.', 'The same, and try a curve on the blue channel: raise the shadows slightly, lower the highlights slightly.',
      ['You know what the S and the «matte» do', 'Look at the histogram before and after.'],
      ['The final version has no burned highlights or crushed shadows', 'Make the moves gentler.']),
  },
  'ed-local': {
    hook: hook('1950s', 'W. Eugene Smith\'s hands', 'W. Eugene Smith was famous for how hard he worked on his prints. In «Country Doctor» and in Minamata he lightened a face and darkened the rest to guide the eye. We call it dodge & burn. Today you do it with masks.'),
    predict: guess('You want the eye to go to the face in a portrait with a bright background. What do you do locally?', ['Brighten the background', 'Brighten the face a little and darken the background and edges a little', 'Raise saturation everywhere', 'Nothing'], 1, 'The eye goes to the brightest area. With a little dodge on the face and a little burn around it, the face becomes the lead without the edit showing.'),
    why: [
      'Tools: brush, graduated filter (for sky), radial filter (for the subject), automatic masks (subject, sky, people).',
      'Rule: small changes, soft edges. If the edit shows, it is too much.',
    ],
    advanced: ['Modern AI masks (Select Subject, Select Sky) are fast but make mistakes at edges: hair, branches. Combine them with «subtract» or «intersect» with a luminance mask for precision.'],
    mission: go('Lead the eye', 'In Lightroom Mobile or Snapseed (Brush / Selective), take a portrait or landscape. Brighten the subject slightly, darken the edges and sky slightly.', 'The same, with a subject mask, a graduated mask on the sky and a radial one around the subject.',
      ['The eye reaches the subject faster than in the original', 'Flick between before and after without thinking.'],
      ['The edits do not look like «blotches»', 'Increase the feather (soft edge) and reduce the strength.']),
  },
  'ed-merge': {
    hook: hook('1850s', 'Joining pieces', 'Oscar Rejlander combined more than 30 negatives for «The Two Ways of Life» in 1857. Le Gray joined sea and sky. City panoramas were many photographs pasted side by side. Today software does in seconds what then took days.'),
    predict: guess('You want a panorama from several shots. What must stay fixed?', ['Only focus', 'Exposure, white balance and focus, with 30% overlap', 'Nothing, the software fixes it', 'Only WB'], 1, 'If the camera changes exposure or WB between shots, you will see bands. In M, with fixed WB and focus, the software stitches cleanly.'),
    why: [
      'HDR: 3–5 shots at different exposures, same frame (tripod). Merge for a range that does not fit in one.',
      'Panorama: shots with 30–50% overlap, camera vertical for more height, fixed settings. Merge in Lightroom/Photoshop.',
    ],
    advanced: ['For panoramas with near objects, the camera must rotate around the lens’s «no-parallax point» (nodal point), not around the tripod. Otherwise near things do not line up with far ones. There are special heads for this.'],
    mission: go('Merge', 'Shoot a panorama with your phone’s mode. Then manually shoot 5 vertical frames with overlap, locking exposure, and merge them in an app (Lightroom Mobile).', 'In M, fixed WB, manual focus, 6–8 vertical frames with 40% overlap. Merge in Lightroom. Also try a 3-shot HDR.',
      ['The panorama has no visible seams or brightness changes', 'Lock exposure and WB before you start.'],
      ['Near objects line up', 'If not, rotate around the lens, not around your body.']),
  },
  'ed-bw': {
    hook: hook('1927', 'Ansel Adams’s filters', 'For «Monolith, the Face of Half Dome» (1927), Ansel Adams had one plate left. He added a red filter, and the blue sky went almost black, making the rock look enormous. He did not photograph what he saw. He photographed what he felt.'),
    predict: guess('In black and white you want the blue sky dramatic, almost black. What do you do in B&W Mix?', ['Brighten blue', 'Darken blue (and a little cyan)', 'Darken red', 'Raise exposure'], 1, 'Digitally, B&W Mix does what the red filter did: lower blue luminance and the sky darkens while clouds stay white.'),
    why: [
      'Conversion: start from a black-and-white profile and set each colour’s tone. Skin: lighten orange/red. Sky: darken blue. Foliage: lighten green/yellow.',
      'Then: curves for contrast, dodge & burn to lead the eye, a little grain for texture if you like.',
    ],
    advanced: ['«Split toning» in black and white (e.g. warm shadows, cool highlights) mimics sepia or selenium prints. Very gentle strength (5–15%) gives depth without looking like a «filter».'],
    mission: go('One colour, many greys', 'Take a photo with sky and a person. In Lightroom Mobile (B&W) or Snapseed (Black & White), convert and change the tone of blue and orange. Compare with the automatic conversion.', 'The same in RAW, with B&W Mix, a curve and local dodge & burn.',
      ['The sky has a different mood from the automatic conversion', 'Push blue to the extreme to see what it does.'],
      ['Skin is bright and natural', 'Lighten orange and red.']),
  },

  /* ───── Eye III ───── */
  'series-project': {
    hook: hook('1958', 'One journey, one book', 'Robert Frank won a Guggenheim fellowship, travelled across America for two years and took about 27,000 photographs. 83 made it into «The Americans». A project is not many good photos. It is a few that together say something none of them says alone.'),
    predict: guess('What is usually the best start for a project?', ['An exotic trip', 'Something close to you that concerns or intrigues you', 'A new lens', 'Whatever is in fashion'], 1, 'The strongest projects are often about something you know well or can return to again and again: a neighbourhood, family, work, a question that concerns you.'),
    why: [
      'A project has: a subject (what), a question or idea (why), a form (how: colour or black and white, lens, distance, light) that stays the same.',
      'Write one sentence about the project. It will change along the way, but it keeps you focused.',
    ],
    advanced: ['A useful tool: the «typology», the same kind of object photographed the same way, like Bernd and Hilla Becher’s water towers. It is the simplest way to start a series, because the form is already decided.'],
    mission: go('One sentence, ten photos', 'Write in one sentence a project about something close to you (e.g. «The doors of my neighbourhood» or «My grandmother’s hands»). Take 10 photos in one week, in the same form.', 'The same, with one lens and one decision about light/colour for all.',
      ['You have one sentence describing the project', 'Start with «I photograph… because…».'],
      ['The 10 photos look like they belong together', 'If not, keep the same lens, distance and light.'],
      ['You know whether you want to continue', 'If yes, this is the beginning.']),
  },
  'series-research': {
    hook: hook('1970s', 'The photographer as researcher', 'Susan Meiselas spent years in Nicaragua before publishing her book. Later she went back with the photographs, found the people in them and recorded their stories. A project’s photography does not start with the camera. It starts with reading, conversations, returning.'),
    predict: guess('Before photographing a project about a vanishing trade, what do you do first?', ['Go and shoot straight away', 'Read, talk to people, see what has already been done', 'Buy equipment', 'Nothing'], 1, 'Research tells you what is worth showing, whom to ask, what others have already done, and how to be different.'),
    why: [
      'Before: reading, history, other photographers, first contacts without a camera. During: notes, names, dates, constant rethinking. After: fact-checking, captions, going back to the people.',
      'Keep a «project diary»: what you shot, what you learned, what is missing.',
    ],
    advanced: ['See how others worked on similar subjects. Not to copy, but to find what has not been said. If everyone has photographed the fisherman’s hands, maybe the story is his wife selling at the market.'],
    mission: go('A diary', 'For the project from the previous lesson, write in a file: 3 things you learned by reading, 2 people you talked to, 3 photos that are missing. Then go and take one of them.', 'The same.',
      ['The diary has research, people and missing photos', 'If stuck, ask: what do I not yet know about this?'],
      ['You took one of the missing photos', 'Note what changed in your idea.']),
  },
  'series-edit': {
    hook: hook('1960s', 'Magnum’s contact sheets', 'Magnum photographers printed each roll on a contact sheet and marked the good frames with a red grease pencil. From 36 frames, often one or none remained. These sheets show something reassuring: even the greats take many mediocre photos before the good one.'),
    predict: guess('You have two nearly identical good photos for your series. What do you do?', ['Keep both', 'Keep only one', 'Drop both', 'Merge them'], 1, 'In a series, two similar images «cancel» each other. Keep the better one. The other adds nothing.'),
    why: [
      'Selection is the hardest part. Ask of each photo: does it add something new to the series? If not, it goes, however good it is.',
      'Do not judge right after shooting. Let days pass. The emotional memory of the moment fools you.',
    ],
    advanced: ['Print small (10×15) and spread them on a table or wall. Selecting from physical prints is much clearer than on screen, because you see the whole series at once. Ask the opinion of someone who was not there.'],
    mission: go('From 40 to 12', 'Gather 40 photos from your project. Keep 20 after a day, 12 after another. Write one sentence for each one you removed.', 'The same, with small prints on a table.',
      ['You ended with 12 photos, no two alike', 'Put them side by side and remove any that repeats something.'],
      ['You know why you removed each one', 'The sentence will help you judge better next time.']),
  },
  'series-sequence': {
    hook: hook('1938', 'Walker Evans’s book', 'In «American Photographs», Walker Evans ordered the photos so each «answered» the one before: an advertisement next to a person, a house next to a face. The order created meaning no single photograph had.'),
    predict: guess('What mainly makes a good sequence?', ['Random order', 'Links between neighbouring photos: shapes, colours, ideas, contrasts', 'Always chronological order', 'Only the best first'], 1, 'Two photos side by side become a third, imagined one. The eye looks for their relationship. That is the material of a sequence.'),
    why: [
      'Links: shape (circle → circle), colour, movement (someone looking right → the next image), contrast (inside/outside, young/old), idea.',
      'Rhythm: alternate close and far, «loud» and «quiet» photos. A strong opening, an ending that stays.',
    ],
    advanced: ['In a book, photos on facing pages (a spread) are read together. A blank page opposite a photo gives it «breath» and weight. Designing a book is essentially sequencing in two dimensions.'],
    mission: go('Three orders', 'Take your project’s 12 photos and put them in three different orders: chronological, by visual links, and by contrasts. Show them to someone and ask which «reads» best.', 'The same, with small prints on the wall so you can move them.',
      ['You made three different orders', 'Write next to each pair why they sit together.'],
      ['You picked the best one and know why', 'The first and last photos matter most.']),
  },
  'series-text': {
    hook: hook('1936', 'Words and pictures', 'In the summer of 1936 James Agee and Walker Evans spent several weeks with three farming families in Alabama. Their book, «Let Us Now Praise Famous Men», opens with Evans\'s photographs without a single caption, followed by hundreds of pages of text. How pictures and words relate is also a decision.'),
    predict: guess('What should a good caption usually do?', ['Describe what is already visible', 'Give what is not visible: where, when, who, some context', 'Tell the viewer what to feel', 'Be as long as possible'], 1, 'The image shows. The caption completes: names, place, time, one fact that changes how you see.'),
    why: [
      'Title: short, memorable, points to the idea without «solving» it. Captions: information, not emotion. Artist statement: what, why, how, in 150–300 words, plainly.',
      'Avoid general phrases («I explore the human condition»). Write specifically.',
    ],
    advanced: ['In photojournalism captions follow strict rules: who, what, where, when, exact names, no speculation. In art photography they are freer, but truth always applies: do not write something you do not know to be true.'],
    mission: go('Title, captions, statement', 'For your project, write: a title, captions for 3 photos (place, time, who) and a 150-word statement (what, why, how).', 'The same.',
      ['The statement answers what, why and how without general phrases', 'Delete any sentence that would fit any project.'],
      ['The captions give information not visible in the photo', 'Do not write «a man looks». Write who, where, when.']),
  },

  /* ───── Workshop II ───── */
  'ws-night': {
    hook: hook('1932', 'Paris by night', 'Brassaï walked through Paris after midnight with a tripod and timed his exposures by the length of a cigarette. His book «Paris de nuit» showed a city no one had seen like that: fog, street lamps, wet pavements.'),
    predict: guess('What is usually the best time for city «night» photography?', ['Midnight', 'Blue hour, 20–40 minutes after sunset', 'Noon', '3 a.m.'], 1, 'At blue hour the sky still has colour and detail, the lights are on, and the brightness gap between sky and lights fits in one shot.'),
    why: [
      'Tripod, ISO 100–400, f/8 (lights become stars), shutter 1–30 s, timer. WB about 3500–4500K.',
      'Wet streets double the lights. Cars in a long exposure become lines of light.',
    ],
    advanced: ['The «stars» on lights come from the aperture blades: an even number of blades gives that many rays (6 blades = 6 rays), an odd number gives double (7 = 14). Stopping down makes them crisper.'],
    mission: go('Blue hour', 'Go to a spot in town with lights 15 minutes after sunset. Rest the phone steadily and shoot every 5 minutes for half an hour (with night mode).', 'Tripod, f/8, ISO 100, exposures 2–15 s, from sunset to dark. Also try car trails at 10–20 s.',
      ['You found the moment when sky and lights balance', 'Usually 20–30 minutes after sunset.'],
      ['The lights have «stars» or the cars became lines', 'Stop down or lengthen the exposure.']),
  },
  'ws-astro': {
    hook: hook('1840', 'The first photograph of the moon', 'John William Draper photographed the moon in 1840 with a 20-minute daguerreotype. Today, with a modern camera on a tripod and 15–20 seconds, you can see the Milky Way. All you need is to be far from lights.'),
    predict: guess('You photograph the Milky Way at 24mm on full frame. How long can the exposure be before stars become lines?', ['2 minutes', 'About 15–20 seconds', '1/100 s', '5 minutes'], 1, 'The Earth turns and the stars move. The «500 rule» says 500 / focal length = 20 s. On high-resolution cameras, even less (the NPF rule).'),
    why: [
      'You need: a dark sky (no moon, far from cities), a tripod, a fast wide lens (f/1.4–f/2.8), ISO 3200–6400, manual focus on the stars (with on-screen magnification).',
      'For star trails: many 30 s shots over 1–2 hours, merged in software (stacking).',
    ],
    advanced: ['The 500 rule dates from film. NPF (by Frédéric Michaud) also accounts for pixel size and aperture, and usually gives 8–15 s on modern cameras. Stacking many frames reduces noise. Star trackers follow the sky for much longer exposures.'],
    mission: go('Look up', 'In a dark spot with no moon, rest your phone on the ground or a tripod and use night mode or astrophotography mode (Pixel, Samsung). Wait as long as it says.', 'Tripod, 14–24mm, widest aperture, ISO 3200, 15 s, manual focus on a bright star with magnification. Find the Milky Way with an app.',
      ['The stars are points, not lines', 'Shorten the exposure or use a wider lens.'],
      ['Focus is right (small, crisp stars)', 'Focus at 10× magnification on a bright star or planet.']),
  },
  'ws-macro': {
    hook: hook('1928', 'Karl Blossfeldt’s plants', 'Karl Blossfeldt, a drawing teacher, spent years photographing shoots and seeds at up to 30× magnification for his students. His book «Urformen der Kunst» (Art Forms in Nature) showed that nature, seen very close, looks like architecture.'),
    predict: guess('What does «1:1» mean on a macro lens?', ['That it zooms 1×', 'That the subject is projected on the sensor at life size', 'That the aperture is f/1', 'Nothing'], 1, 'A 2 cm insect covers 2 cm of the sensor. On full frame (3.6 cm wide), it fills almost half the frame.'),
    why: [
      'Very shallow depth: even at f/11, a few millimetres. Focusing is often done by moving the camera back and forth, not turning the ring.',
      'Light: the subject is small, so a small source close by (a white paper diffuser, a small LED) is large relative to it, and so soft.',
    ],
    advanced: ['Cheap macro alternatives: extension tubes (move the lens away from the sensor), close-up lenses (like reading glasses), reversing a lens. In macro the «effective aperture» is smaller than the lens says, so you need more light.'],
    mission: go('The world up close', 'With your phone’s macro mode (or very close with the main lens), photograph 5 small things: a leaf, an insect’s eye, fabric texture, water drops, a coin.', 'Macro lens or tubes, f/8–f/11, side light with a diffuser, focus by moving the camera.',
      ['Each photo shows details you cannot see with the naked eye', 'Get as close as your device can focus.'],
      ['The most important point (e.g. an eye, a flower’s centre) is sharp', 'Take many shots moving slightly. One will work.']),
  },
  'ws-product': {
    hook: hook('1920s', 'Edward Steichen\'s objects', 'Before he became director of photography at MoMA, Edward Steichen shot advertising: lotion, soap, silverware. He showed that a simple object, in the right light, can be as beautiful as a sculpture. Product photography is mostly control of light and reflections.'),
    predict: guess('You photograph a shiny bottle and see the lamp as an ugly white blob. What do you do?', ['Lower exposure', 'Use a large, soft source (softbox, paper) and place it so the reflection becomes a clean strip', 'On-camera flash', 'Raise ISO'], 1, 'On shiny surfaces you see the source as a reflection. A large, even source gives a clean, elongated reflection that shows the shape.'),
    why: [
      'Matte objects: soft side light for texture and volume. Shiny ones: large sources and black or white cards to control reflections. Transparent (glass): light from behind or the sides.',
      'Simple setup: white paper curved into a sweep, a window at the side, a white card opposite for fill.',
    ],
    advanced: ['«Bright field» (white background behind glass) and «dark field» (black background with light from the sides) are the two classic setups for glass. With black cards at the sides in bright field, the glass edges become clean dark lines.'],
    mission: go('One object, one studio', 'Set up a curved white paper by a window. Photograph a matte object, a shiny one and a glass one. Use a white card for fill on the other side.', 'The same, with a tripod, f/8–f/11, and a black card to control reflections.',
      ['The background is clean with no corner or line', 'Make the paper curve gentler and move the object away from the back.'],
      ['On the shiny one the reflection shows the shape, not a blob', 'Make the source bigger (diffuser on the window) and change angle.'],
      ['On the glass one the edges are clear', 'Try light from behind with black cards at the sides.']),
  },
  'ws-action': {
    hook: hook('1960s', 'The peak of the action', 'Sports Illustrated photographers had no autofocus. They pre-focused on a spot and pressed the moment the athlete arrived. They learned to «read» the sport: where the ball will go, when the athlete will be at the top of a jump, where motion stops for an instant.'),
    predict: guess('You photograph an athlete jumping. When is it easiest to catch them sharp?', ['At take-off', 'At the top of the jump, where vertical motion stops', 'On landing', 'Any time'], 1, 'At the top, vertical speed is almost zero. Even with a not-so-fast shutter, the body comes out sharp. It is usually the most striking moment too.'),
    why: [
      'Settings: S or M, 1/1000 and up, AF-C with tracking, burst, auto ISO. A telephoto (70–200mm and up).',
      'Know the sport: where the action happens, which side they come from, which moments tell the story (celebrations, faces, tension).',
    ],
    advanced: ['«Pre-capture» on newer cameras keeps frames from before you press the button (e.g. 0.5 s). For unpredictable moments, like a bird taking off, it makes a huge difference. The price is thousands of frames to sort.'],
    mission: go('Freeze the action', 'Photograph children playing, a running dog, or a kickabout. Burst mode (hold or slide the button), tap on the subject. Take 50+ shots.', 'S, 1/1000, AF-C with tracking, burst, auto ISO. Photograph a local match or training session.',
      ['In at least 5 shots the subject is sharp and in motion', 'Faster shutter or more light.'],
      ['You caught one peak moment (a jump, a kick, a celebration)', 'Learn to anticipate: start the burst slightly early.']),
  },
};
