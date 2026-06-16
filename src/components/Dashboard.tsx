import React from 'react';
import { Sparkles, Users, Rocket, TrendingUp, Plus, ChevronRight, CheckCircle2, FileText, Play, History, Calendar, LayoutDashboard } from 'lucide-react';
import { Campaign } from '../types';

interface DashboardProps {
  campaigns: Campaign[];
  onSelectCampaign: (campaignId: string, action: 'edit' | 'view_analytics') => void;
  onCreateNew: () => void;
  onViewAll: () => void;
}

export default function Dashboard({ campaigns, onSelectCampaign, onCreateNew, onViewAll }: DashboardProps) {
  // Compute metrics dynamically from the live state!
  const totalResponses = campaigns.reduce((acc, c) => acc + c.responsesCount, 0);
  const liveCampaignsCount = campaigns.filter(c => c.status === 'live').length;
  
  // Format numbers nicely, e.g. 12842 to 12.8k
  const formatResponses = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
  };

  return (
    <div className="flex-1 bg-[#08090A] text-[#F0F0F0] p-6 md:p-8 overflow-y-auto pb-24 md:pb-8 font-sans">
      
      {/* Top Welcome Header Styled after the Bento Design pattern */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[#4F46E5] shadow-[0_0_8px_#4F46E5] animate-pulse"></div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#818CF8] font-mono font-bold">Workspace.Active</span>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-white">Studio Overview</h1>
          <p className="text-xs text-[#8E9196]">
            Welcome back, Alex. Here's how your survey campaigns are performing today.
          </p>
        </div>

        <div className="flex items-center gap-6 bg-[#121417] border border-white/5 p-3 rounded-2xl">
          <div className="text-right">
            <p className="text-[9px] text-[#8E9196] uppercase tracking-widest">Responses Pulse</p>
            <p className="text-lg font-mono font-bold text-[#818CF8] leading-none mt-1">
              {formatResponses(totalResponses)}
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#4F46E5]/10 border border-[#4F46E5]/20 flex items-center justify-center">
            <Users className="w-4 h-4 text-[#818CF8]" />
          </div>
        </div>
      </header>

      {/* Main Metric Cards Grid (Sleek Bento-Spanning Grid Cards) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        
        {/* Bento Cell 1: CSAT score with radial glowing circle background */}
        <div className="group bg-[#121417] border border-white/5 rounded-[24px] p-6 flex flex-col justify-between relative overflow-hidden shadow-2xl min-h-[160px] transition-all hover:border-white/10">
          <div className="absolute top-0 right-0 w-44 h-44 bg-[#4F46E5]/5 blur-[60px] -mr-16 -mt-16 pointer-events-none transition-transform group-hover:scale-125"></div>
          
          <div>
            <span className="text-[9px] bg-[#4F46E5]/10 text-[#818CF8] px-2.5 py-1 rounded-full border border-[#4F46E5]/20 uppercase tracking-widest font-mono">
              Overall CSAT Metric
            </span>
            <div className="flex items-baseline gap-1 mt-4">
              <span className="text-5xl font-bold tracking-tighter text-white font-mono">4.8</span>
              <span className="text-sm text-[#8E9196] font-medium">/ 5.0</span>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-1.5 text-emerald-400 text-xs font-mono font-bold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+2.4% from last period</span>
          </div>
        </div>

        {/* Bento Cell 2: Total dynamic Responses counters */}
        <div className="group bg-[#121417] border border-white/5 rounded-[24px] p-6 flex flex-col justify-between relative overflow-hidden shadow-2xl min-h-[160px] transition-all hover:border-white/10">
          <div>
            <span className="text-[9px] bg-white/5 text-[#8E9196] px-2.5 py-1 rounded-full border border-white/5 uppercase tracking-widest font-mono">
              Volume Streamed
            </span>
            <div className="font-bold text-5xl text-white tracking-tighter font-mono mt-4">
              {formatResponses(totalResponses)}
            </div>
          </div>

          <div className="mt-4">
            <div className="w-full bg-white/5 h-[3px] rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#4F46E5] to-[#818CF8] w-[82%]"></div>
            </div>
            <p className="text-[9px] text-[#8E9196] font-mono mt-1.5 uppercase tracking-wider">
              System Load limit: 8.2k submissions
            </p>
          </div>
        </div>

        {/* Bento Cell 3: Live Campaigns Active Indicator */}
        <div className="group bg-[#121417] border border-white/5 rounded-[24px] p-6 flex flex-col justify-between relative overflow-hidden shadow-2xl min-h-[160px] transition-all hover:border-white/10">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-full border border-emerald-500/20 uppercase tracking-widest font-mono">
                System Broadcast
              </span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </div>
            <div className="font-bold text-5xl text-white tracking-tighter font-mono mt-4">
              {liveCampaignsCount}
            </div>
          </div>

          <div className="flex items-center gap-1.5 mt-4 text-[10px] text-[#8E9196] font-medium">
            <div className="flex -space-x-1.5">
              <span className="w-5 h-5 rounded-full bg-emerald-500 border border-[#121417] text-[8px] text-white font-extrabold flex items-center justify-center">L1</span>
              <span className="w-5 h-5 rounded-full bg-indigo-500 border border-[#121417] text-[8px] text-white font-extrabold flex items-center justify-center">L2</span>
            </div>
            <span>{campaigns.filter(c => c.status === 'draft').length} draft(s) awaiting launch</span>
          </div>
        </div>

      </section>

      {/* Main Campaign management lists - Integrated into sleek full span Bento block */}
      <section className="bg-[#121417] border border-white/5 rounded-[28px] p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#818CF8]/5 blur-[90px] -mr-40 -mt-40 pointer-events-none"></div>

        <div className="flex justify-between items-center mb-6 z-10 relative">
          <div>
            <span className="text-[10px] text-[#818CF8] uppercase tracking-[0.2em] font-mono font-bold block mb-1">
              Active Pipelines
            </span>
            <h2 className="text-xl font-bold text-white tracking-tight">Recent Survey Campaigns</h2>
          </div>
          <button
            onClick={onViewAll}
            className="text-[11px] font-mono tracking-wider uppercase text-[#818CF8] hover:text-[#4F46E5] bg-[#4F46E5]/10 border border-[#4F46E5]/20 px-3 py-1.5 rounded-xl transition-all cursor-pointer"
          >
            Refresh List
          </button>
        </div>

        <div className="space-y-4 z-10 relative">
          {campaigns.map((c) => {
            const isLive = c.status === 'live';
            const isCompleted = c.status === 'completed';
            const isDraft = c.status === 'draft';

            return (
              <div
                key={c.id}
                onClick={() => onSelectCampaign(c.id, isDraft ? 'edit' : 'view_analytics')}
                className="group border border-white/5 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-5 bg-[#08090A]/30 hover:border-[#4F46E5]/30 hover:bg-[#121417]/90 hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  {/* Neon Color bar styled indicator accent */}
                  <div
                    className={`w-1 h-10 rounded-full shrink-0 shadow-lg ${
                      isLive
                        ? 'bg-emerald-500 shadow-emerald-500/20'
                        : isCompleted
                        ? 'bg-amber-500 shadow-amber-500/20'
                        : 'bg-[#4F46E5] shadow-[#4F46E5]/20'
                    }`}
                  ></div>

                  <div>
                    <h3 className="font-bold text-[#F0F0F0] text-sm group-hover:text-[#818CF8] transition-colors leading-tight">
                      {c.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                      {isLive && (
                        <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] font-bold font-mono px-2 py-0.5 rounded-md uppercase tracking-wider">
                          Live
                        </span>
                      )}
                      {isDraft && (
                        <span className="bg-[#4F46E5]/10 text-[#818CF8] border border-[#4F46E5]/20 text-[9px] font-bold font-mono px-2 py-0.5 rounded-md uppercase tracking-wider">
                          Draft
                        </span>
                      )}
                      {isCompleted && (
                        <span className="bg-white/5 text-[#8E9196] border border-white/5 text-[9px] font-bold font-mono px-2 py-0.5 rounded-md uppercase tracking-wider">
                          Completed
                        </span>
                      )}
                      <span className="text-[11px] text-[#8E9196]">
                        {c.targetAudience} • <span className="font-mono text-[10px]">{c.modifiedAt}</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-5 border-t border-white/5 sm:border-t-0 pt-4 sm:pt-0">
                  <div className="text-right shrink-0">
                    <span className="block text-sm font-bold font-mono text-white">
                      {c.responsesCount.toLocaleString()}
                    </span>
                    <span className="text-[9px] text-[#8E9196] uppercase tracking-wider block mt-0.5">
                      Submissions
                    </span>
                  </div>

                  {/* Sparkline graphics for live metrics */}
                  <div className="w-24 h-8 hidden sm:block opacity-65">
                    {isLive && (
                      <svg className="w-full h-full" viewBox="0 0 100 40">
                        <path
                          d="M0,35 Q10,10 20,25 T40,15 T60,30 T80,5 T100,20"
                          fill="none"
                          stroke="#10b981"
                          strokeWidth="2.5"
                          className="sparkline-path"
                        ></path>
                      </svg>
                    )}
                    {isCompleted && (
                      <svg className="w-full h-full" viewBox="0 0 100 40">
                        <path
                          d="M0,20 Q15,40 30,20 T60,10 T80,30 T100,5"
                          fill="none"
                          stroke="#f59e0b"
                          strokeWidth="2"
                        ></path>
                      </svg>
                    )}
                    {isDraft && (
                      <svg className="w-full h-full opacity-20" viewBox="0 0 100 40">
                        <path d="M0,20 L100,20" fill="none" stroke="#8E9196" strokeWidth="1.5" strokeDasharray="4"></path>
                      </svg>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="text-right shrink-0">
                      <span className={`block text-xs font-mono font-bold ${isDraft ? 'text-[#8E9196]/40' : 'text-white'}`}>
                        {c.csat ? `${c.csat} CSAT` : '--'}
                      </span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#8E9196] group-hover:text-white transition-colors" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* AI Assistant & Server Metrics - Twin Bento Cards Side-by-Side */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        
        {/* Left Bento: Co-pilot generator widget */}
        <div className="bg-[#121417] border border-white/5 rounded-[24px] p-6 relative overflow-hidden flex flex-col justify-between shadow-2xl group">
          <div className="absolute -right-12 -bottom-12 w-44 h-44 bg-[#4F46E5]/10 rounded-full blur-3xl transition-transform duration-700 group-hover:scale-125"></div>
          
          <div>
            <span className="text-[9px] font-bold font-mono text-[#818CF8] uppercase tracking-[0.2em] bg-[#4F46E5]/10 border border-[#4F46E5]/20 px-3 py-1 rounded-full w-fit">
              Co-Pilot Assistant
            </span>
            <h3 className="text-lg font-bold text-white mt-4 font-sans leading-none tracking-tight">
              Build Surveys with Gemini
            </h3>
            <p className="text-xs text-[#8E9196] mt-2.5 max-w-sm leading-relaxed">
              Our automated survey designer structures conversational logic triggers and styling parameters instantly from single prompts.
            </p>
          </div>
          <button
            onClick={onCreateNew}
            className="mt-6 px-4 py-2 bg-[#4F46E5] hover:bg-[#4F46E5]/90 text-white font-bold text-xs rounded-xl shadow-[0_0_12px_rgba(79,70,229,0.4)] w-fit flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-white/90" />
            Launch Wizard
          </button>
        </div>

        {/* Right Bento: Professional telemetry metrics */}
        <div className="bg-[#121417] border border-white/5 rounded-[24px] p-6 shadow-2xl flex flex-col justify-between">
          <div>
            <span className="text-[10px] opacity-40 uppercase tracking-widest font-mono text-[#8E9196]">
              Operational Metrics
            </span>
            <h3 className="text-base font-bold text-white mt-1">System Load Analysis</h3>
            
            <div className="space-y-4 mt-6">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#8E9196] mb-1.5">
                  <span>API Response Rate</span>
                  <span className="font-bold text-[#818CF8]">99.9% stable</span>
                </div>
                <div className="w-full bg-white/5 h-[3px] rounded-full overflow-hidden">
                  <div className="bg-[#4F46E5] h-full w-[99.9%] rounded-full shadow-[0_0_8px_#4F46E5]"></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#8E9196] mb-1.5">
                  <span>Quota Monthly Limit</span>
                  <span className="font-bold text-white">42% (Pro tier)</span>
                </div>
                <div className="w-full bg-white/5 h-[3px] rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-[#4F46E5] to-[#818CF8] h-full w-[42%] rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* Floating Action Button for Workspace */}
      <button
        onClick={onCreateNew}
        className="fixed bottom-24 right-6 w-14 h-14 bg-[#4F46E5] hover:bg-[#4F46E5]/90 text-white rounded-2xl shadow-xl hover:shadow-[#4F46E5]/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-30 cursor-pointer"
        title="Create new campaign"
      >
        <Plus className="w-6 h-6 text-white" />
      </button>
    </div>
  );
}
