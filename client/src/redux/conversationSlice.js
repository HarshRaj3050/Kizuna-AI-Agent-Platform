import { createSlice } from "@reduxjs/toolkit";

const conversationSlice = createSlice({
    name: 'conversation',
    initialState: {
        conversations: [],
        selectedConversation: null
    },
    reducers: {
        setConversation:(state, action)=>{
            state.conversations = action.payload
        },
        addCoversation:(state, action)=>{
            state.conversations.unshift(action.payload)
        },
        setSelectConversation:(state, action)=>{
            state.selectedConversation = action.payload
        }
    }
})

export const {setConversation, addCoversation, setSelectConversation} = conversationSlice.actions
export default conversationSlice.reducer