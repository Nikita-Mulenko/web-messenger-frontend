import React from "react";
import ChatList from './Subcomponents/chatList'
import BotChatFolders from "./Subcomponents/BotChatFolders";
import Notifications from "./Subcomponents/Notifications";

interface clientsChat {
  id: number;
  username: string;
  fullName: string;
  privatized: number | null;
  botId: number;
  botName: string;
  lastText: string;
}


interface IFolder {
  bot_name: string;
  pic?: string | null;
}


interface ChatSidebarProps {
  apiUrl: string;
  token: string
  activeChatId: number;
  managerId: number
  managerName: string;
  folders: IFolder[]
  clients: clientsChat[];

  unreadChats: number[] | null;
  getChatFolders: () => void;
  isProfilePanelActive: () => void
  handleChatClick: (chatId: number, privatized: number | null, clientName: string, isClick: boolean) => void
  loadChats: () => void;
}
interface ChatSidebarState {
  isProfilePanelActive: boolean;
  isBCFPanelActive: boolean;
  isNotifActive: boolean;
  searchFilter: string;
  folderFilter: string;
}

class ChatlistSide extends React.Component<ChatSidebarProps, ChatSidebarState> {
  constructor(props: (ChatSidebarProps)) {
    super(props)

    let savedNotifState = localStorage.getItem("isNotifActive");
    this.state = {
      isProfilePanelActive: false,
      isBCFPanelActive: false,
      isNotifActive: savedNotifState ? JSON.parse(savedNotifState) : false,
      searchFilter: '',
      folderFilter: '',
    }
  }

  toggleBCFPanel = () => {
    this.setState(prev => ({
      isBCFPanelActive: !prev.isBCFPanelActive
    }));
  }

  toggleNotif = () => {
    console.log("toggleNotif")
    this.setState(
      prev => {
        let newValue = !prev.isNotifActive;
        localStorage.setItem("isNotifActive", JSON.stringify(newValue));
        return { isNotifActive: newValue };
      }
    );
  };

  handleSearchFilter = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ searchFilter: e.target.value });
  };

  handleFolderFilter = (dataFolderFilter: string) => {
    this.setState({ folderFilter: dataFolderFilter });
  };

  render() {
    return (
      <div className="chat-list">
        <div className="chat-list-header">
          <div className="profile-btn" onClick={this.props.isProfilePanelActive} ><i className="fa-solid fa-user"></i></div>
          <div className={`folders-btn ${this.state.isBCFPanelActive ? "active" : ""}`} onClick={this.toggleBCFPanel}><i className="fa-solid fa-folder-open"></i></div>
          <div className="search">
            <input type="text" id="search-input" className="search-input" placeholder="Поиск"
              value={this.state.searchFilter}
              onChange={this.handleSearchFilter}
            />
          </div>

          <Notifications
            isNotifActive={this.state.isNotifActive}
            apiUrl={this.props.apiUrl}
            token={this.props.token}
            managerId={this.props.managerId}
            managerName={this.props.managerName}
          />

          <div className={`notif-btn ${this.state.isNotifActive ? "active" : ""}`} onClick={this.toggleNotif}><i className="fa-solid fa-bell"></i></div>
        </div>

        <div className="folders-chats">
          <BotChatFolders
            isBCFPanelActive={this.state.isBCFPanelActive}
            token={this.props.token}
            apiUrl={this.props.apiUrl}
            managerId={this.props.managerId}
            folders={this.props.folders}
            getChatFolders={this.props.getChatFolders}
            handleFolderFilter={this.handleFolderFilter} />

          <ul className="list-group" id="chat-list">

            <ChatList
              token={this.props.token}
              apiUrl={this.props.apiUrl}
              managerId={this.props.managerId}
              managerLogin={this.props.managerName}
              activeChatId={this.props.activeChatId}
              clients={this.props.clients}
              unreadChats={this.props.unreadChats}
              searchFilter={this.state.searchFilter}
              folderFilter={this.state.folderFilter}
              handleChatClick={this.props.handleChatClick}
              loadChats={this.props.loadChats}


            />
          </ul>

        </div>
      </div>
    )
  }



}

export default ChatlistSide