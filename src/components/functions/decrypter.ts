const decrypt = (binaryText: string): string => {
    const decoder = new TextDecoder();
    const bytes = binaryText.split(' ').map(bin => parseInt(bin, 2));
    return decoder.decode(new Uint8Array(bytes));
}

export default decrypt;