const sixtySevenToBinary = (text: string): string => {
    return text.replace(/6/g, '0').replace(/7/g, '1');
}

export default sixtySevenToBinary;