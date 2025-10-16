import React, { useState } from 'react'
import { GithubAuthProvider, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { auth } from '../../firebase.init';


const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();

const Login = () => {
  const [user, setUser] = useState(null);


  // Sign In Handler  Google
  const handleGoogle = () => {
    signInWithPopup(auth, googleProvider)
      .then((result) => {
        setUser(result.user)
      })
      .catch((error) => {
        console.log(error)
      })
  }

  // Sign In Handler Github
  const handleGithub = () => {
    signInWithPopup(auth, githubProvider)
      .then((result) => {
        console.log(result.user)

        // যখন Email না দেখাই তখন এই কোড করা লাগবে তবে এটা দুইভাবে করা যায় 

        // step-1
        // const signInUser = result.user
        // if(!signInUser.email)
        //   if(signInUser.providerData){
        //     const gitProvider = signInUser
        //    .providerData.find(p => p.providerId ===  "github.com" )
        //    if(gitProvider && gitProvider.email){
        //     signInUser.email = gitProvider.email
        //    }
        //   }
        // setUser(result.user)

        // step-2
        const signedInUser = result.user;
        const providerEmail = signedInUser.providerData[0]?.email;
        const finalUser = {
          ...signedInUser,
          email: signedInUser.email || providerEmail || "No email found",
        };
        setUser(finalUser);


      })
      .catch((error) => {
        console.log(error)
      })
  }

  // Sign Out handler
  const handleSignOut = () => {
    signOut(auth)
      .then(() => {
        setUser(null)
      })
      .catch((error) => {
        console.log((error))
      });
  }
  return (
    <div className='mt-10 text-2xl space-y-4'>
      <h2 className='text-2xl font-bold'>Please Login</h2>

        {user ?

          // যদি user কে দেখায় তখন sign out দেখাবে
          <button onClick={handleSignOut} className='border-2 p-2 bg-gray-800 text-white rounded-2xl'>Sign Out</button> :

          // যদি User কে না দেখায় তখন Sign In দেখাবে 
          <div className='flex flex-col w-xs mx-auto'>
            {/* Google Sign In */}
            <button onClick={handleGoogle} className='border-2 p-2 bg-gray-800 text-white rounded-2xl'>Sign In With Google</button>

            {/* GitHub Sign In */}
            <button onClick={handleGithub} className='border-2 p-2 bg-gray-800 text-white rounded-2xl'>Sign In With GitHub</button>
          </div>

        }
        {/* যদি user information থাকে তাহলে এই div এ দেখাবে (Conditional Rendering)*/}
        {user && <div>
          <h2>Name : {user.displayName}</h2>
          <h3>Email : {user.email}</h3>
          <img src={user.photoURL} alt="" className='mx-auto' />
        </div>

        }

    </div>
  )
}

export default Login