import React, { Component } from "react";
import ChatItem from './ChatItems'


interface clientsChat {
    id: number;
    username: string;
    fullName: string;
    privatized: number | null;
    botId: number;
    botName: string;
    lastText: string;
}


interface ChatListProps {
    apiUrl: string;
    token: string;
    activeChatId: number;
    managerId: number;
    clients: clientsChat[];
    unreadChats: number[] | null;
    managerLogin: string;
    searchFilter: string;
    folderFilter: string;
    handleChatClick: (chatId: number, privatized: number | null, clientName: string, isClick: boolean) => void
    loadChats: () => void;
}

class ChatList extends Component<ChatListProps, {}> {
    constructor(props: ChatListProps) {
        super(props)
        this.state = {
        }
    }
    async componentDidMount() {
        this.props.loadChats();
    }

    handleChatClick = (chatId: number, privatized: number | null, clientName: string) => {
        this.props.handleChatClick(chatId, privatized, clientName, true)
    };



    render() {
        let privatChats: clientsChat[] = []
        let regularChats: clientsChat[] = []
        for (let i = 0; i < this.props.clients.length; i++) {
            let user = this.props.clients[i]
            if (user?.privatized === this.props.managerId) {
                privatChats.push(user)
            }
            else {
                regularChats.push(user)
            }
        }

        return (
            <ul className="list-group" id="chat-list">
                {privatChats.map(user => (
                    <ChatItem
                        key={user.id}
                        user={user}
                        isActive={this.props.activeChatId === user.id}
                        handleChatClick={this.props.handleChatClick}
                        unreadChats={this.props.unreadChats}
                        managerId={this.props.managerId}
                        searchFilter={this.props.searchFilter}
                        folderFilter={this.props.folderFilter}
                    />
                ))}
                {regularChats.map(user => (
                    <ChatItem
                        key={user.id}
                        user={user}
                        isActive={this.props.activeChatId === user.id}
                        handleChatClick={this.props.handleChatClick}
                        unreadChats={this.props.unreadChats}
                        managerId={this.props.managerId}
                        searchFilter={this.props.searchFilter}
                        folderFilter={this.props.folderFilter}
                    />
                ))}
            </ul>
        );
    }
}

export default ChatList;