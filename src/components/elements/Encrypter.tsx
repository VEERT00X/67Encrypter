import './Encrypter.scss';

import sixtySevenBundle from "../functions/sixtySevenBundle";

import { useState } from "react";
import { Textarea } from "@/components/ui/textarea"

const Encrypter = () => {
    const [value, setValue] = useState("");
    const [encryptedValue, setEncryptedValue] = useState("");

    const EncryptOnChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const inputValue = e.target.value;

        if(inputValue === "") {
            setEncryptedValue("");
            setValue("");
            return;
        }

        setValue(inputValue);
        const encrypted = sixtySevenBundle.encrypt(inputValue);
        setEncryptedValue(encrypted);
    }

    const DecryptOnChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const inputValue = e.target.value;

        if(inputValue === "") {
            setEncryptedValue("");
            setValue("");
            return;
        }

        setEncryptedValue(inputValue);
        const decrypted = sixtySevenBundle.decrypt(inputValue);
        setValue(decrypted);
    }

    return (
        <div className="Encrypter">
            <Textarea
                placeholder="Enter text to encrypt"
                value={value}
                onChange={(e) => EncryptOnChange(e)}
            />
            <Textarea
                placeholder="Enter encrypted text"
                value={encryptedValue}
                onChange={(e) => DecryptOnChange(e)}
            />
        </div>
    );
}

export default Encrypter;