import tempus_logo from '../../src/assets/tempus-logo.svg'
import Divider from "./utils/Divider.tsx";
import {FcGoogle} from "react-icons/fc";
import {FaXTwitter} from "react-icons/fa6";
import {useState} from "react";
import {Eye, EyeOff} from "lucide-react";

const Registration = () => {

    const [showPassword, setShowPassword] = useState(false);

    return (
        <main className="flex flex-col-reverse xl:flex-row xl:mx-auto xl:border-2 border-slate-100 xl:w-[65%] rounded-xl">
            <article className="xl:w-1/2 p-10">
                <form method={"POST"}>
                    <section className="py-8">
                        <h1 className="text-4xl font-bold text-center py-2">Regisztráció</h1>
                        <p className="text-sm text-center text-slate-600 py-2">Add meg az e-mail címed és a jelszavad a
                            regisztrációhoz!</p>
                    </section>
                    <div className="flex flex-row w-full gap-4">
                        <div className="flex min-w-0 flex-1 flex-col gap-y-2 mt-4">
                            <label htmlFor="lastname">
                                Vezetéknév
                                <sup className="text-red-500 font-bold" aria-hidden="true">*</sup>
                            </label>
                            <input name="lastname" id="lastname" type="text" placeholder="Teszt" required
                                   className="p-2 rounded-lg border-2 w-full"/>
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col gap-y-2 mt-4">
                            <label htmlFor="firstname">
                                Keresztnév
                                <sup className="text-red-500 font-bold" aria-hidden="true">*</sup>
                            </label>
                            <input name="firstname" id="firstname" type="text" placeholder="Elek" required
                                   className="p-2 rounded-lg border-2 w-full"/>
                        </div>
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col gap-y-2 mt-4">
                        <label htmlFor="email">
                            Email cím<sup className="text-red-500 font-bold" aria-hidden="true">*</sup>
                        </label>
                        <input name="email" id="email" type="email" placeholder="example@gmail.com" required
                               className="p-2 rounded-lg border-2 w-full"/>
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col gap-y-2 mt-4">
                        <label htmlFor="password">
                            Jelszó<sup className="text-red-500 font-bold" aria-hidden="true">*</sup>
                        </label>
                        <div className={"relative w-full"}>
                            <input name="password" id="password" type={showPassword ? 'text' : "password"}
                                   placeholder="**********" required
                                   className="p-2 rounded-lg border-2 w-full"/>
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 focus:outline-none"
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                                {showPassword ? (
                                    <EyeOff className="h-5 w-5 cursor-pointer" aria-hidden="true"/>
                                ) : (
                                    <Eye className="h-5 w-5 cursor-pointer" aria-hidden="true"/>
                                )}
                            </button>
                        </div>
                    </div>
                    <div className="flex min-w-0 flex-1 flex-row-reverse items-center justify-center gap-3 mt-4">
                        <label htmlFor="terms">
                            Fiók létrehozásával elfogadja a Felhasználási feltételeket, és az Adatvédelmi irányelveket
                        </label>
                        <input name="terms" id="terms" type="checkbox" required className="w-6 h-6 p2"/>
                    </div>
                    <button type="submit"
                            className="relative overflow-hidden cursor-pointer w-full py-4 my-4 font-bold text-white bg-tempus-blue rounded-lg transition-all duration-200 hover:before:absolute hover:before:inset-0 hover:before:bg-gray-100/20">
                        Regisztráció
                    </button>
                    <div>
                        Már van fiókja? <a href="/login" className="text-tempus-blue">Bejelentkezés</a>
                    </div>

                    <Divider text={"Vagy"}/>

                    <footer className="flex flex-row w-full gap-4">
                        <button type="button"
                                className="min-w-0 flex-1 cursor-pointer bg-gray-100 hover:bg-gray-200 rounded-xl px-2 py-3 text-sm xl:text-md flex flex-row items-center justify-center">
                            <FcGoogle className={"w-6 h-6 lg:mx-4"}/>
                            Google fiókkal
                        </button>
                        <button type="button"
                                className="min-w-0 flex-1 cursor-pointer bg-gray-100 hover:bg-gray-200 rounded-xl px-2 py-3 text-sm xl:text-md flex flex-row items-center justify-center">
                            <FaXTwitter className={"w-6 h-6 lg:mx-4"}/>
                            X fiókkal
                        </button>
                    </footer>
                </form>
            </article>
            <div
                aria-hidden="true"
                className={"flex flex-col items-center justify-center xl:w-1/2 bg-tempus-dark-blue rounded-r-lg py-16 bg-[url('/src/assets/grid.svg')] bg-repeat-x bg-[position:75%_50%]"}>
                <img src={tempus_logo} alt={"Tempus alapítvány logó"} className={"w-2/4 h-auto"}/>
                <p className={"text-slate-400 text-xl"}>Közös küldetés</p>
            </div>
        </main>
    );
}

export default Registration;