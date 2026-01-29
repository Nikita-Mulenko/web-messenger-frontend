import React from "react";
import Navigator from "../components/Navigator";
import "../styles/login.css";

let apiUrl = process.env.REACT_APP_API_URL as string;

interface ILoginProps {
  navigate: (path: string) => void;
}

interface ILoginState {
  login: string;
  password: string;
}

class Login extends React.Component<ILoginProps, ILoginState> {
  constructor(props: ILoginProps) {
    super(props);

    this.state = {
      login: "",
      password: "",
    };
  }

  componentDidMount = async () => {
    let redirectToken = localStorage.getItem("authToken") as string;
    let redirectManagerId = localStorage.getItem("managerId") as string;



    if (redirectToken && redirectManagerId) {
      let res = await fetch(`${apiUrl}/checkAuth`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token: redirectToken,
          managerId: redirectManagerId,
        }),
      });
      let redirectResult = await res.json();
      if (redirectResult.success === true) this.props.navigate("/chats");
      else return;
    }
  }

  handleLogin = async (e?: React.SyntheticEvent) => {
    if (e) e.preventDefault();
    let res = await fetch(`${apiUrl}/authorization`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        login: this.state.login.trim(),
        password: this.state.password.trim(),
      }),
    });

    let result = await res.json();
    if (result.success === false) {
      alert(result.message);
      return;
    }
    localStorage.setItem("authToken", result.data.token);
    localStorage.setItem("managerId", result.data.id);
    localStorage.setItem('managerLogin', this.state.login.trim())
    localStorage.setItem('isAdmin', String(result.data.isAdmin))
    this.props.navigate("/chats");
  };

  handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      this.handleLogin(e);
    }
  };

  render(): React.ReactNode {

    return (
      <div className="login-page">
        <div className="login-page-header">Войти</div>

        <div className="login-page-input-container">
          <input
            type="text"
            className="login-page-input"
            placeholder="Введите логин"
            required
            value={this.state.login}
            onChange={(e) => this.setState({ login: e.target.value })}
            onKeyDown={this.handleKeyDown}
          />
        </div>

        <div className="login-page-input-container">
          <input
            type="password"
            className="login-page-input"
            placeholder="Введите пароль"
            required
            value={this.state.password}
            onChange={(e) => this.setState({ password: e.target.value })}
            onKeyDown={this.handleKeyDown}
          />
        </div>

        <div className="login-page-input-container">
          <button
            className="login-page-button"
            onClick={(e) => this.handleLogin(e)}
          >
            Войти
          </button>
        </div>
      </div>
    );
  }
}

export default Navigator(Login);
