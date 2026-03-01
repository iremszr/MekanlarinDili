import axios from 'axios';

const API_URL = 'http://localhost:5049/api/Posts'; 

export const getPosts = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        console.error("Yazılar getirilirken hata oluştu:", error);
        return []; 
    }
};

export const deletePost = async (id) => {
    try {
        const token = localStorage.getItem('userToken');
        if (!token) {
            throw new Error('Token bulunamadı. Lütfen giriş yapın.');
        }
        const config = {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        };
        await axios.delete(`${API_URL}/${id}`, config);
        return true;
    } catch (error) {
        console.error("Yazı silinirken hata oluştu:", error);
        throw error;
    }
};

export const addPost = async (postData) => {
    try {
        const token = localStorage.getItem('userToken');
        if (!token) {
            throw new Error('Token bulunamadı. Lütfen giriş yapın.');
        }
        const config = {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        };
        const response = await axios.post(API_URL, postData, config);
        return response.data;
    } catch (error) {
        console.error("Yazı ekleme hatası:", error);
        throw error;
    }
};