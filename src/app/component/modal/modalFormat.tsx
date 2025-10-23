import { BiTransfer } from "react-icons/bi"; 
import { Button, Grid, Modal, Radio, Space } from "antd";
import { useState } from "react";

const { useBreakpoint } = Grid;

interface DetailModal {
  mivoha: boolean;
  mihidy: () => void;
}

export function ModalFormat({ mivoha, mihidy }: DetailModal) {
  const screens = useBreakpoint();
  const modalWidth = screens.lg ? 400 : screens.sm ? 400 : "90%";

  const [format, setFormat] = useState<string>("jpeg");

  const handleChange = (e: any) => {
    setFormat(e.target.value);
    console.log("Format choisi :", e.target.value);
  };

  const formats = [
    { value: "jpeg", label: "JPEG / JPG" },
    { value: "png", label: "PNG" },
    { value: "webp", label: "WEBP" },
    { value: "bmp", label: "BMP" },
    { value: "tiff", label: "TIFF" },
    { value: "avif", label: "AVIF" },
    { value: "heif", label: "HEIF" },
  ];

  return (
    <div>
      <Modal
        title=""
        open={mivoha}
        onCancel={mihidy}
        footer={null}
        width={modalWidth}
      >
        <div className="rounded-md h-[54vh] mt-[10%] lg:h-[65vh] md:h-[44vh]">
          {/* Header */}
          <div className="flex items-center space-x-2">
            <BiTransfer className="bg-[#fafafa] p-[2%] rounded-md text-[220%] text-gray-900 mt-[-1%] dark:bg-mainty dark:text-white" />
            <p className="font-semibold text-gray-800 dark:text-white">Choix du format</p>
          </div>
          <hr className="w-[40%] mt-[5%] mx-auto" />

          {/* Liste des formats */}
          <div className="mt-[5%]">
            <Radio.Group onChange={handleChange} value={format}>
              <Space direction="vertical">
                {formats.map((f) => (
                  <div
                    key={f.value}
                    className={`rounded-lg w-[280%] transition-all duration-300 md:w-[360%] dark:bg-mainty
                      ${format === f.value ? "bg-mena bg-opacity-35 dark:bg-mena dark:bg-opacity-20 text-white" : "bg-[#fafafa] text-gray-900"}
                    `}
                  >
                    <Radio value={f.value} className="px-[5%] py-[3%] font-medium text-[12px] dark:text-gray-400">
                      {f.label}
                    </Radio>
                  </div>
                ))}
              </Space>
            </Radio.Group>
          </div>

            <Button className="mt-[5%] float-right bg-maintso opacity-75 text-white">
                Confirmer
            </Button>
        </div>
      </Modal>
    </div>
  );
}

export function FormatVideo() {
  return <div></div>;
}
