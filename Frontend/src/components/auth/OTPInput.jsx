import { useRef } from "react";

export default function OTPInput({ value = "", onChange = () => {} }) {
  const inputRefs = useRef([]);

  const handleChange = (e, index) => {
    const digit = e.target.value.replace(/\D/g, "");

    if (!digit) {
      updateOtp("", index);
      return;
    }

    updateOtp(digit, index);

    if (index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const updateOtp = (digit, index) => {
    const otp = value.split("");

    while (otp.length < 6) otp.push("");

    otp[index] = digit;

    onChange(otp.join(""));
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (value[index]) {
        updateOtp("", index);
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    }

    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();

    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (!pasted) return;

    onChange(pasted);

    inputRefs.current[pasted.length - 1]?.focus();
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-300">
        Verification Code
      </label>

      <div className="flex justify-between gap-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <input
            key={index}
            ref={(el) => (inputRefs.current[index] = el)}
            value={value[index] || ""}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            onPaste={handlePaste}
            maxLength={1}
            inputMode="numeric"
            className="h-14 w-14 rounded-xl border border-slate-700 bg-slate-950 text-center text-xl font-semibold text-white outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />
        ))}
      </div>

      <div className="flex items-center justify-between text-sm">
        <p className="text-slate-500">
          Didn't receive the code?
        </p>

        <button
          type="button"
          className="text-indigo-400 hover:text-indigo-300"
        >
          Resend
        </button>
      </div>
    </div>
  );
}