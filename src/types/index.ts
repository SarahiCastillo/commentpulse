export interface YoutubeComment {
    author: string;
    text: string;
    likeCount: number;
    publishedAt: string;
}

export interface SentimentAnalysis {
    overall: 'positive' | 'negative' | 'neutral' | 'mixed';
    score: number; // -1 to 1
    breakdown: {
        positive: number;
        neutral: number;
        negative: number;
    };
}

export interface AnalysisResult {
    videoTitle: string;
    totalComments: number;
    sentiment: SentimentAnalysis;
    keyThemes: string[];
    topComments: Array<{
        text: string;
        author: string;
        reason: string;
    }>;
    summary: string;
    controversyLevel: 'low' | 'medium' | 'high';
}

export interface AnalyzeRequest {
  youtubeUrl: string;
  maxComments?: number;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
}