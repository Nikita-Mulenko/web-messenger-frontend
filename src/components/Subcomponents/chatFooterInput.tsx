import React from "react";
import { sendMessage } from "../Functions";
import PreviewModal from "./previewModal";


interface ChatFooterImputProps {
    token: string;
    apiUrl: string;
    chatId: number
    managerId: number
    managerLogin: string;
    textMessageValue: string
    onSendData: () => void;
    sendTextFromManager: () => void;
    changeTextValue: (e: any) => void;
    isEmojiOpen: boolean;
}

interface ChatFooterInputState {
    preview: string | null;
    selectedFile: File | null
    isSending: boolean;
    isModulOpen: boolean;
    file: File | null;
    input_textarea: string
}


class ChatFooterImput extends React.Component<ChatFooterImputProps, ChatFooterInputState> {
    private fileInputRef: React.RefObject<HTMLInputElement | null>
    setAsyncState = (newState: any) =>
        new Promise((resolve: any) => this.setState(newState, resolve));

    constructor(props: ChatFooterImputProps) {
        super(props);
        this.state = {
            preview: null,
            isSending: false,
            isModulOpen: false,
            selectedFile: null,
            file: null,
            input_textarea: ""
        };
        this.fileInputRef = React.createRef();
    }



    toggleBtn = () => {
        this.props.onSendData();
    }
    openModal = () => {
        this.setState({ isModulOpen: true });
    };

    attachBtn = () => {
        this.fileInputRef.current?.click();
    };

    getFile = async (file: File) => {
        await this.setAsyncState({ file: file })
    }

    sevedCurentFile = () => {
        let file = this.fileInputRef.current?.files?.[0]

        if (!file) {
            return
        }

        if (!file.type.startsWith("image/")) {
            alert("Можно выбрать только фото!");
            return;
        }
        this.getFile(file)
        this.openModal()

    }
    closeModal = () => {
        this.setState({ isModulOpen: false, file: null });
        if (this.fileInputRef.current) {
            this.fileInputRef.current.value = ''
        }
    };


    render() {
        let emojiBtn = this.props.isEmojiOpen
            ? "emoji-button-active"
            : ""

        return (
            <div className="chat-footer-inputs">

                <button className="attachBtn" id="attachBtn" onClick={this.attachBtn}>
                    <i className="fa-solid fa-paperclip"></i>
                </button>

                <input
                    type="file"
                    accept="image/jpeg, image/png"
                    ref={this.fileInputRef}
                    style={{ display: "none" }}
                    onChange={this.sevedCurentFile}
                />

                {this.state.isModulOpen
                    ? < PreviewModal
                        token={this.props.token}
                        apiUrl={this.props.apiUrl}
                        chatId={this.props.chatId}
                        managerId={this.props.managerId}
                        managerLogin={this.props.managerLogin}
                        file={this.state.file}
                        closeModal={this.closeModal}
                        isModulOpen={this.state.isModulOpen}
                    />
                    : null}




                <textarea
                    id="messageInput"
                    placeholder="Сообщение"
                    value={this.props.textMessageValue}
                    onChange={this.props.changeTextValue}

                />

                <button id="emojiBtn" className={emojiBtn} onClick={() => this.toggleBtn()}>
                    <i className="fa-solid fa-face-smile"></i>
                </button>

                <button id="sendTextBtn" onClick={this.props.sendTextFromManager}>
                    <i className="fa-solid fa-paper-plane"></i>
                </button>
            </div>
        )
    }
}
export default ChatFooterImput