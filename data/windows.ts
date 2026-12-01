// Window names and their desktop icons. Kept apart from WindowsProvider so data/groups.ts
// can read them without an import cycle.
export const WINDOWS = {
  HOME: "Welcome",
  GP: "3xGP",
  DUET: "DUET",
  NOISE: "it's just noise",
  ITB: "ITB",
  R3MIX: "R3MIX",
  MAURER: "Maurer Expanse",
  SOMEDAYS: "some days",
  TECHTONIC: "techtonic",
  OBH: "on being human",
  SK3TCH: "Sk3tch",
  CEASEFIRE: "CEASEFIRE",
  REMEMBER: "remember.exe",
  SEASONS: "s34s0ns",
  ISAAC: "Exaltation of Isaac",
  PROGRESS: '"Progress"',
  SINGLEPATH: "A Single Path",
  TERRA: "T3RRA",
  FLOWER: "A Flower Blooms in Autumn",
  TUNEOUT: "Tune Out",
  FIND: "Find",
  SETTINGS: "My Computer",
}

export const TECHTONIC_MINT = "https://mallow.art/gumball/8BkX4tDH57VVdLNVpzyt1k3TFAUiHfsyVQ6NjD2MrKoX"

export const ICONS = {
  [WINDOWS.HOME]: "/images/static-icon.png",
  [WINDOWS.GP]: "/images/3xgp-icon.png",
  [WINDOWS.DUET]: "/images/DUET-icon.png",
  [WINDOWS.MAURER]: "/images/small-alt-logo.png",
  [WINDOWS.NOISE]: "/images/its_just_noise-icon.png",
  [WINDOWS.SOMEDAYS]: "/images/drifting-icon.png",
  [WINDOWS.R3MIX]: "/images/r3mix-icon.png",
  [WINDOWS.ITB]: "/images/ITB-icon.png",
  [WINDOWS.TECHTONIC]: "/images/techtonic-icon.png",
  [WINDOWS.OBH]: "/images/obh-icon.png",
  [WINDOWS.SK3TCH]: "/svg/sk3tch-icon.svg",
  [WINDOWS.CEASEFIRE]: "/images/ceasefire-icon.png",
  [WINDOWS.REMEMBER]: "/images/remember-icon.png",
  [WINDOWS.SEASONS]: "/images/seasons-icon.png",
  [WINDOWS.ISAAC]: "/images/isaac-icon.png",
  [WINDOWS.PROGRESS]: "/images/progress-icon.png",
  [WINDOWS.SINGLEPATH]: "/images/singlepath-icon.png",
  [WINDOWS.TERRA]: "/images/terra-icon.png",
  [WINDOWS.FLOWER]: "/images/flower-icon.png",
  [WINDOWS.TUNEOUT]: "/images/tuneout-icon.png",
  [WINDOWS.FIND]: "/svg/find-icon.svg",
  [WINDOWS.SETTINGS]: "/svg/my-computer-icon.svg",
};

// External links the windows show, also listed on each work's page (data/works.ts).
export const TECHTONIC_SITE = "https://techtonic.ev3.art/"
export const ITB_MINT = "https://gamma.io/ordinals/collections/itb"
export const SK3TCH_SITE = "https://sk3tch.ev3.art"
// The Manifold page of the on being human collection (contract 0x4759A45c80eB04571902df74200F0D8d6c83F070).
export const OBH_PURCHASE_URL = "https://manifold.xyz/@ev3/contract/124346608"

// EV3's social links, shown in Welcome and the Start menu.
export const INSTAGRAM_URL = "https://www.instagram.com/ev3_art/"
export const TWITTER_URL = "https://twitter.com/EV3_art"
