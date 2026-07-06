import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, User } from "lucide-react";

import AuthLogo from "../components/auth/AuthLogo";
import AuthCard from "../components/auth/AuthCard";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import OTPInput from "../components/auth/OTPInput";

import PasswordInput from "../components/auth/PasswordInput";
import OAuthButtons from "../components/auth/OAuthButtons";
import AuthDivider from "../components/auth/AuthDivider";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    otp: "",
    password: "",
    confirmPassword: "",
  });

  const [otpSent, setOtpSent] = useState(false);
  const [timer] = useState(60);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const sendOTP = () => {
    // Backend later
    setOtpSent(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md space-y-8">

        <AuthLogo />

        <AuthCard>

          <h2 className="text-3xl font-bold text-white">
            Create Account
          </h2>

          <p className="mt-2 text-slate-400">
            Start sending personalized cold emails.
          </p>

          {/* Name */}

          <div className="mt-8">

            <Input
              label="Full Name"
              name="name"
              placeholder="Aditya Mishra"
              value={form.name}
              onChange={handleChange}
              icon={<User size={18} />}
            />

          </div>

          {/* Email */}

       <div className="mt-6">

  <Input
    label="Email Address"
    name="email"
    placeholder="aditya@gmail.com"
    value={form.email}
    onChange={handleChange}
    icon={<Mail size={18} />}
  />

  <Button
    className="mt-4"
    onClick={sendOTP}
  >
    {otpSent ? "Resend OTP" : "Send OTP"}
  </Button>

</div>

          {/* OTP */}

          {otpSent && (

            <div className="mt-6">

              <OTPInput
                value={form.otp}
                onChange={(otp) =>
                  setForm((prev) => ({
                    ...prev,
                    otp,
                  }))
                }
              />

              <div className="mt-4 flex items-center justify-between">

                <p className="text-sm text-slate-500">
                  Code sent to your email
                </p>

                <span className="text-sm text-indigo-400">
                  00:{timer}
                </span>

              </div>

            </div>

          )}
          {/* Password */}

<div className="mt-6">

  <PasswordInput
    label="Password"
    placeholder="Enter your password"
    value={form.password}
    onChange={(e) =>
      setForm((prev) => ({
        ...prev,
        password: e.target.value,
      }))
    }
  />

</div>

{/* Confirm Password */}

<div className="mt-6">

  <PasswordInput
    label="Confirm Password"
    placeholder="Confirm password"
    value={form.confirmPassword}
    onChange={(e) =>
      setForm((prev) => ({
        ...prev,
        confirmPassword: e.target.value,
      }))
    }
  />

</div>

{/* Terms */}

<div className="mt-6 flex items-start gap-3">

  <input
    type="checkbox"
    className="mt-1 h-4 w-4 accent-indigo-600"
  />

  <p className="text-sm text-slate-400 leading-6">

    I agree to the{" "}

    <button
      type="button"
      className="text-indigo-400 hover:text-indigo-300"
    >
      Terms of Service
    </button>

    {" "}and{" "}

    <button
      type="button"
      className="text-indigo-400 hover:text-indigo-300"
    >
      Privacy Policy
    </button>

  </p>

</div>

{/* Register Button */}

<div className="mt-8">

  <Button type="submit">

    Create Account

  </Button>

</div>

<AuthDivider />

<OAuthButtons />

<div className="mt-8 text-center">

  <span className="text-slate-400">

    Already have an account?

  </span>

  <Link
    to="/login"
    className="ml-2 text-indigo-400 hover:text-indigo-300 font-medium"
  >
    Login
  </Link>

</div>

        </AuthCard>

      </div>

    </div>
  );

  
}

