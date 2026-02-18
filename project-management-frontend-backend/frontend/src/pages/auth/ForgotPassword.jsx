// import { useState } from "react";
// import { Link } from "react-router-dom";
// import authService from "../../services/authService";

// const ForgotPassword = () => {
//     const [email, setEmail] = useState("");
//     const [status, setStatus] = useState("idle"); 
//     const [message, setMessage] = useState("");

//     const onSubmit = async (e) => {
//         e.preventDefault();
//         setStatus("loading");
//         setMessage("");

//         try {
//             const response = await authService.forgotPassword(email);
//             setStatus("success");
//             setMessage(response.message);
//         } catch (error) {
//             setStatus("error");
//             setMessage(
//                 (error.response &&
//                     error.response.data &&
//                     error.response.data.message) ||
//                 error.message ||
//                 error.toString()
//             );
//         }
//     };

//     return (
//         <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
//             <div className="sm:mx-auto sm:w-full sm:max-w-sm">
//                 <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
//                     Forgot Password
//                 </h2>
//                 <p className="mt-2 text-center text-sm text-gray-600">
//                     Enter your email address and we'll send you a link to reset your password.
//                 </p>
//             </div>

//             <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
//                 <form className="space-y-6" onSubmit={onSubmit}>
//                     <div>
//                         <label
//                             htmlFor="email"
//                             className="block text-sm font-medium leading-6 text-gray-900"
//                         >
//                             Email address
//                         </label>
//                         <div className="mt-2">
//                             <input
//                                 id="email"
//                                 name="email"
//                                 type="email"
//                                 autoComplete="email"
//                                 required
//                                 value={email}
//                                 onChange={(e) => setEmail(e.target.value)}
//                                 className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
//                             />
//                         </div>
//                     </div>

//                     {status === "success" && (
//                         <div className="text-green-600 text-sm text-center">{message}</div>
//                     )}
//                     {status === "error" && (
//                         <div className="text-red-600 text-sm text-center">{message}</div>
//                     )}

//                     <div>
//                         <button
//                             type="submit"
//                             disabled={status === "loading"}
//                             className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50"
//                         >
//                             {status === "loading" ? "Sending..." : "Send Reset Link"}
//                         </button>
//                     </div>
//                 </form>

//                 <p className="mt-10 text-center text-sm text-gray-500">
//                     Remember your password?{" "}
//                     <Link
//                         to="/login"
//                         className="font-semibold leading-6 text-indigo-600 hover:text-indigo-500"
//                     >
//                         Login here
//                     </Link>
//                 </p>
//             </div>
//         </div>
//     );
// };

// export default ForgotPassword;


import { useState } from "react";
import { Link } from "react-router-dom";
import authService from "../../services/authService";
import { Mail, ArrowLeft, CheckCircle2, AlertCircle, Send } from 'lucide-react';

const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState("idle"); 
    const [message, setMessage] = useState("");

    const onSubmit = async (e) => {
        e.preventDefault();
        setStatus("loading");
        setMessage("");

        try {
            const response = await authService.forgotPassword(email);
            setStatus("success");
            setMessage(response.message);
        } catch (error) {
            setStatus("error");
            setMessage(
                (error.response &&
                    error.response.data &&
                    error.response.data.message) ||
                error.message ||
                error.toString()
            );
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg shadow-blue-500/30 mb-4">
                        <Mail className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Forgot Password?</h2>
                    <p className="text-gray-600 max-w-sm mx-auto">
                        No worries! Enter your email address and we'll send you a link to reset your password.
                    </p>
                </div>

                {/* Form Card */}
                <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 p-8 border border-gray-100">
                    <div className="space-y-5">
                        {/* Email Field */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                                Email address
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200"
                                    placeholder="you@example.com"
                                />
                            </div>
                        </div>

                        {/* Success Message */}
                        {status === 'success' && (
                            <div className="flex items-start gap-2 p-4 bg-green-50 border border-green-200 rounded-xl">
                                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-green-800">{message}</p>
                                    <p className="text-xs text-green-700 mt-1">Check your inbox and spam folder</p>
                                </div>
                            </div>
                        )}
                        
                        {/* Error Message */}
                        {status === 'error' && (
                            <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-xl">
                                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                                <p className="text-sm text-red-800">{message}</p>
                            </div>
                        )}

                        {/* Submit Button */}
                        <div>
                            <button
                                type="submit"
                                onClick={onSubmit}
                                disabled={status === 'loading'}
                                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 px-4 rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
                            >
                                {status === 'loading' ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-4 h-4" />
                                        Send Reset Link
                                    </>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Footer Link */}
                    <p className="mt-6 text-center text-sm text-gray-600">
                        Remember your password?{' '}
                        <Link
                            to="/login"
                            className="inline-flex items-center gap-1 font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
                        >
                            <ArrowLeft className="w-3 h-3" />
                            Login here
                        </Link>
                    </p>
                </div>

                {/* Help Text */}
                <div className="mt-6 text-center">
                    <p className="text-xs text-gray-500">
                        Didn't receive the email? Check your spam folder
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;