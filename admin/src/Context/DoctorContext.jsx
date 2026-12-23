
/* eslint-disable react-refresh/only-export-components */
import { createContext, useState } from "react";

 export const DoctorContext = createContext();

 const DoctorContextProvider = (props) => {

      const backendUrl = import.meta.env.VITE_BACKEND_URL

        const [dToken, setDToken] = useState(localStorage.getItem('aToken')?localStorage.getItem('aToken'):'');

       const value = {
             dToken, setDToken,
             backendUrl
       }

       return(
          <DoctorContext.Provider value={value}>

              {props.children}

          </DoctorContext.Provider>
       )
 }

 export default DoctorContextProvider