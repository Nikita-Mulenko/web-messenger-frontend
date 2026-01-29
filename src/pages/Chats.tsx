
import Navigator from "../components/Navigator";
import ChatlistSide from '../components/ChatListSide'
import { io, Socket } from "socket.io-client";
import React from 'react';
import '../styles/chats.css'
import ChatWindowSide from "../components/ChatWindowSide";
import { deleteChat, getAllClients, getBotFolders, GetTextSamples, loadMessages, markAsRead, resGetUnreadChats } from "../components/Functions";
import ProfilePanel from "../components/ProfilePanel";

let apiUrl: string = process.env.REACT_APP_API_URL as string;

let sio: Socket | null = null

interface SocketEditMessage {
  keyId: number;
  userId: number;
  botName: string;
  fromWho: string
  text: string;
  photo: string | null;
  saveAs: "file" | null;
  login?: string;
  datetime: string;
  chatId: number;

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

interface IFolder {
  bot_name: string;
  pic?: string | null;
}

interface clientsChat {
  id: number;
  username: string;
  fullName: string;
  privatized: number | null;
  botId: number;
  botName: string;
  lastMessageDate: string;
  lastText: string;
}

interface IChatsProps {
  navigate: (path: string) => void;
}


interface IChatsState {
  token: string;
  managerId: number;
  managerLogin: string;
  isAdmin: boolean;
  activeChatId: number;
  clientName: string;
  samples: string[];
  availibleBots: string[];
  clients: clientsChat[];
  unreadChats: number[] | null;
  messages: Message[],
  folders: IFolder[],
  privatized: number | null;
  refreshKey: number | null;
  isProfilePanelActive: boolean;
  messagesLimit: number;
}

class Chats extends React.Component<IChatsProps, IChatsState> {

  setAsyncState = (newState: any) =>
    new Promise((resolve: any) => this.setState(newState, resolve));

  constructor(props: IChatsProps) {
    super(props);
    this.state = {
      token: localStorage.getItem("authToken")?.replaceAll('"', "") || '',
      managerId: Number(localStorage.getItem("managerId")) || 0,
      managerLogin: String(localStorage.getItem('managerLogin')) || '',
      isAdmin: localStorage.getItem("isAdmin") === "true",
      activeChatId: 0,
      clientName: 'Имя (@юзернейм)"',
      availibleBots: [],
      clients: [],
      samples: [],
      unreadChats: null,
      messages: [],
      folders: [],
      privatized: null,
      refreshKey: null,
      isProfilePanelActive: false,
      messagesLimit: 100
    };
  }

  componentDidMount() {
    if (!this.state.token || this.state.token.trim() === "") {
      return window.location.replace("/")
    }
    sio = io(
      "http://localhost:7000"
      , {
        query: {
          managerId: this.state.managerId.toString()
        }
      });

    sio.on('deleteChat', this.deleteChat)
    sio.on('editPrivatized', this.changePrivatized)
    sio.on("new_chat_created", this.newChatCreate)
    sio.on("new_user_message", this.handleIncomingMessage)
    sio.on("message_from_manager", this.handleIncomingMessage)
    sio.on("chatAsRead", this.chatAsRead)
    sio.on("changeBots", ({ newBots, managerNameAdm, availableBotsStr }) => {
      this.loadChats(newBots, managerNameAdm, availableBotsStr);
    });
    sio.on("updateSample", this.getAllSample)
  }

  componentWillUnmount() {
    sio?.off('deleteChat')
    sio?.off('editPrivatized')
    sio?.off('new_chat_created')
    sio?.off("new_user_message")
    sio?.off("message_from_manager")
    sio?.off("chatAsRead")
    sio?.off("changeBots")
    sio?.off("changeBots")

  };

  chatAsRead = (data: { chatId: number }) => {
    if (this.state.unreadChats?.includes(data.chatId)) {
      let array_new: number[] = []
      let elementArray: number
      for (elementArray of this.state.unreadChats) {
        if (elementArray !== data.chatId) {
          array_new.push(elementArray)
        }
      }
      this.setState({
        unreadChats: array_new
      })
    }
  }


  loadChatMessages = async () => {
    const data = await loadMessages(apiUrl, this.state.token, this.state.activeChatId, 0, 100);
    this.setState({ messages: data || [] });
  }

  getAllSample = async () => {
    let samples = await GetTextSamples(apiUrl, this.state.token)
    this.setState(
      { samples: samples }
    )
  }



  getChatFolders = async () => {
    let result = await getBotFolders(apiUrl, this.state.token, this.state.managerId)
    this.setState({ folders: result.bots });
  };



  handleIncomingMessage = async (msg: SocketEditMessage) => {
    let allChats = this.state.clients;
    let chatIndex = -1;
    for (let index = 0; index < allChats.length; index++) {
      let user = allChats[index];
      if (user.id === msg.chatId) {
        allChats[index].lastText = msg.text;
        allChats[index].lastMessageDate = msg.datetime
        chatIndex = index;
        break
      }
    }
    allChats.sort((a: clientsChat, b: clientsChat) => {
      let timeA = a.lastMessageDate ? new Date(a.lastMessageDate).getTime() : 0;
      let timeB = b.lastMessageDate ? new Date(b.lastMessageDate).getTime() : 0;
      return timeB - timeA;
    })
    this.setState({
      clients: allChats
    })
    if (msg.chatId !== this.state.activeChatId) {
      if (!this.state.unreadChats?.includes(msg.userId)) {
        let newArray = this.state.unreadChats || []
        newArray.push(msg.userId)
        this.setState({
          unreadChats: newArray
        })

      }
    } else if (msg.chatId === this.state.activeChatId) {
      await markAsRead(apiUrl, this.state.token, this.state.activeChatId)
      let addMessage = this.state.messages
      let arrayMes = {
        "id": msg.keyId,
        "fromWho": msg.fromWho,
        "senderId": msg.userId,
        "text": msg.text,
        "datetime": msg.datetime,
        "chatId": msg.chatId,
        "photo": msg.photo,
        "saveAs": msg.saveAs,
        "login": msg.login
      }
      addMessage.push(arrayMes)
      this.setState({ messages: addMessage })
    }
  };


  newChatCreate = async (newClient: clientsChat) => {
    let clients = structuredClone(this.state.clients)
    clients.push(newClient);
    clients.sort((a: clientsChat, b: clientsChat) => {
      let timeA = a.lastMessageDate ? new Date(a.lastMessageDate).getTime() : 0;
      let timeB = b.lastMessageDate ? new Date(b.lastMessageDate).getTime() : 0;
      return timeB - timeA;
    });
    this.setState({ clients: clients })
    if (newClient.id !== this.state.activeChatId) {
      if (!this.state.unreadChats?.includes(newClient.id)) {
        let newArray = this.state.unreadChats || []
        newArray.push(newClient.id)
        this.setState({
          unreadChats: newArray
        })
      }
    }
  };

  deleteChat = (delChatId: { delChatId: number }) => {
    let doubleClients = this.state.clients
    for (let i = 0; i < doubleClients.length; i++) {
      let chekId = doubleClients[i]
      if (chekId.id == delChatId.delChatId) {
        doubleClients.splice(i, 1)
      }
    }
    this.setState({
      clients: doubleClients,
      activeChatId: this.state.activeChatId === delChatId.delChatId ? 0 : this.state.activeChatId,
      privatized: this.state.activeChatId === delChatId.delChatId ? null : this.state.privatized,
    });

  };

  handleChatClick = async (chatId: number, privatized: number | null, clientName: string, isClick: boolean = false) => {
    if (isClick) {
      if (clientName === '1') {
        await this.setAsyncState({
          activeChatId: chatId, privatized: privatized
        });
      }
      else {
        await this.setAsyncState({
          activeChatId: chatId, clientName: clientName, privatized: privatized
        });
      }
      await this.setAsyncState({
        activeChatId: chatId, clientName: clientName, privatized: privatized
      });
      markAsRead(apiUrl, this.state.token, this.state.activeChatId)

    } else if (this.state.activeChatId === chatId) {
      await this.setAsyncState({
        privatized: privatized
      })
    }
  };

  handleDeleteChat = async (chatId: number) => {
    try {
      await deleteChat(apiUrl, this.state.token, chatId)
    } catch (error) {
      console.error(error);
      alert("Не удалось удалить чат");
    }
  };


  openProfilePanel = () => {
    this.setState({ isProfilePanelActive: true });
  };


  closeProfilePanel = () => {
    this.setState({ isProfilePanelActive: false });
  };


  loadChats = async (newBots?: boolean, managerNameAdm?: string, availableBotsStr?: string[]) => {
    console.log("!! loadChats !!")
    try {
      if (!this.state.managerId || !this.state.token) {
        console.error("managerId или token не найден");
        return;
      }
      let dataClient = await getAllClients(apiUrl, this.state.managerId)
      let allUnreadChats = await resGetUnreadChats(apiUrl, this.state.token)

      this.setState({
        clients: dataClient["data"],
        unreadChats: allUnreadChats,
        activeChatId: newBots ? 0 : this.state.activeChatId,
        privatized: newBots ? 0 : this.state.privatized
      }, () => {
        console.log("clients")
        console.log(this.state.clients)
      });
      if (newBots) {
        await this.getChatFolders()


        alert(`Администратор '${managerNameAdm}' обновил ваш список ботов - '${availableBotsStr}`)
      }
    }
    catch (error) {
      console.error("Ошибка загрузки чатов:", error);
    }
  };



  moreLimit = (chatId: number) => {
    let newLenghtMessagesLimit = this.state.messagesLimit + 100
    this.setState({ messagesLimit: newLenghtMessagesLimit }, () => {
    })
  };

  loadMoreMessages = (messege: Message[]) => {
    this.setState({
      messages: messege
    })
  }



  changePrivatized = ({ endpointPrivatized, numberPrivatized, chatId }:
    { endpointPrivatized: string; numberPrivatized: number; chatId: number }) => {
    let doubleClients = this.state.clients

    if (endpointPrivatized === "unprivatizeChat") {
      for (let i = 0; i < doubleClients.length; i++) {
        let client = doubleClients[i]
        if (client.id === chatId) {
          client.privatized = null
          break
        }
      }
    }
    else if (endpointPrivatized === "privatizeChat") {
      for (let i = 0; i < doubleClients.length; i++) {
        let client = doubleClients[i]
        if (client.id == chatId) {
          client.privatized = numberPrivatized
          break
        }
      }
    }

    this.setState({
      clients: doubleClients
    })
  };

  render() {
    return (
      <div className="chats-main-page">
        <ProfilePanel
          navigate={this.props.navigate}
          isAdmin={this.state.isAdmin}
          isProfilePanelActive={this.state.isProfilePanelActive}
          managerName={this.state.managerLogin}
          closeProfilePanel={this.closeProfilePanel}
        />



        <ChatlistSide
          key={this.state.refreshKey}
          apiUrl={apiUrl}
          token={this.state.token}
          activeChatId={this.state.activeChatId}
          managerId={this.state.managerId}
          folders={this.state.folders}
          managerName={this.state.managerLogin}
          clients={this.state.clients}
          unreadChats={this.state.unreadChats}
          getChatFolders={this.getChatFolders}
          isProfilePanelActive={this.openProfilePanel}
          handleChatClick={this.handleChatClick}
          loadChats={this.loadChats}


        />


        <ChatWindowSide
          key={this.state.activeChatId}
          apiUrl={apiUrl}
          chatId={this.state.activeChatId}
          clientName={this.state.clientName}
          isAdmin={this.state.isAdmin}
          token={this.state.token}
          privatized={this.state.privatized}
          messagesLimit={this.state.messagesLimit}
          managerId={this.state.managerId}
          managerLogin={this.state.managerLogin}
          messages={this.state.messages}
          samples={this.state.samples}
          changePrivatized={this.changePrivatized}
          loadChatMessages={this.loadChatMessages}
          onDeleteChat={this.handleDeleteChat}
          moreLimit={this.moreLimit}
          loadMoreMessages={this.loadMoreMessages}
          getAllSample={this.getAllSample}
        />
      </div>
    )
  }


}
export default Navigator(Chats);