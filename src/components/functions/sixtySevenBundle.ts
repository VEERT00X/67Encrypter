import sixtySevenToBinary from "../functions/sixtySevenToBinary";
import binaryToSixtySeven from "./binaryToSixtySeven";
import decrypt from "./decrypter";
import encrypt from "./encrypter";

const sixtySevenBundle = {
    encrypt: (text: string) => {
        const binary = encrypt(text);
        const sixtySeven = binaryToSixtySeven(binary);
        return sixtySeven;
    },
    decrypt: (sixtySevenText: string) => {
        const binary = sixtySevenToBinary(sixtySevenText);
        const decryptedText = decrypt(binary);
        return decryptedText;
    }
}

export default sixtySevenBundle;