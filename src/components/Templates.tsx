import React, { useState } from 'react';
import { Search, Star, Clock, Sparkles, Filter, ChevronRight, Check, Plus } from 'lucide-react';
import { SURVEY_TEMPLATES } from '../data';
import { SurveyTemplate } from '../types';

interface TemplatesProps {
  onSelectTemplate: (template: SurveyTemplate) => void;
}

type FilterCategory = 'All Templates' | 'Customer Support' | 'Post-Purchase' | 'Product Feedback';

export default function Templates({ onSelectTemplate }: TemplatesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All Templates');

  // Filter templates based on category + search matches
  const filteredTemplates = SURVEY_TEMPLATES.filter((tpl) => {
    const matchesSearch =
      tpl.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tpl.description.toLowerCase().includes(searchTerm.toLowerCase());

    if (selectedCategory === 'All Templates') {
      return matchesSearch;
    }
    
    return tpl.category === selectedCategory && matchesSearch;
  });

  return (
    <div className="flex-1 bg-[#08090A] text-[#F0F0F0] p-6 md:p-8 overflow-y-auto pb-24 md:pb-8 font-sans">
      
      {/* Title Header */}
      <div className="mb-8 space-y-1">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-[#4F46E5] shadow-[0_0_8px_#4F46E5]"></div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#818CF8] font-mono font-bold">Standard Layouts</span>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-white">Templates Library</h1>
        <p className="text-xs text-[#8E9196] max-w-xl">
          Pick a battle-tested survey layout optimized for extreme response rates to start immediately.
        </p>
      </div>

      {/* Structured Search Section & Filter pills */}
      <section className="mb-8 bg-[#121417] border border-white/5 p-5 rounded-[24px] shadow-2xl">
        <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
          
          {/* Functional search block */}
          <div className="relative flex-grow max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8E9196] w-4 h-4" />
            <input
              type="text"
              placeholder="Search templates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-[#08090A]/50 hover:bg-[#08090A] focus:bg-[#08090A] rounded-xl border border-white/5 focus:ring-1 focus:ring-[#4F46E5] focus:border-[#4F46E5] outline-none transition-all text-xs text-white placeholder-slate-500 font-medium"
            />
          </div>

          {/* Filtering pills */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 lg:pb-0 select-none">
            {(['All Templates', 'Customer Support', 'Post-Purchase', 'Product Feedback'] as FilterCategory[]).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-[10px] font-mono uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#4F46E5] text-white shadow-[0_0_10px_rgba(79,70,229,0.3)]'
                    : 'bg-[#1C1E24]/50 border border-white/5 text-[#8E9196] hover:bg-[#1C1E24] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* Recommended for CSAT Category Section */}
      <div className="space-y-10">
        
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-semibold tracking-tight text-white uppercase tracking-widest font-mono flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#818CF8]" />
              Automated Catalog Match
            </h2>
            <span className="text-[10px] font-mono text-[#8E9196]">
              {filteredTemplates.length} matches discovered
            </span>
          </div>

          {filteredTemplates.length === 0 ? (
            <div className="p-12 border border-dashed border-white/10 rounded-[24px] bg-[#121417] flex flex-col items-center justify-center text-center gap-2">
              <span className="text-sm font-semibold text-slate-300">No matching templates found</span>
              <p className="text-xs text-[#8E9196]">Try refining your keyword search terms.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {filteredTemplates.map((tpl) => {
                const getBadgeStyle = (b?: string) => {
                  if (b === 'Popular') return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
                  if (b === 'Detailed') return 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20';
                  return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
                };

                return (
                  <div
                    key={tpl.id}
                    className="group bg-[#121417] border border-white/5 rounded-[24px] overflow-hidden hover:border-[#4F46E5]/30 transition-all flex flex-col h-full shadow-2xl relative"
                  >
                    
                    {/* Simulated visual thumbnail image */}
                    <div className="h-44 bg-[#08090A] relative overflow-hidden shrink-0 border-b border-white/5">
                      <img
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                        src={tpl.image}
                        alt={`${tpl.title} template preview`}
                      />
                      {tpl.badge && (
                        <div className={`absolute top-3 left-3 px-2 py-0.5 rounded-md font-bold font-mono text-[8px] uppercase tracking-wider ${getBadgeStyle(tpl.badge)}`}>
                          {tpl.badge}
                        </div>
                      )}
                    </div>

                    <div className="p-5 flex flex-col flex-grow">
                      <div className="flex justify-between items-start mb-2 gap-2">
                        <h3 className="font-bold text-white text-sm leading-tight group-hover:text-[#818CF8] transition-colors">
                          {tpl.title}
                        </h3>
                        <div className="flex items-center gap-0.5 text-amber-400 shrink-0 select-none">
                          <Star className="w-3.5 h-3.5 fill-amber-400/20" />
                          <span className="text-xs font-mono font-bold text-[#8E9196]">{tpl.rating}</span>
                        </div>
                      </div>

                      <p className="text-xs text-[#8E9196] mb-5 leading-relaxed flex-grow">
                        {tpl.description}
                      </p>

                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                        <div className="flex items-center gap-1 text-[#8E9196] select-none font-mono text-[10px]">
                          <Clock className="w-3.5 h-3.5 text-[#818CF8]" />
                          <span>{tpl.duration}</span>
                        </div>

                        <button
                          onClick={() => onSelectTemplate(tpl)}
                          className="bg-[#4F46E5] hover:bg-[#4F46E5]/90 text-white px-4 py-2 rounded-xl font-bold text-xs transition-all active:scale-95 cursor-pointer shadow-[0_0_10px_rgba(79,70,229,0.3)]"
                        >
                          Use Template
                        </button>
                      </div>
                    </div>

                  </div>
                );
              })}

              {/* Blank Builder Quick Access Custom Card styled with Bento-Dashed glow */}
              <div
                onClick={() => onSelectTemplate({
                  id: 'custom-blank',
                  title: 'Custom Survey',
                  subtitle: '',
                  category: 'General',
                  description: 'Start with blank slate.',
                  rating: 5,
                  duration: '0 min',
                  image: '',
                  surveyTitle: 'How are we doing?',
                  surveySubtitle: 'Let us know how your system onboarding felt.',
                  ratingType: 'stars',
                  feedbackTags: ['Fast Delivery', 'Polished UI'],
                  allowComments: true,
                  submitButtonText: 'Submit Feedback'
                })}
                className="group border border-dashed border-white/10 hover:border-[#4F46E5]/40 bg-[#121417]/50 hover:bg-[#121417]/90 rounded-[24px] flex flex-col items-center justify-center p-6 hover:shadow-2xl transition-all cursor-pointer min-h-[300px] text-center"
              >
                <div className="w-12 h-12 rounded-full bg-[#1C1E24] text-[#818CF8] group-hover:bg-[#4F46E5]/10 group-hover:scale-110 flex items-center justify-center mb-3 transition-all border border-white/5">
                  <Plus className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-white text-sm group-hover:text-[#818CF8] transition-colors">
                  Create Custom Survey
                </h3>
                <p className="text-xs text-[#8E9196] max-w-xs mt-1 leading-relaxed">
                  Start with a completely blank canvas for unrestricted logic and customization control.
                </p>
              </div>

            </div>
          )}

        </section>

      </div>
    </div>
  );
}

