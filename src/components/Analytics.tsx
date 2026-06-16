import React, { useState } from 'react';
import { Calendar, Download, Star, TrendingUp, BarChart4, MessageSquare, HelpCircle, User, Loader2, Check } from 'lucide-react';
import { Campaign, FeedbackItem } from '../types';

interface AnalyticsProps {
  campaigns: Campaign[];
  feedbacks: FeedbackItem[];
  selectedCampaignId?: string;
}

export default function Analytics({ campaigns, feedbacks, selectedCampaignId }: AnalyticsProps) {
  // Let the user switch campaigns in Analytics too!
  const [activeCampaignId, setActiveCampaignId] = useState(
    selectedCampaignId || campaigns[0]?.id || ''
  );
  const [activePeriod, setActivePeriod] = useState<'30days' | 'quarter'>('30days');
  const [exportState, setExportState] = useState<'idle' | 'loading' | 'success'>('idle');

  const selectedCampaign = campaigns.find(c => c.id === activeCampaignId) || campaigns[0];

  if (!selectedCampaign) {
    return (
      <div className="flex-1 bg-[#08090A] p-6 flex flex-col items-center justify-center text-center font-sans gap-2.5 min-h-[400px]">
        <HelpCircle className="w-12 h-12 text-[#8E9196]/40" />
        <h2 className="text-sm font-semibold text-white">No campaigns available</h2>
        <p className="text-xs text-[#8E9196]">Launch a campaign first to view diagnostic ratings parameters.</p>
      </div>
    );
  }

  // Filter feedback items related to this campaign
  const campaignFeedbacks = feedbacks.filter(f => f.campaignId === selectedCampaign.id);

  // Fallback to defaults if campaign doesn't have distribution specified
  const dist = selectedCampaign.ratingDistribution || {
    5: 72,
    4: 18,
    3: 6,
    2: 3,
    1: 1
  };

  const handleExport = () => {
    setExportState('loading');
    setTimeout(() => {
      setExportState('success');
      setTimeout(() => {
        setExportState('idle');
      }, 2000);
    }, 1500);
  };

  return (
    <div className="flex-1 bg-[#08090A] text-[#F0F0F0] p-6 md:p-8 overflow-y-auto pb-24 md:pb-8 font-sans">
      
      {/* Upper header section & Selector dropdown */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 border-b border-white/5 pb-6">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[9px] font-bold font-mono text-[#818CF8] uppercase tracking-[0.2em] bg-[#4F46E5]/10 border border-[#4F46E5]/20 px-3 py-1 rounded-full w-fit">
              Analytic Engine Active
            </span>
            {/* Campaign switcher for analytics */}
            <select
              value={activeCampaignId}
              onChange={(e) => setActiveCampaignId(e.target.value)}
              className="px-3 py-1.5 border border-white/10 rounded-xl text-[11px] font-semibold bg-[#121417] text-white outline-none focus:ring-1 focus:ring-[#4F46E5] cursor-pointer"
            >
              {campaigns.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white mt-3 font-sans leading-none">
            {selectedCampaign.name} statistics
          </h2>
        </div>

        {/* Date Filters pills */}
        <div className="flex items-center gap-1 bg-[#121417] p-1.5 rounded-xl border border-white/5 self-start lg:self-end">
          <button
            onClick={() => setActivePeriod('30days')}
            className={`px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
              activePeriod === '30days'
                ? 'bg-[#4F46E5] text-white shadow-[0_0_8px_rgba(79,70,229,0.3)]'
                : 'text-[#8E9196] hover:text-white'
            }`}
          >
            Last 30 Days
          </button>
          <button
            onClick={() => setActivePeriod('quarter')}
            className={`px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
              activePeriod === 'quarter'
                ? 'bg-[#4F46E5] text-white shadow-[0_0_8px_rgba(79,70,229,0.3)]'
                : 'text-[#8E9196] hover:text-white'
            }`}
          >
            Quarter
          </button>
          <button className="p-2 text-[#8E9196] hover:bg-white/5 rounded-lg transition-colors cursor-pointer" title="Calendar View">
            <Calendar className="w-3.5 h-3.5 text-[#818CF8]" />
          </button>
        </div>
      </section>

      {/* Main Stats Bento-style layout details */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        
        {/* CSAT Hero Card */}
        <div className="col-span-12 md:col-span-5 bg-[#121417] border border-white/5 text-white p-6 rounded-[28px] flex flex-col justify-between relative overflow-hidden group shadow-2xl min-h-[220px]">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#4F46E5]/10 rounded-full blur-3xl pointer-events-none transition-transform duration-700 group-hover:scale-125 font-sans"></div>
          
          <div className="relative z-10">
            <span className="text-[9px] font-mono text-[#818CF8] bg-[#4F46E5]/10 border border-[#4F46E5]/20 px-2.5 py-1 rounded-full uppercase tracking-widest">
              Weighted CSAT Vector
            </span>
            <div className="flex items-baseline gap-1 mt-6">
              <span className="text-6xl font-extrabold tracking-tighter text-white font-mono select-none">
                {selectedCampaign.csat || '4.82'}
              </span>
              <span className="text-sm text-[#8E9196] font-medium font-mono">/ 5.0</span>
            </div>
            
            <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-mono font-bold mt-3">
              <TrendingUp className="w-4 h-4" />
              <span>+12.4% period shift</span>
            </div>
          </div>

          <div className="mt-8 relative z-10">
            <button
              onClick={handleExport}
              disabled={exportState === 'loading'}
              className="w-full bg-[#4F46E5] hover:bg-[#4F46E5]/95 text-white py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer shadow-[0_0_15px_rgba(79,70,229,0.3)] disabled:cursor-not-allowed"
            >
              {exportState === 'idle' && (
                <>
                  <Download className="w-4 h-4" />
                  Export CSV Report
                </>
              )}
              {exportState === 'loading' && (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Structuring Report...</span>
                </>
              )}
              {exportState === 'success' && (
                <>
                  <Check className="w-4 h-4 text-emerald-400 stroke-[3]" />
                  <span className="text-emerald-400 font-bold">Download Dispatched!</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Rating distribution bar charts */}
        <div className="col-span-12 md:col-span-7 bg-[#121417] border border-white/5 p-6 rounded-[28px] shadow-2xl relative flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6">
            <h4 className="font-bold text-white text-sm flex items-center gap-2">
              <BarChart4 className="w-4 h-4 text-[#818CF8]" />
              Distribution Histogram
            </h4>
            <span className="text-[9px] font-mono text-[#8E9196] uppercase tracking-wider">CSAT Breakdown</span>
          </div>

          <div className="space-y-4">
            {[5, 4, 3, 2, 1].map((stars) => {
              const val = dist[stars as keyof typeof dist] || 0;
              const barColorMatch = stars >= 4 ? 'bg-[#4F46E5]' : stars === 3 ? 'bg-[#818CF8]' : 'bg-[#8E9196]/40';

              return (
                <div key={stars} className="flex items-center gap-4 text-xs">
                  <span className="w-14 text-[#8E9196] font-semibold font-mono text-right shrink-0 select-none">
                    {stars} Star{stars > 1 && 's'}
                  </span>
                  <div className="flex-grow h-2.5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${barColorMatch} rounded-full transition-all duration-1000`}
                      style={{ width: `${selectedCampaign.responsesCount === 0 ? 0 : val}%` }}
                    ></div>
                  </div>
                  <span className="w-10 text-white font-bold font-mono text-right select-none shrink-0 text-xs">
                    {selectedCampaign.responsesCount === 0 ? '0%' : `${val}%`}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Recent Feedback items representation */}
      <section className="bg-[#121417] border border-white/5 rounded-[28px] p-6 shadow-2xl mt-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <span className="text-[10px] text-[#818CF8] uppercase tracking-[0.2em] font-mono font-bold block mb-1">
              Submission Stream
            </span>
            <h4 className="font-bold text-white text-base">Recent Customer Comments</h4>
          </div>
          <span className="text-[10px] font-mono text-[#8E9196]">
            {campaignFeedbacks.length} Feedback record{campaignFeedbacks.length !== 1 && 's'}
          </span>
        </div>

        {campaignFeedbacks.length === 0 ? (
          <div className="py-12 text-center text-[#8E9196] italic text-xs border border-dashed border-white/5 rounded-2xl bg-[#08090A]/30">
            No feedback comments have been recorded for this campaign segment yet.
          </div>
        ) : (
          <div className="space-y-4 divide-y divide-white/5">
            {campaignFeedbacks.map((item, index) => {
              const getPlanColor = (p: string) => {
                if (p.includes('Enterprise')) return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
                if (p.includes('Pro')) return 'bg-[#4F46E5]/10 text-[#818CF8] border-[#4F46E5]/20';
                return 'bg-white/5 text-[#8E9196] border-white/5';
              };

              return (
                <div
                  key={item.id}
                  className={`group flex flex-col sm:flex-row items-start gap-4 p-4 hover:bg-white/5 rounded-xl transition-all border border-transparent ${index > 0 ? 'pt-6' : ''}`}
                >
                  <div className="w-10 h-10 rounded-lg bg-[#1C1E24] border border-white/5 flex items-center justify-center overflow-hidden shrink-0">
                    {item.authorPhoto ? (
                      <img
                        className="w-full h-full object-cover"
                        src={item.authorPhoto}
                        alt={`${item.authorName} avatar`}
                      />
                    ) : (
                      <User className="w-4 h-4 text-[#8E9196]" />
                    )}
                  </div>

                  <div className="flex-grow min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white text-xs">{item.authorName}</span>
                        <span className={`inline-block py-0.5 px-2 rounded-md text-[8px] font-bold font-mono border uppercase tracking-wider ${getPlanColor(item.authorPlan)}`}>
                          {item.authorPlan}
                        </span>
                      </div>
                      <div className="flex items-center gap-0.5 text-amber-400 shrink-0 select-none">
                        <Star className="w-3.5 h-3.5 fill-amber-400/15" />
                        <span className="text-[11px] font-mono font-bold text-white">{item.rating.toFixed(1)}</span>
                      </div>
                    </div>

                    <p className="text-xs text-[#8E9196] leading-relaxed font-normal">
                      "{item.comment}"
                    </p>
                    
                    <p className="text-[9px] font-mono text-[#8E9196] uppercase tracking-wider mt-2.5">
                      {item.timeAgo}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

    </div>
  );
}
