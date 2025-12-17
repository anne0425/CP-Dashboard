import React, { useState, useEffect } from 'react';
import { ThumbsUp, ThumbsDown, Plus, Filter, TrendingUp, Mail, FileText, Calendar, Presentation, FolderOpen } from 'lucide-react';

export default function CopilotPromptsApp() {
  const [prompts, setPrompts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newPrompt, setNewPrompt] = useState({ text: '', category: 'Email' });
  const [showAddForm, setShowAddForm] = useState(false);
  const [filterCategory, setFilterCategory] = useState('All');
  const [sortBy, setSortBy] = useState('trending');

  const categories = ['All', 'Email', 'Meetings', 'Documentation', 'Analysis', 'Presentations', 'Organization'];
  
  const categoryIcons = {
    'Email': Mail,
    'Meetings': Calendar,
    'Documentation': FileText,
    'Analysis': TrendingUp,
    'Presentations': Presentation,
    'Organization': FolderOpen
  };

  // Initial prompts seed data
  const seedPrompts = [
    { id: 1, text: "Compose an introduction email for a new team member joining finance", category: "Email", upvotes: 0, downvotes: 0 },
    { id: 2, text: "Create three subject line options that increase open rate.", category: "Email", upvotes: 0, downvotes: 0 },
    { id: 3, text: "Draft a polite follow-up email for someone who hasn't responded in a week.", category: "Email", upvotes: 0, downvotes: 0 },
    { id: 4, text: "Draft a professional email requesting a project status update from the team.", category: "Email", upvotes: 0, downvotes: 0 },
    { id: 5, text: "Rewrite this email to sound more concise and executive-friendly.", category: "Email", upvotes: 0, downvotes: 0 },
    { id: 6, text: "Suggest improvements to make this email more persuasive.", category: "Email", upvotes: 0, downvotes: 0 },
    { id: 7, text: "Summarize the key points of the last 10 emails from [name].", category: "Email", upvotes: 0, downvotes: 0 },
    { id: 8, text: "Summarize this long email thread and list action items by owner.", category: "Email", upvotes: 0, downvotes: 0 },
    { id: 9, text: "Turn this email into a clear task list I can copy into Planner.", category: "Email", upvotes: 0, downvotes: 0 },
    { id: 10, text: "Write a customer-facing update explaining a minor service delay.", category: "Email", upvotes: 0, downvotes: 0 },
    { id: 11, text: "Create a meeting agenda for a 30-minute check-in about project risks.", category: "Meetings", upvotes: 0, downvotes: 0 },
    { id: 12, text: "Create a meeting briefing doc using this agenda and attached files.", category: "Meetings", upvotes: 0, downvotes: 0 },
    { id: 13, text: "Draft a follow-up message for Teams summarizing meeting decisions.", category: "Meetings", upvotes: 0, downvotes: 0 },
    { id: 14, text: "Draft a quick update I can post in Teams about project progress", category: "Meetings", upvotes: 0, downvotes: 0 },
    { id: 15, text: "Generate questions I can ask during this stakeholder meeting.", category: "Meetings", upvotes: 0, downvotes: 0 },
    { id: 16, text: "Summarize the key points of our last Teams meeting recording.", category: "Meetings", upvotes: 0, downvotes: 0 },
    { id: 17, text: "Summarize this channel's conversations from the last 7 days.", category: "Meetings", upvotes: 0, downvotes: 0 },
    { id: 18, text: "Turn this conversation thread into a summary for leadership.", category: "Meetings", upvotes: 0, downvotes: 0 },
    { id: 19, text: "Turn this meeting transcript into clear action items with deadlines.", category: "Meetings", upvotes: 0, downvotes: 0 },
    { id: 20, text: "Write a brief Teams announcement welcoming a new team member.", category: "Meetings", upvotes: 0, downvotes: 0 },
    { id: 21, text: "Create a one-page project overview with goals, risks, and timeline.", category: "Documentation", upvotes: 0, downvotes: 0 },
    { id: 22, text: "Create a short FAQ section based on this content.", category: "Documentation", upvotes: 0, downvotes: 0 },
    { id: 23, text: "Create a simple policy draft explaining acceptable use guidelines.", category: "Documentation", upvotes: 0, downvotes: 0 },
    { id: 24, text: "Generate a template for weekly project status reports.", category: "Documentation", upvotes: 0, downvotes: 0 },
    { id: 25, text: "Improve the tone of this document to sound more formal.", category: "Documentation", upvotes: 0, downvotes: 0 },
    { id: 26, text: "Rewrite this content in plain language for non-technical users.", category: "Documentation", upvotes: 0, downvotes: 0 },
    { id: 27, text: "Rewrite this paragraph to be clearer and more business-friendly.", category: "Documentation", upvotes: 0, downvotes: 0 },
    { id: 28, text: "Summarize this 8-page document into three concise bullet points.", category: "Documentation", upvotes: 0, downvotes: 0 },
    { id: 29, text: "Turn these notes into a polished executive summary.", category: "Documentation", upvotes: 0, downvotes: 0 },
    { id: 30, text: "Turn this outline into a completed draft document.", category: "Documentation", upvotes: 0, downvotes: 0 },
    { id: 31, text: "Clean this dataset and remove duplicates.", category: "Analysis", upvotes: 0, downvotes: 0 },
    { id: 32, text: "Convert this messy table into a structured, sortable one.", category: "Analysis", upvotes: 0, downvotes: 0 },
    { id: 33, text: "Create a dashboard layout recommendation using this data.", category: "Analysis", upvotes: 0, downvotes: 0 },
    { id: 34, text: "Create a pivot table that summarizes sales by region.", category: "Analysis", upvotes: 0, downvotes: 0 },
    { id: 35, text: "Explain what this dataset shows in simple terms.", category: "Analysis", upvotes: 0, downvotes: 0 },
    { id: 36, text: "Explain what this formula does and how I can modify it.", category: "Analysis", upvotes: 0, downvotes: 0 },
    { id: 37, text: "Find trends or anomalies in this spreadsheet.", category: "Analysis", upvotes: 0, downvotes: 0 },
    { id: 38, text: "Generate formulas to calculate month-over-month growth.", category: "Analysis", upvotes: 0, downvotes: 0 },
    { id: 39, text: "Provide analysis comparing Q1 and Q2 performance.", category: "Analysis", upvotes: 0, downvotes: 0 },
    { id: 40, text: "Suggest 3 charts that would best visualize this data.", category: "Analysis", upvotes: 0, downvotes: 0 },
    { id: 41, text: "Create a 5-slide presentation explaining our project strategy.", category: "Presentations", upvotes: 0, downvotes: 0 },
    { id: 42, text: "Generate talking points for each slide in this deck.", category: "Presentations", upvotes: 0, downvotes: 0 },
    { id: 43, text: "Improve this slide by making the messaging clearer.", category: "Presentations", upvotes: 0, downvotes: 0 },
    { id: 44, text: "Suggest visual ideas and icons for these concepts.", category: "Presentations", upvotes: 0, downvotes: 0 },
    { id: 45, text: "Turn this document into a slide deck with bullet points.", category: "Presentations", upvotes: 0, downvotes: 0 },
    { id: 46, text: "Organize these notes into categories and action items.", category: "Organization", upvotes: 0, downvotes: 0 },
    { id: 47, text: "Create a checklist based on the notes in this OneNote section.", category: "Organization", upvotes: 0, downvotes: 0 },
    { id: 48, text: "Extract all decisions, risks, and next steps from this document.", category: "Organization", upvotes: 0, downvotes: 0 },
    { id: 49, text: "Summarize this SharePoint page into a short briefing.", category: "Organization", upvotes: 0, downvotes: 0 },
    { id: 50, text: "Turn these meeting notes into a structured project plan.", category: "Organization", upvotes: 0, downvotes: 0 }
  ];

  useEffect(() => {
    loadPrompts();
  }, []);

  const loadPrompts = async () => {
    try {
      const result = await window.storage.get('copilot-prompts', true);
      if (result && result.value) {
        setPrompts(JSON.parse(result.value));
      } else {
        // Initialize with seed data
        await window.storage.set('copilot-prompts', JSON.stringify(seedPrompts), true);
        setPrompts(seedPrompts);
      }
    } catch (error) {
      // If key doesn't exist, initialize with seed data
      await window.storage.set('copilot-prompts', JSON.stringify(seedPrompts), true);
      setPrompts(seedPrompts);
    } finally {
      setLoading(false);
    }
  };

  const savePrompts = async (updatedPrompts) => {
    try {
      await window.storage.set('copilot-prompts', JSON.stringify(updatedPrompts), true);
      setPrompts(updatedPrompts);
    } catch (error) {
      console.error('Failed to save prompts:', error);
    }
  };

  const handleVote = (promptId, voteType) => {
    const updated = prompts.map(p => {
      if (p.id === promptId) {
        return {
          ...p,
          upvotes: voteType === 'up' ? p.upvotes + 1 : p.upvotes,
          downvotes: voteType === 'down' ? p.downvotes + 1 : p.downvotes
        };
      }
      return p;
    });
    savePrompts(updated);
  };

  const handleAddPrompt = () => {
    if (!newPrompt.text.trim()) return;
    
    const prompt = {
      id: Date.now(),
      text: newPrompt.text.trim(),
      category: newPrompt.category,
      upvotes: 0,
      downvotes: 0
    };
    
    savePrompts([...prompts, prompt]);
    setNewPrompt({ text: '', category: 'General' });
    setShowAddForm(false);
  };

  const getFilteredAndSortedPrompts = () => {
    let filtered = filterCategory === 'All' 
      ? prompts 
      : prompts.filter(p => p.category === filterCategory);
    
    if (sortBy === 'trending') {
      filtered.sort((a, b) => (b.upvotes - b.downvotes) - (a.upvotes - a.downvotes));
    } else if (sortBy === 'newest') {
      filtered.sort((a, b) => b.id - a.id);
    }
    
    return filtered;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-indigo-50 flex items-center justify-center">
        <div className="text-2xl font-serif text-slate-700">Loading prompts...</div>
      </div>
    );
  }

  const displayPrompts = getFilteredAndSortedPrompts();

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-indigo-50 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-6xl font-serif text-slate-900 mb-3 tracking-tight">
            Copilot Prompt Library
          </h1>
          <p className="text-xl text-slate-600 font-light">
            Curated prompts for everyday AI assistance
          </p>
        </div>

        {/* Controls */}
        <div className="mb-8 flex flex-wrap gap-4 items-center justify-between bg-white/70 backdrop-blur p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex gap-3 items-center">
            <Filter size={20} className="text-slate-600" />
            <div className="flex gap-2 flex-wrap">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    filterCategory === cat
                      ? 'bg-slate-900 text-white shadow-md'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={() => setSortBy(sortBy === 'trending' ? 'newest' : 'trending')}
              className="px-4 py-2 rounded-full text-sm font-medium bg-white text-slate-700 hover:bg-slate-100 border border-slate-300 transition-all"
            >
              {sortBy === 'trending' ? '🔥 Trending' : '🆕 Newest'}
            </button>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="px-6 py-2 rounded-full text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 transition-all flex items-center gap-2 shadow-md"
            >
              <Plus size={18} />
              Add Prompt
            </button>
          </div>
        </div>

        {/* Add Prompt Form */}
        {showAddForm && (
          <div className="mb-8 bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
            <h3 className="text-2xl font-serif text-slate-900 mb-4">Add New Prompt</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Prompt Text
                </label>
                <textarea
                  value={newPrompt.text}
                  onChange={(e) => setNewPrompt({ ...newPrompt, text: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-400 resize-none"
                  rows="3"
                  placeholder="Enter your prompt here..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Category
                </label>
                <select
                  value={newPrompt.category}
                  onChange={(e) => setNewPrompt({ ...newPrompt, category: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-400"
                >
                  {categories.filter(c => c !== 'All').map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setShowAddForm(false)}
                  className="px-6 py-2 rounded-full text-sm font-medium text-slate-700 hover:bg-slate-100 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddPrompt}
                  className="px-6 py-2 rounded-full text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 transition-all"
                >
                  Add Prompt
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Prompts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayPrompts.map(prompt => {
            const Icon = categoryIcons[prompt.category] || FileText;
            const netVotes = prompt.upvotes - prompt.downvotes;
            
            return (
              <div
                key={prompt.id}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all border border-slate-200 group"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                      <Icon size={24} className="text-slate-700" />
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-medium px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                        {prompt.category}
                      </span>
                    </div>
                    
                    <p className="text-slate-800 leading-relaxed mb-4 group-hover:text-slate-900 transition-colors">
                      {prompt.text}
                    </p>
                    
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => handleVote(prompt.id, 'up')}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition-all group/btn"
                      >
                        <ThumbsUp size={16} className="group-hover/btn:scale-110 transition-transform" />
                        <span className="text-sm font-medium">{prompt.upvotes}</span>
                      </button>
                      
                      <button
                        onClick={() => handleVote(prompt.id, 'down')}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 transition-all group/btn"
                      >
                        <ThumbsDown size={16} className="group-hover/btn:scale-110 transition-transform" />
                        <span className="text-sm font-medium">{prompt.downvotes}</span>
                      </button>
                      
                      <div className={`ml-auto text-sm font-semibold ${
                        netVotes > 0 ? 'text-emerald-600' : netVotes < 0 ? 'text-rose-600' : 'text-slate-500'
                      }`}>
                        {netVotes > 0 ? '+' : ''}{netVotes}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {displayPrompts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-xl text-slate-500 font-serif">
              No prompts found. Be the first to add one!
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="mt-16 text-center text-sm text-slate-500">
          <p>
            {prompts.length} prompt{prompts.length !== 1 ? 's' : ''} in library • 
            Shared across all users
          </p>
        </div>
      </div>
    </div>
  );
}