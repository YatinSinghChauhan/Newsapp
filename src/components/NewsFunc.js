
// **********  CHANGING CLASS BASED News.js COMPONENT INTO FUNCTION BASED COMPONENT     ***********




import React, { useEffect, useState } from 'react'

import NewsItem from './NewsItem'
import Spinner from './Spinner';
import PropTypes from 'prop-types'
import InfiniteScroll from "react-infinite-scroll-component";






const NewsFunc = (props) => {

    const [articles, setArticles] = useState("");
    const [loading, setLoading] = useState(true);
    const [page, setPAge] = useState(1);
    const [totalResults, setTotalResults] = useState(0);

    //   document.title = ` NewsMonkey - ${capitalizeFirstLetter(props.category)}`;


    const capitalizeFirstLetter = (string) => {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }





    const updateNews = async () => {
        props.setProgress(10);   //Top Progressbar initial loading at 10%
        // News API
        const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${state.page}&pageSize=${props.pageSize}`;



       
        setLoading(true)

        let data = await fetch(url);
        props.setProgress(30);   //Top Progressbar after fetching data loading at 30%
        let parsedData = await data.json()
        props.setProgress(40);   //Top Progressbar after passing data loading at 40%


        setArticles(parsedData.articles)
        setTotalResults(parsedData.totaleResults)
        setLoading(false)

        props.setProgress(100);      //Top Progressbar full loading till 100%
    }



    useEffect(() => {
        updateNews()

    }, []);





    const fetchMoreData = async () => {


        setPAge(page + 1);


        // News API

        const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${nextPage}&pageSize=${props.pageSize}`;



        let data = await fetch(url);
        let parsedData = await data.json()



        console.log("Articles received:", parsedData.articles);
        console.log("Total results:", parsedData.totalResults);


        setArticles(articles.concat(parsedData.articles))
        setTotalResults(parsedData.totalResults)
       
    };




    return (
        <>
            <h1 className="text-center">NewsMonkey - Top {capitalizeFirstLetter(props.category)} Headlines</h1>

            {loading && <Spinner />}


            {/* adding infinite scroll copied from npm react-infinite-scroll-component website*/}
            <InfiniteScroll
                dataLength={articles.length}
                next={fetchMoreData}
                hasMore={articles.length !== totalResults}

            >
                <div className="container">
                    <div className="row">


                        {articles.map((element) => {
                            return <div className="col-md-4" key={element.url}>
                                <NewsItem
                                    title={element.title ? element.title : ""}
                                    description={element.description ? element.description.slice(0, 150) : ""}
                                    imageUrl={element.urlToImage}
                                    url={element.url}
                                    author={element.author}
                                    date={element.publishedAt}
                                />
                            </div>
                        })}

                    </div>
                </div>
            </InfiniteScroll>

        </>
    )




    NewsFunc.defaultProps = {
        country: 'us',
        pageSize: 8,
        category: 'general'
    }


    NewsFunc.propTypes = {
        country: PropTypes.string,
        pageSize: PropTypes.number,
        category: PropTypes.string
    }

}



export default News
