export interface SeedHackathon {
  name: string;
  city: string;
  country: string;
  dateStart?: string;
  dateEnd?: string;
  description?: string;
  topics?: string[];
}

export interface SeedProject {
  title: string;
  notes?: string;
}

export const SEED_HACKATHONS: SeedHackathon[] = [
  {
    name: 'Common S3nse 2026',
    city: 'Utrecht',
    country: 'Netherlands',
    dateStart: '2026-06-19',
    dateEnd: '2026-06-20',
    description: 'Common S3nse hackathon focused on IoT and sensor technology in Utrecht.',
    topics: ['iot', 'sensors', 'hardware'],
  },
  {
    name: 'Challenge the Cyber 2026',
    city: 'The Hague',
    country: 'Netherlands',
    description: 'National cybersecurity hackathon and CTF competition.',
    topics: ['cybersecurity', 'ctf', 'security'],
  },
  {
    name: 'Ajax Hackathon',
    city: 'Amsterdam',
    country: 'Netherlands',
    description: 'Ajax football club hackathon for sports tech innovation.',
    topics: ['sports', 'data', 'innovation'],
  },
  {
    name: 'GovTech Hackathon',
    city: 'The Hague',
    country: 'Netherlands',
    description: 'Government technology hackathon for public sector innovation.',
    topics: ['govtech', 'public-sector', 'innovation'],
  },
  {
    name: 'ETH Cannes',
    city: 'Cannes',
    country: 'France',
    description: 'Ethereum hackathon on the French Riviera focused on web3 and blockchain development.',
    topics: ['ethereum', 'web3', 'blockchain', 'defi'],
  },
  {
    name: 'ETH Dublin',
    city: 'Dublin',
    country: 'Ireland',
    description: 'Ethereum hackathon in Dublin for web3 builders and blockchain developers.',
    topics: ['ethereum', 'web3', 'blockchain'],
  },
  {
    name: 'ETH Lisbon',
    city: 'Lisbon',
    country: 'Portugal',
    description: 'Ethereum hackathon in Lisbon bringing together web3 developers and blockchain enthusiasts.',
    topics: ['ethereum', 'web3', 'blockchain', 'defi'],
  },
];

export const SEED_PROJECTS: SeedProject[] = [
  {
    title: 'PC/Server/Hackintosh',
    notes: 'Need motherboard, Intel i5-10400 CPU, AMD RX 570, Asrock B550 Pro4 AMD B550 Socket AM4 ATX. Build a multi-purpose PC/server that can also run macOS.',
  },
  {
    title: 'Pen Plotter',
    notes: 'DIY CNC pen plotter for generative art. Needs stepper motors, Arduino, servo for pen lift, aluminum extrusion frame, GT2 belts and pulleys.',
  },
  {
    title: 'EEG/EMG/ECG',
    notes: 'OpenEEG SMT reference from Olimex. Custom PCB needed for brain-computer interface and biometric sensing. Open BCI compatible.',
  },
  {
    title: 'Pwnagotchi',
    notes: 'AI-powered WiFi auditing device based on Raspberry Pi Zero W with e-ink display. Learns from WiFi environment.',
  },
  {
    title: 'Roomba Hack',
    notes: 'Custom PCB needed to hack a Roomba robot vacuum for custom autonomous behavior and sensor integration.',
  },
  {
    title: 'Wireless Camera',
    notes: 'ESP32-CAM based wireless camera system for remote monitoring. Needs ESP32-CAM module, antenna, battery, 3D printed enclosure.',
  },
  {
    title: 'FPV Drone',
    notes: 'Have flight controller already. Need frame, ESCs, motors, FPV camera, video transmitter, goggles, propellers, LiPo battery.',
  },
  {
    title: 'Cassette Bender',
    notes: 'Have delay module. Need tape recorder. Circuit bending project for lo-fi audio effects using cassette mechanisms.',
  },
  {
    title: 'Remote Controlled OBS',
    notes: 'Hardware controller for OBS Studio streaming software. Physical buttons and knobs to control scenes, audio, and streaming.',
  },
  {
    title: 'Smart Glasses',
    notes: 'DIY smart glasses with display, camera, and microcontroller. ESP32 or Raspberry Pi based with small OLED display.',
  },
  {
    title: 'Meshtastic Device',
    notes: 'Off-grid LoRa mesh networking device. Needs LILYGO T-Beam or Heltec LoRa 32, battery, 3D printed case, antenna.',
  },
  {
    title: 'Electronic Touch Synth',
    notes: 'Custom PCB, workshop level difficulty. Touch-sensitive electronic synthesizer with capacitive touch pads. Needs PCB fabrication, microcontroller, audio amplifier, speaker.',
  },
  {
    title: 'DIY Oscilloscope',
    notes: 'Build a digital oscilloscope using a microcontroller and display. Needs ADC, op-amp front end, display module, enclosure.',
  },
  {
    title: 'DIY Bitcoin Wallet',
    notes: 'Hardware cryptocurrency wallet. Needs microcontroller with secure element, small display, buttons, 3D printed enclosure.',
  },
  {
    title: 'Thermal Printer + API',
    notes: 'Thermal receipt printer connected to an API for printing messages, images, and data. Needs thermal printer module, ESP32, power supply.',
  },
  {
    title: 'Laser Microphone',
    notes: 'Optical surveillance device that uses a laser beam to detect sound vibrations from a distant surface. Needs laser diode, photodetector, amplifier, optics.',
  },
  {
    title: 'Laser from DVD',
    notes: 'Complicated difficulty level. Extract and repurpose laser diode from DVD drive to build a visible laser. Needs DVD drive, driver circuit, heatsink, optics.',
  },
  {
    title: 'Headphone Amp',
    notes: 'Portable headphone amplifier. Needs op-amp (like OPA2134), audio jacks, potentiometer, battery, PCB, enclosure.',
  },
  {
    title: 'Vinyl Lathe',
    notes: 'Need turntable. DIY record cutting lathe for making vinyl records. Reference: Lathetrolls guide. Needs modified turntable, cutting head, amplifier.',
  },
  {
    title: 'Sesame Robot',
    notes: '3D printed robot components. Open-source robot project. Needs 3D printed parts, servo motors, microcontroller, battery.',
  },
  {
    title: 'DIY Subwoofer',
    notes: 'Need CNC for cabinet. Build a high-quality subwoofer with CNC-cut MDF cabinet, driver, amplifier plate, crossover.',
  },
  {
    title: 'Simtrace',
    notes: 'SIM card tracing device for telecom security research. Budget around €100. Needs Simtrace2 hardware, SIM card adapter, USB interface.',
  },
  {
    title: 'Portable Wii',
    notes: 'Need Wii motherboard. Ashida portable Wii build, budget around €200. Needs Wii motherboard, custom PCB, screen, battery, 3D printed shell.',
  },
  {
    title: 'Flipdot Display',
    notes: 'Electromagnetic flipdot display panel. Budget around €300. Needs flipdot modules from flipdots.com, driver electronics, controller, power supply.',
  },
  {
    title: 'Dream Recorder',
    notes: 'GitHub project reference. Device to detect and record dream states using EEG sensing. Needs EEG electrodes, signal processing board, storage.',
  },
  {
    title: 'Wigglegram Photobooth',
    notes: 'Photobooth app that creates wigglegram/3D animations from multiple camera angles. Software project with hardware camera rig.',
  },
  {
    title: 'Insect Detect',
    notes: 'Computer vision insect detection and classification system. Needs camera module, Raspberry Pi or Jetson Nano, enclosure for outdoor use.',
  },
  {
    title: 'WiFi Viewer',
    notes: 'Visualize WiFi signals in real-time. Needs ESP32 or similar with display to show WiFi signal strength, channels, and network info.',
  },
  {
    title: 'Satellite Finder',
    notes: 'Device to locate and track satellites. Needs SDR receiver, antenna, GPS module, display, microcontroller.',
  },
  {
    title: 'Modded Casio',
    notes: 'Modify a Casio calculator or watch with custom firmware, display mods, or added functionality.',
  },
  {
    title: 'DIY AI Gardener',
    notes: 'Kerby AI automated garden monitoring. Needs soil moisture sensors, camera, Raspberry Pi, water pump, relay board, weather sensors.',
  },
  {
    title: 'Pico Glitcher',
    notes: 'Raspberry Pi Pico based voltage glitching tool for hardware security research. Available on Tindie. Needs Pico, custom PCB, target connectors.',
  },
  {
    title: 'DIY VR & Body Tracking',
    notes: 'Slime VR body tracking system, budget around €100. Needs IMU sensors (BNO085), ESP32 modules, battery, straps, 3D printed cases.',
  },
  {
    title: 'DIY DJ Controller',
    notes: 'SC1000 portable DJ controller. Needs rotary encoder, buttons, faders, Arduino/Teensy, MIDI interface, enclosure.',
  },
  {
    title: 'RAMN Car Hack',
    notes: 'USBCAN FD interface for automotive security research. Needs RAMN board, CAN bus interface, OBD-II connector, test ECU.',
  },
  {
    title: 'Furby Hack',
    notes: 'Modify a Furby toy with custom electronics. Needs Furby, microcontroller replacement, custom firmware, additional sensors.',
  },
  {
    title: 'Omibo Personal Assistant',
    notes: 'Software project. Personal AI assistant application. No hardware BOM needed - pure software development.',
  },
  {
    title: 'Datamosh Video Stream',
    notes: 'Software project. Real-time datamoshing effect applied to video streams. Video glitch art software.',
  },
  {
    title: 'Prolink CDJ Visuals',
    notes: 'Software project. Generate live visuals synced to Pioneer CDJ decks via Prolink protocol. VJ software for DJ sets.',
  },
  {
    title: 'Light Bulb Minecraft Server',
    notes: 'Software project. Run a Minecraft server on extremely minimal hardware (smart light bulb). Embedded Linux experiment.',
  },
  {
    title: 'Jailbreak iPhone',
    notes: 'iOS jailbreak research and custom firmware. Security research project for understanding iOS internals.',
  },
  {
    title: 'Ethereum Node',
    notes: 'Run a full Ethereum node. Needs dedicated hardware - SBC or old PC, SSD storage (2TB+), stable internet connection.',
  },
];
