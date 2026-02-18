import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import authService from "../../services/authService";

const VerifyEmail = () => {
    const { verificationToken } = useParams();
    const [status, setStatus] = useState("verifying");
    const [message, setMessage] = useState("");

    useEffect(() => {
        const verify = async () => {
            try {
                const response = await authService.verifyEmail(verificationToken);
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

        if (verificationToken) {
            verify();
        }
    }, [verificationToken]);

    return (
        <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-sm text-center">
                <h2 className="mt-10 text-2xl font-bold leading-9 tracking-tight text-gray-900">
                    Email Verification
                </h2>
                <div className="mt-6">
                    {status === "verifying" && <p>Verifying your email...</p>}
                    {status === "success" && (
                        <div>
                            <p className="text-green-600 font-semibold">{message}</p>
                            <p className="mt-4">
                                <Link
                                    to="/login"
                                    className="font-semibold text-indigo-600 hover:text-indigo-500"
                                >
                                    Proceed to Login
                                </Link>
                            </p>
                        </div>
                    )}
                    {status === "error" && (
                        <div>
                            <p className="text-red-600 font-semibold">{message}</p>
                            <p className="mt-4">
                                <Link
                                    to="/login"
                                    className="font-semibold text-indigo-600 hover:text-indigo-500"
                                >
                                    Back to Login
                                </Link>
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default VerifyEmail;
