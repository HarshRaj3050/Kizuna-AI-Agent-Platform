import axios from "axios";
import { graph } from "../graph/graph.js";

export const agent = async (req, res)=>{
    try{
        const {prompt, conversationId} = req.body
        await axios.post(`${process.env.CHAT_SERVICE}/save-message`, {
            conversationId, role: "user", content: prompt
        })

        const result = await graph.invoke({
            prompt,
            conversationId
        })

        const response = result.aiResponse

        return res.stauts(200).json(response)


    }catch(error){
        return res.stauts(500).json({
            message: `agent controller error: ${error}`
        })
    }
}