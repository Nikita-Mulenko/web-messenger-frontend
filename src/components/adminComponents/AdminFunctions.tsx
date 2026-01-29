
import { sendRequest } from "../Functions";

let apiUrl = process.env.REACT_APP_API_URL as string;


async function serverError(res: any) {
  if (res['success'] === false) {
    localStorage.clear()
    window.location.replace('/')
    return true
  }
  return false
}


export async function getAllManagers(token: string) {
  let res = await sendRequest(apiUrl, "/admin/getAllManagers", "GET", token)
  let isError = await serverError(res)
  if (isError) return;
  return res.data.managers;
}



export async function getAllBots(token: string) {
  let res = await sendRequest(apiUrl, "/admin/getAllBots", "GET", token)
  let isError = await serverError(res)
  if (isError) return;
  return res.data.bots;
}



export async function getAllAnswerTemplates(token: string) {
  let res = await sendRequest(apiUrl, "/admin/getAllAnswerTemplates", "GET", token)
  let isError = await serverError(res)
  if (isError) return;
  return res.data.answer_templates;
}



export async function manageChats(token: string, login: string, data: string[], managerName: string, managerId: number | null) {
  let res = await sendRequest(apiUrl, "/admin/manageChats", "POST", token, { givenLogin: login, givenBots: data, managerName, managerId })
  let isError = await serverError(res)
  if (isError) return;
  return res.message;
}



export async function manageManagersAdd(token: string, data: [string, string, string[]]) {
  let res = await sendRequest(apiUrl, "/admin/manageManagersAdd", "POST", token, { givenData: data })
  let isError = await serverError(res)
  if (isError) return;
  return res.message;
}



export async function manageManagersDelete(token: string, data: string[]) {
  let res = await sendRequest(apiUrl, "/admin/manageManagersDelete", "POST", token, { givenManagers: data })
  let isError = await serverError(res)
  if (isError) return;
  return res.message;
}



export async function manageTemplatesAdd(token: string, data: string) {
  let res = await sendRequest(apiUrl, "/admin/manageTemplatesAdd", "POST", token, { givenTemplate: data })
  let isError = await serverError(res)
  if (isError) return;
  return res.message;
}


export async function manageTemplatesDelete(token: string, data: string[]) {
  let res = await sendRequest(apiUrl, "/admin/manageTemplatesDelete", "POST", token, { givenTemplates: data })
  let isError = await serverError(res)
  if (isError) return;
  return res.message;
}



export async function manageBotsAdd(token: string, data: string) {
  let res = await sendRequest(apiUrl, "/admin/manageBotsAdd", "POST", token, { givenBotToken: data })
  let isError = await serverError(res)
  if (isError) return;
  return res.message;
}


export async function manageBotsDelete(token: string, data: string[]) {
  let res = await sendRequest(apiUrl, "/admin/manageBotsDelete", "POST", token, { givenBots: data })
  let isError = await serverError(res)
  if (isError) return;
  return res.message;
}
