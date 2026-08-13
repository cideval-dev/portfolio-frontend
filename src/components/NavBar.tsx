import ContactButton from "./ContactButton";
import SectionButton from "./SectionButton";

function NavBar() {
    return (
        <div className="flex items-center justify-between w-full px-[120px] py-[32px]">
            <a className="size-[64px] bg-white rounded-full" href="#"></a>
            <div className="flex justify-between gap-[16px]">
                <SectionButton text="Accueil" href="#" />
                <SectionButton text="À propos" href="#about-me" />
                <SectionButton text="Projets" href='#projects' />
                <SectionButton text="Compétences" href='#skills' />
                <SectionButton text="Expériences" href='#experiences' />
                <SectionButton text="Éducation" href='#education' />
            </div>
            <ContactButton />
        </div>
    );
};

export default NavBar;