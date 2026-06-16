import React, { useState } from 'react';
import { Sparkles, Save, Trash2, Plus, Smile, Star, Phone } from 'lucide-react';
import { Campaign, CampaignStyling } from '../types';

interface BuilderProps {
  campaign: Campaign;
  onSave: (updatedCampaign: Campaign) => void;
  onCancel: () => void;
}

export default function Builder({ campaign, onSave, onCancel }: BuilderProps) {
  const [activeTab, setActiveTab] = useState<'content' | 'styling'>('content');
  
  // Local state copy of campaign to edit smoothly
  const [editedCampaign, setEditedCampaign] = useState<Campaign>({ ...campaign });
  
  // Rating selection mock to show feedback on smartphone selection
  const [mockSelectedRating, setMockSelectedRating] = useState<number>(3);
  
  const handleUpdateStyling = (key: keyof CampaignStyling, value: string | number) => {
    setEditedCampaign(prev => ({
      ...prev,
      styling: {
        ...prev.styling,
        [key]: value
      }
    }));
  };

  const handleUpdateField = (key: keyof Campaign, value: any) => {
    setEditedCampaign(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleDeleteTag = (idx: number) => {
    const updated = editedCampaign.feedbackTags.filter((_, i) => i !== idx);
    handleUpdateField('feedbackTags', updated);
  };

  const handleAddTag = () => {
    const tagName = prompt('Enter a new feedback tag name:');
    if (tagName && tagName.trim()) {
      const updated = [...editedCampaign.feedbackTags, tagName.trim()];
      handleUpdateField('feedbackTags', updated);
    }
  };

  const notifySave = () => {
    onSave(editedCampaign);
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row overflow-hidden h-[calc(100vh-64px)] font-sans bg-[#08090A] text-[#F0F0F0]">
      
      {/* LEFT BAR ACTION SYSTEM NAVIGATION DRAWER (Desktop Only) */}
      <aside className="hidden lg:flex flex-col w-64 bg-[#121417] border-r border-white/5 p-6 space-y-6 shrink-0 justify-between">
        <div className="space-y-6">
          <div className="space-y-1">
            <p className="text-[9px] font-bold font-mono text-[#8E9196] uppercase tracking-[0.2em] mb-3">
              Campaign Lifecycle
            </p>
            <button className="w-full flex items-center justify-between text-left gap-3 px-3 py-2.5 rounded-xl bg-[#4F46E5] text-white font-bold transition-all text-xs shadow-[0_0_12px_rgba(79,70,229,0.3)]">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
                Drafting Module
              </span>
            </button>
            <button className="w-full flex items-center text-left gap-3 px-3 py-2.5 rounded-xl text-[#8E9196] hover:bg-white/5 hover:text-white transition-all text-xs font-medium">
              <span>Rule Branching</span>
            </button>
            <button className="w-full flex items-center text-left gap-3 px-3 py-2.5 rounded-xl text-[#8E9196] hover:bg-white/5 hover:text-white transition-all text-xs font-medium" onClick={notifySave}>
              <span>Publish Pipelines</span>
            </button>
          </div>

          <div className="space-y-1">
            <p className="text-[9px] font-bold font-mono text-[#8E9196] uppercase tracking-[0.2em] mb-3">
              Distribution
            </p>
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[#8E9196] hover:bg-white/5 hover:text-white transition-all text-xs font-medium">
              <span>SDK Integrations</span>
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[#8E9196] hover:bg-white/5 hover:text-white transition-all text-xs font-medium">
              <span>Custom Triggers</span>
            </button>
          </div>
        </div>

        {/* Subscription Plan details */}
        <div className="pt-6 border-t border-white/5">
          <div className="p-4 bg-[#1C1E24]/40 border border-white/5 rounded-2xl">
            <span className="text-[9px] font-mono text-[#818CF8] uppercase tracking-[0.1em] block mb-1">
              Active Quota
            </span>
            <p className="text-xs font-bold text-white">Pro Plan Active</p>
            <div className="w-full bg-white/5 h-1 mt-2.5 rounded-full overflow-hidden">
              <div className="bg-[#4F46E5] w-3/4 h-full rounded-full shadow-[0_0_8px_#4F46E5]"></div>
            </div>
            <p className="text-[9px] text-[#8E9196] font-mono mt-1.5 uppercase">
              7.5k / 10k responses
            </p>
          </div>
        </div>
      </aside>

      {/* MID CONTROLS PANEL (Tabs matching the exact look) */}
      <section className="w-full md:w-[400px] bg-[#121417] border-r border-[#121417] flex flex-col shrink-0">
        
        {/* Dynamic Controls Tab Selector */}
        <div className="flex border-b border-white/5 bg-[#08090A]/30 p-1.5 gap-1 shrink-0">
          <button
            onClick={() => setActiveTab('content')}
            className={`flex-1 py-2 rounded-xl font-bold text-xs transition-all tracking-wider uppercase ${
              activeTab === 'content'
                ? 'bg-[#4F46E5] text-white shadow-[0_0_8px_rgba(79,70,229,0.3)]'
                : 'text-[#8E9196] hover:bg-white/5 hover:text-white'
            }`}
          >
            Content
          </button>
          <button
            onClick={() => setActiveTab('styling')}
            className={`flex-1 py-2 rounded-xl font-bold text-xs transition-all tracking-wider uppercase ${
              activeTab === 'styling'
                ? 'bg-[#4F46E5] text-white shadow-[0_0_8px_rgba(79,70,229,0.3)]'
                : 'text-[#8E9196] hover:bg-white/5 hover:text-white'
            }`}
          >
            Styling
          </button>
        </div>

        {/* Scrolling View Controls */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar divide-y divide-white/5">
          
          {/* TAB 1: CONTENT FIELDS */}
          {activeTab === 'content' && (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono font-bold text-[#8E9196] uppercase tracking-wider">
                  SURVEY TITLE
                </label>
                <input
                  type="text"
                  value={editedCampaign.surveyTitle}
                  onChange={(e) => handleUpdateField('surveyTitle', e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#08090A]/40 rounded-xl border border-white/5 focus:ring-1 focus:ring-[#4F46E5] focus:border-[#4F46E5] outline-none hover:border-white/10 transition-all text-xs text-white font-medium"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono font-bold text-[#8E9196] uppercase tracking-wider">
                  SUBTITLE (OPTIONAL)
                </label>
                <textarea
                  rows={3}
                  value={editedCampaign.surveySubtitle}
                  onChange={(e) => handleUpdateField('surveySubtitle', e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#08090A]/40 rounded-xl border border-white/5 focus:ring-1 focus:ring-[#4F46E5] focus:border-[#4F46E5] outline-none hover:border-white/10 transition-all text-xs text-white font-medium leading-relaxed"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono font-bold text-[#8E9196] uppercase tracking-wider">
                  RATING TYPE
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => handleUpdateField('ratingType', 'stars')}
                    className={`flex items-center justify-center gap-2 py-2.5 text-xs font-mono font-bold rounded-xl border transition-all cursor-pointer ${
                      editedCampaign.ratingType === 'stars'
                        ? 'bg-[#4F46E5] border-[#4F46E5] text-white shadow-[0_0_8px_rgba(79,70,229,0.3)]'
                        : 'bg-[#08090A]/20 border-white/5 text-[#8E9196] hover:bg-white/5'
                    }`}
                  >
                    <Star className="w-3.5 h-3.5" />
                    Stars
                  </button>
                  <button
                    onClick={() => handleUpdateField('ratingType', 'numbers')}
                    className={`flex items-center justify-center gap-2 py-2.5 text-xs font-mono font-bold rounded-xl border transition-all cursor-pointer ${
                      editedCampaign.ratingType === 'numbers'
                        ? 'bg-[#4F46E5] border-[#4F46E5] text-white shadow-[0_0_8px_rgba(79,70,229,0.3)]'
                        : 'bg-[#08090A]/20 border-white/5 text-[#8E9196] hover:bg-white/5'
                    }`}
                  >
                    <span>1 .. 10</span>
                    Numbers
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] font-mono font-bold text-[#8E9196] uppercase tracking-wider">
                    QUICK TAGS
                  </label>
                  <button
                    onClick={handleAddTag}
                    className="text-[10px] font-bold font-mono text-[#818CF8] hover:underline"
                  >
                    + ADD NEW
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 p-3 bg-[#08090A]/30 border border-white/5 rounded-xl min-h-[80px]">
                  {editedCampaign.feedbackTags.map((tag, idx) => (
                    <span
                      key={tag + idx}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#1C1E24] border border-white/5 rounded-lg text-[10px] font-mono font-bold text-[#8E9196] shadow-2xs"
                    >
                      {tag}
                      <button
                        onClick={() => handleDeleteTag(idx)}
                        className="text-slate-500 hover:text-rose-500 ml-1 cursor-pointer font-bold"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                  {editedCampaign.feedbackTags.length === 0 && (
                    <span className="text-[10px] text-[#8E9196]/40 italic font-mono">No tags defined yet.</span>
                  )}
                </div>
              </div>

              {/* Allow Comments Switch */}
              <div className="flex items-center justify-between p-4 bg-[#08090A]/20 rounded-xl border border-white/5">
                <div>
                  <p className="text-xs font-bold text-white">Capture Comments</p>
                  <p className="text-[10px] text-[#8E9196] mt-0.5">Allow users write custom details</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editedCampaign.allowComments}
                    onChange={(e) => handleUpdateField('allowComments', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-10 h-5 bg-[#08090A] rounded-full peer peer-checked:after:translate-x-full peer-checked:bg-[#4F46E5] after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all"></div>
                </label>
              </div>

              <div className="space-y-1.5 pt-2">
                <label className="text-[10px] font-mono font-bold text-[#8E9196] uppercase tracking-wider">
                  SUBMIT BUTTON HEADING
                </label>
                <input
                  type="text"
                  value={editedCampaign.submitButtonText}
                  onChange={(e) => handleUpdateField('submitButtonText', e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#08090A]/40 rounded-xl border border-white/5 focus:ring-1 focus:ring-[#4F46E5] focus:border-[#4F46E5] outline-none hover:border-white/10 transition-all text-xs text-white font-medium"
                />
              </div>
            </div>
          )}

          {/* TAB 2: STYLING THEME PARAMETERS */}
          {activeTab === 'styling' && (
            <div className="space-y-6 pt-2">
              <div className="space-y-3">
                <label className="text-[10px] font-mono font-bold text-[#8E9196] uppercase tracking-widest block pb-1 border-b border-white/5">
                  THEMATIC COLORS Setup
                </label>
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between p-1">
                    <span className="text-xs text-[#8E9196] font-semibold">Overlay Background</span>
                    <input
                      type="color"
                      value={editedCampaign.styling.backgroundColor}
                      onChange={(e) => handleUpdateStyling('backgroundColor', e.target.value)}
                      className="w-8 h-8 rounded-lg border-0 cursor-pointer p-0 overflow-hidden bg-transparent"
                    />
                  </div>
                  <div className="flex items-center justify-between p-1">
                    <span className="text-xs text-[#8E9196] font-semibold">Title Heading Color</span>
                    <input
                      type="color"
                      value={editedCampaign.styling.titleColor}
                      onChange={(e) => handleUpdateStyling('titleColor', e.target.value)}
                      className="w-8 h-8 rounded-lg border-0 cursor-pointer p-0 overflow-hidden bg-transparent"
                    />
                  </div>
                  <div className="flex items-center justify-between p-1">
                    <span className="text-xs text-[#8E9196] font-semibold">Subtitle Content text</span>
                    <input
                      type="color"
                      value={editedCampaign.styling.subtitleColor}
                      onChange={(e) => handleUpdateStyling('subtitleColor', e.target.value)}
                      className="w-8 h-8 rounded-lg border-0 cursor-pointer p-0 overflow-hidden bg-transparent"
                    />
                  </div>
                  <div className="flex items-center justify-between p-1">
                    <span className="text-xs text-[#8E9196] font-semibold">Primary Theme Accent</span>
                    <input
                      type="color"
                      value={editedCampaign.styling.buttonColor}
                      onChange={(e) => handleUpdateStyling('buttonColor', e.target.value)}
                      className="w-8 h-8 rounded-lg border-0 cursor-pointer p-0 overflow-hidden bg-transparent"
                    />
                  </div>
                  <div className="flex items-center justify-between p-1">
                    <span className="text-xs text-[#8E9196] font-semibold">Button Text Color</span>
                    <input
                      type="color"
                      value={editedCampaign.styling.buttonTextColor}
                      onChange={(e) => handleUpdateStyling('buttonTextColor', e.target.value)}
                      className="w-8 h-8 rounded-lg border-0 cursor-pointer p-0 overflow-hidden bg-transparent"
                    />
                  </div>
                  <div className="flex items-center justify-between p-1">
                    <span className="text-xs text-[#8E9196] font-semibold">Active select status</span>
                    <input
                      type="color"
                      value={editedCampaign.styling.ratingSelectedColor}
                      onChange={(e) => handleUpdateStyling('ratingSelectedColor', e.target.value)}
                      className="w-8 h-8 rounded-lg border-0 cursor-pointer p-0 overflow-hidden bg-transparent"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/5">
                <label className="text-[10px] font-mono font-bold text-[#8E9196] uppercase tracking-widest block">
                  BOUNDS & DIMENSIONS
                </label>
                
                {/* Font Size slider */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-bold font-mono text-[#8E9196]">
                    <span>FONT BOUNDS</span>
                    <span>{editedCampaign.styling.fontSize}px</span>
                  </div>
                  <input
                    type="range"
                    min={14}
                    max={28}
                    value={editedCampaign.styling.fontSize}
                    onChange={(e) => handleUpdateStyling('fontSize', parseInt(e.target.value))}
                    className="w-full accent-[#4F46E5] h-1 bg-white/5 rounded-lg cursor-pointer"
                  />
                </div>

                {/* Font Weight slider */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-bold font-mono text-[#8E9196]">
                    <span>FONT BOLDNESS</span>
                    <span>{editedCampaign.styling.fontWeight}</span>
                  </div>
                  <input
                    type="range"
                    min={400}
                    max={850}
                    step={100}
                    value={editedCampaign.styling.fontWeight}
                    onChange={(e) => handleUpdateStyling('fontWeight', parseInt(e.target.value))}
                    className="w-full accent-[#4F46E5] h-1 bg-white/5 rounded-lg cursor-pointer"
                  />
                </div>

                {/* Corner Radius slider */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-bold font-mono text-[#8E9196]">
                    <span>CONTAINER RADIUS</span>
                    <span>{editedCampaign.styling.cornerRadius}px</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={32}
                    value={editedCampaign.styling.cornerRadius}
                    onChange={(e) => handleUpdateStyling('cornerRadius', parseInt(e.target.value))}
                    className="w-full accent-[#4F46E5] h-1 bg-white/5 rounded-lg cursor-pointer"
                  />
                </div>

                {/* Button width percentage spacer */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-bold font-mono text-[#8E9196]">
                    <span>BUTTON SCREEN COMPRESSION</span>
                    <span>{editedCampaign.styling.buttonWidth}%</span>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={100}
                    value={editedCampaign.styling.buttonWidth}
                    onChange={(e) => handleUpdateStyling('buttonWidth', parseInt(e.target.value))}
                    className="w-full accent-[#4F46E5] h-1 bg-white/5 rounded-lg cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Builder Footer button controls */}
        <div className="p-4 bg-[#08090A]/40 border-t border-white/5 flex justify-end gap-3 shrink-0">
          <button
            onClick={onCancel}
            className="px-4 py-2 bg-[#1C1E24] border border-white/5 hover:bg-white/5 text-[#8E9196] hover:text-white font-mono uppercase tracking-wider text-[10px] rounded-xl transition-all cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={notifySave}
            className="px-4 py-2 bg-[#4F46E5] hover:bg-[#4F46E5]/90 text-white font-mono uppercase tracking-wider text-[10px] font-bold rounded-xl shadow-[0_0_12px_rgba(79,70,229,0.3)] transition-all active:scale-95 cursor-pointer"
          >
            Save Changes
          </button>
        </div>

      </section>

      {/* RIGHT WORKSPACE: LIVE REAL-TIME SMARTPHONE PREVIEW (iPhone 15 Pro mockup!) */}
      <section className="flex-1 bg-[#08090A] p-6 flex flex-col items-center justify-center overflow-auto relative">
        
        {/* Decorative dynamic ambient glow matched to setting primary colors! */}
        <div className="absolute inset-x-0 top-0 bottom-0 z-0 opacity-20 pointer-events-none">
          <div
            className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full blur-[100px] transition-colors"
            style={{ backgroundColor: editedCampaign.styling.buttonColor }}
          ></div>
        </div>

        {/* Visual Phone frame Mockup wrapper container! */}
        <div className="relative z-10 w-[290px] aspect-[9/18] bg-slate-950 rounded-[44px] shadow-2xl border-6 border-slate-900 p-2 flex flex-col overflow-hidden ring-12 ring-slate-900/60 transition-all">
          
          {/* Top Speaker Notch bar design */}
          <div className="w-full h-5 flex justify-center items-end absolute top-0 left-0 right-0 z-50 pointer-events-none">
            <div className="w-18 h-3.5 bg-slate-950 rounded-full flex items-center justify-around px-2">
              <span className="w-1 h-1 rounded-full bg-slate-850"></span>
              <span className="w-6 h-0.5 rounded-full bg-slate-900"></span>
            </div>
          </div>

          {/* Smartphone Status top bar metrics */}
          <div className="h-6 w-full px-5 flex items-center justify-between text-slate-400 pt-1 pointer-events-none text-[9px] font-mono tracking-tight select-none mt-2">
            <span>9:41</span>
            <div className="flex items-center gap-1">
              <span className="text-[8px] font-bold">5G</span>
              <span className="w-4 h-2 bg-slate-600 rounded-2xs border border-slate-600 p-0.5"></span>
            </div>
          </div>

          {/* Dynamic inner Survey card background! */}
          <div
            className="flex-grow rounded-3xl p-5 mt-2 flex flex-col overflow-y-auto no-scrollbar shadow-inner transition-colors"
            style={{ backgroundColor: editedCampaign.styling.backgroundColor }}
          >
            {/* Top tiny divider spacer line */}
            <div className="flex justify-center mb-4">
              <div className="w-8 h-1 bg-[#8E9196] rounded-full opacity-20"></div>
            </div>

            {/* Simulated Icon for Survey screen */}
            <div className="w-10 h-10 rounded-xl bg-slate-500/10 text-[#4F46E5] flex items-center justify-center mx-auto mb-4 scale-95 border border-white/5">
              <Smile className="w-5 h-5" style={{ color: editedCampaign.styling.buttonColor }} />
            </div>

            {/* SURVEY TITLE WITH REACTIVE STYLE BINDINGS */}
            <h2
              className="text-center mb-2 tracking-tight transition-all"
              style={{
                color: editedCampaign.styling.titleColor,
                fontSize: `${editedCampaign.styling.fontSize}px`,
                fontWeight: editedCampaign.styling.fontWeight,
                lineHeight: `${editedCampaign.styling.fontSize + 4}px`
              }}
            >
              {editedCampaign.surveyTitle || 'How are we doing?'}
            </h2>

            {/* SURVEY SUBTITLE WITH REACTIVE STYLE BINDINGS */}
            <p
              className="text-[10px] text-center mb-6 transition-all leading-normal"
              style={{
                color: editedCampaign.styling.subtitleColor,
              }}
            >
              {editedCampaign.surveySubtitle || 'We value your feedback to improve.'}
            </p>

            {/* INTERACTIVE RATING INPUT PREVIEWS */}

            {/* Mode A: Star ratings (1-5) */}
            {editedCampaign.ratingType === 'stars' && (
              <div className="flex justify-center gap-2.5 mb-6 select-none">
                {[1, 2, 3, 4, 5].map((star) => {
                  const isSelected = star <= mockSelectedRating;
                  return (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setMockSelectedRating(star)}
                      className="transition-transform active:scale-125 focus:outline-none cursor-pointer"
                    >
                      <Star
                        className="w-7 h-7"
                        style={{
                          color: isSelected
                            ? editedCampaign.styling.ratingSelectedColor
                            : editedCampaign.styling.ratingUnselectedColor,
                          fill: isSelected
                            ? editedCampaign.styling.ratingSelectedColor
                            : 'transparent'
                        }}
                      />
                    </button>
                  );
                })}
              </div>
            )}

            {/* Mode B: Numeric options (1-10) */}
            {editedCampaign.ratingType === 'numbers' && (
              <div className="grid grid-cols-5 gap-1.5 mb-6 select-none">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
                  const isSelected = num === mockSelectedRating;
                  return (
                    <button
                      type="button"
                      key={num}
                      onClick={() => setMockSelectedRating(num)}
                      className="aspect-square text-[10px] font-bold rounded-lg border transition-all text-center flex items-center justify-center cursor-pointer active:scale-110"
                      style={{
                        borderColor: isSelected
                          ? editedCampaign.styling.ratingSelectedColor
                          : editedCampaign.styling.ratingUnselectedColor,
                        backgroundColor: isSelected
                          ? editedCampaign.styling.ratingSelectedColor
                          : 'transparent',
                        color: isSelected
                          ? editedCampaign.styling.backgroundColor
                          : editedCampaign.styling.titleColor
                      }}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Dynamic display tags list */}
            {editedCampaign.feedbackTags.length > 0 && (
              <div className="space-y-1.5 mb-6 text-left select-none">
                <p className="text-[8px] font-bold font-mono uppercase tracking-wider text-[#8E9196] opacity-60">
                  Tag Feedback
                </p>
                <div className="flex flex-wrap gap-1">
                  {editedCampaign.feedbackTags.map((tag, idx) => (
                    <span
                      key={tag + idx}
                      className="px-2 py-0.5 border text-[9px] font-semibold rounded-full bg-transparent max-w-full truncate"
                      style={{
                        borderColor: editedCampaign.styling.ratingUnselectedColor,
                        color: editedCampaign.styling.subtitleColor
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Allow optional text comments area */}
            {editedCampaign.allowComments && (
              <div className="space-y-1 text-left mb-6 select-none transition-all">
                <label className="text-[8px] font-bold font-mono uppercase tracking-wider text-[#8E9196] opacity-60 block">
                  Custom details
                </label>
                <div
                  className="w-full h-14 border rounded-lg p-2 text-[9px] text-[#8E9196] opacity-70 italic cursor-text focus:outline-none flex justify-start items-start select-none py-1"
                  style={{ borderColor: editedCampaign.styling.ratingUnselectedColor }}
                >
                  Type details here...
                </div>
              </div>
            )}

            {/* PRIMARY SUBMIT ACTION BUTTON WITH REACTIVE STYLE BINDINGS */}
            <div className="mt-auto flex justify-center w-full">
              <button
                type="button"
                className="font-bold text-[11px] select-none transition-all hover:brightness-105 active:scale-95 duration-100 flex items-center justify-center cursor-pointer shadow-sm"
                style={{
                  backgroundColor: editedCampaign.styling.buttonColor,
                  color: editedCampaign.styling.buttonTextColor,
                  borderRadius: `${editedCampaign.styling.cornerRadius}px`,
                  width: `${editedCampaign.styling.buttonWidth}%`,
                  height: `${editedCampaign.styling.buttonHeight}px`
                }}
              >
                {editedCampaign.submitButtonText || 'Submit feedback'}
              </button>
            </div>

          </div>

          {/* Bottom virtual Home indicator line mockup */}
          <div className="h-6 w-full flex justify-center items-center pointer-events-none mt-auto select-none bg-slate-950">
            <div className="w-20 h-0.5 bg-slate-800 rounded-full"></div>
          </div>

        </div>

        {/* Small live active label info pill */}
        <div className="mt-6 px-4 py-1.5 bg-[#121417] rounded-full border border-white/5 flex items-center gap-2 shadow-2xs select-none">
          <Phone className="w-3 text-[#818CF8]" />
          <span className="text-[10px] font-bold font-mono uppercase text-white">iPhone 15 Workspace</span>
          <span className="text-white/10">|</span>
          <span className="text-[10px] text-[#8E9196] flex items-center gap-1 font-mono uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px_#10B981]"></span>
            Review Mode
          </span>
        </div>

      </section>

    </div>
  );
}
