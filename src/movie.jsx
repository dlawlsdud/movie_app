import './Movie.css'

/**
 * @param {{ year: string, title: string, summary: string, poster: string, genre: string }} props
 */

function Movie({ title, year, summary, poster, genre }) {
    return (
        <div className="movie">
            <img src={poster} alt={title} title={title} />
            <div className="movie__data">
                <h3 className="movie__title">{title}</h3>
                <h5 className="movie__year">{year}</h5>
                <ul className="movie__genres">
                    {genre.map( (genre, index) => {
                        return <li className="movie__genre">{genre}</li>
                    })}
                </ul>
                <p className="movie__summary">{summary}</p>
            </div>
        </div>
    )
}

export default Movie