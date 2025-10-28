import { Grid, Modal } from "antd";
import { AiFillCheckCircle } from "react-icons/ai";

interface DetailModalProps {
    imgUrl: string;
    ouvert: boolean;
    ferme: () => void;
    type: string;
    taille: string;
    titre: string
}

const { useBreakpoint } = Grid;

export default function ModalCompression({ imgUrl, ouvert, ferme, type, taille, titre }: DetailModalProps) {
    const screens = useBreakpoint();
    const modalWidth = screens.lg ? 400 : screens.sm ? 500 : "90%";
    return (
        <div>
            <Modal
                title=""
                open={ouvert}
                onCancel={ferme}
                footer={null}
                width={modalWidth}
            >
                <div className="rounded-md h-[55vh] mt-[10%] lg:h-[55vh] md:h-[50vh]">
                    <div className="bg-[#fafafa] rounded-lg w-full h-[52vh] dark:bg-mainty md:h-[47vh] lg:h-[55vh]">
                        <img src={imgUrl} className="rounded-md object-contain h-[35vh] mx-auto px-[2%]" alt="image selectionnée" />
                        <p className="font-extrabold my-1 ml-[5%] lg:mt-2">MagiPix</p>
                        <p className="text-[11px] opacity-75 ml-[5%] lg:text-[12px] lg:mb-1">Détail d'image envoyé avant le traitement du {titre}</p>
                        <table className="mt-1 mx-auto">
                            <tr className="text-[12px] lg:text-[12px] md:text-[12px] dark:text-[#fafafa] transition duration-500">
                                <th className="border-r-2 font-semibold px-3">Original</th>
                                <th className="border-r-2 font-semibold ml-1 px-3">Capacité</th>
                                <th className="px-3">Type</th>
                            </tr>
                            <tr>
                                <td className="border-r-2 text-green-500 pl-[10%]"><AiFillCheckCircle /></td>
                                <td className="border-r-2 text-[12px] text-center text-red-500 lg:text-[13px] md:text-[12px] transition duration-500">{taille}</td>
                                <td className="text-[11px] text-center text-maintso lg:text-[13px] md:text-[12px] dark:text-[#fafafa] transition duration-500">{type}</td>
                            </tr>
                        </table>
                    </div>
                </div>
            </Modal>
        </div>
    )
}


interface DetailModalProps2 {
    imgUrl2: string;
    ouvert2: boolean;
    ferme2: () => void;
    type2: string;
    taille2: string,
    titre2,
    tableaux
}

export function ModalCompression2({imgUrl2, ouvert2, ferme2, type2, taille2, titre2, tableaux}: DetailModalProps2){
    const screens = useBreakpoint();
    const modalWidth = screens.lg ? 400 : screens.sm ? 500 : "90%";
    return (
        <div>
            <Modal
                title=""
                open={ouvert2}
                onCancel={ferme2}
                footer={null}
                width={modalWidth}
            >
                <div className="rounded-md h-[55vh] mt-[10%] lg:h-[53vh] md:h-[50vh]">
                    <div className="bg-[#fafafa] w-full h-[52vh] dark:bg-mainty rounded-lg md:h-[47vh] lg:h-[52vh]">
                        <img src={imgUrl2} className="rounded-md object-contain h-[35vh] mx-auto px-[2%]" alt="image selectionnée" />
                        <p className="font-extrabold my-1 ml-[5%] lg:mt-2">MagiPix</p>
                        <p className="text-[11px] opacity-75 ml-[5%] lg:text-[12px] lg:mb-1">Détail d'image envoyé après le traitement du {titre2}</p>
                        <table className="mt-1 mx-auto">
                            <tr className="text-[12px] lg:text-[12px] md:text-[12px] dark:text-[#fafafa] transition duration-500">
                                <th className="border-r-2 font-semibold px-3">{tableaux}</th>
                                <th className="border-r-2 font-semibold ml-1 px-3">Capacité</th>
                                <th className="px-3">Type</th>
                            </tr>
                            <tr>
                                <td className="border-r-2 text-green-500 pl-[17%]"><AiFillCheckCircle /></td>
                                <td className="border-r-2 text-[12px] text-center text-green-500 lg:text-[13px] md:text-[12px] transition duration-500">{taille2}</td>
                                <td className="text-[11px] text-center text-maintso lg:text-[13px] md:text-[12px] dark:text-[#fafafa] transition duration-500 font-bold">{type2}</td>
                            </tr>
                        </table>
                    </div>
                </div>
            </Modal>
        </div>
    )
}