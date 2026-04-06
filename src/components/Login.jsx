import { signInWithPopup } from "firebase/auth"
import { auth, googleProvider } from "../../firebase"


export const Login = ()=>{
   const signIn = async ()=>{
     try {
        await signInWithPopup(auth,googleProvider)
     } catch (error) {
        alert("Please enter the valid details",error)
     }
   }
   if(signIn===true){
    alert("Login Successfully")
   }

   return(
    <button  onClick={signIn} className='text-sm max-sm:hidden flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-full cursor-pointer hover:scale-103 transition-all'>Login</button>
   )
}