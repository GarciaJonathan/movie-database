import { useState, useEffect } from 'react'

const MovieCard = ({movie: {id, title, vote_average, poster_path, original_language, release_date}}) => {

    const [providerList, setProviderList] = useState([]);
    
    const API_BASE_URL = 'https://api.themoviedb.org/3';

    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwZjA3N2IwODAwNzkxMDUxYmNlYWNlMmJjZWMwNTVlNCIsIm5iZiI6MTc2MDQ2MTc4NS40Njg5OTk5LCJzdWIiOiI2OGVlODNkOTk2MDJlMzQ0NjQ5ZGY1YmIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.DGtHcm0bY0LnkHqjHl7pgntvmMR42EkH1ywb_1ifXAU'
        }
    };

    const fetchProviders = async () => {
    
        try{
          const endpoint = `${API_BASE_URL}/movie/${id}/watch/providers`;
    
          const response = await fetch(endpoint, options);
    
          
          if(!response.ok){
            throw new Error('Failed to fetch providers');
          }
          
          const data = await response.json();
    
          if(data.response == 'False') {
            setErrorMessage(data.Error || 'Failed to fetch providers');
            setProviderList([]);
            return;
          }
    
          setProviderList(data.results.ES.flatrate || []);
          
    
        } catch (error) {
          setProviderList([]);
        }
    
      }
    
      useEffect(()=>{
        fetchProviders();
      },[])

      console.log(providerList);

  return (
    <div className='movie-card'>
        <img src={poster_path ? `https://image.tmdb.org/t/p/w500/${poster_path}` : '/no-movie.png'} />

        <div className='mt-4 text-white'>
          <h3>{title}</h3>

          <p>⭐ {vote_average ? vote_average.toFixed(1) : 'N/A'} · {original_language.toUpperCase()} · {release_date ? release_date.split('-')[0] : 'N/A'}</p>
        
        </div>

        <div className='flex'>
          {providerList.map((provider) => (
          <img className='h-10 w-10 mt-4 m-2' src={provider.logo_path ? `https://image.tmdb.org/t/p/w500/${provider.logo_path}` : '/no-movie.png'} />
        ))}
        </div>
    </div>
  )
}

export default MovieCard