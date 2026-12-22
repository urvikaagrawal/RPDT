export type Language = 'en' | 'kn' | 'hi';

export type ViewId = 'home' | 'chat' | 'schemes' | 'grievance' | 'resources';

export interface LocalizedText {
  en: string;
  kn: string;
  hi: string;
}

export interface SourceCitation {
  title: string;
  url: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  sources?: SourceCitation[];
  grounded?: boolean;
  isGreeting?: boolean;
  isSample?: boolean;
  error?: boolean;
}

export interface QuickTopic {
  id: string;
  icon: 'scale' | 'landmark' | 'shield' | 'building' | 'wallet' | 'fileText';
  title: LocalizedText;
  description: LocalizedText;
  targetView: 'chat' | 'grievance';
  starterPrompt: LocalizedText;
}

export interface SampleQuestion {
  id: string;
  category: 'laws' | 'pacs' | 'pmfby' | 'loans' | 'schemes' | 'grievance';
  text: LocalizedText;
}

export interface SampleConversation {
  id: string;
  title: LocalizedText;
  topic: LocalizedText;
  messages: Array<{
    role: 'user' | 'assistant';
    content: LocalizedText;
    sources?: SourceCitation[];
  }>;
}

export interface SchemeItem {
  id: string;
  name: LocalizedText;
  department: LocalizedText;
  summary: LocalizedText;
  whoCanApply: LocalizedText;
  keySteps: LocalizedText;
  officialUrl: string;
  askPrompt: LocalizedText;
  image?: string;
}

export interface ResourceItem {
  id: string;
  title: LocalizedText;
  organization: LocalizedText;
  description: LocalizedText;
  url: string;
  displayUrl: string;
}

export type GrievanceCategory =
  | 'loan'
  | 'membership'
  | 'management'
  | 'insurance'
  | 'schemes'
  | 'irregularities'
  | 'other';

export interface GrievanceRecord {
  referenceId: string;
  fullName: string;
  mobile: string;
  state: string;
  district: string;
  societyName: string;
  category: GrievanceCategory;
  description: string;
  attachmentName?: string;
  attachmentSize?: number;
  submittedAt: string;
  status: 'Logged (Prototype Demo)';
}

export interface UserProfile {
  fullName: string;
  district: string;
  state: string;
  societyName: string;
}
