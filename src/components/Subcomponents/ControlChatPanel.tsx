
import React from "react";
import Navigator from "../Navigator";
import { handlePrivatizeServer } from "../Functions";

interface controlChatPanelProps {
    privatized: number | null;
    chatId: number;
    token: string;
    apiUrl: string;
    managerId: number;
    isAdmin: boolean;
    changePrivatized: ({ endpointPrivatized, numberPrivatized, chatId }:
        { endpointPrivatized: string; numberPrivatized: number; chatId: number }) => void
    onDeleteChat: (chatId: number) => void;
    moreLimit: (chatId: number) => void

}

interface controlChatPanelState {
    isPanelOpen: boolean;
    privatized: number | null;
}

class ControlChatPanel extends React.Component<controlChatPanelProps, controlChatPanelState> {
    constructor(props: controlChatPanelProps) {
        super(props)
        this.state = {
            isPanelOpen: false,
            privatized: props.privatized,
        }
    }


    togglePanel = () => {
        this.setState(
            prevState => ({ isPanelOpen: !prevState.isPanelOpen })
        );
    };

    handlePrivatizeClick = async () => {
        let isMakingPublic = this.state.privatized === this.props.managerId;
        let endpoint = isMakingPublic ? 'unprivatizeChat' : 'privatizeChat';
        try {
            let res = await handlePrivatizeServer(this.props.apiUrl, endpoint, this.props.token, this.props.managerId, this.props.chatId, endpoint)
            if (res["success"]) {
                this.setState({
                    privatized: isMakingPublic ? null : this.props.managerId
                })
                alert(res['message'])
            } else {
                alert('Не удалось изменить статус чата');
            }
        } catch (err) {
            console.error('Ошибка при смене приватности чата:', err);
            alert('Ошибка при подключении к серверу');
        }
    }

    render() {
        let panel = this.state.isPanelOpen
            ? "control-chat-panel control-chat-panel-visible"
            : "control-chat-panel"

        let isPrivatized = this.state.privatized &&
            this.state.privatized !== null &&
            this.state.privatized !== undefined

        let isOwnedByMe = Number(this.state.privatized) === this.props.managerId;
        let btn = !isPrivatized
            ? <button className="privatizeBtn" onClick={
                this.handlePrivatizeClick
            }>Приватизировать чат</button>
            : (isOwnedByMe
                ? <button className="makePublicBtn" onClick={this.handlePrivatizeClick}>Сделать чат публичным</button>
                : ''
            )
        let isPrivatizedByMe = this.props.privatized === this.props.managerId;
        let isPrivatizedByOther = this.props.privatized !== null && !isPrivatizedByMe;


        return (
            <div className={panel}>
                <div className="control-panel-buttons" >
                    {this.props.isAdmin
                        ? <button className="deleteChatBtn"
                            onClick={() => this.props.onDeleteChat(this.props.chatId)}>
                            Удалить чат</button>
                        : ''
                    }

                    <button className="loadMoreBtn" onClick={() => this.props.moreLimit(this.props.chatId)}>Загрузить ещё сооб.</button>
                    {isPrivatizedByOther
                        ? ''
                        : btn}
                </div>
                <div className="open-close-control-panel" onClick={this.togglePanel}>
                    <i className="fa-solid fa-bars"></i>
                </div>
            </div>
        )

    }
}


export default Navigator(ControlChatPanel);







