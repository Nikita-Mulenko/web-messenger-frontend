import React from "react";
import { loadMessages } from '../Functions'
import ControlChatPanel from './ControlChatPanel'


interface ChatHeaderProps {
    apiUrl: string;
    token: string;
    chatId: number | null;
    clientName: string;
    privatized: number | null;
    managerId: number;
    isAdmin: boolean;
    changePrivatized: ({ endpointPrivatized, numberPrivatized, chatId }:
        { endpointPrivatized: string; numberPrivatized: number; chatId: number }) => void

    onDeleteChat: (chatId: number) => void
    moreLimit: (chatId: number) => void
}



class ChatHeader extends React.Component<ChatHeaderProps, {}> {
    constructor(props: ChatHeaderProps) {
        super(props)

    }







    render() {
        if (this.props.chatId === null || this.props.chatId === 0) return null;

        return (
            <div className="chat-header">
                <div className="chat-header-name-panel">
                    <div className="back-to-chats-btn"><i className="fa-solid fa-angle-left"></i>&nbsp;Чаты</div>
                    <div className="chat-header-client-name">{this.props.clientName}</div>
                    <div className="chat-header-empty"></div>
                </div>

                <ControlChatPanel
                    privatized={this.props.privatized}
                    chatId={this.props.chatId}
                    token={this.props.token}
                    apiUrl={this.props.apiUrl}
                    managerId={this.props.managerId}
                    isAdmin={this.props.isAdmin}
                    changePrivatized={this.props.changePrivatized}
                    onDeleteChat={this.props.onDeleteChat}
                    moreLimit={this.props.moreLimit}
                />
            </div>
        )

    }
}

export default ChatHeader