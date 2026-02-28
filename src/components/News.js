
import React, { Component } from 'react'
import NewsItem from './NewsItem'
import Spinner from './Spinner';
import PropTypes from 'prop-types'
import InfiniteScroll from "react-infinite-scroll-component";






export class News extends Component {

    static defaultProps = {
        country: 'us',
        pageSize: 8,
        category: 'general'
    }


    static propTypes = {
        country: PropTypes.string,
        pageSize: PropTypes.number,
        category: PropTypes.string
    }


    capitalizeFirstLetter = (string) => {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }

    constructor(props) {
        super(props);
        // console.log("This is a constructor ");
        this.state = {
            articles: [],
            loading: true,
            page: 1,
            totalResults: 0
        }
        document.title = ` NewsInsider - ${this.capitalizeFirstLetter(this.props.category)}`;
    }

    async updateNews() {
        this.props.setProgress(10);   //Top Progressbar initial loading at 10%
        // News API
        const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${this.state.page}&pageSize=${this.props.pageSize}`;



        this.setState({ loading: true });  // spinner

        let data = await fetch(url);
        this.props.setProgress(30);   //Top Progressbar after fetching data loading at 30%
        let parsedData = await data.json()
        this.props.setProgress(40);   //Top Progressbar after passing data loading at 40%



        this.setState({
            articles: parsedData.articles,
            totalResults: parsedData.totalResults,
            loading: false
        })
        this.props.setProgress(100);      //Top Progressbar full loading till 100%
    }
    // cdm render ke baad run hoga
    async componentDidMount() {

        this.updateNews()
    }

    // handlePrevClick = async () => {

    //     this.setState({ page: this.state.page - 1 });
    //     this.updateNews()
    // }

    // handleNextClick = async () => {

    //     this.setState({ page: this.state.page + 1 });
    //     this.updateNews()
    // }

    fetchMoreData = async () => {

        // this.setState({ page: this.state.page + 1 })
        const nextPage = this.state.page + 1;


        // News API
        // const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=d825ca34111e40dd8643b075520fcac2&page=${this.state.page}&pageSize=${this.props.pageSize}`;
        const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${nextPage+1}&pageSize=${this.props.pageSize}`;
       


        let data = await fetch(url);
        let parsedData = await data.json()


        // console.log("Fetched page:", nextPage);
        console.log("Articles received:", parsedData.articles);
        console.log("Total results:", parsedData.totalResults);



        this.setState({
            page: nextPage,
            articles: this.state.articles.concat(parsedData.articles),
            totalResults: parsedData.totalResults,

        })
    };



    render() {
        // console.log("render componentDidMount (cdm) se pehle run hoga")
        return (
            <>
                <h1 className="text-center" style={{
                    margin: '52px 0',
                    marginTop: '90px'
                }} > NewsInsider - Top {this.capitalizeFirstLetter(this.props.category)} Headlines</h1>

                {this.state.loading && <Spinner />}


                {/* adding infinite scroll copied from npm react-infinite-scroll-component website*/}
                <InfiniteScroll
                    dataLength={this.state.articles.length}
                    next={this.fetchMoreData}
                    hasMore={this.state.articles.length !== this.state.totalResults}
                // loader={<Spinner />}
                >
                    <div className="container">
                        <div className="row">


                            {this.state.articles.map((element) => {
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


                            {/* chatgpt--------------      This shows error in console "Encountered two children with the same key, `https://www.theverge.com/news/661773/whoop-5-news-price-specs-battery`. Keys should be unique so that components maintain their identity across updates. Non-unique keys may cause children to be duplicated and/or omitted — the behavior is unsupported and could change in a future version."" */}

                            {/* {this.state.articles.map((element, index) => {
                                return (
                                    <div className="col-md-4" key={`${element.url}-${index}`}>
                                        <NewsItem
                                            title={element.title || ""}
                                            description={element.description ? element.description.slice(0, 150) : ""}
                                            imageUrl={element.urlToImage}
                                            url={element.url}
                                            author={element.author}
                                            date={element.publishedAt}
                                        />
                                    </div>
                                );
                            })} */}
                        </div>
                    </div>
                </InfiniteScroll>





                {/* ------  Prev and Next Btn ------- */}
                {/* <div className="d-flex justify-content-between">
                    <button disabled={this.state.page <= 1} type="button" className="btn btn-dark" onClick={this.handlePrevClick} >&larr; Prev</button>

                    <button disabled={this.state.page + 1 > Math.ceil(this.state.totalResults / this.props.pageSize)} type="button" className="btn btn-dark" onClick={this.handleNextClick} >Next &rarr;</button>
                </div> */}

            </>
        )
    }
}

export default News


























