export type AppSection =
  | 'dashboard'
  | 'alerts'
  | 'donations'
  | 'needs'
  | 'ai-assistant'
  | 'summary';

export type DisasterType =
  | 'Flood'
  | 'Landslide'
  | 'Flash Flood'
  | 'Coastal Gale'
  | 'Power & Access Disruption';

export type AlertSeverity = 'High' | 'Moderate' | 'Low';

export type AlertSourceType = 'verified' | 'sample';

export interface DisasterAlert {
  id: string;
  title: string;
  type: DisasterType;
  location: string;
  district: string;
  severity: AlertSeverity;
  sourceType: AlertSourceType;
  sourceLabel: string;
  reportedAt: string;
  description: string;
  recommendedAction: string;
}

export type DonationCategory =
  | 'Drinking Water & Hydration'
  | 'Dry Rations & Food'
  | 'Medical & First Aid'
  | 'Clothing & Blankets'
  | 'Hygiene & Baby Care'
  | 'Shelter & Lighting';

export interface DonationEntry {
  id: string;
  donorName: string;
  location: string;
  category: DonationCategory;
  quantity: string;
  contactDetails: string;
  notes?: string;
  createdAt: string;
  isSample?: boolean;
}

export type UrgencyLevel = 'Critical' | 'High' | 'Moderate';

export interface CommunityNeedEntry {
  id: string;
  requesterName: string;
  location: string;
  requiredItem: string;
  category?: DonationCategory;
  quantity: string;
  urgency: UrgencyLevel;
  notes?: string;
  createdAt: string;
  isSample?: boolean;
}

export interface AIGuidanceSupply {
  item: string;
  category: string;
  reason: string;
}

export interface AIGuidanceContact {
  service: string;
  numberOrAction: string;
}

export interface AIGuidanceResult {
  location: string;
  generatedAt: string;
  guidance: {
    situationAssessment: string;
    recommendedSupplies: AIGuidanceSupply[];
    safetyPrecautions: string[];
    localContacts: AIGuidanceContact[];
    disclaimer: string;
  };
}
