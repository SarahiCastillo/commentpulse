# CommentPulse 📊

An AI-powered YouTube comment sentiment analyzer that provides comprehensive insights into audience reactions and engagement.

![CommentPulse Demo](https://via.placeholder.com/800x400/6366f1/ffffff?text=Add+Screenshot+Here)

## 🌟 Features

- **Sentiment Analysis**: Analyze overall sentiment (positive, negative, neutral, or mixed) with detailed percentage breakdowns
- **AI-Powered Insights**: Leverages Google Gemini AI to understand comment context and nuance
- **Key Themes Extraction**: Automatically identifies main topics and discussions from comments
- **Top Comments Highlighting**: Surfaces the most insightful and representative comments with explanations
- **Controversy Detection**: Identifies videos with divided audience opinions
- **Clean, Modern UI**: Responsive design built with Tailwind CSS

## 🚀 Live Demo

[View Live Demo]

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **APIs**: 
  - YouTube Data API v3 (comment fetching)
  - Google Gemini AI (sentiment analysis)
- **Deployment**: Vercel

## 📋 Prerequisites

Before running this project, you need:

1. **Node.js** (v18 or higher)
2. **YouTube Data API Key**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a project and enable YouTube Data API v3
   - Create credentials (API Key)
3. **Google Gemini API Key**
   - Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
   - Create an API key (free tier available)

## 🔧 Installation

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/commentpulse.git
cd commentpulse
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```env
YOUTUBE_API_KEY=your_youtube_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here
```

4. **Run the development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📖 Usage

1. Copy any YouTube video URL (e.g., `https://www.youtube.com/watch?v=VIDEO_ID`)
2. Paste it into the input field
3. Click "Analyze"
4. Wait 10-30 seconds for the AI to process comments
5. View comprehensive sentiment analysis, key themes, and top comments

## 🏗️ Project Structure

```
commentpulse/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── analyze/
│   │   │       └── route.ts      # API endpoint for analysis
│   │   ├── globals.css           # Global styles
│   │   ├── layout.tsx            # Root layout
│   │   └── page.tsx              # Main UI component
│   ├── lib/
│   │   ├── youtube.ts            # YouTube API integration
│   │   └── ai-analyzer.ts        # AI analysis logic
│   └── types/
│       └── index.ts              # TypeScript type definitions
├── .env.local                    # Environment variables (not committed)
├── package.json
└── README.md
```

## 🎨 Screenshots

### Main Interface
*Add screenshot of the input interface*

### Analysis Results
*Add screenshot showing sentiment analysis, themes, and top comments*

## 🔮 Future Enhancements

- [ ] Add charts and visualizations (pie charts, bar graphs)
- [ ] Video comparison feature (compare two videos side-by-side)
- [ ] Export analysis as PDF
- [ ] Comment timeline analysis
- [ ] Word cloud visualization
- [ ] Save and share analysis results
- [ ] Support for multiple languages

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Your Name**
- Portfolio: [your-portfolio.com](https://your-portfolio.com)
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Name](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- YouTube Data API for comment data
- Google Gemini AI for sentiment analysis
- Next.js team for the amazing framework
- Vercel for hosting

---

⭐ If you found this project helpful, please consider giving it a star!
