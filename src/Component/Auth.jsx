import { useState } from 'react';

export const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if(isLogin) {
            console.log("Logging in anonymously:", username);
        } else {
            console.log("Registering profile cleanly without tracking:", username);
        }
    };

    return (
        <div className="auth-container">
            <h2>{isLogin ? 'Secure Login' : 'Create Anonymous Identity'}</h2>
            <p className="auth-warning">
                {isLogin 
                    ? 'Enter your anonymous account credentials.' 
                    : 'Do NOT use personal emails, phone numbers, or names. Create a fully randomized alias.'}
            </p>

            <form onSubmit={handleSubmit} className="auth-form">
                <div className="form-group">
                    <label>Anonymous Username</label>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="e.g. citizen_x99"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Secure Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                    />
                </div>
                <button type="submit" className="auth-submit-btn">{isLogin ? 'Login' : 'Register Securely'}</button>
            </form>
            <button className="toggle-auth-btn" onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? "Don't have an account? Sign Up" : 'Already have an account? Log In'}
            </button>
        </div>
    );
}; 