import { MdCompare } from "react-icons/md";
import { Button } from "antd";
import { MdOutlineDeleteOutline } from "react-icons/md";
import { HiDownload, HiOutlineShare } from "react-icons/hi";
import { useTranslation } from "react-i18next";

export default function Boutton({ action, ondelete, compare }) {
    //Transaction
    const { t } = useTranslation();
    return (
        <div className="flex space-x-1 opacity-75 lg:ml-[-30%]">
            <Button onClick={action} className="bg-maintso text-[12px] rounded-xl text-white font-semibold w-full mt-2 lg:w-[50%] lg:ml-[48%] lg:text-[14px] lg:mt-[2%] md:w-[80%] md:ml-[20%] dark:bg-black dark:border-none transition duration-500">
                + {t("suppression.addImage")}
            </Button>
            <Button onClick={compare} className="mt-2 rounded-xl border-maintso opacity-70 lg:mt-[2%] dark:bg-mainty dark:text-white transition duration-500 mr-2 dark:border-none">
                <MdCompare />
            </Button>
            <Button onClick={ondelete} className="mt-2 rounded-xl border-maintso opacity-70 lg:mt-[2%] dark:bg-mainty dark:text-white transition duration-500 mr-2 dark:border-none">
                <MdOutlineDeleteOutline />
            </Button>
        </div>
    )
}

export function BouttonTelechargement({ save, compare2 }) {
    //Transaction
    const { t } = useTranslation();
    return (
        <div className="flex space-x-1 opacity-75 float-right">
            <Button onClick={save} className="mt-2 rounded-xl font-semibold text-[12px] border-1 text bg-blue-700 text-white lg:w-[100%] lg:text-[14px] lg:mt-[2%] md:w-[65%] dark:bg-mainty dark:text-white dark:border-none transition duration-500">
                <HiDownload className="" />
                {t("suppression.download")}
            </Button>
            <Button onClick={compare2} className="mt-2 rounded-xl border-maintso opacity-70 lg:mt-[2%] dark:bg-mainty dark:text-white transition duration-500 mr-2 dark:border-none">
                <MdCompare />
            </Button>
            <Button className="mt-2 rounded-xl border-maintso opacity-70 lg:mt-[2%] dark:bg-mainty dark:text-white transition duration-500 mr-2 dark:border-none">
                <HiOutlineShare />
            </Button>
        </div>
    )
}