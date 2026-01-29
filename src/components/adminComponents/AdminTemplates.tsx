import React from "react";
import Wrapper from "./AdminWrapper";
import { getAllAnswerTemplates, manageTemplatesAdd, manageTemplatesDelete } from "./AdminFunctions";

interface IAdminTemplatesProps {
  navigate: (path: string) => void;
  token: string;
}

interface IAdminTemplatesStates {
  templates: string[];
  templateText: string;
  emptyWrappers2: string[];
  activeWrapperId: number;
  successMessage: string;
  activeMessageKey?: "add" | "delete";
}

class AdminTemplates extends React.Component<IAdminTemplatesProps, IAdminTemplatesStates> {
  constructor(props: IAdminTemplatesProps) {
    super(props);

    this.state = {
      templates: [],
      templateText: "",
      emptyWrappers2: [""],
      activeWrapperId: -1,
      successMessage: "",
      activeMessageKey: undefined,
    };
  }

  setActiveWrapper = async (wrapperId: number) => {
    if (wrapperId >= 2000) {
      let templates = await getAllAnswerTemplates(this.props.token);
      if (!templates) {
        this.props.navigate("/");
        return;
      }
      this.setState({ templates });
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
              rule="templates"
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

  clearTemplateText = () => {
    this.setState({ templateText: "" });
  };

  submitData = async (type: "add" | "delete") => {
    let msg = "";
    if (type === "add") {
      msg = (await manageTemplatesAdd(this.props.token, this.state.templateText)) ?? "";
      this.clearTemplateText();
    } else {
      let selectedTemplates = this.state.emptyWrappers2.filter((t) => t.trim() !== "");
      msg = (await manageTemplatesDelete(this.props.token, selectedTemplates)) ?? "";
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
        id="declareTemplatesContainer"
        onClick={() => this.setState({ activeWrapperId: -1 })}
      >
        <div className="block-data" id="thirdTabData">
          <div
            className={`success-message ${this.state.successMessage && this.state.activeMessageKey === "add"
              ? "success-message-visible"
              : ""
              }`}
          >
            {this.state.activeMessageKey === "add" ? this.state.successMessage : ""}
          </div>

          <div className="tab-header">Добавить шаблон</div>
          <div className="add-template-container">
            <div className="input-container">
              <div className="input-list">
                <textarea
                  className="data-textarea"
                  placeholder="Введите текст шаблона"
                  value={this.state.templateText}
                  onChange={(e) => this.setState({ templateText: e.target.value })}
                />
              </div>
            </div>

            <div className="confirm-cansel-buttons">
              <div className="cc-btn" id="confirm-btn" onClick={() => this.submitData("add")}>
                <i className="fa-solid fa-check"></i>
              </div>
              <div className="cc-btn" id="cancel-btn" onClick={this.clearTemplateText}>
                <i className="fa-solid fa-xmark"></i>
              </div>
            </div>
          </div>
        </div>

        <div className="block-data" id="thirdTabData">
          <div
            className={`success-message ${this.state.successMessage && this.state.activeMessageKey === "delete"
              ? "success-message-visible"
              : ""
              }`}
          >
            {this.state.activeMessageKey === "delete" ? this.state.successMessage : ""}
          </div>

          <div className="tab-header">Удалить шаблон(ы)</div>
          <div className="delete-template-container">
            <div className="operator">
              {this.createWrapper(this.state.templates)}
              <div className="add-input" onClick={this.addWrapper}>
                <i className="fa-solid fa-plus"></i>
              </div>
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

export default AdminTemplates;

