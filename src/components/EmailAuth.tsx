import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { BsEnvelopeFill, BsShieldLockFill } from 'react-icons/bs';
import { CgSpinner } from 'react-icons/cg';

const EmailAuth = () => {
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [generatedOtp, setGeneratedOtp] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [showOTP, setShowOTP] = useState(false);
    const [success, setSuccess] = useState(false);

    // EmailJS helper to generate a random 6-digit code
    const generateOTP = () => {
        return Math.floor(100000 + Math.random() * 900000).toString();
    };

    const sendEmail = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const code = generateOTP();
        setGeneratedOtp(code);

        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        const templateParams = {
            // IMPORTANT: 'to_email' must be set as the variable for 'To Name' or 'To Email' in your EmailJS template settings
            email: email,
            passcode: code,
        };
        console.log(templateParams);

        emailjs.send(serviceId, templateId, templateParams, publicKey)
            .then((response: any) => {
                console.log('SUCCESS!', response.status, response.text);
                setLoading(false);
                setShowOTP(true);
                alert('OTP sent to your email!');
            }, (err: any) => {
                console.log('FAILED...', err);
                setLoading(false);
                alert('Failed to send email. Check your EmailJS config.');
            });
    };

    const verifyOtp = () => {
        if (otp === generatedOtp) {
            setSuccess(true);
        } else {
            alert('Invalid OTP. Please try again.');
        }
    };

    return (
        <div className="w-full">
            {success ? (
                <div className="text-center text-white">
                    <h2 className="text-2xl font-bold mb-4">Login Success!</h2>
                    <p>Welcome, your email is verified.</p>
                </div>
            ) : (
                <div className="flex flex-col gap-4">
                    {showOTP ? (
                        <>
                            <div className="bg-white/10 p-4 rounded-full mx-auto mb-2 text-indigo-400 w-fit">
                                <BsShieldLockFill size={30} />
                            </div>
                            <label htmlFor="otp" className="font-bold text-xl text-white text-center">
                                Enter Email OTP
                            </label>
                            <input
                                type="text"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all"
                                placeholder="Enter 6-digit code"
                            />
                            <button
                                onClick={verifyOtp}
                                disabled={loading}
                                className="bg-indigo-500 w-full flex gap-1 items-center justify-center py-3 text-white rounded-lg hover:bg-indigo-600 transition duration-200 mt-2 font-semibold shadow-lg shadow-indigo-500/30"
                            >
                                {loading && <CgSpinner size={20} className="animate-spin" />}
                                <span>Verify OTP</span>
                            </button>
                        </>
                    ) : (
                        <>
                            <div className="bg-white/10 p-4 rounded-full mx-auto mb-2 text-indigo-400 w-fit">
                                <BsEnvelopeFill size={30} />
                            </div>
                            <label htmlFor="" className="font-bold text-xl text-white text-center">
                                Verify your Email
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all text-lg"
                                placeholder="Enter your email"
                            />
                            <button
                                onClick={sendEmail}
                                disabled={loading}
                                className="bg-indigo-500 w-full flex gap-1 items-center justify-center py-3 text-white rounded-lg hover:bg-indigo-600 transition duration-200 mt-2 font-semibold shadow-lg shadow-indigo-500/30"
                            >
                                {loading && <CgSpinner size={20} className="animate-spin" />}
                                <span>Send code via Email</span>
                            </button>
                        </>
                    )}
                </div>
            )}
        </div>
    );
};

export default EmailAuth;
