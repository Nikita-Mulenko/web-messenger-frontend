import React, { useState, useEffect, useCallback } from "react";
import Navigator from "../components/Navigator";

import AdminChats from "../components/adminComponents/AdminChats";
import AdminManagers from "../components/adminComponents/AdminManagers";
import AdminTemplates from "../components/adminComponents/AdminTemplates";
import AdminBots from "../components/adminComponents/AdminBots";
import AdminMenu from "../components/adminComponents/AdminMenu";

interface IAdminProps {
  navigate: (path: string) => void;
}


let Admin: React.FC<IAdminProps> = ({ navigate }) => {
  let [token, setToken] = useState<string>("");
  let [isAdminMenuActive, setIsAdminMenuActive] = useState<boolean>(true);
  let [activePage, setActivePage] = useState<string | null>(null);
  let isAdmin: boolean = localStorage.getItem("isAdmin") === "true"
  console.log("isAdmin")
  console.log(isAdmin)

  let checkAuth = useCallback(async () => {
    let token = localStorage.getItem("authToken");
    if (!token || token === "") {
      localStorage.clear();
      navigate("/");
      return;
    }
    if (!isAdmin) {
      navigate("/");
      return;
    }
    setToken(token);
  }, [navigate]);


  useEffect(() => {
    checkAuth();
    let handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) checkAuth();
    };
    window.addEventListener("pageshow", handlePageShow);
    return () => {
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, [checkAuth]);

  let toggleAdminMenu = () => {
    setIsAdminMenuActive((prev) => !prev);
  };

  let renderPage = () => {
    switch (activePage) {
      case "chats":
        return <AdminChats navigate={navigate} token={token} />;
      case "managers":
        return <AdminManagers navigate={navigate} token={token} />;
      case "templates":
        return <AdminTemplates navigate={navigate} token={token} />;
      case "bots":
        return <AdminBots navigate={navigate} token={token} />;
      default:
        return (
          <div className="enter-message">
            Чтобы начать работу, выберите пункт меню
          </div>
        );
    }
  };

  return (
    <div className="admin-panel">
      <AdminMenu
        isAdminMenuActive={isAdminMenuActive}
        onToggle={toggleAdminMenu}
        navigate={navigate}
        onPageSelect={setActivePage}
      />

      <div
        className={`main-window ${isAdminMenuActive ? "" : "main-window-big"
          }`}
      >
        {renderPage()}
      </div>
    </div>
  );
};

export default Navigator(Admin);
