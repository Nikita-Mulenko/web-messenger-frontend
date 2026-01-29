import React from "react";

interface EmodjiProps {
    isEmojiOpen: boolean;
    onEmojiClick: (emoji: string) => void;
    emojiRef: React.RefObject<HTMLDivElement | null>;
}


class Emodji extends React.Component<EmodjiProps, {}> {
    render() {

        let emojiPicker = this.props.isEmojiOpen
            ? "emojiPicker emojiPicker-visible"
            : "emojiPicker"

        const emojis = [
            "😀", "😃", "😄", "😁", "😆", "😅", "🤣", "😂",
            "🙂", "🙃", "😉", "😊", "😇", "🥰", "😍", "🤩",
            "😎", "🤓", "🧐", "😕", "😟", "🙁", "☹️", "😮",
            "😲", "😳", "🥺", "😢", "😭", "😤", "😠", "😡",
            "👍", "👎", "👏", "🙌", "🙏", "💪", "🤝", "💔",
            "🎉", "✨", "🔥", "💯", "❤️", "💖", "💙", "💚"
        ];

        return (
            <div ref={this.props.emojiRef} className={emojiPicker}>
                {emojis.map((e, i) => (
                    <div key={i} className="emoji" onClick={() => this.props.onEmojiClick(e)}>
                        {e}
                    </div>
                ))}
            </div>
        );
    }
}

export default Emodji;