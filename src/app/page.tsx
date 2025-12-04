'use client';

import { useState } from 'react';
import { AnalysisResult, ApiResponse } from '../types';

export default function Home() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!url.trim()) {
      setError('Please enter a YouTube URL');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ youtubeUrl: url, maxComments: 100 })
      });

      const data: ApiResponse<AnalysisResult> = await response.json();

      if (!data.success) {
        setError(data.error || 'Analysis failed');
      } else if (data.data) {
        setResult(data.data);
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getSentimentColor = (overall: string) => {
    switch (overall) {
      case 'positive': return 'text-green-600';
      case 'negative': return 'text-red-600';
      case 'mixed': return 'text-yellow-600';
      default: return 'text-gray-600';
    }
  };

  const getSentimentEmoji = (overall: string) => {
    switch (overall) {
      case 'positive': return '😊';
      case 'negative': return '😞';
      case 'mixed': return '😐';
      default: return '😶';
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-3">
            Comment Pulse
          </h1>
          <p className="text-gray-600 text-lg">
            AI-powered YouTube comment sentiment analysis
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex gap-3">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Paste YouTube URL here..."
              style={{ color: 'black' }}
              className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
              onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
            />
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="px-8 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Analyzing...' : 'Analyze'}
            </button>
          </div>
          {error && (
            <p className="mt-3 text-red-600 text-sm">{error}</p>
          )}
        </div>

        {/* Results */}
        {result && (
          <div className="space-y-6">
            {/* Video Title */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {result.videoTitle}
              </h2>
              <p className="text-gray-600">
                Analyzed {result.totalComments} comments
              </p>
            </div>

            {/* Sentiment Overview */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                Overall Sentiment
              </h3>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-4xl">{getSentimentEmoji(result.sentiment.overall)}</span>
                <div>
                  <p className={`text-2xl font-bold capitalize ${getSentimentColor(result.sentiment.overall)}`}>
                    {result.sentiment.overall}
                  </p>
                  <p className="text-gray-600">Score: {result.sentiment.score.toFixed(2)}</p>
                </div>
              </div>
              
              {/* Sentiment Breakdown */}
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="w-20 text-sm font-medium text-green-600">Positive</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-4">
                    <div 
                      className="bg-green-500 h-4 rounded-full"
                      style={{ width: `${result.sentiment.breakdown.positive}%` }}
                    />
                  </div>
                  <span className="w-12 text-sm font-medium">{result.sentiment.breakdown.positive}%</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-20 text-sm font-medium text-gray-600">Neutral</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-4">
                    <div 
                      className="bg-gray-400 h-4 rounded-full"
                      style={{ width: `${result.sentiment.breakdown.neutral}%` }}
                    />
                  </div>
                  <span className="w-12 text-sm font-medium">{result.sentiment.breakdown.neutral}%</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-20 text-sm font-medium text-red-600">Negative</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-4">
                    <div 
                      className="bg-red-500 h-4 rounded-full"
                      style={{ width: `${result.sentiment.breakdown.negative}%` }}
                    />
                  </div>
                  <span className="w-12 text-sm font-medium">{result.sentiment.breakdown.negative}%</span>
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Summary</h3>
              <p className="text-gray-700 leading-relaxed">{result.summary}</p>
              <div className="mt-3 inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                Controversy: {result.controversyLevel}
              </div>
            </div>

            {/* Key Themes */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Key Themes</h3>
              <div className="flex flex-wrap gap-2">
                {result.keyThemes.map((theme, index) => (
                  <span 
                    key={index}
                    className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                  >
                    {theme}
                  </span>
                ))}
              </div>
            </div>

            {/* Top Comments */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Top Comments</h3>
              <div className="space-y-4">
                {result.topComments.map((comment, index) => (
                  <div key={index} className="border-l-4 border-purple-500 pl-4 py-2">
                    <p className="text-gray-800 mb-2">&ldquo;{comment.text}&rdquo;</p>
                    <p className="text-sm text-gray-600 mb-1">— {comment.author}</p>
                    <p className="text-sm text-purple-600 italic">{comment.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}