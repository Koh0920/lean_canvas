import React, { useState, useEffect } from 'react';

type Props = {
    title: string;
    placeHolder: string;
    width: string;
    description: string;
};

const Box = (props: Props) => {
    const [text, setText] = useState('');
    const textAreaRef = React.useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        if (textAreaRef.current) {
            textAreaRef.current.style.height = 'auto'; // まず高さを自動に設定
            textAreaRef.current.style.height = `${textAreaRef.current.scrollHeight}px`; // スクロール高さに基づいて高さを再設定
        }
    }, [text]); // textが変更されるたびに高さを更新

    return (
        <div className={`flex flex-col min-h-[150px] min-w-[150px] border m-0 p-4 border-solid border-[#cecece]`} style={{ width: props.width }}>
            <div className="flex justify-between">
                <h3 className="m-2 p-0 font-bold">{props.title}</h3>
                <p className="m-2 p-0 text-[rgb(116,116,116)]">{props.description}</p>
            </div>
            <textarea
                ref={textAreaRef}
                placeholder={props.placeHolder}
                className="w-full grow resize-none overflow-hidden box-border" // resize-noneを追加してユーザーによるリサイズを防ぐ
                value={text}
                onChange={(e) => setText(e.target.value)}
                style={{ minHeight: '100px' }} // 最小高さを設定
            />
        </div>
    );
}

export default Box;
