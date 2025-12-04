import OpenAI from "openai";
import { GoogleGenerativeAI } from '@google/generative-ai';
import { YoutubeComment, AnalysisResult } from "@/types";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

const genAI = new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY || ''
);


export async function analyzeCommentsWithOpenAI(
    comments: YoutubeComment[],
    videoTitle: string
): Promise<AnalysisResult> {
    const commentTexts = comments.map((data, index) => 
        `${index + 1}. [${data.likeCount} likes] ${data.author}: ${data.text}`
    ).join('\n\n');

    const prompt = `Analyze these Youtube comments for the video "${videoTitle}".

        Comments:
        ${commentTexts}

        Provide a comprehensive analysis in JSON format with:
        1. Overall sentiment (positive/negative/neutral/mixed) and a score from -1 (very negative) to 1 (very positive)
        2. Sentiment breakdown as percentages (positive, neutral, negative)
        3. 3-5 key themes or topics discussed
        4. Top 3-5 most insightful/representative comments with reasons why they're notable
        5. A 2-3 sentence summary of the overall reception
        6. Controversy level (low/medium/high) based on disagreement in comments

        Return ONLY valid JSON matching this structure:
        {
        "sentiment": {
            "overall": "positive|negative|neutral|mixed",
            "score": 0.5,
            "breakdown": {"positive": 60, "neutral": 30, "negative": 10}
        },
        "keyThemes": ["theme1", "theme2", "theme3"],
        "topComments": [
            {"text": "comment text", "author": "author name", "reason": "why it's notable"}
        ],
        "summary": "overall summary text",
        "controversyLevel": "low|medium|high"
        }`;

    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
                {
                    role: 'system',
                    content: 'You are an expert at sentiment analysis and undestanding audience reactions. Always respond with valid JSON only, no markdown or extra text.'
                },
                {
                    role: 'user',
                    content: prompt
                }
            ],
            temperature: 0.3,
            response_format: { type: 'json_object' }
        });

        const analysis = JSON.parse(response.choices[0].message.content || '{}');

        return {
            videoTitle,
            totalComments: comments.length,
            sentiment: analysis.sentiment,
            keyThemes: analysis.keyThemes,
            topComments: analysis.topComments,
            summary: analysis.summary,
            controversyLevel: analysis.controversyLevel
        }
    } catch (error) {
        console.error('AI Analysis error: ', error);
        throw new Error('Failed to analyze comments with AI');
    }
}

export async function analyzeCommentsWithGemini(
  comments: YoutubeComment[],
  videoTitle: string
): Promise<AnalysisResult> {
  const commentTexts = comments.map((c, i) => 
    `${i + 1}. [${c.likeCount} likes] ${c.author}: ${c.text}`
  ).join('\n\n');

  const prompt = `Analyze these YouTube comments for the video "${videoTitle}".

    Comments:
    ${commentTexts}

    Provide a comprehensive analysis in JSON format with:
    1. Overall sentiment (positive/negative/neutral/mixed) and a score from -1 (very negative) to 1 (very positive)
    2. Sentiment breakdown as percentages (positive, neutral, negative)
    3. 3-5 key themes or topics discussed
    4. Top 3-5 most insightful/representative comments with reasons why they're notable
    5. A 2-3 sentence summary of the overall reception
    6. Controversy level (low/medium/high) based on disagreement in comments

    Return ONLY valid JSON matching this structure:
    {
      "sentiment": {
        "overall": "positive|negative|neutral|mixed",
        "score": 0.5,
        "breakdown": {"positive": 60, "neutral": 30, "negative": 10}
      },
      "keyThemes": ["theme1", "theme2", "theme3"],
      "topComments": [
        {"text": "comment text", "author": "author name", "reason": "why it's notable"}
      ],
      "summary": "overall summary text",
      "controversyLevel": "low|medium|high"
    }`;

  try {
    // Use gemini-2.0-flash-lite - it's free and has good rate limits
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-2.0-flash-lite'
    });
    
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();
    
    // Remove markdown code blocks if present
    const cleanText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    
    const analysis = JSON.parse(cleanText);

    return {
      videoTitle,
      totalComments: comments.length,
      sentiment: analysis.sentiment,
      keyThemes: analysis.keyThemes,
      topComments: analysis.topComments,
      summary: analysis.summary,
      controversyLevel: analysis.controversyLevel
    };
  } catch (error) {
    console.error('AI Analysis error:', error);
    throw new Error('Failed to analyze comments with AI');
  }
}