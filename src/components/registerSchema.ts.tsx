import {z} from 'zod';

const passwordRegexes = {
    hasUppercase: /[A-Z]/,
    hasLowercase: /[a-z]/,
    hasNumber: /[0-9]/,
    hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/,
};
export const registerSchema = z.object({
    lastname: z.string().min(2, 'A vezetéknév legalább 2 karakter hosszú legyen!'),
    firstname: z.string().min(2, 'A keresztnév legalább 2 karakter hosszú legyen!'),
    email: z.string().email('Érvénytelen e-mail cím!'),
    password: z.string().min(8, "A jelszó legalább 8 karakter hosszú legyen")
        .max(32, 'A jelszó nem lehet hosszabb 32 karakternél!')
        .refine(
            (val) => passwordRegexes.hasUppercase.test(val),
            {message: 'A jelszónak tartalmaznia kell legalább egy nagybetűt!'}
        )
        .refine(
            (val) => passwordRegexes.hasLowercase.test(val),
            {message: 'A jelszónak tartalmaznia kell legalább egy kisbetűt!'}
        )
        .refine(
            (val) => passwordRegexes.hasNumber.test(val),
            {message: 'A jelszónak tartalmaznia kell legalább egy számot!'}
        )
        .refine(
            (val) => passwordRegexes.hasSpecialChar.test(val),
            {message: 'A jelszónak tartalmaznia kell legalább egy különleges karaktert (pl. !, @, #, $)! '}
        ),
});