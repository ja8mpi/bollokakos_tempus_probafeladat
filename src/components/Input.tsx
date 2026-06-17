export interface InputProps {
    name: string;
    showLabel?: boolean;
    labelText?: string;
    required?: boolean;
    placeholder?: string;
    type: React.HTMLInputTypeAttribute;
    id: string;
    sx?: string;
    inputStyles?: string;
    error?: string;
    children?: React.ReactNode
}

export default function Input({
                                  name,
                                  showLabel,
                                  labelText,
                                  required,
                                  placeholder,
                                  type,
                                  id,
                                  children,
                                  sx = "flex-col gap-y-2 mt-4",
                                  inputStyles = 'p-2 rounded-lg border-2 w-full',
                                  error,
                                  ...rest
                              }: InputProps) {
    return (
        <div className={`flex min-w-0 flex-1 ${sx}`}>
            {showLabel &&
                <label htmlFor={id}>
                    {labelText}
                    {required &&
                        <sup className="text-red-500 font-bold" aria-hidden="true">*</sup>}
                </label>}
            {
                children ?
                    <div className={"relative w-full"}>

                        <input name={name} id={id} type={type} placeholder={placeholder} className={inputStyles}
                               required={required} {...rest} />
                        {children}
                    </div>
                    :
                    <input name={name} id={id} type={type} placeholder={placeholder} className={inputStyles}
                           required={required} {...rest}/>
            }
            {error && (
                <p className="text-xs text-red-500 mt-1 font-medium animate-fadeIn">
                    {error}
                </p>
            )}
        </div>
    )
}