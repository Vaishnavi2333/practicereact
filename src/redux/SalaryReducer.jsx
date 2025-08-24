

export function SalaryReducer(state=0,action){

      switch(action.type){
        case"update_salary":
        if(action.payload<5000){
            return action.payload +1000;
        }
        else{
            return action.payload;
        }
        default:
          return state;
        
        
        
      }

}