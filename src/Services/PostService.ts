import axios from "axios";
import type { PostsResponseI } from "../Types/posts";

export async function getAllPosts() {
    const data = await axios.get<PostsResponseI>('https://route-posts.routemisr.com/posts',{
        headers :{
            Authorization : `Bearer ${localStorage.getItem('userToken')}`
        }
    })
    return data
}

export async function getSinglePost(id:string) {
    const data = await axios.get('https://route-posts.routemisr.com/posts/'+id,{
        headers :{
            Authorization : `Bearer ${localStorage.getItem('userToken')}`
        }
    })
    return data
}

export async function creatPost(formData : FormData) {
    const data = await axios.post<PostsResponseI>('https://route-posts.routemisr.com/posts',formData,{
        headers :{
            Authorization : `Bearer ${localStorage.getItem('userToken')}`
        }
    })
    return data
}
export async function updatePost(id:string,formData : FormData) {
    const data = await axios.put<PostsResponseI>('https://route-posts.routemisr.com/posts/'+id,formData,{
        headers :{
            Authorization : `Bearer ${localStorage.getItem('userToken')}`
        }
    })
    return data
}
export async function deletePost(id:string) {
    const data = await axios.delete('https://route-posts.routemisr.com/posts/'+id,{
        headers :{
            Authorization : `Bearer ${localStorage.getItem('userToken')}`
        }
    })
    return data
}
const API = 'https://route-posts.routemisr.com'
const auth = () => ({ headers: { Authorization: `Bearer ${localStorage.getItem('userToken')}` } })
export const getFollowingPosts = () => axios.get(`${API}/posts/feed?only=following&limit=50`, auth())
export const getSavedPosts = () => axios.get(`${API}/users/bookmarks`, auth())
export const toggleBookmark = (id: string) => axios.put(`${API}/posts/${id}/bookmark`, {}, auth())
