import axios from "axios";
import { graph } from "../graph/graph.js";
import { addMessage } from "../config/memory.js";
import redis from "../../../shared/redis/redis.js";

export const agent = async (req, res)=>{
    try{
        const {prompt, conversationId} = req.body

        await addMessage(conversationId, "user", prompt )

        await axios.post(`${process.env.CHAT_SERVICE}/save-message`, {
            conversationId, role: "user", content: prompt
        })

        const result = await graph.invoke({
            prompt,
            conversationId
        })

        const response = result.aiResponse
        
        await addMessage(conversationId, "assistant", response)

        await axios.post(`${process.env.CHAT_SERVICE}/save-message`, {
            conversationId, role: "assistant", content: response, images: result.images
        })

        return res.status(200).json({
            answer: response,
            images: result.images 
        })


    }catch(error){
        console.error("agent controller error:", error)
        return res.status(500).json({
            message: `agent controller error: ${error.message || error}`
        })
    }
}