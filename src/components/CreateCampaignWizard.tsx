import React, { useState } from 'react';
import { ArrowRight, Sparkles, CheckCircle2, ListChecks, HelpCircle, Save, Plus, ArrowLeft, Trash2 } from 'lucide-react';
import { Campaign, CampaignStatus } from '../types';

interface CreateCampaignWizardProps {
  onCancel: () => void;
  onSave: (campaign: Campaign) => void;
}

interface QuestionStub {
  id: string;
  type: 'nps' | 'csat' | 'multiple_choice' | 'custom';
  title: string;
  subtitle: string;
  ratingType: 'stars' | 'numbers';
  feedbackTags: string[];
}

export default function CreateCampaignWizard({ onCancel, onSave }: CreateCampaignWizardProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [campaignName, setCampaignName] = useState('e.g. Q3 Customer Satisfaction');
  const [targetAudience, setTargetAudience] = useState('Premium Subscribers');
  const [selectedStructure, setSelectedStructure] = useState<'nps' | 'csat' | 'multiple_choice' | null>(null);
  
  // Dynamic list of questions the card clicks populate!
  const [addedQuestions, setAddedQuestions] = useState<QuestionStub[]>([]);

  const handleAddQuestionType = (type: 'nps' | 'csat' | 'multiple_choice' | 'custom') => {
    setSelectedStructure(type === 'custom' ? null : type);
    
    let title = '';
    let subtitle = '';
    let ratingType: 'stars' | 'numbers' = 'stars';
    let feedbackTags: string[] = [];

    switch (type) {
      case 'nps':
        title = 'How likely are you to recommend us to a colleague?';
        subtitle = 'Answer on a scale of 1-10.';
        ratingType = 'numbers';
        feedbackTags = ['Support Speed', 'Feature Set', 'Design Quality'];
        break;
      case 'csat':
        title = 'How satisfied are you with our service?';
        subtitle = 'Please rate your overall experience with stars.';
        ratingType = 'stars';
        feedbackTags = ['Friendly Staff', 'Fast Delivery', 'Great Packaging'];
        break;
      case 'multiple_choice':
        title = 'Which feature do you use most frequently?';
        subtitle = 'Select one of the options below.';
        ratingType = 'numbers'; // Custom radio
        feedbackTags = ['Dashboard', 'Editor Tool', 'Analytics Report'];
        break;
      default:
        title = 'How are we doing?';
        subtitle = 'Tell us your thoughts.';
        ratingType = 'stars';
        feedbackTags = ['Friendly Support', 'Polished UI'];
    }

    const newQ: QuestionStub = {
      id: `stub-${Date.now()}-${Math.random()}`,
      type,
      title,
      subtitle,
      ratingType,
      feedbackTags,
    };

    setAddedQuestions(prev => [...prev, newQ]);
  };

  const handleRemoveQuestion = (id: string) => {
    setAddedQuestions(prev => prev.filter(q => q.id !== id));
  };

  const handleProceed = () => {
    if (step < 4) {
      setStep((prev) => (prev + 1) as any);
    } else {
      // Create campaign object and save!
      const firstQ = addedQuestions[0];
      const newCampaign: Campaign = {
        id: `campaign-${Date.now()}`,
        name: campaignName.trim() === 'e.g. Q3 Customer Satisfaction' || !campaignName ? 'New Survey Campaign' : campaignName,
        targetAudience,
        status: 'draft',
        modifiedAt: 'Just now',
        csat: null,
        responsesCount: 0,
        surveyTitle: firstQ?.title || 'How are we doing?',
        surveySubtitle: firstQ?.subtitle || 'We value your feedback to improve our services for you.',
        ratingType: firstQ?.ratingType || 'stars',
        feedbackTags: firstQ?.feedbackTags || ['Fast Delivery', 'Easy Setup', 'Great Quality'],
        allowComments: true,
        submitButtonText: 'Submit Feedback',
        styling: {
          backgroundColor: '#121417',
          titleColor: '#ffffff',
          subtitleColor: '#8e9196',
          buttonColor: '#4f46e5',
          buttonTextColor: '#ffffff',
          ratingSelectedColor: '#4f46e5',
          ratingUnselectedColor: '#1c1e24',
          fontSize: 18,
          fontWeight: 600,
          cornerRadius: 16,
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
      onSave(newCampaign);
    }
  };

  return (
    <div className="flex-1 bg-[#08090A] text-[#F0F0F0] min-h-screen overflow-y-auto pb-32">
      {/* Step Indicator Header */}
      <div className="w-full bg-[#121417] border-b border-white/5 py-5 px-6 sticky top-0 z-30 shadow-2xl">
        <div className="max-w-xl mx-auto">
          <div className="flex justify-between items-center relative">
            {/* Background line */}
            <div className="absolute top-4.5 left-0 right-0 h-[1.5px] bg-white/5 z-0"></div>
            {/* Dynamic Progress Indicator */}
            <div
              className="absolute top-4.5 left-0 h-[1.5px] bg-[#4F46E5] transition-all duration-500 z-0 shadow-[0_0_8px_#4F46E5]"
              style={{ width: `${((step - 1) / 3) * 100}%` }}
            ></div>

            {/* Step bubbles */}
            {[1, 2, 3, 4].map((num) => {
              const isActive = num === step;
              const isCompleted = num < step;
              const stepName = ['Settings', 'Questions', 'Logic', 'Review'][num - 1];

              return (
                <div key={num} className="flex flex-col items-center z-10 relative">
                  <button
                    onClick={() => num <= step && setStep(num as any)}
                    className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs border transition-all ${
                      isActive
                        ? 'bg-[#4F46E5] border-[#4F46E5] text-white shadow-[0_0_10px_rgba(79,70,229,0.4)] ring-4 ring-[#4F46E5]/10'
                        : isCompleted
                        ? 'bg-[#4F46E5] border-[#4F46E5] text-white'
                        : 'bg-[#1C1E24]/80 border-white/5 text-[#8E9196] hover:bg-[#1C1E24]'
                    }`}
                  >
                    {isCompleted ? <CheckCircle2 className="w-4 h-4 text-white" /> : num}
                  </button>
                  <span
                    className={`text-[10px] font-mono uppercase tracking-wider mt-2 transition-all text-center ${
                      isActive ? 'text-[#818CF8]' : 'text-[#8E9196]'
                    }`}
                  >
                    {stepName}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-xl mx-auto px-6 pt-8 space-y-6">
        <div>
          <div className="flex items-center gap-1.5 mb-1">
            <div className="w-1.5 h-1.5 rounded-full bg-[#4F46E5] shadow-[0_0_8px_#4F46E5]"></div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#818CF8] font-mono font-bold">Campaign Wizard</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white font-sans">
            {step === 1 && 'Create Campaign'}
            {step === 2 && 'Design Survey Questions'}
            {step === 3 && 'Configure Advanced Logic'}
            {step === 4 && 'Finalize & Review'}
          </h1>
          <p className="text-xs text-[#8E9196]">
            {step === 1 && 'Define the core parameters for your new data collection journey.'}
            {step === 2 && 'Assemble and frame questions mapped to your target audience.'}
            {step === 3 && 'Setup custom skips, path branching, and contextual exit nodes.'}
            {step === 4 && 'Cross check overall structures before publishing flow.'}
          </p>
        </div>

        {/* STEP 1 SETUP VIEW */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="bg-[#121417] rounded-[24px] border border-white/5 p-6 space-y-5 shadow-2xl">
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-mono font-bold text-[#8E9196] uppercase tracking-wider">
                  Campaign Name
                </label>
                <input
                  type="text"
                  value={campaignName}
                  onChange={(e) => setCampaignName(e.target.value)}
                  onClick={() => campaignName === 'e.g. Q3 Customer Satisfaction' && setCampaignName('')}
                  onBlur={() => !campaignName.trim() && setCampaignName('e.g. Q3 Customer Satisfaction')}
                  className="w-full px-4 py-2.5 bg-[#08090A]/40 rounded-xl border border-white/5 focus:ring-1 focus:ring-[#4F46E5] focus:border-[#4F46E5] outline-none text-xs text-white"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-mono font-bold text-[#8E9196] uppercase tracking-wider">
                  Target Audience
                </label>
                <select
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-[#08090A]/40 text-xs text-white outline-none focus:ring-1 focus:ring-[#4F46E5] cursor-pointer"
                >
                  <option className="bg-[#121417]">Premium Subscribers</option>
                  <option className="bg-[#121417]">Free Tier Users</option>
                  <option className="bg-[#121417]">Churned Customers (30 days)</option>
                  <option className="bg-[#121417]">New Onboarding (0-7 days)</option>
                </select>
              </div>
            </div>

            {/* Questions Flow Selector */}
            <div className="space-y-3">
              <div className="flex justify-between items-center bg-[#121417]/50 border border-white/5 p-3 rounded-2xl">
                <h2 className="font-semibold text-white text-xs uppercase tracking-wide font-mono">Survey Structure</h2>
                <span className="text-[8px] font-mono font-bold text-white bg-[#4F46E5] px-2 py-0.5 rounded-md uppercase tracking-wider shadow-[0_0_8px_rgba(79,70,229,0.3)]">
                  Logic Enabled
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => handleAddQuestionType('nps')}
                  className="flex flex-col items-center p-5 bg-[#121417] rounded-[24px] border border-white/5 hover:border-[#4F46E5]/30 transition-all group shrink-0 text-center cursor-pointer shadow-lg"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#4F46E5]/10 text-[#818CF8] flex items-center justify-center mb-3 group-hover:scale-105 transition-all">
                    <ListChecks className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold text-white font-mono">NPS</span>
                  <span className="text-[9px] text-[#8E9196] mt-1 font-mono">Net Promoter Score</span>
                </button>

                <button
                  onClick={() => handleAddQuestionType('csat')}
                  className="flex flex-col items-center p-5 bg-[#121417] rounded-[24px] border border-white/5 hover:border-emerald-500/30 transition-all group shrink-0 text-center cursor-pointer shadow-lg"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-all">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold text-white font-mono">CSAT</span>
                  <span className="text-[9px] text-[#8E9196] mt-1 font-mono">Satisfaction Score</span>
                </button>

                <button
                  onClick={() => handleAddQuestionType('multiple_choice')}
                  className="flex flex-col items-center p-5 bg-[#121417] rounded-[24px] border border-white/5 hover:border-amber-500/30 transition-all group shrink-0 text-center cursor-pointer shadow-lg"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-all">
                    <ListChecks className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold text-white font-mono">Choice</span>
                  <span className="text-[9px] text-[#8E9196] mt-1 font-mono">Fixed Options</span>
                </button>

                <button
                  onClick={() => handleAddQuestionType('custom')}
                  className="flex flex-col justify-center items-center p-5 bg-[#08090A] rounded-[24px] border border-dashed border-white/10 hover:border-[#4F46E5]/40 transition-all shrink-0 text-center cursor-pointer shadow-lg"
                >
                  <div className="w-10 h-10 rounded-full bg-white/5 text-white flex items-center justify-center mb-3">
                    <Plus className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-[#8E9196] font-mono">Custom</span>
                  <span className="text-[9px] text-[#8E9196]/45 mt-1 font-mono">Blank Slate</span>
                </button>
              </div>
            </div>

            {/* Question Flow/Added preview */}
            <div className="space-y-3">
              <h3 className="text-[10px] font-mono font-bold text-[#8E9196] uppercase tracking-wider px-1">
                Active Question Flow
              </h3>

              {addedQuestions.length === 0 ? (
                <div className="p-8 border border-dashed border-white/10 rounded-[24px] flex flex-col items-center justify-center text-center gap-2 bg-[#121417]/50 shadow-inner">
                  <HelpCircle className="w-8 h-8 text-[#8E9196]/45 animate-pulse" />
                  <div>
                    <h4 className="text-xs font-bold font-mono text-[#8E9196] uppercase tracking-wider">No nodes structured</h4>
                    <p className="text-[10px] text-[#8E9196]/60 max-w-xs mt-1 leading-normal">
                      Select a survey layout archetype above to seed the query nodes list dynamically.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {addedQuestions.map((q, i) => (
                    <div
                      key={q.id}
                      className="bg-[#121417] border border-white/5 rounded-2xl p-4 flex items-start justify-between shadow-lg"
                    >
                      <div className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-lg bg-[#4F46E5]/10 text-[#818CF8] font-mono font-bold text-xs flex items-center justify-center mt-0.5 border border-white/5">
                          {i + 1}
                        </span>
                        <div>
                          <span className="inline-block text-[8px] font-mono font-bold uppercase py-0.5 px-2 bg-white/5 rounded-md text-[#8E9196] select-none border border-white/5">
                            {q.type}
                          </span>
                          <h4 className="text-xs font-bold text-white mt-1.5">{q.title}</h4>
                          <p className="text-[10px] text-[#8E9196] mt-0.5">{q.subtitle}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveQuestion(q.id)}
                        className="text-[#8E9196] hover:text-rose-500 transition-colors p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* STEP 2 DESIGN PREVIEW */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="bg-[#121417] rounded-[24px] border border-white/5 p-6 space-y-4 shadow-2xl text-center">
              <h2 className="font-bold text-white text-base">Question Branching System</h2>
              <p className="text-xs text-[#8E9196]">
                You have structured <strong className="text-white">{addedQuestions.length}</strong> core query node(s). The system will route survey flows conditionally mapped to answers.
              </p>
              <div className="border border-white/5 rounded-2xl p-4 bg-[#08090A]/50 text-left space-y-3">
                {addedQuestions.map((q, i) => (
                  <div key={q.id} className="text-xs font-mono flex items-center gap-2">
                    <span className="text-[#818CF8] font-bold">Node {i+1}: </span>
                    <span className="text-[#8E9196] truncate">{q.title}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setStep(3)}
                className="text-[10px] uppercase font-mono tracking-wider px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-all cursor-pointer"
              >
                + Drag questions to reorder
              </button>
            </div>
          </div>
        )}

        {/* STEP 3 CONFIGURE LOGIC */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="bg-[#121417] rounded-[24px] border border-white/5 p-6 space-y-4 shadow-2xl text-center">
              <h2 className="font-bold text-white text-base">Define Skip Logic & Skews</h2>
              <p className="text-xs text-[#8E9196]">
                Target nodes optionally jump user straight to submission or custom tags matching negative feedback.
              </p>
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between text-xs font-mono p-3 bg-[#08090A]/50 border border-white/5 rounded-xl">
                  <span className="text-[#8E9196]">Score &lt; 3 Stars</span>
                  <span className="font-bold text-amber-400">Route Comments</span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono p-3 bg-[#08090A]/50 border border-white/5 rounded-xl">
                  <span className="text-[#8E9196]">Is Yes - Resolved</span>
                  <span className="font-bold text-[#818CF8]">Jump Closing Node</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4 CONFIGURE AND REVIEW */}
        {step === 4 && (
          <div className="space-y-4">
            <div className="bg-[#121417] rounded-[24px] border border-white/5 p-6 space-y-4 shadow-2xl">
              <h2 className="font-bold text-white text-sm border-b border-white/5 pb-3 text-center uppercase tracking-widest font-mono">Campaign Parameters</h2>
              
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-[#8E9196] block font-mono text-[9px] uppercase tracking-wider">NAME</span>
                  <span className="font-bold text-white block mt-1">{campaignName}</span>
                </div>
                <div>
                  <span className="text-[#8E9196] block font-mono text-[9px] uppercase tracking-wider">SEGMENT</span>
                  <span className="font-bold text-white block mt-1">{targetAudience}</span>
                </div>
                <div>
                  <span className="text-[#8E9196] block font-mono text-[9px] uppercase tracking-wider">BRANCH CORES</span>
                  <span className="font-bold text-white block mt-1">{addedQuestions.length} nodes added</span>
                </div>
                <div>
                  <span className="text-[#8E9196] block font-mono text-[9px] uppercase tracking-wider">CHANNEL</span>
                  <span className="font-bold text-white block mt-1">In-App Overlay Widget</span>
                </div>
              </div>

              <div className="bg-[#4F46E5]/10 border border-[#4F46E5]/20 p-4 rounded-xl text-center mt-4">
                <span className="text-xs text-[#818CF8] font-mono font-medium block">
                  Campaign launches as DRAFT. Customize styles immediately on the next panel!
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Persistent Sticky Bottom Action Controls */}
      <div className="fixed bottom-0 left-0 right-0 h-18 bg-[#121417] border-t border-white/5 px-6 py-3 flex justify-between gap-4 z-40 max-w-xl mx-auto shadow-2xl rounded-t-3xl">
        <button
          onClick={onCancel}
          className="flex-1 py-2.5 bg-[#08090A]/60 hover:bg-[#08090A] border border-white/5 hover:border-white/10 active:scale-95 transition-all text-[10px] font-mono uppercase tracking-wider text-[#8E9196] rounded-xl cursor-pointer"
        >
          Cancel
        </button>

        <button
          onClick={handleProceed}
          className="flex-[2] py-2.5 bg-[#4F46E5] hover:bg-[#4F46E5]/90 text-white active:scale-95 transition-all text-[10px] font-mono font-bold uppercase tracking-widest rounded-xl flex items-center justify-center gap-1.5 shadow-[0_0_12px_rgba(79,70,229,0.3)] cursor-pointer"
        >
          {step === 4 ? (
            <>
              <Save className="w-4 h-4" />
              Launch Setup
            </>
          ) : (
            <>
              Next Step
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
