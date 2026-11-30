type Bio = {
    name: string;
    nickname: string;
    location: string;
    portraits: { light: string; dark: string };
    email: string;
    resume_url: string;
    blurb: string;
    hobbies: string;
    motivation: string;
};

export const PERSONAL_DATA : Bio = {
    name: "Farhan Amanullah Iryadi",
    nickname: "iryadifarhan",
    location: "Bekasi, Indonesia",
    portraits: { light: "/me-light.webp", dark: "/me-dark.webp" },
    email: "farhaniryadi12@gmail.com",
    resume_url: "https://binusianorg-my.sharepoint.com/personal/farhan_iryadi_binus_ac_id/_layouts/15/guestaccess.aspx?share=IQCBtmcPtyaXTKEy9Apkgph-AftjNeEj1dgWO55Nv6Y8fLg&e=Ezf6eP",
    blurb: "I am a Software Engineering fresh graduate from BINUS University with a background in Full Stack Development and DevOps.",
    hobbies: "Outside of tech, I have a keen interest in automotive and swimming to stay disciplined and self-improvement.",
    motivation: "My goal is to apply my expertise & knowledge to give a meaningful contribution toward a better and more scalable solutions in the world of industries.",
};
