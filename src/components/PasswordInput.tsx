import Input, {type InputProps} from "./Input.tsx";
import {useState} from "react";
import {Eye, EyeOff} from "lucide-react";


export default function PasswordInput({type,...rest}: InputProps){

    const [showPassword, setShowPassword] = useState(false);

    return (
        <>
            <Input
                type={showPassword ? 'text' : type}
                {...rest}
            >
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 focus:outline-none"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                    {showPassword ? (
                        <EyeOff className="h-5 w-5" aria-hidden="true"/>
                    ) : (
                        <Eye className="h-5 w-5" aria-hidden="true"/>
                    )}
                </button>
            </Input>


        </>
    );
}