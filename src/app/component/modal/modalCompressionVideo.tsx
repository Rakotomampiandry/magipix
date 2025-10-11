import { Grid, Modal } from "antd";
import { AiFillCheckCircle } from "react-icons/ai";

interface DetailModalProps {
    imgUrlV: string;
    ouvertV: boolean;
    fermeV: () => void;
    typeV: string;
    tailleV: string
    dureeV: string 
}

const { useBreakpoint } = Grid;

export default function ModalCompressionV({ imgUrlV, ouvertV, fermeV, typeV, tailleV, dureeV }: DetailModalProps) {
    const screens = useBreakpoint();
    const modalWidth = screens.lg ? 400 : screens.sm ? 500 : "90%";
    return (
        <div>
            <Modal
                title=""
                open={ouvertV}
                onCancel={fermeV}
                footer={null}
                className="dark:bg-maintyfond"
                width={modalWidth}
            >
                <div className="rounded-md h-[55vh] mt-[10%] lg:h-[53vh] md:h-[57vh]">
                    <div className="bg-[#fafafa] rounded-lg w-full h-[52vh] dark:bg-mainty">
                        <video src={imgUrlV} className="rounded-md object-contain h-[35vh] mx-auto px-[2%]" controls/>
                        <p className="font-extrabold my-1 ml-[5%] lg:mt-2">MagiPix</p>
                        <p className="text-[11px] opacity-75 ml-[5%] lg:text-[12px] lg:mb-1">Détail du video envoyé avant le traitement du compression</p>
                        <table className="mt-1 mx-auto">
                            <tr className="text-[12px] lg:text-[12px] md:text-[12px] dark:text-[#fafafa] transition duration-500">
                                <th className="border-r-2 font-semibold px-3">Original</th>
                                <th className="border-r-2 font-semibold ml-1 px-3">Capacité</th>
                                <th className="px-3">Durée</th>
                            </tr>
                            <tr>
                                <td className="border-r-2 text-green-500 pl-[10%]"><AiFillCheckCircle /></td>
                                <td className="border-r-2 text-[12px] text-center text-red-500 lg:text-[13px] md:text-[12px] transition duration-500">{tailleV}</td>
                                <td className="text-[11px] text-center text-maintso lg:text-[13px] md:text-[12px] dark:text-[#fafafa] transition duration-500">{dureeV}</td>
                            </tr>
                        </table>
                    </div>
                </div>
            </Modal>
        </div>
    )
}

interface DetailModalProps2 {
    imgUrlV2: string;
    ouvertV2: boolean;
    fermeV2: () => void;
    typeV2: string;
    tailleV2: string,
    dureeV2: string
}

export function ModalCompressionV2({imgUrlV2, ouvertV2, fermeV2, typeV2, tailleV2, dureeV2}: DetailModalProps2){
    const screens = useBreakpoint();
    const modalWidth = screens.lg ? 400 : screens.sm ? 500 : "90%";
    return (
        <div>
            <Modal
                title=""
                open={ouvertV2}
                onCancel={fermeV2}
                footer={null}
                className="dark:bg-maintyfond"
                width={modalWidth}
            >
                <div className="rounded-md h-[55vh] mt-[10%] lg:h-[53vh] md:h-[57vh]">
                    <div className="bg-[#fafafa] w-full h-[52vh] dark:bg-mainty rounded-lg">
                        <video src={imgUrlV2} className="rounded-md object-contain h-[35vh] mx-auto px-[2%]" controls/>
                        <p className="font-extrabold my-1 ml-[5%] lg:mt-2">MagiPix</p>
                        <p className="text-[11px] opacity-75 ml-[5%] lg:text-[12px] lg:mb-1">Détail du video envoyé apres le traitement du compression</p>
                        <table className="mt-1 mx-auto">
                            <tr className="text-[12px] lg:text-[12px] md:text-[12px] dark:text-[#fafafa] transition duration-500">
                                <th className="border-r-2 font-semibold px-3">Compressé</th>
                                <th className="border-r-2 font-semibold ml-1 px-3">Capacité</th>
                                <th className="px-3">Duére</th>
                            </tr>
                            <tr>
                                <td className="border-r-2 text-green-500 pl-[17%]"><AiFillCheckCircle /></td>
                                <td className="border-r-2 text-[12px] text-center text-green-500 lg:text-[13px] md:text-[12px] transition duration-500">{tailleV2}</td>
                                <td className="text-[11px] text-center text-maintso lg:text-[13px] md:text-[12px] dark:text-[#fafafa] transition duration-500">{dureeV2}</td>
                            </tr>
                        </table>
                    </div>
                </div>
            </Modal>
        </div>
    )
}