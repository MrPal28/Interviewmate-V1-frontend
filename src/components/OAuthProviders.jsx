import { FcGoogle } from "react-icons/fc";


// const BASE_URL="http://localhost/oauth2/authorization";
const BASE_URL="https://api.interviewmate.site/oauth2/authorization";
const OAUTH_PROVIDERS = [
    {
        id: "google",
        label: "Google",
        bg: "bg-white/10 hover:bg-white/15 backdrop-blur-sm",
        border: "border-white/20",
        textColor: "text-white",
        glowColor: "rgba(255,255,255,0.15)",
        icon: <FcGoogle className="w-5 h-5" />,
    }
];

const OAuthButtons = () => (
    <div className="flex gap-4 mt-4 justify-center">
        {OAUTH_PROVIDERS.map((provider) => (
            <button
                key={provider.id}
                type="button"
                onClick={() => window.location.href = `${BASE_URL}/${provider.id}`}
                className={`group relative flex items-center justify-center overflow-hidden
                    w-12 h-12 hover:w-48 rounded-full
                    border transition-all duration-500 ease-in-out
                    active:scale-95 cursor-pointer
                    ${provider.bg} ${provider.border}`}
                style={{
                    boxShadow: "0 0 0 rgba(99,102,241,0)",
                }}
                onMouseEnter={e => {
                    e.currentTarget.style.boxShadow = `0 0 20px ${provider.glowColor}, 0 0 40px ${provider.glowColor}`;
                }}
                onMouseLeave={e => {
                    e.currentTarget.style.boxShadow = "0 0 0 rgba(99,102,241,0)";
                }}
            >
                {/* Animated shimmer sweep on hover */}
                <span className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] 
                    transition-transform duration-700 ease-in-out
                    bg-gradient-to-r from-transparent via-white/10 to-transparent 
                    skew-x-12 pointer-events-none z-10" 
                />

                {/* Subtle pulsing ring */}
                <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100
                    ring-2 ring-white/20 scale-90 group-hover:scale-110
                    transition-all duration-500 pointer-events-none" 
                />

                {/* Icon */}
                <span className="absolute left-3 flex items-center justify-center 
                    transition-all duration-500 z-20
                    group-hover:left-3.5">
                    {provider.icon}
                </span>

                {/* Label */}
                <span className={`absolute left-11 text-sm font-semibold whitespace-nowrap 
                    opacity-0 group-hover:opacity-100 
                    translate-x-2 group-hover:translate-x-0
                    transition-all duration-500 delay-150 z-20
                    ${provider.textColor}`}>
                    Continue with {provider.label}
                </span>
            </button>
        ))}
    </div>
);

export default OAuthButtons;