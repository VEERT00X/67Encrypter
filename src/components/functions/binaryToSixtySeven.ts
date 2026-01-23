const binaryToSixtySeven = (binaryText: string): string => {
    return binaryText.replace(/0/g, '6').replace(/1/g, '7');
}

export default binaryToSixtySeven;