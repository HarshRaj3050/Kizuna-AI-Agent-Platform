import axios from "axios";


export const getMessages = async(conversationId)=>{
    try{
        const {data} = axios.get(`${process.env.CHAT_SERVICE}/get-messages/${conversationId}`,)
        return data
    } catch(error){
        console.log("server agent getMessages error: " + error)
        return null
    }
}