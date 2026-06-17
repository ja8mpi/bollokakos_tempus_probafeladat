interface DividerProps  {
    text: string;
}

const Divider = ({text}: DividerProps) => {
    return (
        <div className="flex items-center my-6">
            <div className="grow border-t border-gray-300"></div>

            <span className="shrink mx-4 text-gray-500 text-sm font-medium">
        {text}
      </span>

            <div className="grow border-t border-gray-300"></div>
        </div>
    );
}

export default Divider;