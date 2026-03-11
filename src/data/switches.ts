export type SwitchCategory =
  | 'toggle' | 'rocker' | 'push' | 'slider' | 'dial'
  | 'pull' | 'key' | 'touch' | 'natural' | 'special';

export interface SwitchDef {
  id: number;
  name: string;
  category: SwitchCategory;
  variant: string;
}

export const SWITCHES: SwitchDef[] = [
  // Toggle (#1-#10)
  { id: 1,  name: "Mini Toggle",      category: "toggle",  variant: "mini" },
  { id: 2,  name: "Large Toggle",     category: "toggle",  variant: "large" },
  { id: 3,  name: "Vertical Toggle",  category: "toggle",  variant: "vertical" },
  { id: 4,  name: "Colorful Toggle",  category: "toggle",  variant: "colorful" },
  { id: 5,  name: "Label Toggle",     category: "toggle",  variant: "label" },
  { id: 6,  name: "Neon Toggle",      category: "toggle",  variant: "neon" },
  { id: 7,  name: "Glass Toggle",     category: "toggle",  variant: "glass" },
  { id: 8,  name: "Matte Toggle",     category: "toggle",  variant: "matte" },
  { id: 9,  name: "3D Toggle",        category: "toggle",  variant: "3d" },
  { id: 10, name: "Retro Toggle",     category: "toggle",  variant: "retro" },

  // Rocker (#11-#20)
  { id: 11, name: "American Rocker",  category: "rocker",  variant: "american" },
  { id: 12, name: "European Rocker",  category: "rocker",  variant: "european" },
  { id: 13, name: "Industrial Rocker",category: "rocker",  variant: "industrial" },
  { id: 14, name: "Designer Rocker",  category: "rocker",  variant: "designer" },
  { id: 15, name: "Retro Rocker",     category: "rocker",  variant: "retro" },
  { id: 16, name: "Miniature Rocker", category: "rocker",  variant: "miniature" },
  { id: 17, name: "Wide Rocker",      category: "rocker",  variant: "wide" },
  { id: 18, name: "Glow Rocker",      category: "rocker",  variant: "glow" },
  { id: 19, name: "Wood Rocker",      category: "rocker",  variant: "wood" },
  { id: 20, name: "Metallic Rocker",  category: "rocker",  variant: "metallic" },

  // Push (#21-#30)
  { id: 21, name: "Round Button",     category: "push",    variant: "round" },
  { id: 22, name: "Square Button",    category: "push",    variant: "square" },
  { id: 23, name: "Emergency Stop",   category: "push",    variant: "emergency" },
  { id: 24, name: "Arcade Button",    category: "push",    variant: "arcade" },
  { id: 25, name: "Elevator Button",  category: "push",    variant: "elevator" },
  { id: 26, name: "Doorbell",         category: "push",    variant: "doorbell" },
  { id: 27, name: "Industrial Button",category: "push",    variant: "industrial" },
  { id: 28, name: "Glow Button",      category: "push",    variant: "glow" },
  { id: 29, name: "Flat Button",      category: "push",    variant: "flat" },
  { id: 30, name: "Mechanical Key",   category: "push",    variant: "mechanical" },

  // Slider (#31-#40)
  { id: 31, name: "Light Dimmer",     category: "slider",  variant: "dimmer" },
  { id: 32, name: "Audio Fader",      category: "slider",  variant: "fader" },
  { id: 33, name: "Mini Slider",      category: "slider",  variant: "mini" },
  { id: 34, name: "Color Slider",     category: "slider",  variant: "color" },
  { id: 35, name: "Thermometer",      category: "slider",  variant: "thermometer" },
  { id: 36, name: "Progress Slider",  category: "slider",  variant: "progress" },
  { id: 37, name: "Neon Slider",      category: "slider",  variant: "neon" },
  { id: 38, name: "Retro Slider",     category: "slider",  variant: "retro" },
  { id: 39, name: "Vertical Slider",  category: "slider",  variant: "vertical" },
  { id: 40, name: "Arc Slider",       category: "slider",  variant: "arc" },

  // Dial (#41-#50)
  { id: 41, name: "Volume Knob",      category: "dial",    variant: "volume" },
  { id: 42, name: "Radio Tuner",      category: "dial",    variant: "radio" },
  { id: 43, name: "Safe Dial",        category: "dial",    variant: "safe" },
  { id: 44, name: "Timer Dial",       category: "dial",    variant: "timer" },
  { id: 45, name: "Gas Stove",        category: "dial",    variant: "gas" },
  { id: 46, name: "Washing Machine",  category: "dial",    variant: "washer" },
  { id: 47, name: "Retro Radio",      category: "dial",    variant: "retroRadio" },
  { id: 48, name: "Amplifier",        category: "dial",    variant: "amp" },
  { id: 49, name: "Thermostat",       category: "dial",    variant: "thermostat" },
  { id: 50, name: "Mixer",            category: "dial",    variant: "mixer" },

  // Pull (#51-#60)
  { id: 51, name: "Light Pull",       category: "pull",    variant: "light" },
  { id: 52, name: "Emergency Pull",   category: "pull",    variant: "emergency" },
  { id: 53, name: "Shower Pull",      category: "pull",    variant: "shower" },
  { id: 54, name: "Ceiling Fan",      category: "pull",    variant: "fan" },
  { id: 55, name: "Chain Pull",       category: "pull",    variant: "chain" },
  { id: 56, name: "Curtain Pull",     category: "pull",    variant: "curtain" },
  { id: 57, name: "Lamp Pull",        category: "pull",    variant: "lamp" },
  { id: 58, name: "Vintage Pull",     category: "pull",    variant: "vintage" },
  { id: 59, name: "Fluorescent Pull", category: "pull",    variant: "fluorescent" },
  { id: 60, name: "Rope Pull",        category: "pull",    variant: "rope" },

  // Key (#61-#70)
  { id: 61, name: "Keyhole",          category: "key",     variant: "keyhole" },
  { id: 62, name: "Missile Cover",    category: "key",     variant: "missile" },
  { id: 63, name: "Card Key",         category: "key",     variant: "card" },
  { id: 64, name: "Fingerprint",      category: "key",     variant: "fingerprint" },
  { id: 65, name: "PIN Code",         category: "key",     variant: "pin" },
  { id: 66, name: "Padlock",          category: "key",     variant: "padlock" },
  { id: 67, name: "Ignition",         category: "key",     variant: "ignition" },
  { id: 68, name: "Breaker",          category: "key",     variant: "breaker" },
  { id: 69, name: "Safe Lock",        category: "key",     variant: "safeLock" },
  { id: 70, name: "Ship Switch",      category: "key",     variant: "ship" },

  // Touch (#71-#80)
  { id: 71, name: "Tap",              category: "touch",   variant: "tap" },
  { id: 72, name: "Long Press",       category: "touch",   variant: "longPress" },
  { id: 73, name: "Double Tap",       category: "touch",   variant: "doubleTap" },
  { id: 74, name: "Swipe",            category: "touch",   variant: "swipe" },
  { id: 75, name: "Pinch",            category: "touch",   variant: "pinch" },
  { id: 76, name: "Shake",            category: "touch",   variant: "shake" },
  { id: 77, name: "Hover",            category: "touch",   variant: "hover" },
  { id: 78, name: "Triple Knock",     category: "touch",   variant: "knock" },
  { id: 79, name: "Pattern Lock",     category: "touch",   variant: "pattern" },
  { id: 80, name: "Grip",             category: "touch",   variant: "grip" },

  // Natural (#81-#90)
  { id: 81, name: "Candle",           category: "natural", variant: "candle" },
  { id: 82, name: "Water Drop",       category: "natural", variant: "water" },
  { id: 83, name: "Hourglass",        category: "natural", variant: "hourglass" },
  { id: 84, name: "Pendulum",         category: "natural", variant: "pendulum" },
  { id: 85, name: "Windmill",         category: "natural", variant: "windmill" },
  { id: 86, name: "Sundial",          category: "natural", variant: "sundial" },
  { id: 87, name: "Match",            category: "natural", variant: "match" },
  { id: 88, name: "Bonfire",          category: "natural", variant: "bonfire" },
  { id: 89, name: "Firefly",          category: "natural", variant: "firefly" },
  { id: 90, name: "Moon Phase",       category: "natural", variant: "moon" },

  // Special (#91-#100)
  { id: 91, name: "Showa Rotary",     category: "special", variant: "showa" },
  { id: 92, name: "Frankenstein",     category: "special", variant: "frankenstein" },
  { id: 93, name: "Time Machine",     category: "special", variant: "timeMachine" },
  { id: 94, name: "Space Console",    category: "special", variant: "space" },
  { id: 95, name: "Switchboard",      category: "special", variant: "switchboard" },
  { id: 96, name: "Telegraph Key",    category: "special", variant: "telegraph" },
  { id: 97, name: "Gashapon Handle",  category: "special", variant: "gashapon" },
  { id: 98, name: "Pachinko Handle",  category: "special", variant: "pachinko" },
  { id: 99, name: "Slot Lever",       category: "special", variant: "slot" },
  { id: 100,name: "THE LAST SWITCH",  category: "special", variant: "last" },
];
