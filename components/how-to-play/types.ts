export type PlatformId = "windows" | "android" | "ios" | "macos";

export interface GuideCallout {
  tone: "info" | "warning";
  text: string;
}

export interface GuideAction {
  label: string;
  href: string;
  variant: "primary" | "secondary";
  external?: boolean;
}

export interface GuideCopyBox {
  label: string;
  value: string;
}

export interface GuideStep {
  title: string;
  description: string;
  actions?: GuideAction[];
  copyBox?: GuideCopyBox;
  callout?: GuideCallout;
}

export interface GuideMethod {
  id: string;
  label: string;
  recommended?: boolean;
  steps: GuideStep[];
}

export interface PlatformConfig {
  id: PlatformId;
  label: string;
  shortTag: string;
  heading: string;
  subtitle: string;
  topNotice?: GuideCallout;
  methods: GuideMethod[];
  revertText: string;
  revertCopy?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
