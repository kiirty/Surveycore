import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import Builder from './components/Builder';
import Templates from './components/Templates';
import Analytics from './components/Analytics';
import CreateCampaignWizard from './components/CreateCampaignWizard';
import { INITIAL_CAMPAIGNS, INITIAL_FEEDBACK } from './data';
import { Campaign, FeedbackItem, SurveyTemplate } from './types';

export default function App() {
  const [currentTab, setCurrentTab] = useState<'dashboard' | 'builder' | 'templates' | 'analytics'>('dashboard');
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>([]);
  const [activeCampaignId, setActiveCampaignId] = useState<string>('');
  const [isCreating, setIsCreating] = useState(false);

  // Initialize data from localStorage or fallback to standard system mock defaults
  useEffect(() => {
    const cachedCampaigns = localStorage.getItem('surveycore_campaigns');
    const cachedFeedbacks = localStorage.getItem('surveycore_feedbacks');

    if (cachedCampaigns) {
      try {
        setCampaigns(JSON.parse(cachedCampaigns));
      } catch (e) {
        setCampaigns(INITIAL_CAMPAIGNS);
      }
    } else {
      setCampaigns(INITIAL_CAMPAIGNS);
      localStorage.setItem('surveycore_campaigns', JSON.stringify(INITIAL_CAMPAIGNS));
    }

    if (cachedFeedbacks) {
      try {
        setFeedbacks(JSON.parse(cachedFeedbacks));
      } catch (e) {
        setFeedbacks(INITIAL_FEEDBACK);
      }
    } else {
      setFeedbacks(INITIAL_FEEDBACK);
      localStorage.setItem('surveycore_feedbacks', JSON.stringify(INITIAL_FEEDBACK));
    }
  }, []);

  // Update localStorage when campaign list updates
  const saveCampaignsList = (updated: Campaign[]) => {
    setCampaigns(updated);
    localStorage.setItem('surveycore_campaigns', JSON.stringify(updated));
  };

  const handleSelectCampaign = (campaignId: string, action: 'edit' | 'view_analytics') => {
    setActiveCampaignId(campaignId);
    if (action === 'edit') {
      setCurrentTab('builder');
    } else {
      setCurrentTab('analytics');
    }
  };

  const handleCreateNew = () => {
    setIsCreating(true);
  };

  const handleWizardSave = (newCampaign: Campaign) => {
    const updated = [newCampaign, ...campaigns];
    saveCampaignsList(updated);
    setIsCreating(false);
    
    // Select newly created campaign and open Builder workspace instantly
    setActiveCampaignId(newCampaign.id);
    setCurrentTab('builder');
  };

  const handleSaveCampaignFromBuilder = (updatedCampaign: Campaign) => {
    const updated = campaigns.map((c) => (c.id === updatedCampaign.id ? updatedCampaign : c));
    saveCampaignsList(updated);
    setCurrentTab('dashboard');
  };

  const handleSelectTemplate = (tpl: SurveyTemplate) => {
    // Generate a new campaign seeded with selected template options
    const newCampaign: Campaign = {
      id: `campaign-tpl-${Date.now()}`,
      name: `${tpl.title} Campaign`,
      targetAudience: 'All Users',
      status: 'draft',
      modifiedAt: 'Just now',
      csat: null,
      responsesCount: 0,
      surveyTitle: tpl.surveyTitle,
      surveySubtitle: tpl.surveySubtitle,
      ratingType: tpl.ratingType,
      feedbackTags: [...tpl.feedbackTags],
      allowComments: tpl.allowComments,
      submitButtonText: tpl.submitButtonText,
      styling: {
        backgroundColor: '#ffffff',
        titleColor: '#0b1c30',
        subtitleColor: '#434655',
        buttonColor: '#004ac6',
        buttonTextColor: '#ffffff',
        ratingSelectedColor: '#004ac6',
        ratingUnselectedColor: '#c3c6d7',
        fontSize: 18,
        fontWeight: 600,
        cornerRadius: 12,
        buttonWidth: 100,
        buttonHeight: 48,
      },
      ratingDistribution: {
        5: 0,
        4: 0,
        3: 0,
        2: 0,
        1: 0,
      }
    };

    const updated = [newCampaign, ...campaigns];
    saveCampaignsList(updated);
    
    // Navigate straight to campaign editor
    setActiveCampaignId(newCampaign.id);
    setCurrentTab('builder');
  };

  // Find current builder target campaign
  const activeCampaignChoice = campaigns.find((c) => c.id === activeCampaignId) || campaigns[0];

  // Determine navbar dynamic title description context
  const getNavbarContextText = () => {
    if (currentTab === 'builder') return 'Campaign Builder';
    if (currentTab === 'templates') return 'Templates Library';
    if (currentTab === 'analytics') return 'CSAT Campaign Analytics';
    return '';
  };

  if (isCreating) {
    return (
      <CreateCampaignWizard
        onCancel={() => setIsCreating(false)}
        onSave={handleWizardSave}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 overflow-hidden">
      
      {/* Universal navigation layout shell */}
      <Navigation
        currentTab={currentTab}
        onChangeTab={(tab) => {
          setCurrentTab(tab);
          // Auto select first campaign for variables references if none selected
          if (!activeCampaignId && campaigns.length > 0) {
            setActiveCampaignId(campaigns[0].id);
          }
        }}
        titleContext={getNavbarContextText()}
      />

      {/* Primary Tab Router View container */}
      <main className="flex-grow flex flex-col overflow-hidden">
        {currentTab === 'dashboard' && (
          <Dashboard
            campaigns={campaigns}
            onSelectCampaign={handleSelectCampaign}
            onCreateNew={handleCreateNew}
            onViewAll={() => setCurrentTab('dashboard')}
          />
        )}

        {currentTab === 'builder' && activeCampaignChoice && (
          <Builder
            campaign={activeCampaignChoice}
            onSave={handleSaveCampaignFromBuilder}
            onCancel={() => setCurrentTab('dashboard')}
          />
        )}

        {currentTab === 'templates' && (
          <Templates onSelectTemplate={handleSelectTemplate} />
        )}

        {currentTab === 'analytics' && activeCampaignChoice && (
          <Analytics
            campaigns={campaigns}
            feedbacks={feedbacks}
            selectedCampaignId={activeCampaignChoice.id}
          />
        )}
      </main>

    </div>
  );
}
