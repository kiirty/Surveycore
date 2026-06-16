export interface CampaignStyling {
  backgroundColor: string;
  titleColor: string;
  subtitleColor: string;
  buttonColor: string;
  buttonTextColor: string;
  ratingSelectedColor: string;
  ratingUnselectedColor: string;
  fontSize: number;    // in px
  fontWeight: number;  // 400, 500, 600, 700, 800
  cornerRadius: number; // in px
  buttonWidth: number;  // 50% - 100%
  buttonHeight: number; // in px
}

export type CampaignStatus = 'live' | 'draft' | 'completed';

export interface Campaign {
  id: string;
  name: string;
  targetAudience: string;
  status: CampaignStatus;
  modifiedAt: string;
  csat: number | null;
  responsesCount: number;
  surveyTitle: string;
  surveySubtitle: string;
  ratingType: 'stars' | 'numbers';
  feedbackTags: string[];
  allowComments: boolean;
  submitButtonText: string;
  styling: CampaignStyling;
  ratingDistribution?: {
    5: number; // e.g., 72 (representing 72%)
    4: number;
    3: number;
    2: number;
    1: number;
  };
}

export interface FeedbackItem {
  id: string;
  authorName: string;
  authorPlan: string;
  authorPhoto?: string;
  rating: number;
  comment: string;
  timeAgo: string;
  campaignId: string;
}

export interface SurveyTemplate {
  id: string;
  title: string;
  subtitle: string;
  category: 'CSAT' | 'Post-Purchase' | 'Customer Support' | 'Product Feedback' | 'General';
  description: string;
  rating: number;
  duration: string;
  image: string;
  badge?: string; // Popular, Detailed, New
  // prefilled survey fields
  surveyTitle: string;
  surveySubtitle: string;
  ratingType: 'stars' | 'numbers';
  feedbackTags: string[];
  allowComments: boolean;
  submitButtonText: string;
}
