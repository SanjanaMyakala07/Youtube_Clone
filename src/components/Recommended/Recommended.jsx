import React, { useEffect, useState } from 'react'
import './Recommended.css'
import { API_KEY, value_converter } from '../../data'
import { Link} from 'react-router-dom'

const Recommended = ({ categoryId }) => {
  const [apiData, setApiData] = useState([])

  const fetchData = async () => {
    const relatedVideo_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet,statistics&chart=mostPopular&regionCode=US&videoCategoryId=${categoryId}&maxResults=45&key=${API_KEY}`
    const res = await fetch(relatedVideo_url)
    const data = await res.json()
    setApiData(data.items || [])
  }

  useEffect(() => {
    fetchData()
  }, [categoryId])

  return (
    <div className="recommended">
      {apiData.map((items, index) => (
        <Link to={`/video/${items.snippet.categoryId}/${items.id}`} key={index} className="side-video-list">
          <img src={items.snippet.thumbnails.medium.url} alt="" />
          <div className="vid-info">
            <h4>{items.snippet.title}</h4>
            <p>{items.snippet.channelTitle}</p>
            <p>{value_converter(items.statistics.viewCount)} Views</p>
          </div>
        </Link>
      ))}
    </div>
  )
}

export default Recommended
