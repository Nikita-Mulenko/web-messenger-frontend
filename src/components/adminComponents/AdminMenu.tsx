import React from "react";
import Navigator from "../Navigator";

interface IAdminMenuProps {
    isAdminMenuActive: boolean;
    onToggle: () => void;
    navigate: (path: string) => void;
    onPageSelect: (page: string) => void;
}

class AdminMenu extends React.Component<IAdminMenuProps, {}> {
    render(): React.ReactNode {
        return (
            <div className={`menu ${this.props.isAdminMenuActive ? '' : 'menu-hidden'}`}>
                <div className="menu-header">
                    <div className="menu-header-name">
                        <div className="admin-exit-btn" onClick={() => { localStorage.clear(); this.props.navigate("/"); }}>
                            <i className="fa-solid fa-right-from-bracket"></i>
                        </div>
                        <div>ADMIN PANEL</div>
                    </div>
                    <div className="menu-hide-btn" onClick={this.props.onToggle}><i className="fa-solid fa-bars"></i></div>
                </div>
                <div className="menu-buttons">
                    <div className="menu-btn" id="declare-chats" onClick={() => this.props.onPageSelect("chats")}>Чаты</div>
                    <div className="menu-btn" id="declare-managers" onClick={() => this.props.onPageSelect("managers")}>Сотрудники</div>
                    <div className="menu-btn" id="declare-templates" onClick={() => this.props.onPageSelect("templates")}>Шаблоны ответов</div>

                    <div className="menu-btn bots-btn" id="declare-bots" onClick={() => this.props.onPageSelect("bots")}>
                        <i className="fa-solid fa-robot"></i>&nbsp;Добавить | Удалить Бота
                    </div>
                </div>
            </div>

        )

    }
}
export default Navigator(AdminMenu);