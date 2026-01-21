import { useState } from 'react';
import PhoneAuth from './components/PhoneAuth';
import EmailAuth from './components/EmailAuth';
import './index.css';

function App() {
    const [authType, setAuthType] = useState('phone');

    return (
        <div className="min-h-screen flex items-center justify-center w-full px-4">
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl w-full max-w-md shadow-2xl relative overflow-hidden">
                {/* Decorative background blobs */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

                <h1 className="text-3xl font-bold text-center mb-6 text-white tracking-wide">
                    Welcome Back
                </h1>

                <div className="flex p-1 gap-1 bg-black/20 rounded-xl mb-8 relative z-10">
                    <button
                        className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${authType === 'phone'
                                ? 'bg-emerald-500 text-white shadow-lg'
                                : 'text-gray-400 hover:text-white'
                            }`}
                        onClick={() => setAuthType('phone')}
                    >
                        Phone
                    </button>
                    <button
                        className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${authType === 'email'
                                ? 'bg-indigo-500 text-white shadow-lg'
                                : 'text-gray-400 hover:text-white'
                            }`}
                        onClick={() => setAuthType('email')}
                    >
                        Email
                    </button>
                </div>

                <div className="transition-all duration-500 ease-in-out relative z-10">
                    {authType === 'phone' ? <PhoneAuth /> : <EmailAuth />}
                </div>
            </div>
        </div>
    );
}

export default App;
