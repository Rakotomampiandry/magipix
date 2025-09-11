import { Grid, Modal } from "antd";
import Boutton, { BouttonTelechargement } from "../boutton/boutton";
import { useEffect, useState } from "react";

interface DetailModalProps {
    imageUrl: string; // l’image à afficher
    open: boolean;
    onPreview: string;
    action: () => void;
    onClose: () => void;
    ondelete: () => void;
}

interface DetailModalProps2 {
    imageUrl2: string; // l’image à afficher
    onPreview2: string
    ouvert: boolean;
    save: () => void;
    ferme: () => void;
}

const { useBreakpoint } = Grid; // pour controler le responsive du modal

export default function Detail({ imageUrl, open, onClose, action, ondelete, onPreview }: DetailModalProps) {
    const screens = useBreakpoint();
    const modalWidth = screens.lg ? 400 : screens.sm ? 500 : "90%";
    const [localImage, setLocalImage] = useState(imageUrl);
    const [showPreview, setShowPreview] = useState(false);

    // ⚡ chaque fois que le modal s'ouvre ou que l'image change, on reset
    useEffect(() => {
        if (open) {
            setLocalImage(imageUrl);
        }
    }, [imageUrl, open]);

    useEffect(() => {
        // reset l’état quand le modal s’ouvre ou quand l’image change
        if (open) {
            setShowPreview(false);
        }
    }, [imageUrl, open]);

    const togglePreview = () => {
        if (onPreview) {
            setShowPreview((prev) => !prev);
        }
    };

    return (
        <div>
            <Modal
                title=""
                open={open}
                onCancel={onClose}
                footer={null}
                className="dark:bg-maintyfond"
                width={modalWidth}
            >
                <div className="h-[45vh] mt-[10%] lg:h-[65vh] md:h-[60vh]">
                    <div className="">
                        <div
                            className={`transition-all duration-700 ease-in-out rounded-xl ${showPreview ? "bg-[url('../images/autre/fonde.png')] bg-cover bg-center scale-95 dark:bg-[url('../images/autre/fondark.jpg')] transition duration-500" : "bg-[#fafafa] scale-90 dark:bg-mainty"
                                } h-[37vh] lg:h-[58vh] md:h-[55vh]`}
                        >
                            <img
                                src={showPreview && onPreview ? onPreview : imageUrl}
                                alt="aperçu"
                                className="w-[70vh] h-[40vh] px-[5%] py-[5%] rounded-md object-contain lg:h-[60vh] md:h-[55vh]"
                            />
                        </div>
                    </div>

                    <Boutton action={action} ondelete={ondelete} compare={togglePreview} />
                </div>
            </Modal>
        </div>
    )
}


export function Detail2({ imageUrl2, ouvert, ferme, save, onPreview2 }: DetailModalProps2) {
    const screens = useBreakpoint();
    const modalWidth = screens.lg ? 400 : screens.sm ? 500 : "90%";
    const [localImage2, setLocalImage2] = useState(imageUrl2);
    const [showPreview2, setShowPreview2] = useState(false);

     // ⚡ chaque fois que le modal s'ouvre ou que l'image change, on reset
    useEffect(() => {
        if (ouvert) {
            setLocalImage2(imageUrl2);
        }
    }, [imageUrl2, ouvert]);

    useEffect(() => {
        // reset l’état quand le modal s’ouvre ou quand l’image change
        if (ouvert) {
            setShowPreview2(false);
        }
    }, [imageUrl2, ouvert]);

    const togglePreview2 = () => {
        if (onPreview2) {
            setShowPreview2((prev) => !prev);
        }
    };
    return (
        <div>
            <Modal
                title=""
                open={ouvert}
                onCancel={ferme}
                footer={null}
                className="dark:bg-maintyfond"
                width={modalWidth}
            >
                <div className="rounded-md h-[45vh] mt-[10%] lg:h-[65vh] md:h-[57vh]">
                    <div className="">
                        <div
                            className={`transition-all duration-700 ease-in-out rounded-xl ${showPreview2 ? "bg-[#fafafa] scale-95 dark:bg-mainty" : "bg-[url('../images/autre/fonde.png')] bg-cover bg-center scale-90 dark:bg-[url('../images/autre/fondark.jpg')] transition duration-500"
                                } h-[37vh] lg:h-[60vh] md:h-[53vh]`}
                        >
                            <img
                                src={showPreview2 && onPreview2 ? onPreview2 : imageUrl2}
                                alt="aperçu"
                                className="w-[70vh] h-[40vh] px-[5%] py-[5%] rounded-md object-contain lg:h-[60vh] md:h-[55vh]"
                            />
                        </div>
                    </div>
                    <BouttonTelechargement save={save} compare2={togglePreview2}/>
                </div>
            </Modal>
        </div>
    )
}