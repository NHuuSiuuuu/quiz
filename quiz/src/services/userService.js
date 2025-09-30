import { create, get } from "../ultis/request";

export const getUser = async () => {
    const result = await get("users")
    return result
}
export const getTopic = async () => {
    const result = await get("topics")
    return result
}
export const getQuestions = async () => {
    const result = await get("questions")
    return result
}

export const createUser = async(option)=> {
    const result = await create("users", option)
    return result
}
export const createAnswersUser = async(option)=> {
    const result = await create("answers", option)
    return result
}