import { requirAuth } from "@/features/auth/actions";

export default async function ProtectedLayout ({children}:{children:React.ReactNode}){


await requirAuth()

return (
    <>
    <div>
        {children}
    </div>
    </>
)
}



