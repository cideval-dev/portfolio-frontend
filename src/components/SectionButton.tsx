interface SectionButtonProps {
    text: string;
    href: string;
}

function SectionButton({ text, href }: SectionButtonProps) {
    return (
        <a href={href} className="no-underline text-base font-semibold text-white hover:text-cta">{text}</a>
    )
};

export default SectionButton;