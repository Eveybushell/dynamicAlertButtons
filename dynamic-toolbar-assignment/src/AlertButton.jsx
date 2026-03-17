export default function AlertButton({id, message, children}) {
    function handleClick (e) {
        e.preventDefault();
        alert(message)
    }
    return (
        <button onClick={handleClick}>
            {children}
        </button>
    )
}