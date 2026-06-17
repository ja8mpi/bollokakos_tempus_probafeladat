interface ButtonProps {
    text: string;
    type: "submit" | "reset" | "button"
    styles?: string;
    leftIcon?: React.ReactNode
    rightIcon?: React.ReactNode
}

export default function Button({text, type, styles, leftIcon,rightIcon}:ButtonProps){
    return (
        <button type={type}
                className={styles}>
            {leftIcon}
            {text}
            {rightIcon}
        </button>

    )
}