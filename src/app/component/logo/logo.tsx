import { RxMagicWand } from "react-icons/rx"; 

export default function Logo() {
    return (
        <div className="">
            <div className="items-center flex">
                <RxMagicWand className="text-[130%] mr-[1vh] text-maintso opacity-70 dark:text-[#fafafa]"/>
                <p className="font-bold text-maintso opacity-70 dark:text-[#fafafa]">MagiPix</p>
            </div>
            <div className="w-[65%] h-[0.4vh] bg-maintso opacity-70 rounded-2xl dark:bg-[#fafafa]"></div>
        </div>
    )
}