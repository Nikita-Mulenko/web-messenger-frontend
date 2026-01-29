import React from "react";
import { loadMessages } from '../Functions'
import RenderedMessage from './message'

interface SocketMessage {
    id: number;
    from_who: string
    text: string;
    photo: string | null;
    save_as: "file" | null;
    login?: string;
    datetime: string;
}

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

interface WindowsChatsProps {
    userId: number;
    apiUrl: string;
    token: string
    messagesLimit: number
    messages: Message[];
    loadChatMessages: () => void
    loadMoreMessages: (messages: Message[]) => void

}
interface WindowsChatsState {
    lengthMessages: number | null
    soketMessage: SocketMessage[]
    loading: boolean;
    error: string | null;
}

class ChatsWindows extends React.Component<WindowsChatsProps, WindowsChatsState> {
    chatRef: React.RefObject<HTMLDivElement | null>;

    constructor(props: WindowsChatsProps) {
        super(props)
        this.chatRef = React.createRef<HTMLDivElement>();
        this.state = {
            soketMessage: [],
            loading: false,
            error: null,
            lengthMessages: 100

        }
    }

    componentDidMount() {
        this.props.loadChatMessages();
    }

    async componentDidUpdate(prevProps: WindowsChatsProps, prevState: WindowsChatsState) {
        if (prevProps.messages !== this.props.messages) {
            this.scrollToBottom();
        }

        if (prevProps.messagesLimit !== this.props.messagesLimit) {
            let data = await loadMessages(this.props.apiUrl, this.props.token, this.props.userId, 0, this.props.messagesLimit);
            if (data.length <= (this.state.lengthMessages ?? 0)) {
                alert("Больше сообщений нет");
                return;
            }
            this.props.loadMoreMessages(data || [])
            this.setState({
                lengthMessages: data.length,
            });
            alert("Сообщения подгружены")
        }
    }



    scrollToBottom = () => {
        const container = this.chatRef.current;
        if (container) {
            container.scrollTop = container.scrollHeight;
        }
    };

    render() {
        if (this.state.loading) return <div>Загрузка...</div>;
        if (this.state.error) return <div>{this.state.error}</div>;

        return (
            <div
                ref={this.chatRef}
                className="chat-messages">
                {this.props.messages.map((msg) => (

                    <RenderedMessage key={msg.id} msg={msg} />
                ))}
            </div>
        );
    }

}
export default ChatsWindows