const encrypt = (text: string): string => { 
    const encoder = new TextEncoder();
    return Array.from(encoder.encode(text))
        .map(byte => byte.toString(2).padStart(8, '0'))
        .join(' ');
}

export default encrypt;