import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Recycle, Eye, EyeOff } from "lucide-react";
import { registerUser } from "../services/api";

const styles = `
.au-login { min-height: 100vh; background: #f7f6ef; }
.au-side { position: relative; background: #263e30; color: #f7f6ef; padding: 24px 24px 100px; text-align: center; }
.au-brand { display: inline-flex; align-items: center; gap: 10px; font: 800 22px 'Manrope', sans-serif; }
.au-brand span { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: #d9e7b8; color: #263e30; }
.au-side h2 { margin: 28px 0 0; font: 800 clamp(28px, 4vw, 42px)/1.2 'Manrope', sans-serif; letter-spacing: -1px; }
.au-main { position: relative; z-index: 1; width: min(460px, calc(100% - 32px)); margin: -64px auto 0; padding-bottom: 32px; text-align: center; }
.au-form { display: flex; flex-direction: column; text-align: left; padding: 32px; border-radius: 20px; background: #fffefa; box-shadow: 0 14px 40px rgba(38,62,48,0.12); }
.au-form h1 { margin: 0 0 6px; font: 800 28px 'Manrope', sans-serif; color: #263e30; }
.au-intro { margin: 0 0 24px; color: #6d7569; font-size: 15px; }
.au-ok { margin-bottom: 18px; padding: 12px 14px; border-radius: 10px; background: #e6f4e8; color: #39714b; font-size: 14px; }
.au-form label { margin-bottom: 8px; font-size: 13px; font-weight: 700; }
.au-form input { width: 100%; height: 50px; margin-bottom: 18px; padding: 0 14px; border: 1px solid #cfd5c6; border-radius: 10px; background: #fffefa; font-size: 16px; }
.au-form input:-webkit-autofill { box-shadow: 0 0 0 100px #fffefa inset; }
.au-password { position: relative; }
.au-password input { padding-right: 48px; }
.au-password button { position: absolute; top: 13px; right: 12px; border: none; background: none; color: #52684d; }
.au-submit { height: 52px; border: none; border-radius: 10px; background: #263e30; color: #fff; font-weight: 700; }
.au-submit:disabled { opacity: 0.6; }
.au-switch { margin: 20px 0 0; text-align: center; font-size: 14px; }
.au-switch a { color: #3e5b43; font-weight: 800; }
.au-home { display: inline-block; margin-top: 20px; color: #3e5b43; font-size: 14px; font-weight: 700; }
.au-login :focus-visible { outline: 2px solid #829451; outline-offset: 2px; }
@media (max-width: 500px) { .au-form { padding: 24px 20px; } }
`;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ name: "", email: "", password: "", confirmPassword: "" });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const validate = () => {
        if (formData.name.trim().length < 2) return "Name must contain at least 2 characters.";
        if (!EMAIL_REGEX.test(formData.email.trim())) return "Please enter a valid email address.";
        if (formData.password.length < 6) return "Password must contain at least 6 characters.";
        if (formData.password !== formData.confirmPassword) return "Passwords do not match.";
        return "";
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const problem = validate();
        if (problem) {
            setError(problem);
            return;
        }

        setError("");
        setLoading(true);

        try {
            await registerUser({
                name: formData.name.trim(),
                email: formData.email.trim(),
                password: formData.password,
            });
            navigate("/login", {
                state: { message: "Account created successfully! Please sign in." }
            });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="au-login">
            <style>{styles}</style>

            <section className="au-side">
                <Link to="/" className="au-brand">
                    <span><Recycle size={22} /></span>
                    ReCircle
                </Link>

                <h2>See it, report it, get it cleared.</h2>
            </section>

            <section className="au-main">
                <form className="au-form" onSubmit={handleSubmit} noValidate>
                    <h1>Create your account</h1>
                    <p className="au-intro">Sign up to report waste and track it.</p>

                    {error && <div className="form-error" role="alert">{error}</div>}

                    <label htmlFor="name">Full name</label>
                    <input id="name" type="text" name="name" autoComplete="name" value={formData.name} onChange={handleChange} />

                    <label htmlFor="email">Email address</label>
                    <input id="email" type="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} />

                    <label htmlFor="password">Password (at least 6 characters)</label>
                    <div className="au-password">
                        <input id="password" type={showPassword ? "text" : "password"} name="password" autoComplete="new-password" value={formData.password} onChange={handleChange} />
                        <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"}>
                            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                        </button>
                    </div>

                    <label htmlFor="confirmPassword">Confirm password</label>
                    <input id="confirmPassword" type={showPassword ? "text" : "password"} name="confirmPassword" autoComplete="new-password" value={formData.confirmPassword} onChange={handleChange} />

                    <button type="submit" className="au-submit" disabled={loading}>
                        {loading ? "Creating account..." : "Create account"}
                    </button>

                    <p className="au-switch">Already have an account? <Link to="/login">Log in</Link></p>
                </form>

                <Link to="/" className="au-home">Back to home</Link>
            </section>
        </main>
    );
};

export default Register;