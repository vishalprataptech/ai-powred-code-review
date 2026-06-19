"use server";

import {auth} from "@/lib/auth"
import { headers } from "next/headers";

import { redirect } from "next/navigation";
import { DEFAULT_AUTH_CALLBACK, getSafeCallbackPath, SIGN_IN_PATH } from "../utils";


export async function signInWithGithub(formData:FormData) {

    const callbackUrl = formData.get("callbackUrl")

    const redirectto = getSafeCallbackPath(typeof callbackUrl ==='string' ? callbackUrl : null)

    const result = await auth.api.signInSocial({body:{
        provider:"github",
        callbackURL:redirectto
    },headers:await headers()})

    if(result.url){
        redirect(result.url)
    }
    
}

export async function getServerSession() {

    const session = await auth.api.getSession({
        headers: await headers()
    })
    return session
}


export async function requirAuth(redirectTo = SIGN_IN_PATH) {
const session = await getServerSession()
if(!session){
    redirect(redirectTo)
}    
return session
}

export async function requireUnauth (redirectTo=DEFAULT_AUTH_CALLBACK){
    const session = await getServerSession()
    if(session){
redirect(redirectTo)
    }
}