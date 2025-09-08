import React from "react";

interface ResultatProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  iconBg: string;
  iconColor: string;
  footerColor: string;
}

export default function Resultat({ icon, title, description, iconBg, iconColor, footerColor, }: ResultatProps) {
  return (
    <div className="bg-[#fafafa] h-[24vh] rounded-lg relative lg:h-[25vh] md:h-[15vh] dark:bg-mainty transition duration-500">
      <p className="text-[#fafafa] text-[2px] dark:text-mainty">qdsf</p>

      <div
        className="w-[20%] h-[15%] m-[5%] flex items-center justify-center rounded-md lg:h-[25%] lg:w-[20%] lg:m-[3%] md:h-[18%] md:w-[15%]"
        style={{ backgroundColor: iconBg }}
      >
        <div style={{ color: iconColor, fontSize: "1.5rem" }}>{icon}</div>
      </div>

      <h3 className="font-bold text-[12px] px-[5%] mt-[10%] lg:mt-[5%] md:mt-[2%] dark:text-white transition duration-500">{title}</h3>

      <p className="break-words px-[5%] text-[12px] opacity-70 font-medium mt-[3%] dark:text-[#fafafa] transition duration-500">
        {description}
      </p>

      <div
        className="w-full h-[1vh] rounded-t-lg absolute bottom-0 left-0"
        style={{ backgroundColor: footerColor }}
      ></div>
    </div>
  );
}
