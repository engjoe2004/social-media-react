import axios from "axios";
import type { CommentI } from "../Types/posts";
const API='https://route-posts.routemisr.com'
const auth=()=>({headers:{Authorization:`Bearer ${localStorage.getItem('userToken')}`}})

export async function getAllPostsComments(id: string) {
  const all: CommentI[] = []
  let page: number | undefined = 1
  while (page) {
    const res: any = await axios.get(`${API}/posts/${id}/comments?page=${page}&limit=50`, auth())
    all.push(...res.data.data.comments)
    page = res.data.meta?.pagination?.nextPage
  }
  return all
}
const toForm = (content: string) => { const f = new FormData(); f.append('content', content); return f }
export const createComment = (postId: string, content: string) => axios.post(`${API}/posts/${postId}/comments`, toForm(content), auth())
export const updateComment = (postId: string, id: string, content: string) => axios.put(`${API}/posts/${postId}/comments/${id}`, toForm(content), auth())
export const deleteComment = (postId: string, id: string) => axios.delete(`${API}/posts/${postId}/comments/${id}`, auth())
