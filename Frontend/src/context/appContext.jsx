import { Children, createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {toast} from 'react-toastify'
import axios from 'axios'

export const AppContext = createContext()
export const backendUrl = import.meta.env.VITE_BACKEND_URL;

// useState state variables should be compulsorily created inside  AppContextProvider functional componenet.
// other variables may created outside functional componnets ex:backendUrl (above example).
export const AppContextProvider = (props)=>{

    const [isLoggedIn , setIsLoggedIn] = useState(false);
    const [userData , setUserData] = useState(null)

    const navigate = useNavigate()

    axios.defaults.withCredentials = true; // frontend allows to send cookies to backend/server.

    // this function fetches just auth state of user.
    const getAuthState = async()=>{
        try {
            axios.defaults.withCredentials = true;
            const {data} = await axios.get(backendUrl + '/api/auth/is-auth')
            if(data.success){
                setIsLoggedIn(true)
                navigate('/')
                getUserData()
            }else{
                toast.error(data.message)
            }

        } catch (error) {
            toast.error(error.message)
        }
    }

    // this function fetches name and auth-state of user.
    const getUserData = async()=>{
        try {
            const {data} = await axios.get(backendUrl + '/api/user/data')
            data.success ? setUserData(data.userData) : toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        }
    }

    useEffect( ()=> getAuthState() , [])

    const value = {
        isLoggedIn , setIsLoggedIn, userData , setUserData , getUserData ,backendUrl
    }

    return(
        <AppContext.Provider value={value} >
            {props.children}
        </AppContext.Provider>
    )
}
