import { BiPhone } from "react-icons/bi";
import { AiFillGithub } from "react-icons/ai";
import { TbBrandGmail } from "react-icons/tb";
import { MdOutlineWhatsapp } from "react-icons/md";
import { BsPhone } from "react-icons/bs";

export default function Footer() {
  return (
    <div className="w-full h-auto bg-[#fafafa] pt-6 font-semibold px-4 text-center transition-colors duration-300 rounded-t-[20%] lg:rounded-t-[100%]">
      <p className="text-[18px] text-black">
        Intéressé par mon profil ? Parlons-en.
      </p>
      <p className="text-zinc-900 mt-1 text-[15px] font-normal text-center lg:px-[30%]">
        Passionné par le développement web et le design UI/UX, je mets mes compétences au service de projets innovants et modernes.
      </p>

      <p className="underline mb-[2vh] mt-[2vh]">Contact</p>

      <div className="flex mb-[2%] lg:px-[35%] lg:mb-[1%]">
        <div className="bg-zinc-200 w-[50%] py-2 rounded-lg lg:w-[70%] lg:h-[55%] mr-2">
          <p className="flex items-center justify-center text-zinc-700"><BsPhone className="lg:ml-[-10%]"/> <span className="ml-[2%] lg:mr-[3%] lg:ml-[5%]">|</span> <span className="text-[13px] ml-2">+261 34 89 846 04 </span></p>
        </div>
        <div className="bg-zinc-200 w-[50%] py-2 rounded-lg lg:w-[70%] lg:h-[55%]">
          <p className="flex items-center justify-center text-zinc-700"><BiPhone className="lg:ml-[-10%]"/> <span className="ml-[2%] lg:mr-[3%] lg:ml-[5%]">|</span> <span className="text-[13px] ml-2">+261 33 35 618 97 </span></p>
        </div>
      </div>

      <div className="lg:flex lg:justify-center lg:mb-[-3%]">
        <div className="bg-zinc-200 py-2 rounded-lg mb-[2%] lg:w-[20%]">
          <p className="flex items-center justify-center text-zinc-700"><TbBrandGmail /> <span className="ml-[2%]">|</span> <span className="text-[13px] ml-2">Rakotomampiandry@gmail.com</span></p>
        </div>

        <div className="flex lg:ml-[0.5%]">
          <div className="bg-zinc-200 w-[50%] py-2 rounded-lg mr-2 lg:w-[70%] lg:h-[57%]">
            <p className="flex items-center justify-center text-zinc-700"><AiFillGithub /> <span className="ml-[2%]">|</span> <span className="text-[13px] ml-2">Rakotomampiadry</span></p>
          </div>
          <div className="bg-zinc-200 w-[50%] py-2 rounded-lg lg:w-[230px] lg:h-[57%]">
            <p className="flex items-center justify-center text-zinc-700"><MdOutlineWhatsapp /> <span className="ml-[2%]">|</span> <span className="text-[13px] ml-2">+261 34 89 846 04 </span></p>
          </div>
        </div>
      </div>

      <div className="bg-black ml-[-5%] w-[109.8%] lg:w-[105.8%] lg:h-[40px]">
        <p className="text-zinc-600 text-[10px] mt-[2%] pb-[1%] pt-[1%] lg:pt-[10px]">
          © 2025 Portfolio de Micka Rakotomampiandry
        </p>
      </div>
    </div>
  );
}