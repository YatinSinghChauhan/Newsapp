// **********  CHANGING CLASS BASED NewsItem.js COMPONENT INTO FUNCTION BASED COMPONENT     ***********




import React from 'react'

const NewsItemFunc= (props)=> {

    let { title, description, imageUrl, url, author, date } = props;
    return (
      <div className="my-5">
        <div className="card"  >
          <img src={!imageUrl ? "https://assets2.cbsnewsstatic.com/hub/i/r/2025/03/30/061b7378-6755-46a5-bc01-f7d0ee3c947e/thumbnail/1200x630/a840b2cd4c894c7dc211da4d75b2955f/ap25083319641684.jpg?v=95354023eeb6141c58c08d9a5716f291" : imageUrl} className="card-img-top" alt="..." />
          <div className="card-body">
            
            <h5 className="card-title"> {title} </h5>
            <p className="card-text"> {description}... </p>
            <p className="card-text"><small className="text-body-secondary">By {!author?"Unknown": author} on {new Date(date).toGMTString()}</small></p>
            <a rel="noreferrer" href={url} target="_blank" className="btn btn-sm btn-secondary">Read more</a>
          </div>
        </div>
      </div>
    )

}

export default NewsItem
