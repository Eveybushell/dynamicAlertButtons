import AlertButton from "./AlertButton";
export default function Toolbar() {

    const buttons = [
        {id: 0, message: 'Hiiiii', children: 'Hi'},
        {id: 1, message: 'Byyyye', children: 'Bye'},
    ];

    const makeButtons = buttons.map((button) => {
        return (
            <>
            <AlertButton id={button.id} message={button.message}>
                {button.children}
            </AlertButton>
            </>
        );
    });

    return (
        <>
        {makeButtons}
        </>
    )
};