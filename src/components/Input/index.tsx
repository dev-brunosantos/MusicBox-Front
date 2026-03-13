"use client";

import { InputHTMLAttributes, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    isPassword?: boolean;
}

export const InputComponent = ({
    label,
    isPassword,
    ...rest
}: InputProps) => {

    const [inputType, setInputType] = useState("password");

    const verSenha = () => {
        setInputType(inputType === "password" ? "text" : "password")
    }

    if (isPassword) {
        return (
            <div className="w-full">
                <label htmlFor="" className="font-bold">{label}</label>
                <div className="w-full h-13 border border-gray-300 rounded-md flex justify-center relative mt-1">
                    <input
                        className="w-full px-3"
                        type={inputType}
                        {...rest}
                    />

                    <button 
                        onClick={verSenha}
                        className="p-2 items-center justify-center absolute right-0 top-1/2 -translate-y-1/2"
                    >
                        {inputType === "password" ? <FaEyeSlash size={33} /> : <FaEye size={30} />}
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="w-full">
            <label htmlFor="" className="font-bold">{label}</label>
            <div className="w-full h-13 border border-gray-300 rounded-md flex justify-center relative mt-1">
                <input
                    className="w-full px-3"
                    type="text"
                    {...rest}
                />
            </div>
        </div>
    )
}