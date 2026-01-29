import React from "react";
import Wrapper from "./AdminWrapper";
import { getAllBots, manageBotsAdd, manageBotsDelete } from "./AdminFunctions";

interface IAdminBotsProps {
  navigate: (path: string) => void;
  token: string;
}

interface IAdminBotsStates {
  bots: string[];
  newToken: string;
  emptyWrappers2: string[];
  activeWrapperId: number;
  successMessage: string;
  activeMessageKey?: "add" | "delete";
}

class AdminBots extends React.Component<IAdminBotsProps, IAdminBotsStates> {
  constructor(props: IAdminBotsProps) {
    super(props);

    this.state = {
      bots: [],
      newToken: "",
      emptyWrappers2: [""],
      activeWrapperId: -1,
      successMessage: "",
      activeMessageKey: undefined,
    };
  }

  setActiveWrapper = async (wrapperId: number) => {
    if (wrapperId >= 2000) {
      let bots = await getAllBots(this.props.token);
      if (!bots) {
        this.props.navigate("/");
        return;
      }
      this.setState({ bots: bots });
    }
    this.setState({ activeWrapperId: wrapperId });
  };

  handleSelect = (index: number, value: string) => {
    let emptyWrappers2 = this.state.emptyWrappers2;
    emptyWrappers2[index] = value;
    this.setState({ emptyWrappers2: emptyWrappers2 })
  };

  createWrapper = (menuArray: string[]) => {
    return (
      <div className="input-list">
        {this.state.emptyWrappers2.map((v, index) => {
          let wrapperId = 2000 + index;
          return (
            <Wrapper
              key={wrapperId}
              rule="bots"
              value={v}
              index={index}
              menuArray={menuArray}
              wrapperId={wrapperId}
              activeIndex={this.state.activeWrapperId}
              setActiveIndex={this.setActiveWrapper}
              onSelect={(i, val) => this.handleSelect(index, val)}
            />
          );
        })}
      </div>
    );
  };

  addWrapper = () => {
    let emptyWrappers2 = this.state.emptyWrappers2;
    emptyWrappers2.push('');
    this.setState({ emptyWrappers2: emptyWrappers2 })
  };

  clearInputs = () => {
    let emptyWrappers2 = this.state.emptyWrappers2;
    emptyWrappers2 = [''];
    this.setState({ emptyWrappers2: emptyWrappers2 })
  };

  clearNewToken = () => {
    this.setState({ newToken: "" });
  };

  submitData = async (type: "add" | "delete") => {
    let msg = "";

    if (type === "add") {
      msg = (await manageBotsAdd(this.props.token, this.state.newToken)) ?? "";
      this.clearNewToken();
    } else {
      let selectedBots = this.state.emptyWrappers2.filter((b) => b.trim() !== "");
      msg = (await manageBotsDelete(this.props.token, selectedBots)) ?? "";
      this.clearInputs();
    }

    this.setState({ successMessage: msg, activeMessageKey: type });

    setTimeout(() => {
      this.setState({ successMessage: "", activeMessageKey: undefined });
    }, 3000);
  };

  render(): React.ReactNode {
    return (
      <div
        className="declare-container"
        id="declareTokensContainer"
        onClick={() => this.setState({ activeWrapperId: -1 })}
      >
        <div className="block-data" id="botsTabData">
          <div
            className={`success-message ${this.state.successMessage && this.state.activeMessageKey === "add"
                ? "success-message-visible"
                : ""
              }`}
          >
            {this.state.activeMessageKey === "add" ? this.state.successMessage : ""}
          </div>

          <div className="tab-header">Добавить Бота</div>
          <div className="add-token-container">
            <div className="input-container">
              <div className="input-list">
                <input
                  type="text"
                  className="data-input"
                  placeholder="Введите токен Бота"
                  value={this.state.newToken}
                  onChange={(e) => this.setState({ newToken: e.target.value })}
                />
              </div>
              <div className="input-hint">Пример: 1234567890:ABCd1EfGhiJKlmNOPQrstUVwX2Zabc3DeFG</div>
            </div>

            <div className="confirm-cansel-buttons">
              <div className="cc-btn" id="confirm-btn" onClick={() => this.submitData("add")}>
                <i className="fa-solid fa-check"></i>
              </div>

              <div className="cc-btn" id="cancel-btn" onClick={this.clearNewToken}>
                <i className="fa-solid fa-xmark"></i>
              </div>
            </div>

          </div>
        </div>

        <div className="block-data" id="botsTabData">
          <div
            className={`success-message ${this.state.successMessage && this.state.activeMessageKey === "delete"
                ? "success-message-visible"
                : ""
              }`}
          >
            {this.state.activeMessageKey === "delete" ? this.state.successMessage : ""}
          </div>

          <div className="tab-header">Удалить Бота</div>
          <div className="delete-token-container">
            <div className="operator">
              {this.createWrapper(this.state.bots)}
            </div>

            <div className="confirm-cansel-buttons">
              <div className="cc-btn" id="confirm-btn" onClick={() => this.submitData("delete")}>
                <i className="fa-solid fa-check"></i>
              </div>

              <div className="cc-btn" id="cancel-btn" onClick={this.clearInputs}>
                <i className="fa-solid fa-xmark"></i>
              </div>
            </div>

          </div>
        </div>
      </div>
    );
  }
}

export default AdminBots;
