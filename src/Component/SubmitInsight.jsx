import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const SubmitInsight = ({ onAddArticle }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if(file) {
        const reader = new FileReader();
        reader.onloadend = () => {
            setImage(reader.result);
        };
        reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault(); 
    
    const newArticle = {
      id: `art_${Date.now()}`,
      title: title,
      username: "citizen_anon" + Math.floor(100 + Math.random() * 900),
      content: content,
      image: image,
      likes: 0
    };

    onAddArticle(newArticle);

    setTitle('');
    setContent('');
    setImage(null);

    navigate('/');
  };

  return (
    <div className="submit-container">
      <h2>Share Your Insight</h2>
      <p className="auth-warning">
        Speak freely. Use '@' anywhere in the description to reference specific government agencies or cells.
      </p>

      <form onSubmit={handleSubmit} className="auth-form">
        <div className="form-group">
          <label>Heading / Core Issue</label>
          <input 
            type="text" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            placeholder="e.g., Unwarranted URL Blocking" 
            required 
          />
        </div>

        <div className="form-group">
          <label>What's happening? Describe your pain</label>
          <textarea 
            value={content} 
            onChange={(e) => setContent(e.target.value)} 
            placeholder="Type your insights here... Mention agencies like @MeitY or @DelhiPolice directly." 
            rows="8"
            className="content-textarea"
            required 
          />
        </div>

        {/* Media Attach Section */}
        <div className="form-group">
            <label className="image-upload-label" style={{ cursor: 'pointer', color: '#00d2d3' }}> 📸 Attach Evidence Image </label>
            <input 
                type="file" 
                accept="image/*" 
                onChange={handleImageChange} 
                className="file-input"
                style={{ marginTop: '0.5rem', display: 'block' }}
            />
            {image && (
                <div className="preview-box" style={{ marginTop: '1rem' }}>
                    <img src={image} alt="Evidence preview" className="evidence-preview-img" style={{ maxWidth: '100%', maxHeight: '200px', borderRadius: '6px' }}/>
                    <button type="button" className="remove-img-btn" onClick={() => setImage(null)} style={{ display: 'block', marginTop: '0.5rem', background: '#ff4757', color: '#fff', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '4px', cursor: 'pointer' }}>Remove Image</button>
                </div>
            )}
        </div>

        <button type="submit" className="auth-submit-btn">
          Publish Anonymously
        </button>
      </form>
    </div>
  );
};