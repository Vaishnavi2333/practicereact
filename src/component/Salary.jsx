import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { salaryAction } from "../redux/SalaryAction";


export function Salary(){

    const[initialSalary,updatedSalary] = useState("")
    const dispatch = useDispatch()
    const salary = useSelector((state)=>state.salary)

    const handleSubmit = (e) =>{
       e.preventDefault();
       if(initialSalary){
        dispatch(salaryAction(Number(initialSalary)))
       }

    }

    return(
       <div>
        <h1>Salary Checker</h1>
        <form onSubmit={handleSubmit} >
            <input type="number" value={initialSalary} onChange={(e)=> updatedSalary(e.target.value)} />
             <button type="submit" className="btn btn-primary mx-2">Check</button>

                  <h3 className="mt-3">Final Salary: {salary}</h3>


        </form>

       </div>
    )
}