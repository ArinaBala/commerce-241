import { useEffect, useState } from "react";
import type IUser from "../../entities/user/model/IUser";

import Router from "./Router";
import UserService from "../../entities/user/lib/UserService";
import type IToast from "../../features/toast/model/IToast";
import type ICart from "../../entities/cart/model/ICart";
import CartSerice from "../../entities/cart/lib/CartService";
import AppContext from "../../features/context/model/lib/AppContext";

export default function App() {
  const [user, setUser] = useState<IUser|undefined>();
  const [isBusy, setBusy] = useState<boolean>(false);
  const [cart, setCart] = useState<ICart>(CartSerice.emptyCart);
  const [toastQueue, setToastQueue] = useState<IToast[]>([]);
  const addToast = (toast:IToast):void => {
    if(!toast.id) {
      toast.id = Math.random();
    }
    if(toast.isUrgent) {
      setToastQueue([toast, ...toastQueue]);
    }
    else {
      setToastQueue([...toastQueue, toast]);
    }
  };

  // при запуску застосунку перевіряємо наявність збережених
  // локальних даних та відновлюємо їх
  useEffect(() => {
    try {
      setUser(UserService.loadLocal());
    }
    catch {
      UserService.deleteLocal();
    }
  }, []);

  return <AppContext.Provider value={{activeCart:cart, setActiveCart:setCart, addToast, isBusy, setBusy, user, setUser}}>
    <Router toastQueue={toastQueue}  setToastQueue={setToastQueue} />
    
  </AppContext.Provider>;
}
/*
Toast - повідомлення, що з'являється на певний час,
після чого зникає автоматично. Історично розміщувалось
в низу екрана і з'являлось "виїжджаючи" з-поза меж,
за що отримало назву (тост - як з тостера).
Задача: реалізувати систему повідомлень, передбачити
різний час демонстрації, а також чергу відображення 
за умови одночасного надходження декількох повідомлень,
стилізацію в різному представленні (інформація, помилка тощо)

Модальні повідомлення - (на заміну alert,...) - такі, що
блокують роботу з застосунком до реакції користувача. 

Toast: model[]
model: {
  message, (+ title, + icon, + action/href)
  interval,
  isUrgent
}


Д.З. Додати перевірку того, що токен користувача є дійсним
при відновленні збережених даних. За умови, якщо токен 
добігає терміну, видаляти збережені дані та не входити до 
автентифікованого режиму.
*/