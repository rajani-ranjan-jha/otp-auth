import { useState } from 'react';
import { auth } from '../firebase.config';
import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';
import { BsFillTelephoneFill, BsShieldLockFill } from 'react-icons/bs';
import { CgSpinner } from 'react-icons/cg';

declare global {
    interface Window {
        recaptchaVerifier: any;
        confirmationResult: any;
    }
}

const PhoneAuth = () => {
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);
    const [showOTP, setShowOTP] = useState(false);
    const [user, setUser] = useState(null);

    function onCaptchVerify() {
        if (!window.recaptchaVerifier) {
            window.recaptchaVerifier = new RecaptchaVerifier(
                auth,
                'recaptcha-container',
                {
                    size: 'invisible',
                    callback: (response: any) => {
                        onSignup();
                    },
                    'expired-callback': () => { },
                }
            );
        }
    }

    function onSignup() {
        setLoading(true);
        onCaptchVerify();

        const appVerifier = window.recaptchaVerifier;
        const formatPh = '+' + phone;

        signInWithPhoneNumber(auth, formatPh, appVerifier)
            .then((confirmationResult) => {
                window.confirmationResult = confirmationResult;
                setLoading(false);
                setShowOTP(true);
                alert('OTP sended successfully!');
            })
            .catch((error) => {
                console.log(error);
                setLoading(false);
                alert('Error sending OTP. Check console for details.');
            });
    }

    function onOTPVerify() {
        setLoading(true);
        window.confirmationResult
            .confirm(otp)
            .then(async (res: any) => {
                console.log(res);
                setUser(res.user);
                setLoading(false);
            })
            .catch((err: any) => {
                console.log(err);
                setLoading(false);
                alert('Invalid OTP');
            });
    }

    return (
        <div className="w-full">
            <div id="recaptcha-container"></div>
            {user ? (
                <div className="text-center text-white">
                    <h2 className="text-2xl font-bold mb-4">Login Success!</h2>
                    <p>Welcome, your phone number is verified.</p>
                </div>
            ) : (
                <div className="flex flex-col gap-4">
                    {showOTP ? (
                        <>
                            <div className="bg-white/10 p-4 rounded-full mx-auto mb-2 text-emerald-400 w-fit">
                                <BsShieldLockFill size={30} />
                            </div>
                            <label htmlFor="otp" className="font-bold text-xl text-white text-center">
                                Enter your OTP
                            </label>
                            <input
                                type="text"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-all"
                                placeholder="Enter 6-digit code"
                            />
                            <button
                                onClick={onOTPVerify}
                                disabled={loading}
                                className="bg-emerald-500 w-full flex gap-1 items-center justify-center py-3 text-white rounded-lg hover:bg-emerald-600 transition duration-200 mt-2 font-semibold shadow-lg shadow-emerald-500/30"
                            >
                                {loading && <CgSpinner size={20} className="animate-spin" />}
                                <span>Verify OTP</span>
                            </button>
                        </>
                    ) : (
                        <>
                            <div className="bg-white/10 p-4 rounded-full mx-auto mb-2 text-emerald-400 w-fit">
                                <BsFillTelephoneFill size={30} />
                            </div>
                            <label htmlFor="" className="font-bold text-xl text-white text-center">
                                Verify your phone number
                            </label>
                            <div className="relative">
                                <div className="absolute top-3 left-3 text-gray-300 pointer-events-none text-lg">
                                    +
                                </div>
                                <input
                                    type="tel"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    className="w-full pl-8 pr-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-all text-lg"
                                    placeholder="Enter phone number (e.g. 1234567890)"
                                />
                            </div>
                            <button
                                onClick={onSignup}
                                disabled={loading}
                                className="bg-emerald-500 w-full flex gap-1 items-center justify-center py-3 text-white rounded-lg hover:bg-emerald-600 transition duration-200 mt-2 font-semibold shadow-lg shadow-emerald-500/30"
                            >
                                {loading && <CgSpinner size={20} className="animate-spin" />}
                                <span>Send code via SMS</span>
                            </button>
                        </>
                    )}
                </div>
            )}
        </div>
    );
};

export default PhoneAuth;
