import React from "react";
import Navigator from "../components/Navigator";

interface IProfilePanelProps {
  navigate: (path: string) => void;
  managerName: string;
  isAdmin: boolean;
  isProfilePanelActive: boolean;
  closeProfilePanel: () => void;
}

class ProfilePanel extends React.Component<IProfilePanelProps> {
  render() {
    let managerName = this.props.managerName
      ? this.props.managerName
      : "Ваш профиль";

    let isProfilePanelActive = this.props.isProfilePanelActive;
    let isAdmin = this.props.isAdmin;
    let closeProfilePanel = this.props.closeProfilePanel;




    
    return (
      <div
        className={`profile-panel ${isProfilePanelActive ? "active" : ""}`}
        onClick={closeProfilePanel}
      >
        <div
          className="profile-container"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="profile-header">
            <div className="profile">
              <i className="fa-solid fa-user"></i>&nbsp;&nbsp;
              <div className="profile-name" id="profile-name">
                {managerName}
              </div>
            </div>
            <div className="tools">
              <div
                className={`admin-panel-button ${isAdmin ? "active" : ""
                  }`}
                onClick={() => {
                  this.props.navigate("/admin");
                }}
              >
                <i className="fa-solid fa-screwdriver-wrench"></i>
              </div>

              <div
                className="exit-profile-button"
                onClick={() => {
                  localStorage.clear();
                  this.props.navigate("/");
                }}
              >
                <i className="fa-solid fa-right-from-bracket"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
export default Navigator(ProfilePanel);
