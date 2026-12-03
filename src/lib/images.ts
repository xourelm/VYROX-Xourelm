const px = (id: number, w: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const IMAGES = {
  heroBg: px(38453115, 1920),
  heroAthlete: px(29817633, 1000),
  philosophy: px(20523176, 1200),
  strength: px(8875303, 1000),
  performance: px(38641850, 1000),
  evolution: px(31422569, 1000),
  athlete1: px(8874359, 800),
  athlete2: px(6674473, 800),
  athlete3: px(8875087, 800),
  athlete4: px(221241, 800),
  gallery1: px(32996768, 1400),
  gallery2: px(4398348, 1200),
  gallery3: px(5091783, 1200),
  gallery4: px(8744797, 1400),
  gallery5: px(12882028, 1200),
  gallery6: px(136404, 1400),
  finalCta: px(8536850, 1920),
} as const;
