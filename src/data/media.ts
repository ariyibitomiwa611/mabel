import modelSanaTopNew from '../assets/nb3/direction_f/model-sana-top-new.jpg';
import modelSanaCrossfrontNew from '../assets/nb3/direction_f/model-sana-crossfront-new.jpg';
import modelNavyPintuckNew from '../assets/nb3/direction_f/model-navy-pintuck-new.jpg';
import modelVenaMandarinNew from '../assets/nb3/direction_f/model-vena-mandarin-new.jpg';
import modelOliveCargoNew from '../assets/nb3/direction_f/model-olive-cargo-new.jpg';
import studioMoraFemale from '../assets/nb3/direction_f/vis-04-mora-wardcoat-studio.jpg';
import modelMoraMale from '../assets/nb3/direction_f/model-mora-wardcoat-male.jpg';
import heroFilmTest from '../assets/nb3/adanola/hero-film-test.jpg';
import sanaCampaignStudio02 from '../assets/nb3/campaigns/sana-campaign-studio-02.jpg';

// Clean ghost mannequin product flats (zero models)
import ghostVneckTop from '../assets/nb3/ghosts/ghost-01-vneck-top.jpg';
import ghostCrossfrontTop from '../assets/nb3/ghosts/ghost-02-crossfront-top.jpg';
import ghostMandarinTop from '../assets/nb3/ghosts/ghost-03-mandarin-top.jpg';
import ghostPintuckTrouser from '../assets/nb3/ghosts/ghost-04-pintuck-trouser.jpg';
import ghostCuffedJogger from '../assets/nb3/ghosts/ghost-05-cuffed-jogger.jpg';
import ghostTailoredCargo from '../assets/nb3/ghosts/ghost-06-tailored-cargo.jpg';
import ghostWardcoat from '../assets/nb3/ghosts/ghost-07-wardcoat.jpg';
import ghostSplitVTop from '../assets/nb3/ghosts/ghost-08-split-v-top.jpg';
import ghostRaglanCrewTop from '../assets/nb3/ghosts/ghost-09-raglan-crew-top.jpg';
import ghostCigarettePant from '../assets/nb3/ghosts/ghost-10-cigarette-taper-pant.jpg';
import ghostCroppedJacket from '../assets/nb3/ghosts/ghost-11-cropped-round-jacket.jpg';

import type { HouseColorName } from '../types';

export interface ColorMediaSlot {
  model: string;
  detail?: string;
  wideLeg?: string;
  tapered?: string;
}

export interface GarmentMediaSlot {
  model: string;
  detail: string;
  wideLeg?: string;
  tapered?: string;
  byColor?: Partial<Record<HouseColorName, ColorMediaSlot>>;
}

export const MABEL_MEDIA = {
  hero: {
    left: heroFilmTest,
    right: modelOliveCargoNew,
  },

  categories: {
    sets: modelSanaCrossfrontNew,
    tops: modelSanaTopNew,
    pants: modelOliveCargoNew,
    wardcoats: studioMoraFemale,
  },

  collections: {
    paparazzi: modelSanaCrossfrontNew,
    monolith: modelOliveCargoNew,
    nocturne: modelVenaMandarinNew,
    atelier: studioMoraFemale,
  },

  looks: {
    paparazziNavy: modelNavyPintuckNew,
    monolithOlive: modelOliveCargoNew,
    nocturneAtelier: modelVenaMandarinNew,
  },

  story: {
    portrait: sanaCampaignStudio02,
  },

  garments: {
    // =========================================================================
    // SANA™ (Everyday Clinical Minimalism)
    // =========================================================================
    'paparazzi-classic-set': {
      model: modelNavyPintuckNew,
      detail: ghostVneckTop,
      wideLeg: modelNavyPintuckNew,
      tapered: modelNavyPintuckNew,
      byColor: {
        'Midnight Navy': {
          model: modelNavyPintuckNew,
          detail: ghostVneckTop,
          wideLeg: modelNavyPintuckNew,
          tapered: modelNavyPintuckNew,
        },
        Oxblood: {
          model: modelSanaCrossfrontNew,
          detail: ghostCrossfrontTop,
          wideLeg: modelSanaCrossfrontNew,
          tapered: modelSanaCrossfrontNew,
        },
        'Deep Olive': {
          model: modelOliveCargoNew,
          detail: ghostSplitVTop,
          wideLeg: modelOliveCargoNew,
          tapered: modelOliveCargoNew,
        },
        Espresso: { model: modelSanaCrossfrontNew, detail: ghostCrossfrontTop },
      },
    },
    'paparazzi-taper-set': {
      model: modelNavyPintuckNew,
      detail: ghostCigarettePant,
      wideLeg: modelNavyPintuckNew,
      tapered: modelNavyPintuckNew,
      byColor: {
        'Deep Olive': { model: modelOliveCargoNew, detail: ghostCigarettePant },
        'Midnight Navy': { model: modelNavyPintuckNew, detail: ghostPintuckTrouser },
        Oxblood: { model: modelSanaCrossfrontNew, detail: ghostCrossfrontTop },
        Espresso: { model: modelSanaCrossfrontNew, detail: ghostCigarettePant },
      },
    },
    'paparazzi-crossfront-set': {
      model: modelSanaCrossfrontNew,
      detail: ghostCrossfrontTop,
      wideLeg: modelSanaCrossfrontNew,
      tapered: modelSanaCrossfrontNew,
      byColor: {
        Oxblood: {
          model: modelSanaCrossfrontNew,
          detail: ghostCrossfrontTop,
          wideLeg: modelSanaCrossfrontNew,
          tapered: modelSanaCrossfrontNew,
        },
        'Midnight Navy': {
          model: modelNavyPintuckNew,
          detail: ghostVneckTop,
          wideLeg: modelNavyPintuckNew,
          tapered: modelNavyPintuckNew,
        },
        'Deep Olive': { model: modelOliveCargoNew, detail: ghostSplitVTop },
        Espresso: { model: modelSanaCrossfrontNew, detail: ghostCrossfrontTop },
      },
    },
    'paparazzi-mitered-v-top': {
      model: modelSanaTopNew,
      detail: ghostCrossfrontTop,
      byColor: {
        Oxblood: { model: modelSanaTopNew, detail: ghostCrossfrontTop },
        'Midnight Navy': { model: modelNavyPintuckNew, detail: ghostVneckTop },
        'Deep Olive': { model: modelOliveCargoNew, detail: ghostSplitVTop },
        Espresso: { model: modelSanaTopNew, detail: ghostCrossfrontTop },
      },
    },
    'paparazzi-split-v-top': {
      model: modelOliveCargoNew,
      detail: ghostSplitVTop,
      byColor: {
        'Deep Olive': { model: modelOliveCargoNew, detail: ghostSplitVTop },
        'Midnight Navy': { model: modelNavyPintuckNew, detail: ghostVneckTop },
        Oxblood: { model: modelSanaTopNew, detail: ghostCrossfrontTop },
        Espresso: { model: modelOliveCargoNew, detail: ghostSplitVTop },
      },
    },
    'paparazzi-wide-pintuck-pant': {
      model: modelNavyPintuckNew,
      detail: ghostPintuckTrouser,
      byColor: {
        'Midnight Navy': { model: modelNavyPintuckNew, detail: ghostPintuckTrouser },
        Oxblood: { model: modelSanaCrossfrontNew, detail: ghostPintuckTrouser },
        'Deep Olive': { model: modelOliveCargoNew, detail: ghostTailoredCargo },
        Espresso: { model: modelSanaCrossfrontNew, detail: ghostPintuckTrouser },
      },
    },
    'paparazzi-cigarette-pant': {
      model: modelOliveCargoNew,
      detail: ghostCigarettePant,
      byColor: {
        'Deep Olive': { model: modelOliveCargoNew, detail: ghostCigarettePant },
        'Midnight Navy': { model: modelNavyPintuckNew, detail: ghostPintuckTrouser },
        Oxblood: { model: modelSanaCrossfrontNew, detail: ghostCigarettePant },
        Espresso: { model: modelOliveCargoNew, detail: ghostCigarettePant },
      },
    },

    // =========================================================================
    // VENA™ (Call Duty & Clinical Utility)
    // =========================================================================
    'monolith-cargo-set': {
      model: modelOliveCargoNew,
      detail: ghostTailoredCargo,
      byColor: {
        'Deep Olive': { model: modelOliveCargoNew, detail: ghostTailoredCargo },
        'Obsidian Charcoal': { model: modelVenaMandarinNew, detail: ghostCuffedJogger },
        Oxblood: { model: modelSanaCrossfrontNew, detail: ghostCrossfrontTop },
        Espresso: { model: modelOliveCargoNew, detail: ghostTailoredCargo },
        'Warm Stone': { model: modelMoraMale, detail: ghostTailoredCargo },
      },
    },
    'monolith-boxcut-set': {
      model: modelNavyPintuckNew,
      detail: ghostVneckTop,
      byColor: {
        'Deep Olive': { model: modelOliveCargoNew, detail: ghostSplitVTop },
        'Obsidian Charcoal': { model: modelVenaMandarinNew, detail: ghostMandarinTop },
        Oxblood: { model: modelSanaCrossfrontNew, detail: ghostCrossfrontTop },
        Espresso: { model: modelOliveCargoNew, detail: ghostTailoredCargo },
        'Warm Stone': { model: modelMoraMale, detail: ghostWardcoat },
      },
    },
    'monolith-double-flap-top': {
      model: modelOliveCargoNew,
      detail: ghostSplitVTop,
      byColor: {
        'Deep Olive': { model: modelOliveCargoNew, detail: ghostSplitVTop },
        'Obsidian Charcoal': { model: modelVenaMandarinNew, detail: ghostMandarinTop },
        Oxblood: { model: modelSanaTopNew, detail: ghostCrossfrontTop },
        Espresso: { model: modelOliveCargoNew, detail: ghostSplitVTop },
        'Warm Stone': { model: modelMoraMale, detail: ghostSplitVTop },
      },
    },
    'monolith-bellows-tunic-top': {
      model: modelNavyPintuckNew,
      detail: ghostRaglanCrewTop,
      byColor: {
        'Deep Olive': { model: modelOliveCargoNew, detail: ghostSplitVTop },
        'Obsidian Charcoal': { model: modelVenaMandarinNew, detail: ghostMandarinTop },
        Oxblood: { model: modelSanaTopNew, detail: ghostCrossfrontTop },
        Espresso: { model: modelOliveCargoNew, detail: ghostRaglanCrewTop },
        'Warm Stone': { model: studioMoraFemale, detail: ghostRaglanCrewTop },
      },
    },
    'monolith-six-pocket-pant': {
      model: modelOliveCargoNew,
      detail: ghostTailoredCargo,
      byColor: {
        'Deep Olive': { model: modelOliveCargoNew, detail: ghostTailoredCargo },
        'Obsidian Charcoal': { model: modelVenaMandarinNew, detail: ghostCuffedJogger },
        Oxblood: { model: modelSanaCrossfrontNew, detail: ghostTailoredCargo },
        Espresso: { model: modelOliveCargoNew, detail: ghostTailoredCargo },
        'Warm Stone': { model: modelMoraMale, detail: ghostTailoredCargo },
      },
    },
    'monolith-utility-pant': {
      model: modelNavyPintuckNew,
      detail: ghostPintuckTrouser,
      byColor: {
        'Deep Olive': { model: modelOliveCargoNew, detail: ghostTailoredCargo },
        'Obsidian Charcoal': { model: modelVenaMandarinNew, detail: ghostCuffedJogger },
        Oxblood: { model: modelSanaCrossfrontNew, detail: ghostPintuckTrouser },
        Espresso: { model: modelOliveCargoNew, detail: ghostTailoredCargo },
        'Warm Stone': { model: modelMoraMale, detail: ghostPintuckTrouser },
      },
    },
    'nocturne-mandarin-set': {
      model: modelVenaMandarinNew,
      detail: ghostMandarinTop,
      byColor: {
        'Obsidian Charcoal': { model: modelVenaMandarinNew, detail: ghostMandarinTop },
        'Midnight Navy': { model: modelNavyPintuckNew, detail: ghostRaglanCrewTop },
        Oxblood: { model: modelSanaCrossfrontNew, detail: ghostCrossfrontTop },
        Espresso: { model: modelVenaMandarinNew, detail: ghostMandarinTop },
      },
    },
    'nocturne-raglan-set': {
      model: modelNavyPintuckNew,
      detail: ghostRaglanCrewTop,
      byColor: {
        'Midnight Navy': { model: modelNavyPintuckNew, detail: ghostRaglanCrewTop },
        'Obsidian Charcoal': { model: modelVenaMandarinNew, detail: ghostMandarinTop },
        Oxblood: { model: modelSanaCrossfrontNew, detail: ghostCrossfrontTop },
        Espresso: { model: modelOliveCargoNew, detail: ghostRaglanCrewTop },
      },
    },
    'nocturne-mandarin-top': {
      model: modelVenaMandarinNew,
      detail: ghostMandarinTop,
      byColor: {
        'Obsidian Charcoal': { model: modelVenaMandarinNew, detail: ghostMandarinTop },
        'Midnight Navy': { model: modelNavyPintuckNew, detail: ghostRaglanCrewTop },
        Oxblood: { model: modelSanaTopNew, detail: ghostCrossfrontTop },
        Espresso: { model: modelVenaMandarinNew, detail: ghostMandarinTop },
      },
    },
    'nocturne-raglan-top': {
      model: modelNavyPintuckNew,
      detail: ghostRaglanCrewTop,
      byColor: {
        'Midnight Navy': { model: modelNavyPintuckNew, detail: ghostRaglanCrewTop },
        'Obsidian Charcoal': { model: modelVenaMandarinNew, detail: ghostMandarinTop },
        Oxblood: { model: modelSanaTopNew, detail: ghostCrossfrontTop },
        Espresso: { model: modelOliveCargoNew, detail: ghostRaglanCrewTop },
      },
    },
    'nocturne-cuffed-pant': {
      model: modelVenaMandarinNew,
      detail: ghostCuffedJogger,
      byColor: {
        'Obsidian Charcoal': { model: modelVenaMandarinNew, detail: ghostCuffedJogger },
        'Midnight Navy': { model: modelNavyPintuckNew, detail: ghostPintuckTrouser },
        Oxblood: { model: modelSanaCrossfrontNew, detail: ghostCuffedJogger },
        Espresso: { model: modelOliveCargoNew, detail: ghostCuffedJogger },
      },
    },

    // =========================================================================
    // MORA™ (Structured Clinical Outerwear)
    // =========================================================================
    'atelier-longline-wardcoat-women': {
      model: studioMoraFemale,
      detail: ghostWardcoat,
      byColor: {
        'Chalk White': { model: studioMoraFemale, detail: ghostWardcoat },
        'Warm Stone': { model: studioMoraFemale, detail: ghostWardcoat },
        'Obsidian Charcoal': { model: modelVenaMandarinNew, detail: ghostWardcoat },
        'Midnight Navy': { model: modelNavyPintuckNew, detail: ghostWardcoat },
      },
    },
    'atelier-longline-wardcoat-men': {
      model: modelMoraMale,
      detail: ghostWardcoat,
      byColor: {
        'Chalk White': { model: modelMoraMale, detail: ghostWardcoat },
        'Warm Stone': { model: modelMoraMale, detail: ghostWardcoat },
        'Obsidian Charcoal': { model: modelMoraMale, detail: ghostWardcoat },
        'Midnight Navy': { model: modelMoraMale, detail: ghostWardcoat },
      },
    },
    'atelier-round-jacket-women': {
      model: studioMoraFemale,
      detail: ghostCroppedJacket,
      byColor: {
        'Warm Stone': { model: studioMoraFemale, detail: ghostCroppedJacket },
        'Chalk White': { model: studioMoraFemale, detail: ghostCroppedJacket },
        'Obsidian Charcoal': { model: modelVenaMandarinNew, detail: ghostCroppedJacket },
        'Midnight Navy': { model: modelNavyPintuckNew, detail: ghostCroppedJacket },
      },
    },
    'atelier-round-jacket-men': {
      model: modelMoraMale,
      detail: ghostCroppedJacket,
      byColor: {
        'Midnight Navy': { model: modelMoraMale, detail: ghostCroppedJacket },
        'Warm Stone': { model: modelMoraMale, detail: ghostCroppedJacket },
        'Chalk White': { model: modelMoraMale, detail: ghostCroppedJacket },
        'Obsidian Charcoal': { model: modelMoraMale, detail: ghostCroppedJacket },
      },
    },
  } as Record<
    | 'paparazzi-classic-set'
    | 'paparazzi-taper-set'
    | 'paparazzi-crossfront-set'
    | 'paparazzi-mitered-v-top'
    | 'paparazzi-split-v-top'
    | 'paparazzi-wide-pintuck-pant'
    | 'paparazzi-cigarette-pant'
    | 'monolith-cargo-set'
    | 'monolith-boxcut-set'
    | 'monolith-double-flap-top'
    | 'monolith-bellows-tunic-top'
    | 'monolith-six-pocket-pant'
    | 'monolith-utility-pant'
    | 'nocturne-mandarin-set'
    | 'nocturne-raglan-set'
    | 'nocturne-mandarin-top'
    | 'nocturne-raglan-top'
    | 'nocturne-cuffed-pant'
    | 'atelier-longline-wardcoat-women'
    | 'atelier-longline-wardcoat-men'
    | 'atelier-round-jacket-women'
    | 'atelier-round-jacket-men',
    GarmentMediaSlot
  >,
};
