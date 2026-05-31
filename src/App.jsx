import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './Component/Navbar';
import { Feed } from './Component/Feed';
import { Auth } from './Component/Auth';
import { SubmitInsight } from './Component/SubmitInsight';
import './App.css';

function App() {
  const [articles, setArticles] = useState([]);

  const addArticleHandler = (newArticle) => {
    setArticles((prev) => [newArticle, ...prev]);
  };

  return (
    <BrowserRouter>
      <div className="App">
        <header>
          <Navbar />
        </header>
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Feed articles={articles} setArticles={setArticles} />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/submit" element={<SubmitInsight onAddArticle={addArticleHandler} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;