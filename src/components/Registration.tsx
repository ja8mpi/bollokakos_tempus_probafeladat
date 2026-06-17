import Divider from "./utils/Divider.tsx";

const Registration = () => {
    return (
        <main className="flex flex-row mx-auto border-2 w-[65%] rounded-xl">
            <article className="w-1/2 p-10">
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
                            </label>
                            <input name="lastname" id="lastname" type="text" placeholder="Teszt" required
                                   className="p-2 rounded-lg border-2 w-full"/>
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col gap-y-2 mt-4">
                            <label htmlFor="firstname">
                                Keresztnév
                            </label>
                            <input name="firstname" id="firstname" type="text" placeholder="Elek" required
                                   className="p-2 rounded-lg border-2 w-full"/>
                        </div>
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col gap-y-2 mt-4">
                        <label htmlFor="email">
                            Email cím
                        </label>
                        <input name="email" id="email" type="email" placeholder="example@gmail.com" required
                               className="p-2 rounded-lg border-2 w-full"/>
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col gap-y-2 mt-4">
                        <label htmlFor="password">
                            Jelszó
                        </label>
                        <input name="password" id="password" type="password" placeholder="**********" required
                               className="p-2 rounded-lg border-2 w-full"/>
                    </div>
                    <div className="flex min-w-0 flex-1 flex-row-reverse items-center justify-center gap-3 mt-4">
                        <label htmlFor="terms">
                            Fiók létrehozásával elfogadja a Felhasználási feltételeket, és az Adatvédelmi irányelveket
                        </label>
                        <input name="terms" id="terms" type="checkbox" required className="w-6 h-6 p2"/>
                    </div>
                    <button type="submit"
                            className="relative overflow-hidden w-full py-4 my-4 font-bold text-white bg-tempus-blue rounded-lg transition-all duration-200 hover:before:absolute hover:before:inset-0 hover:before:bg-gray-100/20">
                        Regisztráció
                    </button>
                    <div>
                        Már van fiókja? <a href="/login" className="text-tempus-blue">Bejelentkezés</a>
                    </div>

                    <Divider text={"Vagy"}/>

                    <footer className="flex flex-row w-full gap-4">
                        <button type="button"
                                className="min-w-0 flex-1 bg-gray-100 hover:bg-gray-200 rounded-xl px-2 py-3 text-md flex flex-row items-center justify-center">
                            Google fiókkal
                        </button>
                        <button type="button"
                                className="min-w-0 flex-1 bg-gray-100 hover:bg-gray-200 rounded-xl px-2 py-3 text-md flex flex-row items-center justify-center">
                            X fiókkal
                        </button>
                    </footer>
                </form>
            </article>
        </main>
    );
}

export default Registration;