import type { FaqItem, GuideStep, PlatformConfig, PlatformId } from "./types";

export const TUTORIAL_LINKS = {
  growtopiaPc: "https://www.growtopiagame.com/",
  growtopiaAndroid562: "https://tutorial.growtopia.id/Growtopia-5.62.apk",
  growtopiaIos: "https://apps.apple.com/app/growtopia/id590495115",
  windowsBat: "https://tutorial.growtopia.id/MafiaPS.bat",
  windowsExe: "https://tutorial.growtopia.id/MafiaPS.exe",
  androidHostsUrl: "https://play.growtopia.id/android",
  androidHostsTxt: "https://tutorial.growtopia.id/MafiaPS-hosts.txt",
  androidCustomApk: "https://tutorial.growtopia.id/MafiaPS.apk",
  powerTunnelApk: "https://github.com/krlvm/PowerTunnel-Android/releases",
  hostsGoPlayStore:
    "https://play.google.com/store/apps/details?id=dns.hosts.server.change",
  virtualHostsApk: "https://github.com/x-falcon/Virtual-Hosts/releases",
  iosProfile: "https://tutorial.growtopia.id/MafiaPS.mobileconfig",
  macScript: "https://tutorial.growtopia.id/MafiaPS-mac.sh",
  macInstallCmd:
    "curl -fsSL https://tutorial.growtopia.id/MafiaPS-mac.sh | sudo bash",
  macUninstallCmd:
    "curl -fsSL https://tutorial.growtopia.id/MafiaPS-mac.sh | sudo bash -s uninstall",
};

const ANDROID_INSTALL_STEP: GuideStep = {
  title: "Install Growtopia 5.62",
  description:
    "Download and install Growtopia version 5.62 for Android using the link below. If you have another version installed, uninstall it first (your account stays safe).",
  actions: [
    {
      label: "Download Growtopia 5.62",
      href: TUTORIAL_LINKS.growtopiaAndroid562,
      variant: "secondary",
      external: true,
    },
  ],
  callout: {
    tone: "warning",
    text: 'Turn off auto-update: Play Store -> Growtopia -> three-dot menu -> uncheck "Enable auto-update" so it stays on version 5.62.',
  },
};

export const PLATFORM_ORDER: PlatformId[] = [
  "windows",
  "android",
  "ios",
  "macos",
];

export const PLATFORM_CONFIGS: Record<PlatformId, PlatformConfig> = {
  windows: {
    id: "windows",
    label: "Windows",
    shortTag: ".bat / .exe",
    heading: "How to Join on Windows",
    subtitle: "Official game + one .bat file, or custom client",
    methods: [
      {
        id: "bat",
        label: "Official game (.bat)",
        recommended: true,
        steps: [
          {
            title: "Install official Growtopia",
            description: "Skip this step if Growtopia PC is already installed.",
            actions: [
              {
                label: "Download Growtopia PC",
                href: TUTORIAL_LINKS.growtopiaPc,
                variant: "secondary",
                external: true,
              },
            ],
          },
          {
            title: "Download MafiaPS.bat",
            description:
              "If your browser shows a download warning, choose Keep.",
            actions: [
              {
                label: "Download MafiaPS.bat",
                href: TUTORIAL_LINKS.windowsBat,
                variant: "primary",
                external: true,
              },
            ],
          },
          {
            title: "Run as administrator",
            description:
              "Double-click MafiaPS.bat (or right-click -> Run as administrator), choose Yes when Windows prompts, and wait until Done appears.",
            callout: {
              tone: "info",
              text: 'Seeing "Windows protected your PC"? Click More info -> Run anyway.',
            },
          },
          {
            title: "Reopen Growtopia & Play Online",
            description:
              "Close Growtopia if it is running, open it again, and click Play Online. Log in with your GrowID or create a new one.",
          },
        ],
      },
      {
        id: "exe",
        label: "Custom client (.exe)",
        steps: [
          {
            title: "Download MafiaPS.exe",
            description:
              "The custom client connects directly to our server. No hosts file or .bat script needed.",
            actions: [
              {
                label: "Download MafiaPS.exe",
                href: TUTORIAL_LINKS.windowsExe,
                variant: "primary",
                external: true,
              },
            ],
          },
          {
            title: "Install, launch & log in",
            description:
              "Run the installer, open MafiaPS, and log in with your GrowID.",
          },
        ],
      },
    ],
    revertText:
      "Run MafiaPS.bat again, type H, and press Enter. Growtopia will switch back to official servers.",
  },

  android: {
    id: "android",
    label: "Android",
    shortTag: "Hosts app",
    heading: "How to Join on Android",
    subtitle: "Official game + hosts app, or custom APK",
    topNotice: {
      tone: "info",
      text: "Disable Private DNS first: Settings -> Connections -> More connection settings -> Private DNS -> Off. Hosts apps will not work if it is set to Automatic.",
    },
    methods: [
      {
        id: "powertunnel",
        label: "PowerTunnel",
        recommended: true,
        steps: [
          ANDROID_INSTALL_STEP,
          {
            title: "Install PowerTunnel",
            description:
              'Download the PowerTunnel APK (no root needed) and install it. Allow "Install unknown apps" if prompted.',
            actions: [
              {
                label: "PowerTunnel APK",
                href: TUTORIAL_LINKS.powerTunnelApk,
                variant: "secondary",
                external: true,
              },
            ],
          },
          {
            title: "Paste the hosts URL",
            description:
              "Open PowerTunnel -> Plugins -> Hosts -> Settings, paste the address below, then go back.",
            copyBox: {
              label: "Hosts Address",
              value: TUTORIAL_LINKS.androidHostsUrl,
            },
          },
          {
            title: "Connect & play",
            description:
              "Tap CONNECT and allow the local VPN prompt (a key icon appears in the status bar). Open Growtopia and log in.",
          },
        ],
      },
      {
        id: "hostsgo",
        label: "Hosts Go",
        steps: [
          ANDROID_INSTALL_STEP,
          {
            title: "Install Hosts Go",
            description: "Install Hosts Go from the Google Play Store.",
            actions: [
              {
                label: "Hosts Go (Play Store)",
                href: TUTORIAL_LINKS.hostsGoPlayStore,
                variant: "secondary",
                external: true,
              },
            ],
          },
          {
            title: "Load the hosts URL",
            description:
              "Open Hosts Go -> Hosts Editor -> Download Hosts, paste the address below, and confirm.",
            copyBox: {
              label: "Hosts Address",
              value: TUTORIAL_LINKS.androidHostsUrl,
            },
          },
          {
            title: "Start & play",
            description:
              "Enable Hosts Change, tap START, and allow the VPN prompt. Open Growtopia and log in.",
          },
        ],
      },
      {
        id: "virtualhosts",
        label: "Virtual Hosts",
        steps: [
          ANDROID_INSTALL_STEP,
          {
            title: "Download app & hosts file",
            description:
              "Install the Virtual Hosts APK, then download MafiaPS-hosts.txt.",
            actions: [
              {
                label: "MafiaPS-hosts.txt",
                href: TUTORIAL_LINKS.androidHostsTxt,
                variant: "primary",
                external: true,
              },
              {
                label: "Virtual Hosts APK",
                href: TUTORIAL_LINKS.virtualHostsApk,
                variant: "secondary",
                external: true,
              },
            ],
          },
          {
            title: "Select the hosts file",
            description:
              "Open Virtual Hosts -> SELECT HOSTS FILE -> pick MafiaPS-hosts.txt from your Downloads folder.",
          },
          {
            title: "Turn on & play",
            description:
              "Toggle the main switch on and allow the VPN request. Open Growtopia and log in.",
          },
        ],
      },
      {
        id: "apkcustom",
        label: "Custom APK",
        steps: [
          {
            title: "Install MafiaPS.apk",
            description:
              "No hosts app required. Download and install the custom APK directly.",
            actions: [
              {
                label: "Download MafiaPS.apk",
                href: TUTORIAL_LINKS.androidCustomApk,
                variant: "primary",
                external: true,
              },
            ],
            callout: {
              tone: "info",
              text: 'Allow "Install unknown apps" if your phone asks for permission.',
            },
          },
          {
            title: "Launch & log in",
            description: "Open MafiaPS and log in with your GrowID.",
          },
        ],
      },
    ],
    revertText:
      "Turn off the hosts app (DISCONNECT / STOP), then update Growtopia from the Play Store if needed.",
  },

  ios: {
    id: "ios",
    label: "iOS",
    shortTag: "No app",
    heading: "How to Join on iOS",
    subtitle: "iPhone / iPad · one profile, no extra app",
    topNotice: {
      tone: "warning",
      text: "Open this page in Safari. Chrome and in-app browsers (Discord, WhatsApp) cannot install iOS profiles.",
    },
    methods: [
      {
        id: "profile",
        label: "DNS Profile",
        steps: [
          {
            title: "Install Growtopia",
            description: "Skip this step if Growtopia is already installed.",
            actions: [
              {
                label: "App Store",
                href: TUTORIAL_LINKS.growtopiaIos,
                variant: "secondary",
                external: true,
              },
            ],
          },
          {
            title: "Download the MafiaPS profile",
            description:
              'Tap the button below and choose Allow. iOS will display "Profile Downloaded".',
            actions: [
              {
                label: "Download MafiaPS Profile",
                href: TUTORIAL_LINKS.iosProfile,
                variant: "primary",
                external: true,
              },
            ],
            callout: {
              tone: "info",
              text: "Used Surge, Shadowrocket, or an old profile before? Turn off Surge and remove the old profile before installing this one.",
            },
          },
          {
            title: "Install the profile",
            description:
              "Go to Settings -> General -> VPN & Device Management -> MafiaPS -> Install, enter your passcode, then tap Install again.",
          },
          {
            title: "Select MafiaPS DNS",
            description:
              "Still inside VPN & Device Management, open DNS and make sure MafiaPS DNS is selected (checked).",
          },
          {
            title: "Trust the certificate",
            description:
              "Go to Settings -> General -> About -> Certificate Trust Settings and enable full trust for MafiaPS.",
            callout: {
              tone: "warning",
              text: "This step is the most commonly missed. Without it, Growtopia will stay stuck on Connecting.",
            },
          },
          {
            title: "Reopen Growtopia & log in",
            description:
              "Force-close Growtopia (swipe up in the app switcher), open it again, and log in as usual.",
          },
        ],
      },
    ],
    revertText:
      "Go to Settings -> General -> VPN & Device Management -> MafiaPS -> Remove Profile, then force-close and reopen Growtopia.",
  },

  macos: {
    id: "macos",
    label: "macOS",
    shortTag: "Terminal",
    heading: "How to Join on macOS",
    subtitle: "One command in Terminal",
    methods: [
      {
        id: "terminal",
        label: "Terminal",
        steps: [
          {
            title: "Install official Growtopia",
            description:
              "Skip this step if Growtopia Mac is already installed. Close the game if it is currently open.",
            actions: [
              {
                label: "growtopiagame.com",
                href: TUTORIAL_LINKS.growtopiaPc,
                variant: "secondary",
                external: true,
              },
            ],
          },
          {
            title: "Open Terminal",
            description: "Press Cmd + Space, type Terminal, and press Enter.",
          },
          {
            title: "Run the install command",
            description:
              "Copy the command below, paste it into Terminal, and press Enter. Enter your Mac password when prompted (characters stay hidden) and press Enter.",
            copyBox: {
              label: "Install Command",
              value: TUTORIAL_LINKS.macInstallCmd,
            },
            actions: [
              {
                label: "Download MafiaPS-mac.sh",
                href: TUTORIAL_LINKS.macScript,
                variant: "primary",
                external: true,
              },
            ],
          },
          {
            title: "Open Growtopia & Play Online",
            description:
              "Wait until Done appears, then open Growtopia and click Play Online.",
          },
        ],
      },
    ],
    revertText: "Run this command in Terminal:",
    revertCopy: TUTORIAL_LINKS.macUninstallCmd,
  },
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "ios-connecting",
    question: 'iOS: stuck on "Connecting..." after installing the profile?',
    answer:
      "Check three things: MafiaPS DNS is selected under VPN & Device Management -> DNS, the certificate is enabled under About -> Certificate Trust Settings, and Surge or any other VPN is turned off. Then force-close Growtopia and reopen it.",
  },
  {
    id: "ios-profile",
    question: "iOS: profile will not install or nothing happens?",
    answer:
      "Open this page in Safari instead of Chrome or an in-app browser. After tapping Allow, open Settings: the downloaded profile appears at the very top or under General -> VPN & Device Management.",
  },
  {
    id: "windows-denied",
    question: 'Windows: MafiaPS.bat shows "Access to the path ... hosts is denied"?',
    answer:
      "Right-click MafiaPS.bat -> Run as administrator. If it still fails, your antivirus is protecting the hosts file: temporarily disable that protection and run it again.",
  },
  {
    id: "android-connecting",
    question: 'Android: stuck on "Locating server" or "Connecting..."?',
    answer:
      "Make sure Private DNS is turned off, your hosts app is connected (a key icon appears in the status bar), and no other VPN is running. Then force-close Growtopia and open it again.",
  },
  {
    id: "update-required",
    question: 'Seeing "Update Required" when logging in?',
    answer:
      "Your Growtopia version does not match the server. Use the latest custom APK/EXE, or ask staff which Growtopia version to install.",
  },
];
