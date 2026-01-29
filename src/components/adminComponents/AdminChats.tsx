import React from "react";
import Wrapper from "./AdminWrapper";
import Navigator from "../Navigator";

import { getAllManagers, getAllBots, manageChats } from "./AdminFunctions";

interface IAdminChatsProps {
  navigate: (path: string) => void;
  token: string;
}

interface IAdminChatsStates {
  managerName: string,
  managerId: number | null,

  managers: {

    login: string;
    bots: string[];
  }[];
  bots: string[];
  activeWrapperId: number;
  successMessage: string;
  activeMessageIndex: number;
}

class AdminChats extends React.Component<IAdminChatsProps, IAdminChatsStates> {
  constructor(props: IAdminChatsProps) {
    super(props);

    this.state = {
      managerName: localStorage.getItem("managerLogin") || '',
      managerId: Number(localStorage.getItem("managerId")),
      managers: [],
      bots: [],
      activeWrapperId: -1,
      successMessage: "",
      activeMessageIndex: -1,
    };
  }

  componentDidMount = async () => {
    let managers = await getAllManagers(this.props.token);
    if (!managers || managers.length === 0) {
      this.props.navigate("/");
      return;
    }
    for (let i = 0; i < managers.length; i++) {
      managers[i].bots.push('');
    }
    this.setState({ managers: managers });
  }

  setActiveWrapper = async (wrapperId: number) => {
    let bots = await getAllBots(this.props.token);
    if (!bots || bots.length === 0) {
      this.props.navigate("/");
      return;
    }
    bots.push('Все Боты');
    this.setState({ bots: bots, activeWrapperId: wrapperId })
  };

  handleSelect = (managerIndex: number, botIndex: number, value: string) => {
    let managers = this.state.managers;
    managers[managerIndex].bots[botIndex] = value;
    this.setState({ managers: managers });
  };

  createWrapper = (managerIndex: number, manager: { login: string; bots: string[] }, rule: string) => {
    return (
      <div className="input-list">
        {manager.bots.map((bot, botIndex) => {
          let wrapperId = managerIndex * 1000 + botIndex;
          return (
            <Wrapper
              key={wrapperId}
              rule={rule}
              value={bot}
              index={botIndex}
              menuArray={this.state.bots}
              wrapperId={wrapperId}
              activeIndex={this.state.activeWrapperId}
              setActiveIndex={this.setActiveWrapper}
              onSelect={(index, value) => this.handleSelect(managerIndex, botIndex, value)}
            />
          );
        })}
      </div>
    );
  };

  addWrapper = (index: number) => {
    let managers = this.state.managers;
    managers[index].bots.push('');
    this.setState({ managers: managers });
  };

  clearInputs = (index: number) => {
    let managers = this.state.managers;
    managers[index].bots = [''];
    this.setState({ managers: managers });
  };

  submitData = async (managerIndex: number) => {
    let login = this.state.managers[managerIndex].login;
    console.log("login")

    console.log(login)
    let bots = this.state.managers[managerIndex].bots;
    bots = bots.filter(b => b.trim() !== "");
    let msg = await manageChats(this.props.token, login, bots, this.state.managerName, this.state.managerId) ?? '';
    this.setState({ successMessage: msg, activeMessageIndex: managerIndex });
    setTimeout(() => {
      this.setState({ successMessage: "", activeMessageIndex: -1 });
    }, 3000);
  };

  render(): React.ReactNode {
    console.log("this.state.managerLogin")
    console.log(this.state.managerName)
    return (
      <div
        className="declare-container"
        id="declareChatsContainer"
        onClick={() => {
          this.setState({ activeWrapperId: -1 });
        }}
      >
        {this.state.managers.map((manager, managerIndex) => (
          <div className="block-data" key={managerIndex}>
            <div
              className={`success-message ${this.state.successMessage &&
                  this.state.activeMessageIndex === managerIndex
                  ? "success-message-visible"
                  : ""
                }`}
            >
              {this.state.activeMessageIndex === managerIndex
                ? this.state.successMessage
                : ""}
            </div>

            <div className="name">{manager.login}</div>
            <div className="manage-options">
              <div className="operator">
                {this.createWrapper(managerIndex, manager, "bots")}

                <div
                  className="add-input"
                  onClick={() => this.addWrapper(managerIndex)}
                >
                  <i className="fa-solid fa-plus"></i>
                </div>
              </div>
              <div className="confirm-cansel-buttons">
                <div
                  className="cc-btn"
                  id="confirm-btn"
                  onClick={() => this.submitData(managerIndex)}
                >
                  <i className="fa-solid fa-check"></i>
                </div>
                <div
                  className="cc-btn"
                  id="cancel-btn"
                  onClick={() => this.clearInputs(managerIndex)}
                >
                  <i className="fa-solid fa-xmark"></i>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }
}

export default Navigator(AdminChats);
