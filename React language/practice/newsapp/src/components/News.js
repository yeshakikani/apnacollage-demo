import React, { Component } from 'react'
import NewsItems from './NewsItems'

export class News extends Component {
  
   constructor(){
        super();
        console.log("hello constructor");
        this.state={
          articles: [],
          loading:false,
          page:1 
          
        }

    }

     async componentDidMount(){
      let url="https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=475fd9de1d5546788524f19d640b5f38"
      let data = await fetch(url); 
      let parsedData = await data.json()
      console.log(parsedData);
      this.setState({articles:parsedData.articles, totalArticles:parsedData.totalArticles })

    
    }
    handlePrevClick = async ()=>{
      console.log("previous");
      let url=`https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=475fd9de1d5546788524f19d640b5f38=${this.state.page + 1}&pagesize=20`;
      let data = await fetch(url);
      let parsedData = await data.json();
      console.log(parsedData);
      this.setState({
        page:this.state.page - 1,
        articles:parsedData.articles
      })
    }
    handleNextClick = async ()=>{
      console.log("next" );
    if(this.state.page + 1 > Math.ceil(this.state.totalResult/20)){

    }
    else{
      let url=`https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=475fd9de1d5546788524f19d640b5f38=${this.state.page + 1}&pagesize=20`;
      let data = await fetch(url);
      let parsedData = await data.json();
      console.log(parsedData);
      
      this.setState({
        page:this.state.page + 1,
        articles:parsedData.articles
      })
    }
  }


  render() {
    console.log("render")
    return (
      <div className="container my-3">
        <h1 className="text-center"></h1>
        <h2>NewsMonkey - Top Headlines</h2>
        <div className="row">
        {this.state.articles&& this.state.articles.map((element)=>(
           <div className="col-md-4" key={element.url}>
            <NewsItems title={element.title?element.title.slice(0, 45):""}  description={element.description?element.description.slice(0, 88):""} imageUrl={element.urlToImage}  newsUrl={element.url} />
          </div>
        ))} 
        </div>
        <div className="container d-flex justify-content-between">
        <button type="button" className="btn btn-dark" onClick={this.handlePrevClick}> &larr; previous</button>
        <button type="button" className="btn btn-dark" onClick={this.handleNextClick}>next &rarr;</button>
      </div>
    </div>
    );
  }
}

export default News
