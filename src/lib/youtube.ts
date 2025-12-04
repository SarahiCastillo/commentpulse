import axios from 'axios';
import { YoutubeComment } from '@/types';

export function extractVideoId(url: string): string | null {
    const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/,
    /youtube\.com\/embed\/([^&\n?#]+)/,
    /youtube\.com\/v\/([^&\n?#]+)/
    ];

    for (const pattern of patterns) {
        const match = url.match(pattern);

        if (match && match[1]) {
            return match[1];
        }
    }

    return null;
}

export async function fetchVideoDetails(videoId: string) {
    const apiKey = process.env.YOUTUBE_API_KEY;

    try {

        const response = await axios.get(
            'https://www.googleapis.com/youtube/v3/videos',
            {
                params: {
                    part: 'snippet,statistics',
                    id: videoId,
                    key: apiKey,
                }
            }
        );

        if (response.data.items.length === 0) {
            throw new Error('Video not found');
        }

        const video = response.data.items[0];

        return {
            title: video.snippet.title,
            channelTitle: video.snippet.channelTitle,
            commentCount: parseInt(video.statistics.commentCount || '0')
        };

    } catch (error) {
        console.error('Failed with error: ', error);
    }
}

export async function fetchComments(
    videoId: string,
    maxResults: number = 100
): Promise<YoutubeComment[]> {
    const apiKey = process.env.YOUTUBE_API_KEY;
    const comments: YoutubeComment[] = [];

    let pageToken: string | undefined;

    try {
        while (comments.length < maxResults) {
            const response = await axios.get(
                'https://www.googleapis.com/youtube/v3/commentThreads',
                {
                    params: {
                        part: 'snippet',
                        videoId: videoId,
                        maxResults: Math.min(100, maxResults - comments.length),
                        order: 'relevance',
                        pageToken: pageToken,
                        key: apiKey
                    }
                }
            );

            const items = response.data.items || [];

            for (const item of items) {
                const comment = item.snippet.topLevelComment.snippet;

                comments.push({
                    author: comment.authorDisplayName,
                    text: comment.textDisplay.replace(/<[^>]*>/g, ''), // strip HTML
                    likeCount: comment.likeCount,
                    publishedAt: comment.publishedAt
                });
            }

            pageToken = response.data.nextPageToken;

            if (!pageToken) break;
        }

        return comments;
    } catch (error: any) {
        if (error.response?.status === 403) {
            throw new Error('Comments are disabled for this video');
        }

        throw error;
    } 
}