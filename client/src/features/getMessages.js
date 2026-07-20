import api from '../../utils/axios';

const getMessages = async (id) => {
    try{
        if(id != undefined) {
            const { data } = await api.get(`/api/chat/get-message/${id}`)
            console.log(data)
            return data
        }
    } catch(error){
        console.log("client get messages error: " + error)
        return []
    }
}

export default getMessages