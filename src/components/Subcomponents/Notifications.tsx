import React from "react";
import { handleSubscribe, handleUnsubscribe } from "../Functions";

let publicVapidKey = process.env.REACT_APP_PUBLIC_VAPID_KEY as string;
let API_URL = process.env.REACT_APP_API_URL!;
let token = localStorage.getItem("authToken") ?? "";

interface INotificationsProps {
  isNotifActive: boolean;
  apiUrl: string
  token: string
  managerId: number;
  managerName: string;
}

interface INotificationsState {
  registrationSW: ServiceWorkerRegistration | null;
}

export default class Notifications extends React.Component<INotificationsProps, INotificationsState> {
  constructor(props: INotificationsProps) {
    super(props);
    this.state = {
      registrationSW: null,
    };
  }

  async componentDidMount() {
    let registrationSW = await navigator.serviceWorker.register("/sw.js");
    this.setState({ registrationSW }, () => {
      console.log("registrationSW")
      console.log(registrationSW)

    });
  }

  async componentDidUpdate(prevProps: INotificationsProps) {
    if (prevProps.isNotifActive !== this.props.isNotifActive && this.state.registrationSW
    ) {
      let subscription = await this.state.registrationSW.pushManager.getSubscription();

      if (this.props.isNotifActive && !subscription) {
        console.log("subscribeUser")
        await this.subscribeUser();
      } else if (!this.props.isNotifActive && subscription) {
        console.log("UnsubscribeUser")

        await this.unsubscribeUser(subscription);
      }
    }
  }

  subscribeUser = async () => {
    if (!this.state.registrationSW) return;

    let permission = await Notification.requestPermission();
    if (permission !== "granted") return;

    let subscription = await this.state.registrationSW.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(publicVapidKey),
    });

    let response = await handleSubscribe(this.props.apiUrl, this.props.token, subscription, this.props.managerId, this.props.managerName)

    if (response === false) {
      return
    }
  };




  unsubscribeUser = async (subscription: PushSubscription) => {
    await subscription.unsubscribe();
    let result = await handleUnsubscribe(this.props.apiUrl, this.props.token, subscription)
    if (result.success === false) {
      return
    }
  };

  render() {
    return null;
  }
}


function urlBase64ToUint8Array(base64String: string) {
  let padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  let base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  let rawData = atob(base64);
  let outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; i++) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}
