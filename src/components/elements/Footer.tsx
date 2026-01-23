import './Footer.scss';

const Footer = () => {
    const year = new Date().getFullYear();
    
    return (
        <div className="Footer">
            <div className="left">
                <p>Copyright © VEERT00X {year}</p>
            </div>
            <div className="right">
                <a href='/LICENSES.md'>Atributions</a>
                &#xff5c;
                <a href='https://github.com/VEERT00X/67Encrypter'>Source Code</a>
                &#xff5c;
                <a href='/PRIVACY_POLICY.md'>Privacy Policy</a>
            </div>
        </div>
    );
}

export default Footer;