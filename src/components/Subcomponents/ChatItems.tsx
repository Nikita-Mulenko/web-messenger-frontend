import React from "react";

interface User {
    id: number;
    username: string;
    fullName: string;
    privatized: number | null;
    botId: number;
    botName: string;
    lastText: string;
}

interface ChatItemProps {
    user: User;
    managerId: number
    isActive: boolean;
    handleChatClick: (chatId: number, privatized: number | null, clientName: string, isClick: boolean) => void
    unreadChats: number[] | null
    searchFilter: string;
    folderFilter: string
}


class ChatItem extends React.Component<ChatItemProps, {}> {

    render() {
        let unreadMessage = ''
        if (this.props.unreadChats?.includes(this.props.user.id)) {
            unreadMessage = 'unread'
        }

        let cleanedFullName = (this.props.user?.fullName || "").replace(/\bNone\b/g, "").trim() || "Пользователь";

        let username = this.props.user.username
            ? `@${this.props.user.username}`
            : "*без @username*";
        let name = this.props.user.botName
            ? `${cleanedFullName} | ${username} (${this.props.user.botName})`
            : cleanedFullName;
        let nameForHeader = this.props.user.botName
            ? `${cleanedFullName} | ${username} `
            : cleanedFullName;
        let pinnedChat;
        if (this.props.user.privatized) {
            pinnedChat = String(this.props.user.privatized) === String(this.props.managerId)
                ? (<div className="pinned-chat pin-visible">
                    <i className="fa-solid fa-thumbtack"></i>
                </div>)
                : (
                    <div className="pinned-chat pin-visible not-mine-pin">
                        <i className="fa-solid fa-lock"></i>
                    </div>
                )
        }
        if (
            this.props.searchFilter &&
            !name.toLowerCase().includes(this.props.searchFilter.toLowerCase())
        ) {
            return null;
        }
        if (this.props.folderFilter !== "Все чаты") {
            if (
                this.props.folderFilter && !name.toLowerCase().includes(this.props.folderFilter.toLowerCase())
            ) {
                return null;
            }
        }



        return (

            <li
                className={`list-group-item chat-btn ${this.props.isActive ? "active" : unreadMessage}`}
                data-chat-id={this.props.user.id}
                data-manager-id={this.props.managerId}
                data-privatized={this.props.user.privatized}
                onClick={() =>
                    this.props.handleChatClick(this.props.user.id, this.props.user.privatized, nameForHeader, true)
                }
            >
                <div className="li-name-container">
                    <span className="chat-name">{name}</span>
                    {pinnedChat}
                </div>
                <span className={`li-span ${unreadMessage}`}>
                    {this.props.user.lastText}
                </span>
            </li>
        );
    }

}

export default ChatItem