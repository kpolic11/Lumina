import type { Photo } from '../rich/types';
import { PH } from '../rich/photos';
import { photoUrl } from '../rich/PhotoWalk';
import { exampleUrl } from './Examples';

/** Pictures from Kostas's lesson presentations (free licences), where one fits the module. */
const LOCAL: Record<string, string> = {
  light: '06_p01_5.jpg',
  exposure: '11_p01_5.jpg',
  'comp-basics': '01_p01_4.jpg',
  'eye-1': '03_p38_598.jpg',
  metering: '11_p32_496.jpg',
  'comp-advanced': '03_p01_4.jpg',
  'color-theory': '13_p01_4.jpg',
  'eye-2': '15_p01_5.jpg',
  'workshop-1': '19_p01_5.jpg',
  'color-mgmt': '17_p01_5.jpg',
  'eye-3': '08_p39_597.jpg',
  'eye-4': '06_p36_690.jpg',
};

/** One picture per module, so the School can be browsed by eye. Free Unsplash photos (credit kept in PH). */
const ART: Record<string, Photo> = {
  light: PH.sidelight2,
  exposure: PH.aperture1,
  'comp-basics': PH.lines2,
  'eye-1': PH.framing0,
  'focus-dof': PH.shallow2,
  metering: PH.beach1,
  'comp-advanced': PH.topdown0,
  lenses: PH.deep1,
  'color-theory': PH.golden2,
  editing: PH.phone1,
  'eye-2': PH.silhouette2,
  'workshop-1': PH.softportrait2,
  sensor: PH.dial0,
  formats: PH.shutterdial0,
  sharpness: PH.splash1,
  shutter: PH.pan0,
  flash: PH.lowkey1,
  'color-mgmt': PH.bluehour2,
  'editing-adv': PH.tungsten0,
  'eye-3': PH.horizon2,
  'workshop-2': PH.night0,
  studio: PH.rembrandt1,
  directing: PH.fill0,
  retouch: PH.hardshadow0,
  workflow: PH.simple1,
  print: PH.beach0,
  business: PH.waterfall0,
  gear: PH.lowangle0,
  'eye-4': PH.thirds2,
};

export const moduleArt = (id: string): Photo => ART[id] ?? PH.sidelight2;
export const moduleImg = (id: string, w = 800) => (LOCAL[id] ? exampleUrl(LOCAL[id]) : photoUrl(moduleArt(id), w));
