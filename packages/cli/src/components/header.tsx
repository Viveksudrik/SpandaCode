export function Header() {
    return (
        <box justifyContent="center" alignItems="center">
            <box flexDirection="row" alignItems="center" justifyContent="center" gap={1}>
                <ascii-font font="slick" text="Spanda" color={["#C084FC", "#A855F7", "#818CF8"]} />
                <ascii-font font="slick" text="Code" color={["#818CF8", "#60A5FA", "#2DD4BF"]} />
            </box>
        </box>
    );
};