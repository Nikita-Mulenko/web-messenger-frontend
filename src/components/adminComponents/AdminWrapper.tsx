import React from "react";

interface IWrapperProps {
    rule: string;
    value: string;
    index: number;
    menuArray: string[];
    wrapperId: number;
    activeIndex: number;
    setActiveIndex: (id: number) => void;
    onSelect: (index: number, value: string) => void;
}

class Wrapper extends React.Component<IWrapperProps> {
    getPlaceholder(): string {
        let rule = this.props.rule;
        let placeholderMap: Record<string, string> = {
            bots: "Выберите Бот",
            managers: "Выберите логин",
            templates: "Выберите шаблон",
        };
        return placeholderMap[rule] || "Введите значение";
    }

    toggleMenu = () => {
        this.props.setActiveIndex(this.props.activeIndex === this.props.wrapperId ? -1 : this.props.wrapperId);
    };

    handleOptionClick = (option: string) => {
        this.props.onSelect(this.props.index, option);
        this.props.setActiveIndex(-1);
    };

    render() {
        let isMenuActive = this.props.activeIndex === this.props.wrapperId;

        return (
            <div className="wrapper">
                <input
                    type="text"
                    className="data-input"
                    placeholder={this.getPlaceholder()}
                    value={this.props.value || ""}
                    readOnly
                    onClick={(e) => {
                        e.stopPropagation();
                        this.toggleMenu();
                    }}
                />
                <div className={`data-menu ${isMenuActive ? "active" : ""}`}>
                    {this.props.menuArray.map((option, i) => (
                        <div
                            className="data-option"
                            key={i}
                            onClick={() => this.handleOptionClick(option)}
                        >
                            {option}
                        </div>
                    ))}
                </div>
            </div>
        );
    }
}

export default Wrapper;