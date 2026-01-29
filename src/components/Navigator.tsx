import React from "react";
import { useNavigate } from "react-router-dom";

export default function Navigator(Component: any) {
  const Wrapper = (props: any) => {
    const navigate = useNavigate();
    return <Component {...props} navigate={navigate} />;
  };
  return Wrapper;
}
