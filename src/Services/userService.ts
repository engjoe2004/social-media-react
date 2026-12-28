import axios from "axios"
import type { UserProfileResponseI } from "../Types/user"

export async function getMyProfile() {
    const data = await axios.get<UserProfileResponseI>('https://route-posts.routemisr.com/users/profile-data',{
        headers :{
            Authorization : `Bearer ${localStorage.getItem('userToken')}`
        }
    })
    return data
}
const API='https://route-posts.routemisr.com'
const auth=()=>({headers:{Authorization:`Bearer ${localStorage.getItem('userToken')}`}})
export const changePassword = (body: { password: string; newPassword: string }) => axios.patch(`${API}/users/change-password`, body, auth())
export const getSuggestions = (limit: number) => axios.get(`${API}/users/suggestions?limit=${limit}`, auth())
export const followUser = (id: string) => axios.put(`${API}/users/${id}/follow`, {}, auth())
export const getUserPosts = (id: string) => axios.get(`${API}/users/${id}/posts`, auth())
export const getUserProfile = (id: string) => axios.get(`${API}/users/${id}/profile`, auth())
