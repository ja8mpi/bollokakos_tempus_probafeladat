import tempus_logo from '../../src/assets/tempus-logo.svg'
import Divider from "./utils/Divider.tsx";
import {FcGoogle} from "react-icons/fc";
import {FaXTwitter} from "react-icons/fa6";
import Input from "./Input.tsx";
import PasswordInput from "./PasswordInput.tsx";
import Button from "./Button.tsx";
import {z} from 'zod';
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {registerSchema} from "./registerSchema.ts";


const Registration = () => {

    type RegisterFormData = z.infer<typeof registerSchema>;

    const {
        register,
        handleSubmit,
        formState: {errors},
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
        mode: 'onBlur',
    });

    const onSubmit = (data: RegisterFormData) => {
        console.log('Valid Form Data:', data);
    };


    return (
        <main className="flex flex-col-reverse xl:flex-row xl:mx-auto xl:border-2 border-slate-100 xl:w-[65%] rounded-xl">
            <article className="xl:w-1/2 p-10">
                <form onSubmit={handleSubmit(onSubmit)}>
                    <section className="py-8">
                        <h1 className="text-4xl font-bold text-center py-2">Regisztráció</h1>
                        <p className="text-sm text-center text-slate-600 py-2">Add meg az e-mail címed és a jelszavad a
                            regisztrációhoz!</p>
                    </section>
                    <div className="flex flex-row w-full gap-4">
                        <Input
                            showLabel={true} labelText={"Vezetéknév"} required={true} placeholder={"Teszt"}
                            type={"text"}
                            id={"lastname"}
                            error={errors.lastname?.message}
                            {...register('lastname')}
                        />

                        <Input
                            showLabel={true} labelText={"Keresztnév"} required={true} placeholder={"Elek"}
                            type={"text"}
                            id={"firstname"}
                            error={errors.firstname?.message}
                            {...register('firstname')}
                        />
                    </div>
                    <Input
                        showLabel={true} labelText={"Email cím"} required={true} placeholder={"example@gmail.com"}
                        type={"email"} id={"email"}
                        error={errors.email?.message}
                        {...register('email')}
                    />

                    <PasswordInput
                        placeholder={"**********"} type={"password"} id={"password"} showLabel={true}
                        labelText={"Jelszó"} required={true}
                        error={errors.password?.message}
                        {...register('password')}
                    />


                    <Input
                        name={"terms"}
                        sx={'flex flex-row-reverse items-center justify-center gap-3 mt-4'} type={"checkbox"}
                        id={"terms"}
                        required={true} showLabel={true}
                        labelText={"Fiók létrehozásával elfogadja a Felhasználási feltételeket, és az Adatvédelmi irányelveket"}
                        inputStyles={"w-8 h-8 p2"}
                    />

                    <Button
                        text={"Regisztráció"}
                        styles={"relative overflow-hidden w-full py-4 my-4 font-bold text-white bg-tempus-blue rounded-lg transition-all duration-200 hover:before:absolute hover:before:inset-0 hover:before:bg-gray-100/20"}                        type={"submit"}
                    />

                    <div>
                        Már van fiókja? <a href="/login" className="text-tempus-blue">Bejelentkezés</a>
                    </div>

                    <Divider text={"Vagy"}/>

                    <footer className="flex flex-row w-full gap-4">
                        <Button
                            text={"Google fiókkal"}
                            type={"button"}
                            styles={"min-w-0 flex-1 bg-gray-100 hover:bg-gray-200 rounded-xl px-2 py-3 text-sm xl:text-md flex flex-row items-center justify-center"}
                            leftIcon={<FcGoogle className={"w-6 h-6 mx-2 lg:mx-4"}/>}
                        />

                        <Button
                            text={"X fiókkal"}
                            type={"button"}
                            styles={"min-w-0 flex-1 bg-gray-100 hover:bg-gray-200 rounded-xl px-2 py-3 text-sm xl:text-md flex flex-row items-center justify-center"}
                            leftIcon={<FaXTwitter className={"w-6 h-6 mx-2 lg:mx-4"}/>}
                        />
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