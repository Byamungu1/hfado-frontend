const changeImage = (setFormData: any, setImagePreview: any, fieldName: string = 'cover_image') => {
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFormData((prev: any) => ({
        ...prev,
        [fieldName]: file
      }))
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  return handleImageChange
}

export default changeImage