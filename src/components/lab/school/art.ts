import type { Photo } from '../rich/types';
import { PH } from '../rich/photos';
import { photoUrl } from '../rich/PhotoWalk';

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
export const moduleImg = (id: string, w = 800) => photoUrl(moduleArt(id), w);
