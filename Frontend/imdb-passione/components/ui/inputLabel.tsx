"use client";

import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { FieldError, FieldValues, Path, UseFormRegister } from "react-hook-form";

type InputFieldProps<TFormValues extends FieldValues> = {
    placeholder?: string;
    label: string;
    name: Path<TFormValues>; // Garante que 'name' seja uma chave válida do seu schema
    register: UseFormRegister<TFormValues>;
    error?: FieldError;
    type?: string;
    link?: string;
    linkText?: string;
};

export default function InputLabel<TFormValues extends FieldValues>({
    placeholder,
    label,
    name,
    register,
    type,
    link,
    linkText,
}: InputFieldProps<TFormValues>) {
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === "password";
    const inputType = isPassword && showPassword ? "text" : type;

    return (
        <div className="w-full py-3 rounded-lg">
            {link ? (
                <div className="w-full flex justify-between">
                    <p className="">{label}</p>
                    <a className="text-xs login-link" href={link}>
                        {linkText}
                    </a>
                </div>
            ) : (
                <p className="">{label}</p>
            )}

            <div className="relative w-full">
                <input
                    {...register(name)}
                    type={inputType}
                    placeholder={placeholder}
                    className={`w-full p-2 text-sm bg-input input-border focus:outline-none rounded-lg ${
                        isPassword ? "pr-10" : ""
                    }`}
                />

                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                        className="absolute right-3 top-1/2 -translate-y-1/2 opacity-70 hover:opacity-100 transition-opacity"
                    >
                        {showPassword ? <FiEye size={18} /> : <FiEyeOff size={18} />}
                    </button>
                )}
            </div>
        </div>
    );
}