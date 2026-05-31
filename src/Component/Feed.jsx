import { useState } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
// importing gemini api key from .env
const aiApiKey = import.meta.env.VITE_AI_API_KEY;

const genAI = new GoogleGenerativeAI(aiApiKey);

export const Feed = ({ articles, setArticles }) => {

    const [loadingArticleId, setLoadingArticleId] = useState(null);

    const handleLike = (articleId) => {
        setArticles(prevArticles =>
            prevArticles.map(article =>
                article.id === articleId ? { ...article, likes: article.likes + 1 } : article
            )
        );
    };

    const handleShare = (articleId) => {
        const shareUrl = `${window.location.origin}/article/${articleId}`;
        navigator.clipboard.writeText(shareUrl);
        alert("Secure link copied!");
    };

    // here we are going to do that fact check.
    const handleFactCheck = async (article) => {
        if (loadingArticleId || article.factCheckStatus) return;

        setLoadingArticleId(article.id);

        try {
            const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
            
            const analysisPrompt = `Analyze the following public social headline and content post for historical correctness, public misinformation, or known systemic fabrications. Headline: "${article.title}" Content: "${article.content}" Respond strictly in this exact format with nothing else: VERDICT: [Choose either FAKE or VERIFIED] REASON: [Provide a brief, 1-sentence reason explaining why]`;

            const result = await model.generateContent(analysisPrompt);
            const aiResponseText = result.response.text();

            const isFake = aiResponseText.toUpperCase().includes("VERDICT: FAKE");

            let extractionReason = "AI validation failed safety guidelines or context check.";
            const reasonMatch = aiResponseText.match(/REASON:\s*(.*)/i);
            if(reasonMatch && reasonMatch[1]) {
                extractionReason = reasonMatch[1].trim();
            }

            setArticles(prevArticles =>
                prevArticles.map(item =>
                    item.id === article.id ? {
                        ...item, 
                        factCheckStatus: isFake ? "FAKE" : "VERIFIED", 
                        factCheckReason: extractionReason
                    }
                    : item
                )
            );
        } catch (error) {
            console.error("Gemini API Error:", error);
            alert("Failed to connect to the AI model. Check your API key setup!");
        } finally {
            setLoadingArticleId(null);
        }
    };

    const renderTextWithLinks = (text) => {
        const urlRegex = /(https?:\/\/[^\s]+)/g;
        const parts = text.split(urlRegex);

        return parts.map((part, index) => {
            if(part.match(urlRegex)) {
                return (
                    <a key={index} href={part} target="_blank" rel="noopener noreferrer" className="feed-link">
                        {part}
                    </a>
                );
            }
            return part;
        });
    };

    if(articles.length === 0) {
        return (
            <div className="empty-feed">
                <p>The public civic feed is currently empty.</p>
                <p className="subtitle">Click "Write Insight" above to broadcast a secure, anonymous report.</p>
            </div>
        );
    }

    return (
        <div className="feed-container">
            <div className="articles-list">
                {articles.map((article) => (
                    <div key={article.id} className="wireframe-card-wrapper">

                        {/* 🚨 DYNAMIC AI WARNING LABELS POSITIONED ABOVE THE ARTICLE */}
                        {article.factCheckStatus === "FAKE" && (
                            <div className="ai-badge-banner fake-banner">
                                🛑 <strong>AI FACT CHECK: MISINFORMATION DETECTED</strong>
                                <p className="banner-reason">{article.factCheckReason}</p>
                            </div>
                        )}

                        {article.factCheckStatus === "VERIFIED" && (
                            <div className="ai-badge-banner verified-banner">
                                ✅ <strong>AI FACT CHECK: VERIFIED</strong>
                                <p className="banner-reason">{article.factCheckReason}</p>
                            </div>
                        )}

                        <div className="wireframe-card">
                            {/* FIXED: Restored the card-header class for perfect horizontal alignment */}
                            <div className="card-header">
                                <h3 className="wireframe-heading">{article.title}</h3>
                                <span className="wireframe-username">@{article.username}</span>
                            </div>

                            <div className="card-body">
                                <p className="wireframe-text">{renderTextWithLinks(article.content)}</p>
                                {article.image && (
                                    <div className="feed-image-container">
                                        <img src={article.image} alt="Civic Evidence block" className="feed-evidence-img" />
                                    </div>
                                )}
                            </div>

                            <div className="wireframe-actions" style={{ position: 'relative' }}>
                                <button className="tray-btn" onClick={() => handleLike(article.id)}>
                                    🩷 <span>{article.likes}</span>
                                </button>
                                <button className="tray-btn" onClick={() => handleShare(article.id)}> 📩 </button>
                                <button
                                    className={`tray-btn ${article.factCheckStatus ? 'active-checked' : ''}`}
                                    onClick={() => handleFactCheck(article)}
                                    title="Run AI Fact Check"
                                > 🗞️ </button>

                                {/* ⏳ POPUP LOADING DIALOG MATCHING SCREENSHOT */}
                                {loadingArticleId === article.id && (
                                    <div className="loading-popup-tray">
                                        <div className="spinner"></div>
                                        <span>Getting response...</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};