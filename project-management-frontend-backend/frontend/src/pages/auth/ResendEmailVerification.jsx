import { useState } from "react";
import authService from "../../services/authService";

const ResendEmailVerification = () => {
    const [status, setStatus] = useState("idle"); // idle, loading, success, error
    const [message, setMessage] = useState("");

    const onResend = async () => {
        setStatus("loading");
        setMessage("");

        try {
            const response = await authService.resendEmailVerification();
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
        <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-sm text-center">
                <h2 className="mt-10 text-2xl font-bold leading-9 tracking-tight text-gray-900">
                    Resend Email Verification
                </h2>
                <p className="mt-2 text-sm text-gray-600">
                    If you didn't receive the verification email, you can request a new one.
                </p>
                <div className="mt-6">
                    {status === "success" && (
                        <div className="text-green-600 text-sm mb-4">{message}</div>
                    )}
                    {status === "error" && (
                        <div className="text-red-600 text-sm mb-4">{message}</div>
                    )}
                    <button
                        onClick={onResend}
                        disabled={status === "loading"}
                        className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50"
                    >
                        {status === "loading" ? "Sending..." : "Resend Verification Email"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ResendEmailVerification;
