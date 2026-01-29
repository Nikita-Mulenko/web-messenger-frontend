

export let sendRequest = async (
  apiUrl: string,
  path: string,
  method: "GET" | "POST" | "DELETE",
  token?: string,
  req_data?: any,
) => {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  const options: RequestInit = {
    method,
    headers,
  };
  if (method !== "GET" && req_data) {
    options.body = JSON.stringify(req_data);
  }
  const res = await fetch(`${apiUrl}${path}`, options);
  if (!res.ok) {
    throw new Error(`Ошибка запроса: ${res.status}`);
  }
  const data = await res.json();
  return data;
};


export let handlePrivatizeServer = async (apiUrl: string, path: string, token: string, managerId: number, chatId: number, endpoint: string) => {
  let res = await sendRequest(apiUrl, `/${path}`, "POST", token, { managerId: managerId, chatId: chatId, endpointReq: endpoint })
  if (res['success'] === false) {
    localStorage.clear();
    window.location.replace("/")
  }
  return res
}


export let loadMessages = async (apiUrl: string, token: string, chatId: number, offset: number, limit: number) => {
  let res = await sendRequest(apiUrl, "/get_chat", "POST", token, { chatId: chatId, offset: offset, limit: limit })
  if (res["success"] == false) {
    localStorage.clear();
    return window.location.replace("/")
  }
  return res['data']
}



export let getAllClients = async (apiUrl: string, managerId: number) => {
  console.log("Зашло в /chats")
  return await sendRequest(apiUrl, "/chats", "POST", undefined, { "managerId": managerId })
}


export let deleteChat = async (apiUrl: string, token: string, chatId: number) => {
  let res = await sendRequest(apiUrl, '/deleteChat', "POST", token, { chatId: chatId })
  if (res["success"] == false) {
    localStorage.clear();
    return window.location.replace("/")
  }
  return res["success"]
}



export let resGetUnreadChats = async (apiUrl: string, token: string) => {
  let res = await sendRequest(apiUrl, '/unread_chats', "GET", token)
  if (res["success"] == false) {
    localStorage.clear();
    return window.location.replace("/")
  }
  return res["data"]
}



export let markAsRead = async (apiUrl: string, token: string, chatId: number) => {
  let res = await sendRequest(apiUrl, "/mark_messages_read", "POST", token, { chatId: chatId })
  if (res['success'] === false) {
    localStorage.clear()
    return window.location.replace("/")
  }
  return res['success']
}


export let GetTextSamples = async (apiUrl: string, token: string) => {
  let res = await sendRequest(apiUrl, "/getAllSample", "GET", token)
  if (res["success"] == false) {
    localStorage.clear();
    return window.location.replace("/")
  }
  return res['data']
}


export let sendMessage = async (
  token: string,
  apiUrl: string,
  chatId: number,
  managerId: number,
  managerLogin: string,
  text: string,
  photo: string | null,
  sendAs: string) => {
  let data = { chatId, photo, text, sendAs, managerId, managerLogin }
  let res = await sendRequest(apiUrl, "/send_message_from_manager", "POST", token, data)
  if (res["success"] == false) {
    localStorage.clear();
    return window.location.replace("/")
  }
  return data;
}

export let handleSubscribe = async (apiUrl: string, token: string, subscription: any, managerId:number, managerName:string) => {
  let res = await sendRequest(apiUrl, "/subscribe", "POST", token, {subscription,managerId,managerName })
  if (res["success"] === false) {
    localStorage.clear();
    return window.location.replace("/")
  }
  return res["success"]

}



export let handleUnsubscribe = async (apiUrl: string, token: string, subscription: any) => {
    let res = await sendRequest(apiUrl, "/unsubscribe", "POST", token, {endpoint: subscription.endpoint })
  if (res["success"] === false) {
    localStorage.clear();
    return window.location.replace("/")
  }
  return res["success"]
}

export let getBotFolders = async (apiUrl:string, token:string, managerId:number) =>{
  let res = await sendRequest(apiUrl,"/get_bots_for_chat_folders", "POST",token, {managerId} )
    if (res["success"] === false) {
    localStorage.clear();
    return window.location.replace("/")
  }


  return res['data']
}
