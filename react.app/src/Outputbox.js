function OutputBox({ index, name, email, onDelete }) {
    return (
        <div className="output-box">
            <p>{index}</p>
            <p>{name}</p>
            <p>{email}</p>
            <button onClick={onDelete}>DELETE</button>
        </div>
    )
}
export default OutputBox;