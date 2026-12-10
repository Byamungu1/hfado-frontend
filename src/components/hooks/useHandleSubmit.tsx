import { useNavigate } from "react-router-dom"
import { useState } from "react"

const useHandleSubmit = <T,>(
    submitFunc: (data: T) => Promise<any>,
    navigationPath: string,
    prepareData: () => T
) => {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const navigate = useNavigate()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)


        const dataToSend = prepareData()
        const response = await submitFunc(dataToSend)

        console.log('Handle submit: navigation path: ', navigationPath)

        console.log('Handle submit REsponse', response)

        if (response.success) {
            alert('Added successfully!')
            setIsSubmitting(false)
            navigate(navigationPath)
            return 
        }
        setIsSubmitting(false)
        alert(response.error || 'There was an error. Please try again.')
    }

    return { handleSubmit, isSubmitting }
}

export default useHandleSubmit