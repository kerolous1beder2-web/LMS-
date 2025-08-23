import {createSlice, PayloadAction, createAsyncThunk} from '@reduxjs/toolkit'; 
import { parseArgs } from 'util';
import { v4 as uuidv4 } from 'uuid';

export const authLoginApi = createAsyncThunk('userData/login', async (args: { phone: string; password: string }, {rejectWithValue}) => { 
    const deviceId = uuidv4().toString(); 
    try { 
        const res = await fetch('http://localhost:3000/user/login', {
        method: 'POST',
        headers: {
        'Content-Type': 'application/json',
        },
        body: JSON.stringify({
        phoneNumber: args.phone,
        password: args.password,
        deviceId: deviceId,
        }),
    });

    if (!res.ok) {
        // we return to the error .rejected 
       return rejectWithValue(await res.json());
    }
    localStorage.setItem('uuid', deviceId)
    return await res.json();
} catch (error) {
    return rejectWithValue({success: false, message:'حدث خطأ ما، يرجى المحاولة وقت اخر'}); 
} 

})



export type UserData = { 
    _id: string
    firstname: string, 
    lastname: string, 
    phoneNumber: string, 
    role: 'admin' | 'user' | 'moderator', 
    wallet: number, 
    subscriptionCourses: [], 
    token: string | null 
}
const userData : UserData = { 
    _id: '', 
    firstname: '', 
    lastname: '', 
    phoneNumber: '', 
    role: 'user', 
    wallet: 0, 
    subscriptionCourses: [], 
    token: null, 
}
const authSlice = createSlice({ 
    name: 'userData', 
    initialState : {error:null, loading: false, userData}, 
    reducers: { 
            login: (state, action) => { 
                if(localStorage.getItem('userData')) { 
                    state.userData = JSON.parse(localStorage.getItem('userData')); 
                }
            }, 
            logout: (state, action) => {

                localStorage.removeItem('userData'); 
                state.userData = userData; 
            }
    }, 
    extraReducers(builder) {
        builder.addCase(authLoginApi.pending, (state) => { 
            state.loading = true; 
        }).addCase(authLoginApi.fulfilled, (state, action) => { 
            state.loading = false;
            state.error = null; 
            const {success, message, token, user} = action.payload; 
            const userData = { ...user, token }; 
            state.userData = userData; 
            
            localStorage.setItem('userData', JSON.stringify(state.userData)); 
        }).addCase(authLoginApi.rejected, (state, action) => { 
            console.log(action)
            state.loading = false;
            state.error = action.payload.message; 
        })
    },
})


export const { login, logout }= authSlice.actions; 





export default authSlice.reducer; 
