// Badge images (both files live in src, next to this file)
import crown from './logo.webp';     // Spectator crown = top spotter
import spotted from './spotted2.png'; // most spotted

function OutputBox({ index, name, email, spots, timesSpotted, hasCrown, hasBinoculars, onDelete }) {
    return (
        <div className="output-box">
            <p>{index}</p>
            <p>
                {name}
                {hasCrown && <img className="badge" src={crown} alt="Top spotter" title="Top spotter" />}
                {hasBinoculars && <img className="badge" src={spotted} alt="Most spotted" title="Most spotted" />}
            </p>
            <p>{email}</p>
            {/* spans, not <p>, so App.css's p:nth-of-type rules still line up */}
            <span className="counter">Spots: {spots}</span>
            <span className="counter">Spotted: {timesSpotted}</span>
            <button onClick={onDelete}>DELETE</button>
        </div>
    )
}
export default OutputBox;