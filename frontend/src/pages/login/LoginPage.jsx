import Button from "../../components/ui/Button"
const LoginPage = () => {
    return (
        <main className="min-h-screen w-full text-[rgb(124,124,124)] text-base">
            <div className="mx-auto min-h-screen w-full flex flex-col">
                {/* Header */}
                <div className="w-full min-h-20 flex p-4 gap-4">
                    <div className="rounded-full w-12 h-12 bg-[rgb(90,90,90)]"></div>
                    <div className="flex items-center text-black">
                        <p className="font-medium text-2xl">Inventario Relojes</p>
                    </div>
                </div>
                {/* body */}
                <div className="w-full flex-1 margin-auto p-8 flex items-center">
                    <div className="w-full min-h-[80dvh] border-[rgb(90,90,90)]">
                        <div className="flex items-center">
                            <p className="font-medium text-2xl [word-spacing:-2%] text-black">
                                Crea tu inventario
                            </p>
                        </div>
                        <div className="flex items-center">
                            <p className="font-medium">
                                Personaliza tu negocio y ten la oportunidad de crecer con tu inventario.
                            </p>
                        </div>
                        {/* Login */}
                        <div className="w-full min-h-[50%] mt-16 grid gap-20">
                            <div className="grid grid-cols-2 gap-8">
                                <input placeholder="First Name" className="border-b pb-3 placeholder:text-[rgb(128,128,128)] focus:outline-none focus:ring-0"></input>
                                <input placeholder="Last Name" className="border-b pb-3placeholder:text-[rgb(128,128,128)] focus:outline-none focus:ring-0"></input>
                            </div>
                            <div className="grid grid-cols-1">
                                <input placeholder="Job/Rol" className="border-b pb-3 placeholder:text-[rgb(128,128,128)] focus:outline-none focus:ring-0"></input>
                            </div>
                            <div className="grid grid-cols-1">
                                <input placeholder="Email" className="border-b pb-3 placeholder:text-[rgb(128,128,128)] focus:outline-none focus:ring-0"></input>
                            </div>
                            <div className="flex items-end gap-8">
                                <div className="relative w-1/4">
                                    <select
                                        defaultValue="us"
                                        aria-label="Country"
                                        className="h-12 w-full appearance-none border-b bg-white px-1 pb-0 pr-10 text-left align-middle text-[rgb(128,128,128)] focus:outline-none focus:ring-0"
                                    >
                                        <option value="us" className="text-left">🇺🇸 US</option>
                                        <option value="ca" className="text-left">🇨🇦 CA</option>
                                        <option value="mx" className="text-left">🇲🇽 MX</option>
                                    </select>
                                    <span className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-2xl leading-none text-[rgb(128,128,128)]">
                                        ⌄
                                    </span>
                                </div>
                                <input placeholder="Phone" className="flex-1 border-b pb-3 placeholder:text-[rgb(128,128,128)] focus:outline-none focus:ring-0"></input>
                            </div>
                            <div className="w-full">
                                <Button message="Create Account"/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default LoginPage