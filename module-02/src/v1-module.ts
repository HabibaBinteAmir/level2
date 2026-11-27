export const greetings =()=>{
    console.log("hello");
    
}


// object in ts
const user :{
    firstName: string;
    middleName?: string;
    lastName?:string;
}={
    firstName:"mir",
    lastName: "ali"
}
// functions in ts 
const students =(name:string,id:number):string|number=>{
    let fullName= name + id;
    return fullName;
}