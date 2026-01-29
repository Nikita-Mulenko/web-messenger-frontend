import React from "react";

interface IFolder {
  bot_name: string;
  pic?: string | null;
}

interface IBotChatFoldersProps {
  isBCFPanelActive: boolean;
  token: string;
  apiUrl: string
  managerId: number
  folders: IFolder[],
  getChatFolders: () => void
  handleFolderFilter: (type: string) => void;
}

interface IBotChatFoldersState {
  activeFolder: string;
}

class BotChatFolders extends React.Component<IBotChatFoldersProps, IBotChatFoldersState> {

  constructor(props: IBotChatFoldersProps) {
    super(props);

    this.state = {
      activeFolder: "Все чаты",
    };
  }
  private fetched = false;


  async componentDidUpdate(prevProps: IBotChatFoldersProps) {
    console.log()
    if (!prevProps.isBCFPanelActive && this.props.isBCFPanelActive) {
      await this.props.getChatFolders();
    }
  }

  handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    container.scrollLeft += e.deltaY;
  };

  handleFolderClick = (folderName: string): void => {
    this.setState({ activeFolder: folderName });
    this.props.handleFolderFilter(folderName);
  };

  render() {
    return (
      <div
        className={`folders-container ${this.props.isBCFPanelActive ? "active" : ""}`}
        onWheel={this.handleWheel}
      >
        <div
          className={`folder-btn ${this.state.activeFolder === "Все чаты" ? "active" : ""
            }`}
          onClick={() => this.handleFolderClick("Все чаты")}
        >
          <i className="fa-solid fa-comments"></i>
          <div className="folder-btn-name">Все чаты</div>
        </div>
        {this.props.folders.map((folder, idx) => (
          <div
            key={idx}
            className={`folder-btn ${this.state.activeFolder === folder.bot_name ? "active" : ""
              }`}
            onClick={() => this.handleFolderClick(folder.bot_name)}
          >
            {folder.pic && <img src={`https://messenger-serverts.kaprizulya.xyz${folder.pic}`} alt={folder.bot_name} />}
            <div className="folder-btn-name">{folder.bot_name || "Бот"}</div>
          </div>
        ))}
      </div>
    );
  }
}


export default BotChatFolders
