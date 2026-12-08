import { useEffect, useState } from "react";
import type IUser from "../../entities/user/model/IUser";

import Router from "./Router";
import AppContext from "../../features/context/model/lib/AppContext";
import UserService from "../../entities/user/lib/UserService";

export default function App() {
  const [user, setUser] = useState<IUser|undefined>();
  const [isBusy, setBusy] = useState<boolean>(false);
  

  useEffect(() => {
    try{
    setUser(UserService.loadLocal());
    }
    catch{
      UserService.deleteLocal();
    }
   
   
  }, []);

  return <AppContext.Provider value={{user, setUser, isBusy, setBusy}}>
    <Router />
    
  </AppContext.Provider>;
}
