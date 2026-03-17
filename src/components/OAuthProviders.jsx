import { FcGoogle } from "react-icons/fc";
import { useState } from "react"


// const BASE_URL="http://localhost/oauth2/authorization";
const BASE_URL = "https://api.interviewmate.site/oauth2/authorization";
const OAUTH_PROVIDERS = [
    {
        id: "google",
        label: "Google",
        glowColor: "rgba(66,133,244,0.25)",
        borderGrad: "linear-gradient(135deg, #4285F4, #EA4335, #FBBC05, #34A853)",
        hoverBg: "rgba(66,133,244,0.07)",
        icon: <FcGoogle />,
    }
];

const OAuthButtons = () => {
    return (
        <div className="flex flex-col items-center gap-2.5">
            {/* Divider */}
            <div className="flex items-center gap-3 w-80 mb-1.5">
                <div className="flex-1 h-px bg-white/8" />
                <span className="text-[11px] tracking-widest uppercase text-white/25 font-medium">
                    continue with
                </span>
                <div className="flex-1 h-px bg-white/8" />
            </div>

            {OAUTH_PROVIDERS.map((provider) => (
                <OAuthButton key={provider.id} provider={provider} />
            ))}
        </div>
    );
};

const OAuthButton = ({ provider }) => {
    const [hovered, setHovered] = useState(false);

    return (
        <button
            type="button"
            onClick={() => (window.location.href = `${BASE_URL}/${provider.id}`)}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="group relative flex items-center w-80 h-12 rounded-[14px] overflow-hidden
            bg-white/4 cursor-pointer active:scale-[0.98]
                transition-all duration-200 ease-out outline-none border-none"
            style={{
                transform: hovered ? "translateY(-2px) scale(1.01)" : "translateY(0) scale(1)",
                boxShadow: hovered
                    ? `0 8px 32px ${provider.glowColor}, 0 2px 8px rgba(0,0,0,0.4)`
                    : "none",
                transition: "transform 0.18s cubic-bezier(.34,1.56,.64,1), box-shadow 0.25s ease",
            }}
        >

            <span
                className="absolute inset-0 rounded-[14px] pointer-events-none"
                style={{
                    padding: "1px",
                    background: provider.borderGrad,
                    WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMaskComposite: "xor",
                    maskComposite: "exclude",
                    opacity: hovered ? 1 : 0.45,
                    transition: "opacity 0.25s",
                }}
            />
            <span
                className="absolute inset-0 rounded-[14px] pointer-events-none"
                style={{
                    background: provider.hoverBg,
                    opacity: hovered ? 1 : 0,
                    transition: "opacity 0.25s",
                }}
            />

            <span
                className="absolute inset-0 pointer-events-none z-10"
                style={{
                    background:
                        "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.06) 50%, transparent 60%)",
                    transform: hovered ? "translateX(100%)" : "translateX(-100%)",
                    transition: hovered ? "transform 0.55s ease" : "none",
                }}
            />

            <span className="relative z-20 w-12 flex items-center justify-center shrink-0">
                {provider.icon}
            </span>
            <span className="relative z-20 w-px h-6 bg-white/8 shrink-0" />
            <span className="relative z-20 flex-1 text-center text-sm font-medium text-white/80 
            group-hover:text-white transition-colors duration-200 pr-12">
                Continue with {provider.label}
            </span>
            <span
                className="relative z-20 w-12 flex items-center justify-center text-white/20 text-base
          group-hover:text-white/55 transition-all duration-200 group-hover:translate-x-0.5"
            >
                →
            </span>
        </button>
    );
};

export default OAuthButtons;