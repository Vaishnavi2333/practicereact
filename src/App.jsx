import { configureStore } from "@reduxjs/toolkit";

import { SalaryReducer } from "./redux/SalaryReducer";
import { Provider } from "react-redux";
import { Salary } from "./component/Salary";

const store = configureStore({
  reducer:{
    salary:SalaryReducer
  }
})
export default function App(){

 return(
  <Provider store={store}>
    <Salary/>
  </Provider>
 )





}
