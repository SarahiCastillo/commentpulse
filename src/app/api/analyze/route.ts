import { NextRequest, NextResponse } from 'next/server';
import { extractVideoId, fetchVideoDetails, fetchComments } from '@/lib/youtube';
import { analyzeCommentsWithGemini } from '@/lib/ai-analyzer';
import { AnalyzeRequest, ApiResponse, AnalysisResult } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body: AnalyzeRequest = await request.json();
    const { youtubeUrl, maxComments = 100 } = body;

    if (!youtubeUrl) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'YouTube URL is required'
      }, { status: 400 });
    }

    // Extract video ID
    const videoId = extractVideoId(youtubeUrl);
    if (!videoId) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Invalid YouTube URL'
      }, { status: 400 });
    }

    // Fetch video details
    const videoDetails = await fetchVideoDetails(videoId);
    
    if (videoDetails?.commentCount === 0) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'This video has no comments or comments are disabled'
      }, { status: 400 });
    }

    // Fetch comments
    const comments = await fetchComments(videoId, maxComments);
    
    if (comments.length === 0) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Unable to fetch comments from this video'
      }, { status: 400 });
    }

    // Analyze with AI
    const analysis = await analyzeCommentsWithGemini(comments, videoDetails?.title);

    return NextResponse.json<ApiResponse<AnalysisResult>>({
      success: true,
      data: analysis
    });

  } catch (error: any) {
    console.error('Analysis error:', error);
    
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: error.message || 'An error occurred during analysis'
    }, { status: 500 });
  }
}
