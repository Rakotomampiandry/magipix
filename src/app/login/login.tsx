import { useState } from "react";
import { AiOutlineArrowLeft } from "react-icons/ai";
import { FiMoon, FiSun } from "react-icons/fi";

export default function Login() {
    // mode sombre et claire
    const [theme, setTheme] = useState<'light' | 'dark'>('light');
    const toggleTheme = () => {
        const newTheme: 'light' | 'dark' = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        document.documentElement.classList.toggle('dark', newTheme === 'dark');
    };
    return (
        <div>
            <section className="">
                <img src="../images/compression/comp2.jpg" alt="fond login" className="w-full h-[40vh] rounded-bl-[40%]" />
                <div className="absolute bg-maintso opacity-75 w-full h-[40vh] top-0 rounded-bl-[40%]"></div>

                <div className="absolute flex top-0 bg-white rounded-md mt-2 ml-2">
                    <AiOutlineArrowLeft className="p-2 text-[180%] text-maintso" />
                </div>

                <div className="absolute ml-[87%] top-2">
                    <button
                        onClick={toggleTheme}
                        className="text-maintso bg-[#fafafa] py-[1vh] px-[1.5vh] transition-transform duration-500 lg:rounded-md rounded-lg mr-[1vh] md:py-[0.8vh] md:px-[1vh] dark:text-[#fafafa] dark:bg-mainty lg:dark:bg-[#fafafa] lg:dark:text-maintso"
                        aria-label="Toggle Theme"
                    >
                        {theme === 'light' ? <FiMoon /> : <FiSun />}
                    </button>
                </div>

                <div className="absolute bg-white shadow-md w-[80%] h-[70vh] rounded-lg top-[20%] ml-[10%]">

                </div>  
            </section>
        </div>
    )
}