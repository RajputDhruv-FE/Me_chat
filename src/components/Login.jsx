import { useDispatch } from "react-redux";
import { loginGoogle, loginEmail, registerEmail } from "../features/authSlice";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FcGoogle } from 'react-icons/fc';
import { HiChat } from 'react-icons/hi';

function Login() {
    const dispatch = useDispatch();
    const nav = useNavigate();
    const emailRef = useRef();
    const passRef = useRef();
    const [isNew, setIsNew] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        const creds = { email: emailRef.current.value, password: passRef.current.value };
        if (isNew) {
            dispatch(registerEmail(creds)).then(() => nav("/"));
        } else {
            dispatch(loginEmail(creds)).then(() => nav("/"));
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex flex-col items-center justify-center p-4">
            <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
                <div className="flex items-center justify-center mb-8">
                    <HiChat className="text-4xl text-blue-500 mr-2" />
                    <h1 className="text-3xl font-bold text-gray-800">Me Chat</h1>
                </div>

                <h2 className="text-2xl font-semibold text-center mb-6 text-gray-700">
                    {isNew ? "Create an Account" : "Welcome Back!"}
                </h2>

                <button
                    onClick={() => dispatch(loginGoogle()).then(() => nav("/"))}
                    className="w-full flex items-center justify-center gap-2 border border-gray-300 px-4 py-3 rounded-lg hover:bg-gray-50 transition duration-200 mb-6"
                >
                    <FcGoogle className="text-xl" />
                    <span className="text-gray-700">Continue with Google</span>
                </button>

                <div className="relative mb-6">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white text-gray-500">Or continue with email</span>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input
                        ref={emailRef}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                        placeholder="Email address"
                        type="email"
                        required
                    />
                    <input
                        ref={passRef}
                        type="password"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                        placeholder="Password"
                        required
                    />
                    <button className="bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-medium transition duration-200">
                        {isNew ? "Sign Up" : "Sign In"}
                    </button>
                </form>

                <p className="mt-6 text-center">
                    <span className="text-gray-600">
                        {isNew ? "Already have an account? " : "Don't have an account? "}
                    </span>
                    <span
                        className="text-blue-500 hover:text-blue-600 cursor-pointer font-medium"
                        onClick={() => setIsNew(!isNew)}
                    >
                        {isNew ? "Sign In" : "Sign Up"}
                    </span>
                </p>
            </div>
        </div>
    );
}

export default Login;



