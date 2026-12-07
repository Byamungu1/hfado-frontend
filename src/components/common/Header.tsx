const Header = ({title, desc}: {title: string, desc: string}) => {
    return (
        <div className="md:sticky mb-10 top-0 z-40 md:mb-8 w-full bg-gradient-to-r from-leaf-600 to-leaf-300 left-0 right-0 p-6 shadow-md">
            <p className="text-4xl md:text-5xl font-bold text-soil-100 mb-4">{title}</p>
            <p className="text-soil-200 text-lg">{desc}</p>
        </div>
    )
}

export default Header