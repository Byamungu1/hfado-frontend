import { useNavigate } from "react-router-dom"
import { useState } from "react"
import { toast } from "../ui/user-toast"

const useHandleSubmit = <T,>(
    submitFunc: (data: T, id?: string) => Promise<any>,
    navigationPath: string,
    prepareData: () => T,
    update = false,
    refetchFunc?: (id?: string)=> T
) => {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const navigate = useNavigate()

    const handleSubmit = async (e: React.FormEvent) => {
        try{
              e.preventDefault()
        setIsSubmitting(true)


        const dataToSend = prepareData()

        console.log(
            'Handle Submit: data to send',
            Object.fromEntries(dataToSend.entries())
        );

        const id = dataToSend.get("id"); // string | File | null

        dataToSend.delete('id')

        console.log('Hande Submit: Data to Send ID', id)

        const response = update
            ? await submitFunc(dataToSend, id)
            : await submitFunc(dataToSend)

        console.log('Handle submit: navigation path: ', navigationPath)

        console.log('Handle submit REsponse', response)

        if (response.success) {
            toast(
                {message: 'Added successfully!',
                 description: 'Your changes will take effect shortly'
                })
            setIsSubmitting(false)
            
            if (navigationPath) {
                navigate(navigationPath)
            } else {
                refetchFunc(id && id)
            }
            return
        }
        setIsSubmitting(false)
         toast(
                {message: 'Added successfully!',
                 description: response.error || 'There was an error. Please try again.'
                })
        }catch(e){
            console.log(e)
        }finally{
            setIsSubmitting(false)
        }
      

    }

    return { handleSubmit, isSubmitting }
}

export default useHandleSubmit