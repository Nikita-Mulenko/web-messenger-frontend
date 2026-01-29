import React from "react";

import ChatsWindows from './Subcomponents/chatWindow'
import ChatHeader from "./Subcomponents/ChatWindowHeader";
import ChatFooter from "./Subcomponents/chatWindowsFooter";

interface Message {
    id: number;
    senderId: number;
    text: string;
    fromWho: string;
    datetime: string;
    chatId: number,
    photo?: string | null;
    saveAs?: "file" | null;
    login?: string;

}


interface ChatWindowProps {
    apiUrl: string;
    chatId: number;
    clientName: string;
    isAdmin: boolean;
    token: string
    privatized: number | null
    messagesLimit: number
    managerId: number;
    managerLogin: string
    messages: Message[];
    samples: string[];
    loadChatMessages: () => void
    changePrivatized: ({ endpointPrivatized, numberPrivatized, chatId }:
        { endpointPrivatized: string; numberPrivatized: number; chatId: number }) => void
    onDeleteChat: (chatId: number) => void
    moreLimit: (chatId: number) => void
    loadMoreMessages: (messages: Message[]) => void
    getAllSample: () => void

}


class ChatWindowSide extends React.Component<ChatWindowProps, {}> {
    constructor(props: ChatWindowProps) {
        super(props)

    }

    render() {
        return (
            <div className="chat-window chat-window-content">
                <div className="chat-window-content active" data-chat-id="${chatId}">

                    <div className="chat-header">

                        <ChatHeader
                            apiUrl={this.props.apiUrl}
                            token={this.props.token}
                            chatId={this.props.chatId}
                            clientName={this.props.clientName}
                            privatized={this.props.privatized}
                            managerId={this.props.managerId}
                            isAdmin={this.props.isAdmin}
                            changePrivatized={this.props.changePrivatized}
                            onDeleteChat={this.props.onDeleteChat}
                            moreLimit={this.props.moreLimit}

                        />
                    </div>

                    <div className="chat-messages">
                        {this.props.chatId ? (
                            <ChatsWindows
                                key={this.props.chatId}
                                userId={this.props.chatId}
                                apiUrl={this.props.apiUrl}
                                token={this.props.token}
                                messages={this.props.messages}
                                messagesLimit={this.props.messagesLimit}
                                loadChatMessages={this.props.loadChatMessages}
                                loadMoreMessages={this.props.loadMoreMessages}

                            />
                        ) : (
                            <div className="check-chats-message">Выберите чат из списка слева и начните работу.</div>
                        )}
                    </div>


                    <ChatFooter
                        apiUrl={this.props.apiUrl}
                        token={this.props.token}
                        chatId={this.props.chatId}
                        managerId={this.props.managerId}
                        managerLogin={this.props.managerLogin}
                        samples={this.props.samples}

                        privatized={this.props.privatized}

                        getAllSample={this.props.getAllSample}
                    />
                </div>
            </div>
        )
    }
}

export default ChatWindowSide