const Registration = () => {
    return (
        <main>
            <form method={"POST"}>
                <section>
                    <h1>Regisztráció</h1>
                    <p>Add meg az e-mail címed és a jelszavad a
                        regisztrációhoz!</p>
                </section>
                <div>
                    <div>
                        <label htmlFor="lastname">
                            Vezetéknév
                        </label>
                        <input name="lastname" id="lastname" type="text" placeholder="Teszt" required/>
                    </div>
                    <div>
                        <label htmlFor="firstname">
                            Keresztnév
                        </label>
                        <input name="firstname" id="firstname" type="text" placeholder="Elek" required/>
                    </div>
                </div>
                <div>
                    <label htmlFor="email">
                        Email cím
                    </label>
                    <input name="email" id="email" type="email" placeholder="example@gmail.com" required/>
                </div>
                <div>
                    <label htmlFor="password">
                        Jelszó
                    </label>
                    <input name="password" id="password" type="password" placeholder="**********" required/>
                </div>
                <div>
                    <label htmlFor="terms">
                        Fiók létrehozásával elfogadja a Felhasználási feltételeket, és az Adatvédelmi irányelveket
                    </label>
                    <input name="terms" id="terms" type="checkbox" required/>
                </div>
                <button type="submit">
                    Regisztráció
                </button>
                <div>
                    Már van fiókja? <a href="/login">Bejelentkezés</a>
                </div>
                <footer>
                    <button type="button">
                        Google fiókkal
                    </button>
                    <button type="button">
                        X fiókkal
                    </button>
                </footer>
            </form>
        </main>
    );
}

export default Registration;