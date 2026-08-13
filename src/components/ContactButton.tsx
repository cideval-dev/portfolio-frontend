import { IconMailFast } from '@tabler/icons-react';

function ContactButton() {
    return (
        <div className="flex w-[192px] h-[40px] color-cta bg-cta rounded-[20px] hover:bg-transparent hover:border-white hover:border-1 inset-shadow-sm hover:inset-shadow-none inset-shadow-white/25">
            <a className="flex justify-center items-center gap-[8px] size-full no-underline text-base font-semibold px-[8px] py-[12px]" href="#contact-me">
                <span>Me contacter</span>
                <IconMailFast stroke={2} />
            </a>
        </div>
    )
}

export default ContactButton;