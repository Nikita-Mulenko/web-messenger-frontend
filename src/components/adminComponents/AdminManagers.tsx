import React from "react";
import Wrapper from "./AdminWrapper";
import { getAllManagers, getAllBots, manageManagersAdd, manageManagersDelete } from "./AdminFunctions";


interface IAdminManagersProps {
  navigate: (path: string) => void;
  token: string;
}

interface IAdminManagersStates {
  logins: string[];
  bots: string[];
  emptyWrappers1: string[];
  emptyWrappers2: string[];
  activeWrapperId: number;
  successMessage: string;
  activeMessageKey?: "emptyWrappers1" | "emptyWrappers2";
}

class AdminManagers extends React.Component<IAdminManagersProps, IAdminManagersStates> {
  private loginRef = React.createRef<HTMLInputElement>();
  private passwordRef = React.createRef<HTMLInputElement>();

  constructor(props: IAdminManagersProps) {
    super(props);

    this.state = {
      logins: [],
      bots: [],
      emptyWrappers1: [""],
      emptyWrappers2: [""],
      activeWrapperId: -1,
      successMessage: "",
      activeMessageKey: undefined,
    };
  }

  setActiveWrapper = async (wrapperId: number) => {
    if (wrapperId >= 2000) {
      let managers = await getAllManagers(this.props.token);
      if (!managers || managers.length === 0) {
        this.props.navigate("/");
        return;
      }
      let logins: string[] = [];
      for (let i = 0; i < managers.length; i++) {
        logins.push(managers[i].login)
      }
      this.setState({ logins: logins })
    } else if (wrapperId >= 1000) {
      let bots = await getAllBots(this.props.token);
      if (!bots || bots.length === 0) {
        this.props.navigate("/");
        return;
      }
      bots.push("Все боты");
      this.setState({ bots: bots });
    }
    this.setState({ activeWrapperId: wrapperId });
  };

  handleSelect = (arrayKey: "emptyWrappers1" | "emptyWrappers2", index: number, value: string) => {
    let arr: string[] = [];
    switch (arrayKey) {
      case "emptyWrappers1":
        arr = this.state.emptyWrappers1;
        for (let i = 0; i < arr.length; i++) {
          if (i === index) arr[i] = value;
        }
        this.setState({ emptyWrappers1: arr });
        break
      case "emptyWrappers2":
        arr = this.state.emptyWrappers2;
        for (let i = 0; i < arr.length; i++) {
          if (i === index) arr[i] = value;
        }
        this.setState({ emptyWrappers2: arr });
        break
    }
  };

  createWrapper = (arrayKey: "emptyWrappers1" | "emptyWrappers2", rule: string, menuArray: string[]) => {
    return (
      <div className="input-list">
        {this.state[arrayKey].map((v, index) => {
          let wrapperId = (arrayKey === "emptyWrappers1" ? 1000 : 2000) + index;
          return (
            <Wrapper
              key={wrapperId}
              rule={rule}
              value={v}
              index={index}
              menuArray={menuArray}
              wrapperId={wrapperId}
              activeIndex={this.state.activeWrapperId}
              setActiveIndex={this.setActiveWrapper}
              onSelect={(i, val) => this.handleSelect(arrayKey, index, val)}
            />
          );
        })}
      </div>
    );
  };

  addWrapper = (key: "emptyWrappers1" | "emptyWrappers2") => {
    let addWrapperArr: string[] = [];
    switch (key) {
      case "emptyWrappers1":
        addWrapperArr = this.state.emptyWrappers1;
        addWrapperArr.push('');
        this.setState({ emptyWrappers1: addWrapperArr });
        break
      case "emptyWrappers2":
        addWrapperArr = this.state.emptyWrappers2;
        addWrapperArr.push('');
        this.setState({ emptyWrappers2: addWrapperArr });
        break
    }
  };

  clearInputs = (key: "emptyWrappers1" | "emptyWrappers2") => {
    let clearInputsArray: string[] = [];
    switch (key) {
      case "emptyWrappers1":
        clearInputsArray = this.state.emptyWrappers1;
        clearInputsArray = [''];
        this.setState({ emptyWrappers1: clearInputsArray });
        break
      case "emptyWrappers2":
        clearInputsArray = this.state.emptyWrappers2;
        clearInputsArray = [''];
        this.setState({ emptyWrappers2: clearInputsArray });
        break
    }
  };

  submitData = async (type: "add" | "delete") => {
    let msg: string = "";
    let activeKey: "emptyWrappers1" | "emptyWrappers2" = type === "add" ? "emptyWrappers1" : "emptyWrappers2";

    if (type === "add") {
      let login = this.loginRef.current?.value ?? "";
      let password = this.passwordRef.current?.value ?? "";
      let bots = this.state.emptyWrappers1.filter((b) => b.trim() !== "");
      let addManagerData: [string, string, string[]] = [login, password, bots];
      msg = (await manageManagersAdd(this.props.token, addManagerData)) ?? "";
      if (msg.includes('✅')) {
        if (this.loginRef.current) this.loginRef.current.value = "";
        if (this.passwordRef.current) this.passwordRef.current.value = "";
        this.clearInputs("emptyWrappers1");
      }

    } else if (type === "delete") {
      let logins = this.state.emptyWrappers2.filter((l) => l.trim() !== "");
      msg = (await manageManagersDelete(this.props.token, logins)) ?? "";
      this.clearInputs("emptyWrappers2");
    }
    this.setState({ successMessage: msg, activeMessageKey: activeKey });
    setTimeout(() => {
      this.setState({ successMessage: "", activeMessageKey: undefined });
    }, 3000);
  };

  render(): React.ReactNode {
    return (
      <div
        className="declare-container"
        id="declareManagersContainer"
        onClick={() => {
          this.setState({ activeWrapperId: -1 });
        }}
      >
        <div className="block-data secondTabData">
          <div
            className={`success-message ${this.state.successMessage && this.state.activeMessageKey === "emptyWrappers1"
                ? "success-message-visible"
                : ""
              }`}
          >
            {this.state.activeMessageKey === "emptyWrappers1" ? this.state.successMessage : ""}
          </div>
          <div className="tab-header">Добавить сотрудника</div>
          <div className="add-manager-container">
            <div className="input-container">
              <input ref={this.loginRef} type="text" className="data-input" placeholder="Введите логин" />
              <div className="input-hint">Пример: HEAD; HR10; Rec3; ...</div>
            </div>
            <div className="input-container">
              <input ref={this.passwordRef} type="text" className="data-input" placeholder="Введите пароль" />
            </div>
            <div className="manage-options">
              <div className="operator">
                {this.createWrapper("emptyWrappers1", "bots", this.state.bots)}
                <div className="add-input" onClick={() => this.addWrapper("emptyWrappers1")}>
                  <i className="fa-solid fa-plus"></i>
                </div>
              </div>
              <div className="confirm-cansel-buttons">
                <div className="cc-btn" id="confirm-btn" onClick={() => this.submitData("add")}>
                  <i className="fa-solid fa-check"></i>
                </div>
                <div className="cc-btn" id="cancel-btn" onClick={() => this.clearInputs("emptyWrappers1")}>
                  <i className="fa-solid fa-xmark"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="block-data secondTabData">
          <div
            className={`success-message ${this.state.successMessage && this.state.activeMessageKey === "emptyWrappers2"
                ? "success-message-visible"
                : ""
              }`}
          >
            {this.state.activeMessageKey === "emptyWrappers2" ? this.state.successMessage : ""}
          </div>
          <div className="tab-header">Удалить сотрудника</div>
          <div className="delete-manager-container">
            <div className="manage-options">
              <div className="operator">
                {this.createWrapper("emptyWrappers2", "managers", this.state.logins)}
                <div className="add-input" onClick={() => this.addWrapper("emptyWrappers2")}>
                  <i className="fa-solid fa-plus"></i>
                </div>
              </div>
              <div className="confirm-cansel-buttons">
                <div className="cc-btn" id="confirm-btn" onClick={() => this.submitData("delete")}>
                  <i className="fa-solid fa-check"></i>
                </div>
                <div className="cc-btn" id="cancel-btn" onClick={() => this.clearInputs("emptyWrappers2")}>
                  <i className="fa-solid fa-xmark"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default AdminManagers;
