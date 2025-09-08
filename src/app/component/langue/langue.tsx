import { useState } from "react";
import i18n from "../../../i18n";
import { Select } from "antd";

const { Option } = Select;

const Langue = () => {
  const languages = [
    { code: "en", name: "Anglais", countryCode: "US" },
    { code: "fr", name: "Français", countryCode: "FR" },
  ];

  const [language, setLanguage] = useState("fr"); // code de la langue par défaut

  const changeLanguage = (lng: string) => {
    setLanguage(lng);
    i18n.changeLanguage(lng); // change la langue dans i18next
  };

  return (
    <Select
      onChange={changeLanguage}
      value={language}
      className="hidden lg:block md:block lg:w-[20vh]"
    >
      {languages.map((lang) => (
        <Option key={lang.code} value={lang.code}>
          {lang.name}
        </Option>
      ))}
    </Select>
  );
};

export default Langue;