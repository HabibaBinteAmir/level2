const addTwo = (a:number,b:number) =>{
    return a+b;
}
addTwo(5,4);
const arr : string[] =["programing ","hero"];
const sum :number[]=[34, 34, 56 ,78];
//tople 
const topple :readonly [number , number ] =[23445, 34353.6];
const namme =(firstName :string , lastName?:string)=>{
     if (!lastName) {
        return firstName;
        
     }
     return firstName + " " + lastName;
}
namme("mir");
// void  + deafult
const greeting =(fullname : string, greeting ="helll0"):void =>{
    console.log(fullname + " " + greeting);
    
}
greeting("mir");

//rest 
const logUserAction =(...args:[name:string,age:number])=>{
    const[name,age]=args;
console.log(name,age);

}

//object
