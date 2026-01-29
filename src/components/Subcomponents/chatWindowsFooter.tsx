import React from "react";
import TemplatesPanel from "./templatesPanel";
import ChatFooterImput from "./chatFooterInput";
import Emodji from "./emoji";
import { sendMessage } from "../Functions";


interface changePrivatized {
    chatId: number;
    managerId: number | null;
    isPublic: boolean;

}

interface ChatFooterProps {
    apiUrl: string;
    token: string;
    chatId: number;
    managerId: number;
    managerLogin: string;
    privatized: number | null;
    samples: string[]
    getAllSample: () => void;
}


interface ChatFooterState {
    isEmojiOpen: boolean;
    message: string;
    textMessageValue: string;
}





class ChatFooter extends React.Component<ChatFooterProps, ChatFooterState> {
    emojiRef: React.RefObject<HTMLDivElement | null>

    constructor(props: ChatFooterProps) {
        super(props);
        this.emojiRef = React.createRef<HTMLDivElement | null>();
        this.state = {
            isEmojiOpen: false,
            message: '',
            textMessageValue: '',
        };
    }

    handleClickOutside = (event: MouseEvent) => {
        const emojiNode = this.emojiRef.current;
        const emojiBtn = document.getElementById("emojiBtn");
        if (
            emojiNode &&
            !emojiNode.contains(event.target as Node) &&
            emojiBtn &&
            !emojiBtn.contains(event.target as Node)
        ) {
            this.setState({ isEmojiOpen: false });
        }
    };

    toggleEmoji = () => {
        this.setState(prev => ({ isEmojiOpen: !prev.isEmojiOpen }));
    };

    handleSampleClick = (sample: string) => {
        let textArea = this.state.textMessageValue;
        textArea += sample;
        this.setState({ textMessageValue: textArea });
    }

    sendTextFromManager = async () => {
        let textArea = this.state.textMessageValue
        if (textArea.trim() === "") return
        let text = textArea
        let photo = null
        await sendMessage(this.props.token,
            this.props.apiUrl,
            this.props.chatId,
            this.props.managerId,
            this.props.managerLogin,
            text,
            photo,
            ""
        )

        this.setState({ textMessageValue: "" })
    }

    changeTextValue = (e: any) => {
        let chengeText = e.target.value
        this.setState({ textMessageValue: chengeText })
    }

    handleEmojiClick = (emoji: string) => {
        let textArea = this.state.textMessageValue;
        textArea += emoji;
        this.setState({ textMessageValue: textArea });
    };

    render() {
        let isPrivatizedByMe = this.props.privatized === this.props.managerId;
        let isPrivatizedByOther = this.props.privatized !== null && !isPrivatizedByMe;

        if (isPrivatizedByOther) return null;

        if (this.props.chatId === null || this.props.chatId === 0) return null;

        return (
            <div className="chat-footer">
                <TemplatesPanel
                    apiUrl={this.props.apiUrl}
                    token={this.props.token}
                    getAllSample={this.props.getAllSample}
                    samples={this.props.samples}
                    handleSampleClick={this.handleSampleClick}
                />
                <ChatFooterImput
                    token={this.props.token}
                    apiUrl={this.props.apiUrl}
                    chatId={this.props.chatId}
                    managerId={this.props.managerId}
                    managerLogin={this.props.managerLogin}
                    textMessageValue={this.state.textMessageValue}
                    isEmojiOpen={this.state.isEmojiOpen}
                    onSendData={this.toggleEmoji}
                    sendTextFromManager={this.sendTextFromManager}
                    changeTextValue={this.changeTextValue}
                />

                <Emodji
                    isEmojiOpen={this.state.isEmojiOpen}
                    emojiRef={this.emojiRef}
                    onEmojiClick={this.handleEmojiClick}
                />
            </div>
        );
    }
}

export default ChatFooter;